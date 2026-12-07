/* LUV — one page per night: story + photo gallery + lightbox + downloads */
(function () {
  const D = window.LUV, K = window.LUVKit;
  const { $, $$, esc, fmtDate, stampDate, photoList, colorVars, past, findEvent, eventUrl, observe, toast } = K;

  const id = new URLSearchParams(location.search).get("e");
  const ev = findEvent(id) || null;
  const hero = $("#evHero"), gal = $("#photos"), navBox = $("#evNav");

  if (!ev) {
    hero.innerHTML = `<div><p class="kicker">Lost N Found?</p><h1>We can't find that night.</h1><a class="btn solid" href="events.html">See all nights</a></div>`;
    gal.remove();
    return;
  }

  /* theme the whole page in this night's colours */
  const c = ev.colors || {};
  const root = document.body.style;
  if (c.bg) root.setProperty("--bg", c.bg);
  if (c.ink) root.setProperty("--fg", c.ink);
  if (c.accent) root.setProperty("--accent", c.accent);
  const tc = document.querySelector('meta[name="theme-color"]'); if (tc && c.bg) tc.content = c.bg;
  document.title = `${ev.title} · LUV`;

  const photos = photoList(ev);
  const slug = ev.id;

  /* ---------- hero ---------- */
  // top of the page: the poster + two photos, like prints on a table
  const byN = n => photos.find(p => p.n === n);
  const picks = photos.length ? [byN(ev.photos.cover) || photos[0], ...((ev.photos.picks || []).map(byN)), photos[Math.floor(photos.length / 3)], photos[Math.floor(photos.length * 2 / 3)]].filter(Boolean) : [];
  const uniq = [...new Map(picks.map(p => [p.n, p])).values()];
  // two polaroids behind, the poster in front
  const items = [];
  uniq.slice(0, ev.poster ? 2 : 3).forEach(p => items.push(`<figure class="print"><img src="${esc(p.thumb)}" alt=""><span class="stamp">${stampDate(ev.date)}</span><figcaption>${esc(ev.title.toLowerCase())}</figcaption></figure>`));
  if (ev.poster) items.push(`<figure class="print poster-print"><img src="${esc(ev.poster)}" alt="${esc(ev.title)} poster"></figure>`);
  const three = items;
  const stack = items.length >= 3
    ? items.join("")
    : items.length
      ? `<figure class="print poster-print solo">${items[items.length - 1].replace(/^<figure[^>]*>|<\/figure>$/g, "")}</figure>`
      : `<div class="poster-tile"><span class="logo"></span><b>${esc(ev.title)}</b><small>${esc((ev.venue || "").toUpperCase())}</small></div>`;

  hero.style.cssText = colorVars(ev.colors);
  hero.innerHTML = `
    <span class="ed" aria-hidden="true">${esc(ev.edition)}</span>
    ${ev.soldOut ? `<span class="sold">${esc(ev.soldOut)}</span>` : ""}
    <div style="position:relative;z-index:2">
      <p class="kicker" data-reveal><a href="events.html" style="text-decoration:none">All events</a> &nbsp;·&nbsp; E${esc(ev.edition)}</p>
      <h1>${ev.title.split(" ").map(w => `<span class="split-line" style="display:inline-block;margin-right:.2em"><span>${esc(w)}</span></span>`).join("")}</h1>
      ${ev.subtitle ? `<p class="subt" data-reveal>${esc(ev.subtitle)}</p>` : ""}
      <div class="meta" data-reveal>
        ${ev.date ? `<span>🗓️ ${esc(fmtDate(ev.date))}</span>` : ""}
        ${ev.time ? `<span>🕘 ${esc(ev.time)}</span>` : ""}
        ${ev.venue ? `<span>📍 ${esc(ev.venue)}</span>` : ""}
      </div>
      <div class="summary" data-reveal>${(ev.summary || []).map(p => `<p>${esc(p)}</p>`).join("")}</div>
      ${ev.lines ? `<div class="lines" data-reveal>${ev.lines.map(esc).join("<br>")}</div>` : ""}
      ${photos.length ? `<p data-reveal style="margin-top:30px"><a class="btn" href="#photos" style="border-color:currentColor">See the ${photos.length} photos</a></p>` : ""}
    </div>
    <div class="stack" data-reveal="pop">${stack}</div>`;

  // prints drift a little with the mouse
  if (!K.reduce && three.length >= 3) {
    const base = [-9, 7, -2];
    addEventListener("mousemove", e => {
      const mx = e.clientX / innerWidth - .5, my = e.clientY / innerHeight - .5;
      $$(".stack .print", hero).forEach((f, i) => { f.style.transform = `translate(${mx * (i + 1) * 12}px, ${my * (i + 1) * 12}px) rotate(${base[i] + mx * 4}deg)`; });
    }, { passive: true });
  }

  /* ---------- reel ---------- */
  if (ev.reel) {
    const reel = document.createElement("section");
    reel.className = "section";
    reel.style.paddingBottom = "0";
    reel.innerHTML = `<div class="reel">
        <div><p class="kicker" data-reveal>The reel</p><h2 class="big" data-reveal>WATCH THE NIGHT.</h2>
        <p data-reveal><a class="btn" href="https://www.instagram.com/reel/${encodeURIComponent(ev.reel)}/" target="_blank" rel="noopener">Open on Instagram</a></p></div>
        <div class="frame" data-reveal="pop"><iframe src="https://www.instagram.com/reel/${encodeURIComponent(ev.reel)}/embed/" title="${esc(ev.title)} reel" loading="lazy" allowtransparency="true" allow="encrypted-media; picture-in-picture" scrolling="no"></iframe></div>
      </div>`;
    gal.before(reel);
  }

  /* ---------- gallery ---------- */
  if (!photos.length) {
    gal.innerHTML = `<div class="empty-gal" data-reveal>
      <b>Photos dropping soon.</b>
      <p style="max-width:30em;margin:0 auto 22px">The photos from this night are on their way. Follow us so you see them first.</p>
      <a class="btn" href="${esc(D.instagram)}" target="_blank" rel="noopener">${esc(D.instagramHandle)}</a>
    </div>`;
  } else {
    gal.innerHTML = `
      <div class="gallery-head">
        <div>
          <h2 class="big" data-reveal>CLICKS.</h2>
        </div>
        <div class="tools" data-reveal>
          <button class="btn" id="selBtn">Select photos</button>
        </div>
      </div>
      <div class="masonry" id="grid">
        ${photos.map((p, i) => `<figure class="ph" data-i="${i}" style="transition-delay:${(i % 4) * 60}ms">
            <img src="${esc(p.thumb)}" alt="Photo ${i + 1} from ${esc(ev.title)}" loading="lazy" decoding="async">
            <button class="dl" aria-label="Save photo ${i + 1}" data-dl="${i}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
            <span class="check" aria-hidden="true">✓</span>
          </figure>`).join("")}
      </div>`;

    // use the real shape of each photo once it loads (portrait or landscape)
    $$("#grid img").forEach(img => {
      const set = () => img.naturalWidth && img.parentElement.style.setProperty("--ar", `${img.naturalWidth} / ${img.naturalHeight}`);
      img.complete ? set() : img.addEventListener("load", set, { once: true });
      img.addEventListener("error", () => { // thumb missing? fall back to the full photo
        const p = photos[+img.closest(".ph").dataset.i];
        if (img.src.indexOf(encodeURI(p.full)) === -1 && p.full !== p.thumb) img.src = p.full;
      }, { once: true });
    });
  }

  /* ---------- more nights ---------- */
  const all = past();
  const idx = all.indexOf(ev);
  const newer = all[idx - 1], older = all[idx + 1];
  navBox.innerHTML =
    (older ? `<a href="${eventUrl(older)}" style="${colorVars(older.colors)}" data-reveal><span class="kicker">Night before</span><b>${esc(older.title)}</b></a>` : `<span></span>`) +
    (newer ? `<a class="next-ev" href="${eventUrl(newer)}" style="${colorVars(newer.colors)}" data-reveal><span class="kicker">Night after</span><b>${esc(newer.title)}</b></a>` : `<a class="next-ev" href="index.html#next" style="${colorVars(D.upcoming[0] && D.upcoming[0].colors)}" data-reveal><span class="kicker">What's next</span><b>${esc(D.upcoming[0] ? D.upcoming[0].title : "Next up")}</b></a>`);

  observe(document);
  if (!photos.length) return;

  /* ---------- saving photos ---------- */
  const fileName = p => `LUV_${slug}_${String(p.n).padStart(3, "0")}.jpg`;
  const canShareFiles = (() => { try { return !!(navigator.canShare && matchMedia("(pointer: coarse)").matches && navigator.canShare({ files: [new File([""], "x.jpg", { type: "image/jpeg" })] })); } catch (e) { return false; } })();

  async function savePhoto(p) {
    if (canShareFiles) {
      // phones: opens the share sheet → "Save Image" puts it straight in the camera roll
      try {
        toast("Getting your photo…");
        const blob = await (await fetch(p.full)).blob();
        const file = new File([blob], fileName(p), { type: "image/jpeg" });
        await navigator.share({ files: [file] });
        return;
      } catch (e) { if (e && e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = p.full; a.download = fileName(p);
    document.body.append(a); a.click(); a.remove();
    toast("Saved 💖 Tag @luv.nl_ if you post it");
  }

  /* tiny ZIP maker (no extra libraries needed) */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function makeZip(files) {
    const enc = new TextEncoder(), parts = [], central = [];
    let offset = 0;
    files.forEach(f => {
      const name = enc.encode(f.name), data = f.data, crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(8, 0, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, name.length, true);
      parts.push(h, name, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
      central.push(c, name);
      offset += 30 + name.length + data.length;
    });
    const size = central.reduce((s, x) => s + x.byteLength, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
    e.setUint32(12, size, true); e.setUint32(16, offset, true);
    return new Blob([...parts, ...central, e], { type: "application/zip" });
  }

  let busy = false;
  async function saveMany(list) {
    if (busy || !list.length) return;
    if (list.length === 1) return savePhoto(list[0]);
    busy = true;
    try {
      // phones: share sheet with all files (Save to Photos), if the browser allows it
      if (canShareFiles && list.length <= 30) {
        toast(`Getting ${list.length} photos…`);
        const files = [];
        for (const p of list) files.push(new File([await (await fetch(p.full)).blob()], fileName(p), { type: "image/jpeg" }));
        if (navigator.canShare({ files })) { try { await navigator.share({ files }); } catch (e) {} return; }
      }
      const out = [];
      for (let i = 0; i < list.length; i++) {
        toast(`Packing ${i + 1} / ${list.length}…`);
        out.push({ name: fileName(list[i]), data: new Uint8Array(await (await fetch(list[i].full)).arrayBuffer()) });
      }
      const url = URL.createObjectURL(makeZip(out));
      const a = document.createElement("a");
      a.href = url; a.download = `LUV_${slug}_${out.length}-photos.zip`;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      toast("Downloaded 💖");
    } catch (e) {
      toast("Something went wrong. Try fewer photos.");
    } finally { busy = false; }
  }

  /* ---------- select mode ---------- */
  const grid = $("#grid");
  const picked = new Set();
  const bar = document.createElement("div");
  bar.className = "selbar";
  bar.innerHTML = `<span id="selCount">0 selected</span><button class="ghost" id="selCancel">Cancel</button><button id="selSave">Download</button>`;
  document.body.append(bar);
  const selBtn = $("#selBtn");
  const updateBar = () => { $("#selCount", bar).textContent = `${picked.size} selected`; $("#selSave", bar).disabled = !picked.size; };
  function setSelecting(on) {
    grid.classList.toggle("selecting", on);
    bar.classList.toggle("show", on);
    selBtn.textContent = on ? "Done" : "Select photos";
    if (!on) { picked.clear(); $$(".ph.sel", grid).forEach(x => x.classList.remove("sel")); }
    updateBar();
  }
  selBtn.addEventListener("click", () => setSelecting(!grid.classList.contains("selecting")));
  $("#selCancel", bar).addEventListener("click", () => setSelecting(false));
  $("#selSave", bar).addEventListener("click", () => saveMany([...picked].sort((a, b) => a - b).map(i => photos[i])));

  grid.addEventListener("click", e => {
    const dl = e.target.closest("[data-dl]");
    const fig = e.target.closest(".ph");
    if (!fig) return;
    const i = +fig.dataset.i;
    if (dl) { e.stopPropagation(); savePhoto(photos[i]); return; }
    if (grid.classList.contains("selecting")) {
      picked.has(i) ? picked.delete(i) : picked.add(i);
      fig.classList.toggle("sel", picked.has(i));
      updateBar();
      return;
    }
    openLB(i);
  });

  /* ---------- lightbox ---------- */
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Photo viewer");
  lb.innerHTML = `
    <div class="lb-top">
      <span class="count"></span>
      <div class="acts">
        <button class="save">Save</button>
        <button class="close" aria-label="Close">✕</button>
      </div>
    </div>
    <div class="lb-stage">
      <div class="lb-track">${photos.map(() => `<div class="lb-slide"><img alt=""></div>`).join("")}</div>
      <button class="lb-arrow prev" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="lb-arrow next" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    <div class="lb-strip">${photos.map((p, i) => `<img data-src="${esc(p.thumb)}" data-i="${i}" alt="">`).join("")}</div>`;
  document.body.append(lb);
  const track = $(".lb-track", lb), slides = $$(".lb-slide img", lb), strip = $$(".lb-strip img", lb);
  const flashEl = $(".flash");
  let cur = 0, open = false;

  function load(i) {
    const img = slides[i];
    if (!img || img.dataset.on) return;
    img.dataset.on = "1";
    img.onload = () => img.classList.add("ld");
    img.src = photos[i].full;
    img.alt = `Photo ${i + 1} from ${ev.title}`;
  }
  function go(i, animate = true) {
    cur = Math.max(0, Math.min(photos.length - 1, i));
    track.style.transition = animate ? "transform .55s cubic-bezier(.2,.8,.2,1)" : "none";
    track.style.transform = `translateX(${-cur * 100}%)`;
    [cur, cur + 1, cur - 1, cur + 2].forEach(j => j >= 0 && j < photos.length && load(j));
    $(".count", lb).textContent = `${String(cur + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    strip.forEach((s, j) => {
      if (Math.abs(j - cur) < 12 && !s.src) s.src = s.dataset.src;
      s.classList.toggle("on", j === cur);
    });
    strip[cur].scrollIntoView({ block: "nearest", inline: "center", behavior: animate ? "smooth" : "auto" });
  }
  function openLB(i) {
    open = true;
    lb.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    if (!K.reduce) { flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go"); }
    go(i, false);
  }
  function closeLB() {
    open = false;
    lb.classList.remove("open");
    document.documentElement.style.overflow = "";
    const fig = grid.children[cur];
    if (fig) fig.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  $(".close", lb).onclick = closeLB;
  $(".save", lb).onclick = () => savePhoto(photos[cur]);
  $(".prev", lb).onclick = () => go(cur - 1);
  $(".next", lb).onclick = () => go(cur + 1);
  $(".lb-strip", lb).addEventListener("click", e => { const t = e.target.closest("img"); if (t) go(+t.dataset.i); });
  addEventListener("keydown", e => {
    if (!open) return;
    if (e.key === "ArrowRight") go(cur + 1);
    else if (e.key === "ArrowLeft") go(cur - 1);
    else if (e.key === "Escape") closeLB();
  });

  // swipe: the photo follows your finger, then snaps
  const stage = $(".lb-stage", lb);
  let sx = 0, sy = 0, dx = 0, dragging = false, w = 1;
  stage.addEventListener("pointerdown", e => {
    if (e.target.closest("button")) return;
    dragging = true; sx = e.clientX; sy = e.clientY; dx = 0; w = stage.clientWidth;
    track.style.transition = "none";
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", e => {
    if (!dragging) return;
    dx = e.clientX - sx;
    const edge = (cur === 0 && dx > 0) || (cur === photos.length - 1 && dx < 0) ? .3 : 1;
    track.style.transform = `translateX(calc(${-cur * 100}% + ${dx * edge}px))`;
  });
  const end = e => {
    if (!dragging) return;
    dragging = false;
    const dy = e.clientY - sy;
    if (Math.abs(dx) > Math.min(90, w * .18)) go(cur + (dx < 0 ? 1 : -1));
    else if (dy > 120 && Math.abs(dx) < 40) closeLB(); // swipe down to close
    else go(cur);
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
})();
