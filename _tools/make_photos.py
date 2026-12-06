import os, re, sys, json
from PIL import Image, ImageOps
from multiprocessing import Pool
SRC = os.path.expanduser("~/mnt/LUV_WEBSITE_V2/Parties")
OUT = os.path.expanduser(os.environ.get("LUV_OUT", "~/mnt/LUV_WEBSITE_V2/luv-site/photos"))
LOGO = os.path.expanduser("~/mnt/LUV_WEBSITE_V2/luvlogo_new.png")
EVENTS = {
  "01_NewYearSameShit_220126": ("new-year-same", "HD PICS WITH LOGO", False),
  "02_Singyourheartout_220326": ("girly-pop-vol-1", "pics w logo", False),
  "03_Singitlouder_220426": ("girly-pop-vol-2", "PICS W LOGO", False),
  "04_meetmeindaclub_140526": ("meet-me-in-da-club", "pics w logo", False),
  "07_naughtynightmare_281026": ("naughty-nightmare", "pics w logo", False),
  "08_girlypopxxl_261126": ("girly-pop-xxl", "picsWITH LOGO", False),
}
FULL, THUMB = 1600, 640
_logo = None
def logo():
    global _logo
    if _logo is None:
        l = Image.open(LOGO).convert("RGBA"); _logo = l.crop(l.getbbox())
    return _logo
def num(f):
    m = re.findall(r"(\d+)", os.path.splitext(f)[0]); return int(m[-1]) if m else 0
def job(a):
    src, dst_full, dst_thumb, add_logo = a
    if os.path.exists(dst_full) and os.path.exists(dst_thumb): return dst_full
    im = Image.open(src); im.draft("RGB", (FULL * 2, FULL * 2))
    im = ImageOps.exif_transpose(im).convert("RGB")
    im.thumbnail((FULL, FULL), Image.LANCZOS)
    if add_logo:
        W, H = im.size; lg = logo(); w = int(W * .25); h = int(lg.height * w / lg.width)
        lg = lg.resize((w, h), Image.LANCZOS)
        im.paste(lg, ((W - w) // 2, H - h - int(H * .035)), lg)
    im.save(dst_full, "JPEG", quality=82, optimize=True, progressive=True)
    t = im.copy(); t.thumbnail((THUMB, THUMB), Image.LANCZOS)
    t.save(dst_thumb, "JPEG", quality=78, optimize=True, progressive=True)
    return dst_full
if __name__ == "__main__":
    only = sys.argv[1:]
    jobs = []; manifest = {}
    for folder, (eid, sub, add_logo) in EVENTS.items():
        if only and eid not in only: continue
        d = os.path.join(SRC, folder, sub)
        files = sorted([f for f in os.listdir(d) if f.lower().endswith((".jpg", ".jpeg", ".png")) and not f.startswith(".")], key=num)
        os.makedirs(f"{OUT}/{eid}/full", exist_ok=True); os.makedirs(f"{OUT}/{eid}/thumbs", exist_ok=True)
        manifest[eid] = {"count": len(files), "source": [f for f in files]}
        for i, f in enumerate(files, 1):
            jobs.append((os.path.join(d, f), f"{OUT}/{eid}/full/{i}.jpg", f"{OUT}/{eid}/thumbs/{i}.jpg", add_logo))
    json.dump(manifest, open(os.path.expanduser("~/mnt/LUV_WEBSITE_V2/luv-site/_tools/manifest.json"), "w"), indent=1)
    with Pool(4) as p:
        for k, r in enumerate(p.imap_unordered(job, jobs, chunksize=2), 1):
            if k % 25 == 0: print(k, "/", len(jobs), flush=True)
    print("DONE", len(jobs), flush=True)
