# LUV · luvparty.nl

The LUV website. Plain HTML, CSS and JavaScript, hosted free on GitHub Pages. No build step, no plugins.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, next event with tickets, latest nights, about teaser |
| `events.html` | All past nights, with filters |
| `event.html?e=…` | One page per night: story + photo gallery (built automatically) |
| `about.html` | The LUV story |
| `404.html` | "Lost N Found?" page |

**You only ever edit `assets/js/events.js`.** Every page reads from it.

---

## Add photos from a party

1. **Export two sizes** from Lightroom (or whatever you use):
   - `full`: long edge about **2000 px**, JPG quality ~80 (around 400–800 KB each)
   - `thumbs`: long edge about **700 px**
   - Name them with a number: `1.jpg`, `2.jpg`, `3.jpg` … (same names in both folders)
2. **Upload** them to GitHub in a folder named after the night, e.g.
   ```
   photos/naughty-nightmare/full/1.jpg …
   photos/naughty-nightmare/thumbs/1.jpg …
   ```
   On github.com: open the repo → **Add file → Upload files** → drag the folder in.
3. **Open `assets/js/events.js`**, find the night, and replace `photos: null` with:
   ```js
   photos: {
     full: "photos/naughty-nightmare/full/",
     thumbs: "photos/naughty-nightmare/thumbs/",
     name: "{n}.jpg",
     count: 84,      // how many photos
     cover: 12       // which one shows on the card
   },
   ```
   Want your own order? Use `order: [12, 3, 40, 1, …]` instead of `count`.
4. Commit. The page `luvparty.nl/event.html?e=naughty-nightmare` updates in about a minute.

## Add a new past night

Copy one block in `events` (from `{` to `},`), paste it at the top of the list, and change the details. The `id` becomes the page link, so keep it short with dashes: `girly-pop-vol-4`.

## Announce the next event

In `upcoming`, delete the teaser and fill in the example at the top of the file (`date`, `time`, `venue`, `ticketUrl`, `colors`). The home page then shows a live countdown and a ticket button.

- **Tickets inside the site:** `embed: true` opens the Tickable shop in a slide-up panel. If Tickable won't load inside the panel (some ticket shops block this), set `embed: false` and the button opens Tickable in a new tab instead.
- **Poster:** upload it to `assets/posters/` and add `poster: "assets/posters/your-file.jpg"`.

When the night is over, move it from `upcoming` to `events`.

## Colours

Each night has its own `colors: { bg, ink, accent }`. The whole event page, its card and the next-up block switch to those colours. No silver.

## Space

GitHub Pages sites should stay under 1 GB. At ~2000 px exports, a night of 80 photos is roughly 40 MB, so there's room for 20+ nights. If it gets full, older nights can be zipped and linked with `zip: "https://…"` inside `photos`.

## Keep

- `CNAME` (keeps the luvparty.nl domain working)
- `photos/full` + `photos/thumbs` (Girly Pop Vol. 1 photos, used by that night's page)
