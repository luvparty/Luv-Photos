/* LUV — shared site code (nav, footer, animations, tickets, helpers) */
(function () {
  const D = window.LUV;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- helpers other pages use ---------- */
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  function parseDate(s) { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
  function fmtDate(s) { const d = parseDate(s); return d ? `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : ""; }
  function stampDate(s) { const d = parseDate(s); if (!d) return ""; const p = n => String(n).padStart(2, "0"); return `${p(d.getDate())} ${p(d.getMonth() + 1)} ${String(d.getFullYear()).slice(2)}`; }

  function photoList(ev) {
    const p = ev && ev.photos;
    if (!p) return [];
    const nums = p.order && p.order.length ? p.order : Array.from({ length: p.count || 0 }, (_, i) => i + 1);
    return nums.map(n => {
      const file = p.name.replace("{n}", n);
      return {
        n, file,
        full: (p.full || "") + file,
        thumb: (p.thumbs || p.full || "") + file
      };
    });
  }
  function coverOf(ev) {
    const list = photoList(ev);
    if (!list.length) return null;
    return list.find(x => x.n === ev.photos.cover) || list[0];
  }
  function colorVars(c) {
    c = c || {};
    return `--c-bg:${c.bg || "#B53A2D"};--c-ink:${c.ink || "#FFF1E4"};--c-accent:${c.accent || "#FFB3C7"};`;
  }
  const past = () => [...D.events].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const findEvent = id => D.events.find(e => e.id === id);
  const eventUrl = ev => `event.html?e=${encodeURIComponent(ev.id)}`;

  function renderCard(ev, i = 0) {
    const cov = coverOf(ev);
    const n = photoList(ev).length;
    const peek = cov
      ? `<figure class="peek"><img src="${esc(cov.thumb)}" alt="" loading="lazy" decoding="async"><span class="stamp">${stampDate(ev.date)}</span><figcaption>${esc(ev.title.toLowerCase())}</figcaption></figure>`
      : "";
    const art = ev.poster
      ? `<img class="poster" src="${esc(ev.poster.replace("/posters/", "/posters/sm/"))}" onerror="this.onerror=null;this.src='${esc(ev.poster)}'" alt="${esc(ev.title)} poster" loading="lazy" decoding="async">`
      : cov
        ? `<img class="poster" src="${esc(cov.thumb)}" alt="" loading="lazy">`
        : `<div class="poster typo"><span>${esc(ev.title)}</span></div>`;
    return `<a class="card" href="${eventUrl(ev)}" style="${colorVars(ev.colors)}transition-delay:${(i % 3) * 70}ms" data-reveal>
      <div class="art">
        ${ev.poster ? peek : ""}
        ${art}
        ${ev.soldOut ? `<span class="badge">${esc(ev.soldOut)}</span>` : ""}
      </div>
      <div class="body">
        <span class="num">E${esc(ev.edition)} · ${esc(fmtDate(ev.date))}</span>
        <h3>${esc(ev.title)}</h3>
        <div class="foot"><span>${esc(ev.venue || "")}<br><small>${n ? `${n} photos` : "Photos soon"}</small></span></div>
      </div>
    </a>`;
  }

  window.LUVKit = { $, $$, esc, fmtDate, stampDate, parseDate, photoList, coverOf, colorVars, past, findEvent, eventUrl, reduce, toast, openTickets, observe, renderCard };

  /* ---------- nav + footer (same on every page) ---------- */
  const page = document.body.dataset.page || "";
  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.setAttribute("aria-label", "Main");
  nav.innerHTML = `
    <a class="brand" href="index.html" aria-label="LUV home"><img class="logo-main" src="assets/logos/luv-logo-main.png" alt="LUV"></a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    <ul>
      <li><a href="events.html" ${page === "events" || page === "event" ? 'aria-current="page"' : ""}>All events</a></li>
      <li><a href="about.html" ${page === "about" ? 'aria-current="page"' : ""}>About</a></li>
      <li class="socials"><button class="soc-btn" aria-expanded="false" aria-haspopup="true">Socials</button>
        <div class="soc-menu">
          <a href="${esc(D.instagram)}" target="_blank" rel="noopener">Instagram <small>${esc(D.instagramHandle)}</small></a>
          ${D.tiktok ? `<a href="${esc(D.tiktok)}" target="_blank" rel="noopener">TikTok <small>${esc(D.tiktokHandle)}</small></a>` : ""}
        </div></li>
      <li><a class="pill" href="${esc(D.tickets)}" data-tickets>Tickets</a></li>
    </ul>`;
  document.body.prepend(nav);

  const skip = document.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
  document.body.prepend(skip);

  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <p class="bigline" data-reveal>Question? Lost N Found? Fell in love? <em>DM or email us!</em></p>
    <div class="cols">
      <div><h4>LUV</h4><ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="events.html">All events</a></li>
        <li><a href="about.html">About</a></li>
      </ul></div>
      <div><h4>Follow</h4><ul>
        <li><a href="${esc(D.instagram)}" target="_blank" rel="noopener">Instagram ${esc(D.instagramHandle)}</a></li>
        ${D.tiktok ? `<li><a href="${esc(D.tiktok)}" target="_blank" rel="noopener">TikTok ${esc(D.tiktokHandle)}</a></li>` : ""}
      </ul></div>
      <div><h4>Tickets</h4><ul>
        <li><a href="${esc(D.tickets)}" data-tickets>luv.tickable.nl</a></li>
        ${D.findTickets ? `<li><a href="${esc(D.findTickets)}" target="_blank" rel="noopener">Lost your ticket?</a></li>` : ""}
      </ul></div>
      <div><h4>Contact</h4><ul>
        ${D.email ? `<li><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></li>` : ""}
        <li><span style="font-weight:700;font-size:18px">Breda, NL</span></li>
      </ul></div>
    </div>
    <span class="logo giant" aria-hidden="true"></span>
    <div class="legal"><span>LUV Not Love. Breda.</span><span>WE LUV YOU XO</span></div>`;
  document.body.append(footer);

  /* mobile menu */
  const burger = $(".burger", nav);
  // mobile menu: open full screen wherever you are on the page, and stop the page scrolling behind it
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) nav.classList.remove("hide");
  }
  burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  $$("ul a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
  const soc = $(".socials", nav), socBtn = $(".soc-btn", nav);
  socBtn.addEventListener("click", e => { e.stopPropagation(); const o = soc.classList.toggle("open"); socBtn.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!e.target.closest(".socials")) { soc.classList.remove("open"); socBtn.setAttribute("aria-expanded", "false"); } });

  /* hide nav on scroll down, show on scroll up */
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 30);
    nav.classList.toggle("hide", y > 300 && y > lastY && !document.body.classList.contains("menu-open"));
    lastY = y;
  }, { passive: true });

  /* ---------- intro curtain + page transitions ---------- */
  const curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.innerHTML = `<img class="logo-main" src="assets/logos/luv-logo-main.png" alt="">`;
  const flash = document.createElement("div");
  flash.className = "flash";
  document.body.append(curtain, flash);

  let seen = false;
  try { seen = sessionStorage.getItem("luv-seen") === "1"; sessionStorage.setItem("luv-seen", "1"); } catch (e) {}
  if (seen || reduce) curtain.classList.add("quick");
  const lift = () => {
    curtain.classList.add("gone");
    document.body.classList.add("ready");
    if (!seen && !reduce) { flash.classList.add("go"); }
  };
  if (seen || reduce) requestAnimationFrame(() => requestAnimationFrame(lift));
  else setTimeout(lift, 950);

  // leaving the page: curtain drops, then navigate
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-tickets")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return; // same-page anchor
    e.preventDefault();
    curtain.classList.add("quick");
    curtain.classList.remove("gone");
    curtain.classList.add("leaving");
    setTimeout(() => { location.href = url.href; }, 480);
  });
  // coming back with the back button
  addEventListener("pageshow", e => { if (e.persisted) { curtain.classList.remove("leaving"); lift(); } });

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: .08 }) : null;
  function observe(root = document) {
    $$("[data-reveal], .split-line, .ph", root).forEach(el => io ? io.observe(el) : el.classList.add("in"));
  }
  observe();

  /* ---------- 3D tilt on cards ---------- */
  if (matchMedia("(hover: hover)").matches && !reduce) {
    document.addEventListener("mousemove", e => {
      const card = e.target.closest("[data-tilt]");
      $$("[data-tilt].tilting").forEach(c => { if (c !== card) { c.classList.remove("tilting"); c.style.transform = ""; } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      card.classList.add("tilting");
      card.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
    }, { passive: true });
  }

  /* ---------- toast ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.append(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- tickets: slide-up sheet with the Tickable shop inside ---------- */
  let sheet;
  function openTickets(url, title, embed = true) {
    url = url || D.tickets;
    if (!embed) { window.open(url, "_blank", "noopener"); return; }
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.className = "sheet";
      sheet.innerHTML = `<div class="scrim"></div>
        <div class="panel" role="dialog" aria-modal="true" aria-label="Tickets">
          <header><b></b><button class="x" aria-label="Close">✕</button></header>
          <iframe title="Tickets" loading="lazy" allow="payment"></iframe>
          <footer>Not loading? <a target="_blank" rel="noopener">Open tickets in a new tab</a></footer>
        </div>`;
      document.body.append(sheet);
      const close = () => { sheet.classList.remove("open"); document.documentElement.style.overflow = ""; };
      $(".scrim", sheet).onclick = close;
      $(".x", sheet).onclick = close;
      addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    }
    $("header b", sheet).textContent = title || "Get your tickets";
    $("footer a", sheet).href = url;
    const fr = $("iframe", sheet);
    if (fr.getAttribute("src") !== url) fr.src = url;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => sheet.classList.add("open"));
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-tickets]");
    if (!a) return;
    e.preventDefault();
    const embed = a.dataset.embed !== "false";
    openTickets(a.getAttribute("href"), a.dataset.title, embed);
  });
})();
