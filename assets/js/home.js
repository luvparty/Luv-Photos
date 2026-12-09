/* LUV — home page */
(function () {
  const D = window.LUV, K = window.LUVKit;
  const { $, esc, fmtDate, stampDate, photoList, colorVars, past, renderCard, observe, parseDate } = K;

  /* marquees */
  const mq = D.marquee.map(t => `<span>${esc(t)}</span>`).join("");
  $("#mq1").innerHTML = mq + mq;
  const mq2 = [...D.marquee].reverse().map(t => `<span>${esc(t)}</span>`).join("");
  $("#mq2").innerHTML = mq2 + mq2;

  /* every photo from every night, with the event it came from */
  const pool = [];
  past().forEach(ev => photoList(ev).forEach(p => pool.push({ ...p, ev })));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // the home page uses the chosen photos in events.js (homePhotos), otherwise random ones
  const chosen = (D.homePhotos || []).map(h => ({ thumb: h.src, ev: K.findEvent(h.event) || { title: "", date: "" } }));
  const picks = chosen.length >= 3 ? chosen : shuffle([...pool]);

  /* hero: three polaroids that swivel round */
  const prints = $("#heroPrints");
  if (picks.length) {
    const three = picks.slice(0, 3);
    prints.innerHTML = three.map((p, i) => `
      <figure class="print s${i}"><img src="${esc(p.thumb)}" alt="" decoding="async"><span class="stamp">${stampDate(p.ev.date)}</span><figcaption>${esc(p.ev.title.toLowerCase())}</figcaption></figure>`).join("");
    const cards = [...prints.querySelectorAll(".print")];
    let slots = [0, 1, 2];          // slot of each card: 0 back-left, 1 back-right, 2 front
    let next = 3;

    // every few seconds: front → back-left → back-right → front
    if (!K.reduce) setInterval(() => {
      if (document.hidden) return;
      slots = slots.map(s => (s + 1) % 3 === 0 ? 0 : s === 2 ? 0 : s + 1);
      cards.forEach((c, i) => {
        c.classList.remove("s0", "s1", "s2");
        c.classList.add("s" + slots[i]);
      });
      // the card that just went to the back gets a new photo (when there are more than 3)
      if (picks.length > 3) {
        const back = cards[slots.indexOf(0)];
        const p = picks[next % picks.length]; next++;
        const pre = new Image();
        pre.onload = () => setTimeout(() => {
          back.classList.add("swap");
          setTimeout(() => {
            back.querySelector("img").src = p.thumb;
            back.querySelector(".stamp").textContent = stampDate(p.ev.date);
            back.querySelector("figcaption").textContent = p.ev.title.toLowerCase();
            back.classList.remove("swap");
          }, 300);
        }, 900);
        pre.src = p.thumb;
      }
    }, 3400);

    // the whole stack drifts a little with the mouse and scroll (computers only, keeps phone scrolling smooth)
    if (!K.reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let mx = 0, my = 0;
      const apply = () => {
        const sc = Math.min(scrollY, 900) / 900;
        prints.style.transform = `translate(${mx * 18}px, ${my * 18 - sc * 60}px) rotate(${mx * 2}deg)`;
      };
      addEventListener("mousemove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; requestAnimationFrame(apply); }, { passive: true });
      addEventListener("scroll", () => requestAnimationFrame(apply), { passive: true });
    }
  } else {
    prints.innerHTML = "";
  }

  /* next up */
  const ev = D.upcoming && D.upcoming[0];
  const box = $("#nextCard");
  if (ev) {
    const date = parseDate(ev.date);
    const meta = ev.teaser ? "" : `<div class="meta">
        ${ev.date ? `<span>🗓️ ${esc(fmtDate(ev.date))}</span>` : ""}
        ${ev.time ? `<span>🕘 ${esc(ev.time)}</span>` : ""}
        ${ev.venue ? `<span>📍 ${esc(ev.venue)}</span>` : ""}
      </div>`;
    const side = ev.poster
      ? `<div class="poster"><img src="${esc(ev.poster)}" alt="${esc(ev.title)} poster"></div>`
      : ev.teaser || !date
        ? `<div class="teaser-heart"><svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 86 C20 64 4 46 4 27 4 13 15 4 28 4 38 4 46 10 50 19 54 10 62 4 72 4 85 4 96 13 96 27 96 46 80 64 50 86Z" fill="currentColor" opacity=".9"/><text x="50" y="45" text-anchor="middle" font-family="Shrikhand, serif" font-size="17" style="fill:var(--c-bg)">SOON</text></svg></div>`
        : `<div class="countdown" id="cd"><div><b>0</b><small>days</small></div><div><b>0</b><small>hrs</small></div><div><b>0</b><small>min</small></div><div><b>0</b><small>sec</small></div></div>`;
    box.innerHTML = `
      <article class="next" style="${colorVars(ev.colors)}" data-reveal>
        <span class="edition" aria-hidden="true">${esc(ev.edition || "")}</span>
        <div style="position:relative;z-index:1">
          <p class="kicker">E${esc(ev.edition || "")}${ev.subtitle ? " · " + esc(ev.subtitle) : ""}</p>
          <h3 class="display">${esc(ev.title)}</h3>
          ${meta}
          ${ev.lines ? `<div class="lines">${ev.lines.map(esc).join("<br>")}</div>` : ""}
          ${[].concat(ev.text || []).map(t => `<p style="max-width:34em;font-size:16px;margin:0 0 10px">${esc(t)}</p>`).join("")}
          ${ev.small ? `<p class="kicker" style="margin-top:16px;opacity:.85">${esc(ev.small)}</p>` : ""}
          <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:26px">
            ${ev.teaser
              ? `<a class="btn solid" href="${esc(D.instagram)}" target="_blank" rel="noopener">Follow</a>`
              : `<a class="btn solid" href="${esc(ev.ticketUrl || D.tickets)}" data-tickets data-title="${esc(ev.title)}" data-embed="${ev.embed === false ? "false" : "true"}">Get tickets</a>
            <a class="btn" href="${esc(D.instagram)}" target="_blank" rel="noopener">More on Instagram</a>`}
          </div>
        </div>
        <div class="side">${side}</div>
      </article>`;

    if (date && !ev.poster && !ev.teaser) {
      // countdown to doors (uses the start of the time range if given)
      const m = /(\d{1,2}):(\d{2})/.exec(ev.time || "");
      if (m) date.setHours(+m[1], +m[2]);
      const cells = box.querySelectorAll("#cd b");
      const tick = () => {
        let s = Math.max(0, Math.floor((date - Date.now()) / 1000));
        const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
        v.forEach((x, i) => { if (cells[i].textContent !== String(x)) cells[i].textContent = x; });
      };
      tick(); setInterval(tick, 1000);
    }
  }

  /* latest nights */
  const list = past().slice(0, 6);
  $("#homeCards").innerHTML = list.map(renderCard).join("");

  /* about collage */
  const col = chosen.length >= 5 ? picks.slice(-2) : picks.slice(3, 5);
  $("#aboutCollage").innerHTML = col.map(p => `<img src="${esc(p.thumb)}" alt="" loading="lazy">`).join("");

  observe(document);
})();
