/* Efek interaktif SIBRERIA: kursor cahaya, tombol magnet, kartu miring, parallax, terbang ke keranjang, confetti */
(function () {
  const kurang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const halus = matchMedia("(pointer: fine)").matches;
  const body = document.body;

  /* kursor cahaya */
  if (halus && !kurang) {
    const g = document.createElement("div"); g.className = "kursor"; body.appendChild(g);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; g.classList.add("on"); }, {passive: true});
    document.addEventListener("pointerleave", () => g.classList.remove("on"));
    (function loop() { x += (tx - x) * .14; y += (ty - y) * .14; g.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();
  }

  /* tombol magnet + kartu miring + hero miring */
  if (halus && !kurang) {
    let cur = null;
    const reset = el => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.style.setProperty("--mx", "0px"); el.style.setProperty("--my", "0px"); };
    document.addEventListener("pointermove", e => {
      const t = e.target.closest ? e.target.closest(".tombol,.kartu,.galeri figure,.badge,.meja:not(:disabled)") : null;
      if (cur && cur !== t) { reset(cur); cur = null; }
      if (!t) return; cur = t;
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      if (t.classList.contains("tombol")) { t.style.setProperty("--mx", ((px - .5) * 14).toFixed(1) + "px"); t.style.setProperty("--my", ((py - .5) * 10).toFixed(1) + "px"); }
      else { const k = t.classList.contains("badge") ? 9 : 12; t.style.setProperty("--rx", ((.5 - py) * k).toFixed(1) + "deg"); t.style.setProperty("--ry", ((px - .5) * k * 1.2).toFixed(1) + "deg"); t.style.setProperty("--gx", (px * 100) + "%"); t.style.setProperty("--gy", (py * 100) + "%"); }
    }, {passive: true});
    document.addEventListener("pointerleave", () => { if (cur) { reset(cur); cur = null; } });
  }

  /* parallax biji kopi dan logo */
  if (!kurang) {
    const biji = [...document.querySelectorAll(".melayang i")], badge = document.querySelector(".badge");
    let t = false;
    addEventListener("scroll", () => { if (t) return; t = true; requestAnimationFrame(() => {
      const y = scrollY; biji.forEach((b, i) => b.style.translate = `0 ${(-y * (.06 + i * .035)).toFixed(1)}px`);
      if (badge && y < 900) badge.style.translate = `0 ${(y * .07).toFixed(1)}px`; t = false; }); }, {passive: true});
  }

  /* terbang ke keranjang */
  document.addEventListener("click", e => {
    const b = e.target.closest(".step button"); if (!b || b.dataset.d !== "1" || kurang) return;
    const bar = document.getElementById("krBar"), box = document.querySelector(".ringkas-kr");
    const target = bar || box; if (!target) return;
    const r = b.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    let x1, y1;
    if (bar) { x1 = innerWidth / 2 - 60; y1 = innerHeight - 40; } else { const q = box.getBoundingClientRect(); x1 = q.left + 40; y1 = q.top + q.height / 2; }
    const d = document.createElement("div"); d.className = "terbang"; d.style.left = x0 - 9 + "px"; d.style.top = y0 - 9 + "px"; body.appendChild(d);
    const a = d.animate([{transform: "translate(0,0) scale(1)", opacity: 1}, {transform: `translate(${(x1 - x0) * .5}px,${(y1 - y0) * .5 - 90}px) scale(1.3)`, opacity: 1, offset: .5}, {transform: `translate(${x1 - x0}px,${y1 - y0}px) scale(.3)`, opacity: .4}], {duration: 750, easing: "cubic-bezier(.4,0,.3,1)"});
    a.onfinish = () => { d.remove(); target.classList.remove("bump"); void target.offsetWidth; target.classList.add("bump"); };
  });

  /* confetti biji kopi dan remah */
  function confetti() {
    if (kurang) return;
    const c = document.createElement("canvas"); c.className = "confetti"; c.width = innerWidth; c.height = innerHeight; body.appendChild(c);
    const ctx = c.getContext("2d"), W = c.width, H = c.height, warna = ["#7A4524", "#4F7F27", "#C9372C", "#F2D9A0", "#B8742F", "#6FA33A"];
    const P = Array.from({length: 150}, () => ({x: W / 2 + (Math.random() - .5) * 120, y: H * .62, vx: (Math.random() - .5) * 15, vy: -Math.random() * 17 - 5, r: 4 + Math.random() * 6, a: Math.random() * 6, va: (Math.random() - .5) * .35, c: warna[Math.random() * warna.length | 0], s: Math.random() < .5}));
    const t0 = performance.now();
    (function f(t) {
      const k = (t - t0) / 3200; ctx.clearRect(0, 0, W, H);
      P.forEach(p => { p.vy += .42; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = Math.max(0, 1 - k * .9); ctx.fillStyle = p.c;
        if (p.s) { ctx.beginPath(); ctx.ellipse(0, 0, p.r * .6, p.r, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r); ctx.stroke(); } else ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
      if (k < 1) requestAnimationFrame(f); else c.remove();
    })(t0);
  }
  window.SIBFX = {confetti};
})();

/* ================= VERSI 4 ================= */
(function () {
  const $ = s => document.querySelector(s), kurang = matchMedia("(prefers-reduced-motion: reduce)").matches, halus = matchMedia("(pointer: fine)").matches;

  /* ---- partikel biji kopi di beranda ---- */
  const cv = $("#partikel");
  if (cv) {
    const ctx = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1), P = []; let W, H, mx = -999, my = -999, hidup = true;
    const ukur = () => { const r = cv.parentElement.getBoundingClientRect(); W = cv.width = r.width * dpr; H = cv.height = r.height * dpr; };
    const buat = () => { P.length = 0; const n = Math.round(Math.min(64, W / dpr / 20)); for (let i = 0; i < n; i++) P.push({x: Math.random() * W, y: Math.random() * H, r: (7 + Math.random() * 15) * dpr, vx: (Math.random() - .5) * .3 * dpr, vy: (Math.random() - .5) * .3 * dpr, a: Math.random() * 6.28, va: (Math.random() - .5) * .012, o: .14 + Math.random() * .26, t: Math.random() < .82 ? 0 : 1}); };
    ukur(); buat();
    addEventListener("resize", () => { ukur(); buat(); });
    const hero = cv.parentElement;
    hero.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) * dpr; my = (e.clientY - r.top) * dpr; }, {passive: true});
    hero.addEventListener("pointerleave", () => { mx = my = -999; });
    new IntersectionObserver(es => hidup = es[0].isIntersecting).observe(hero);
    function gambar() {
      ctx.clearRect(0, 0, W, H);
      P.forEach(p => {
        if (!kurang) {
          const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy), R = 170 * dpr;
          if (d < R) { const f = (1 - d / R) * 1.4 * dpr; p.vx += dx / d * f * .35; p.vy += dy / d * f * .35; p.va += (dx > 0 ? 1 : -1) * .002; }
          p.vx *= .985; p.vy *= .985; p.vx += (Math.random() - .5) * .01 * dpr; p.vy += (Math.random() - .5) * .01 * dpr;
          p.x += p.vx; p.y += p.vy; p.a += p.va;
          if (p.x < -40) p.x = W + 40; if (p.x > W + 40) p.x = -40; if (p.y < -40) p.y = H + 40; if (p.y > H + 40) p.y = -40;
        }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        if (p.t === 0) { ctx.fillStyle = `rgba(122,69,36,${p.o})`; ctx.beginPath(); ctx.ellipse(0, 0, p.r * .62, p.r, 0, 0, 7); ctx.fill(); ctx.strokeStyle = `rgba(59,33,18,${p.o + .1})`; ctx.lineWidth = 1.5 * dpr; ctx.beginPath(); ctx.moveTo(0, -p.r * .9); ctx.quadraticCurveTo(p.r * .35, 0, 0, p.r * .9); ctx.stroke(); }
        else { ctx.fillStyle = `rgba(242,179,61,${p.o + .1})`; ctx.beginPath(); ctx.arc(0, 0, p.r * .32, 0, 7); ctx.fill(); }
        ctx.restore();
      });
    }
    (function loop() { if (hidup) gambar(); if (!kurang) requestAnimationFrame(loop); })();
    if (kurang) gambar();
  }

  /* ---- showcase produk menyamping ---- */
  const hs = $("#hs"), tr = $("#hsTrack");
  if (hs && tr) {
    const mq = matchMedia("(min-width:961px) and (min-height:720px)"); let travel = 0;
    const geser = () => { if (!hs.classList.contains("aktif")) return; const t = hs.getBoundingClientRect().top, p = travel ? Math.max(0, Math.min(1, -t / travel)) : 0; tr.style.transform = `translate3d(${-p * travel}px,0,0)`; $("#hsBar").style.transform = `scaleX(${p})`;
      tr.querySelectorAll(".kartu").forEach(k => { const r = k.getBoundingClientRect(), d = (r.left + r.width / 2 - innerWidth / 2) / innerWidth, a = Math.min(Math.abs(d), .8);
        k.style.setProperty("--sc", (1 - Math.min(Math.abs(d), .7) * .16).toFixed(3)); k.style.setProperty("--rj", (d * -16).toFixed(1) + "deg"); k.style.setProperty("--px", (d * -70).toFixed(0) + "px"); k.style.opacity = (1 - a * .4).toFixed(2); }); };
    const atur = () => {
      if (!mq.matches || kurang) { hs.style.height = ""; hs.classList.remove("aktif"); tr.style.transform = ""; return; }
      hs.classList.add("aktif"); travel = Math.max(0, tr.scrollWidth - innerWidth + 40); hs.style.height = (innerHeight + travel) + "px"; geser();
    };
    addEventListener("scroll", geser, {passive: true}); addEventListener("resize", atur); addEventListener("load", atur); atur();
    tr.addEventListener("scroll", () => { if (hs.classList.contains("aktif")) return; const m = tr.scrollWidth - tr.clientWidth; $("#hsBar").style.transform = `scaleX(${m > 0 ? tr.scrollLeft / m : 0})`; }, {passive: true});
  }

  /* ---- kamera yang menyorot bagian logo ---- */
  const lcs = [...document.querySelectorAll(".lc")];
  if (lcs.length) {
    const li = $("#lensaImg"), ket = $("#lensaKet"), mm = matchMedia("(max-width:960px)"), kolom = $(".lensa-kolom");
    const chips = document.createElement("div"); chips.className = "lc-chips";
    chips.innerHTML = lcs.map((l, i) => `<button type="button" data-i="${i}">${l.dataset.judul}</button>`).join(""); kolom.appendChild(chips);
    let idx = 0, otomatis = true;
    const fokus = el => { idx = lcs.indexOf(el); lcs.forEach(x => x.classList.toggle("aktif", x === el)); chips.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === idx));
      const fx = +el.dataset.fx, fy = +el.dataset.fy, s = +el.dataset.s; li.style.transform = `translate(${(.5 - fx * s) * 100}%,${(.5 - fy * s) * 100}%) scale(${s})`; ket.textContent = el.dataset.judul; };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !mm.matches) fokus(e.target); }), {rootMargin: "-42% 0px -42% 0px"});
    lcs.forEach(l => io.observe(l)); fokus(lcs[0]);
    chips.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; otomatis = false; fokus(lcs[+b.dataset.i]); b.scrollIntoView({inline: "center", block: "nearest", behavior: "smooth"}); });
    let tampilL = false; new IntersectionObserver(es => tampilL = es[0].isIntersecting).observe($(".lensa-grid"));
    setInterval(() => { if (mm.matches && otomatis && tampilL && !kurang) fokus(lcs[(idx + 1) % lcs.length]); }, 4800);
  }

  /* ---- cincin foto 3D ---- */
  const ring = $("#ring"), pusat = $("#ringPusat");
  if (ring && pusat) {
    let ang = 0, vel = kurang ? 0 : .16, tarik = false, hover = false, lx = 0, tampil = true;
    new IntersectionObserver(es => tampil = es[0].isIntersecting).observe(ring);
    ring.addEventListener("pointerdown", e => { if (innerWidth <= 700) return; tarik = true; lx = e.clientX; ring.setPointerCapture(e.pointerId); ring.classList.add("tarik"); });
    ring.addEventListener("pointermove", e => { if (!tarik) return; const dx = e.clientX - lx; lx = e.clientX; ang += dx * .32; vel = dx * .32; });
    ["pointerup", "pointercancel"].forEach(n => ring.addEventListener(n, () => { tarik = false; ring.classList.remove("tarik"); }));
    ring.addEventListener("pointerenter", () => hover = true); ring.addEventListener("pointerleave", () => hover = false);
    (function loop() { if (tampil) { if (!tarik) { ang += vel; vel += ((hover || kurang ? 0 : .16) - vel) * .04; } pusat.style.transform = `rotateY(${ang}deg)`; } requestAnimationFrame(loop); })();
  }

  /* ---- pita miring mengikuti kecepatan scroll ---- */
  if (!kurang) {
    const pitas = [...document.querySelectorAll(".pita")]; let ly = scrollY, sk = 0;
    (function loop() { const v = scrollY - ly; ly = scrollY; sk += (Math.max(-10, Math.min(10, v * .4)) - sk) * .25; pitas.forEach(p => p.style.transform = `skewX(${(-sk).toFixed(2)}deg)`); requestAnimationFrame(loop); })();
  }

  /* ---- huruf hero bereaksi pada kursor ---- */
  const h1 = $(".hero h1");
  if (h1) {
    h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());
    h1.querySelectorAll("span").forEach(s => { s.setAttribute("aria-hidden", "true"); s.innerHTML = [...s.textContent].map(c => `<span class="l">${c}</span>`).join(""); });
    if (halus && !kurang) {
      const L = [...h1.querySelectorAll(".l")]; let t = false, ev;
      const hero = $("#beranda");
      hero.addEventListener("pointermove", e => { ev = e; if (t) return; t = true; requestAnimationFrame(() => { L.forEach(l => { const r = l.getBoundingClientRect(), d = Math.hypot(ev.clientX - (r.left + r.width / 2), ev.clientY - (r.top + r.height / 2)), k = Math.max(0, 1 - d / 190); l.style.translate = `0 ${(-k * 22).toFixed(1)}px`; l.style.scale = (1 + k * .16).toFixed(3); l.style.rotate = ((ev.clientX - (r.left + r.width / 2)) * .02 * k).toFixed(1) + "deg"; }); t = false; }); }, {passive: true});
      hero.addEventListener("pointerleave", () => L.forEach(l => { l.style.translate = "0 0"; l.style.scale = "1"; l.style.rotate = "0deg"; }));
    }
  }
})();
