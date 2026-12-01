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
  const picks = shuffle([...pool]);

  /* hero: three "prints" that swap and move */
  const prints = $("#heroPrints");
  const notes = ["besties 💖", "the plot.", "no regrets", "too cute to stay home", "core memory", "luv x"];
  if (picks.length) {
    const three = picks.slice(0, 3);
    prints.innerHTML = three.map((p, i) => `
      <figure class="print"><img src="${esc(p.thumb)}" alt=""><span class="stamp">${stampDate(p.ev.date)}</span><figcaption>${notes[i]}</figcaption></figure>`).join("") +
      `<div class="sticker"><span>LUV<br>NOT<br>LOVE.</span></div>`;

    // swap one photo every few seconds
    let k = 3, slot = 0;
    if (picks.length > 3 && !K.reduce) setInterval(() => {
      const fig = prints.children[slot];
      const img = fig.querySelector("img");
      const p = picks[k % picks.length];
      const pre = new Image();
      pre.onload = () => {
        fig.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s";
        fig.style.opacity = "0";
        setTimeout(() => {
          img.src = p.thumb;
          fig.querySelector(".stamp").textContent = stampDate(p.ev.date);
          fig.querySelector("figcaption").textContent = notes[k % notes.length];
          fig.style.opacity = "1";
          k++;
        }, 400);
      };
      pre.src = p.thumb;
      slot = (slot + 1) % 3;
    }, 3200);

    // parallax with mouse + scroll
    if (!K.reduce) {
      const base = [-9, 7, -2];
      let mx = 0, my = 0;
      const apply = () => {
        const s = Math.min(scrollY, 900) / 900;
        [...prints.querySelectorAll(".print")].forEach((f, i) => {
          const depth = (i + 1) * 10;
          f.style.transform = `translate(${mx * depth}px, ${my * depth - s * depth * 6}px) rotate(${base[i] + mx * 3 * (i % 2 ? 1 : -1) + s * (i - 1) * 8}deg)`;
        });
      };
      addEventListener("mousemove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; requestAnimationFrame(apply); }, { passive: true });
      addEventListener("scroll", () => requestAnimationFrame(apply), { passive: true });
    }
  } else {
    prints.innerHTML = `<div class="sticker" style="position:relative;margin:auto;width:220px;height:220px;font-size:30px"><span>LUV<br>NOT<br>LOVE.</span></div>`;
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
          <p class="kicker">${ev.teaser ? "Edition" : "Edition Nº"} ${esc(ev.edition || "")}${ev.subtitle ? " · " + esc(ev.subtitle) : ""}</p>
          <h3 class="display">${esc(ev.title)}</h3>
          ${meta}
          ${ev.lines ? `<div class="lines">${ev.lines.map(esc).join("<br>")}</div>` : ""}
          ${ev.text ? `<p style="max-width:32em;font-size:18px">${esc(ev.text)}</p>` : ""}
          <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:26px">
            <a class="btn solid" href="${esc(ev.ticketUrl || D.tickets)}" data-tickets data-title="${esc(ev.teaser ? "Tickets" : ev.title)}" data-embed="${ev.embed === false ? "false" : "true"}">${ev.teaser ? "Ticket shop" : "Get tickets"} <span class="arrow">↗</span></a>
            <a class="btn" href="${esc(D.instagram)}" target="_blank" rel="noopener">${ev.teaser ? "Follow for the drop" : "More on Instagram"}</a>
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
  const col = picks.slice(3, 5);
  $("#aboutCollage").innerHTML = col.map(p => `<img src="${esc(p.thumb)}" alt="" loading="lazy">`).join("");

  observe(document);
})();
