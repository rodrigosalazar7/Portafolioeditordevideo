// Convierte un link (Instagram, TikTok, YouTube, Drive, Vimeo, mp4) en algo que se puede insertar.
function parseVideo(url) {
  if (!url) return null;
  let m;
  if ((m = url.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p)\/([\w-]+)/)))
    return { type: "iframe", src: `https://www.instagram.com/${m[1] === "p" ? "p" : "reel"}/${m[2]}/embed` };
  if ((m = url.match(/tiktok\.com\/.*\/video\/(\d+)/)))
    return { type: "iframe", src: `https://www.tiktok.com/embed/v2/${m[1]}` };
  if ((m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/)))
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`,
      thumb: `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg`,
    };
  if ((m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/)))
    return { type: "iframe", src: `https://drive.google.com/file/d/${m[1]}/preview` };
  if ((m = url.match(/vimeo\.com\/(\d+)/)))
    return { type: "iframe", src: `https://player.vimeo.com/video/${m[1]}?autoplay=1` };
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { type: "video", src: url };
  return { type: "link", src: url };
}

function card(item, i) {
  const v = item.soloLink && item.url ? { type: "link", src: item.url } : parseVideo(item.url);
  const el = document.createElement("article");
  el.className = "card" + (v ? "" : " is-empty");
  el.dataset.cliente = item.cliente || "";

  const meta = `<div class="card-meta"><span class="card-title">${item.titulo || ""}</span>${
    item.cliente ? `<span class="card-client">${item.cliente}</span>` : ""
  }</div>`;

  if (!v) {
    el.innerHTML = `<div class="frame"><div class="placeholder"><span>Próximamente</span></div></div>${meta}`;
    return el;
  }

  // Instagram y TikTok se insertan directo; YouTube/Drive/Vimeo cargan al dar clic (más rápido).
  const direct = (v.type === "iframe" && /instagram|tiktok/.test(v.src)) || v.type === "video";
  if (direct) {
    const media =
      v.type === "video"
        ? `<video src="${v.src}" controls playsinline preload="metadata"></video>`
        : `<iframe src="${v.src}" loading="lazy" allowfullscreen scrolling="no" allow="autoplay; encrypted-media; picture-in-picture"></iframe>`;
    const ig = /instagram/.test(v.src) ? " ig" : "";
    el.innerHTML = `<div class="frame${ig}">${media}</div>${meta}`;
    return el;
  }

  if (v.type === "link") {
    const ig = /instagram/.test(v.src);
    el.innerHTML = `<a class="frame link-card${ig ? " ig-link" : ""}" href="${v.src}" target="_blank" rel="noopener"><span>${ig ? "Ver en Instagram" : "Ver video"} ↗</span></a>${meta}`;
    return el;
  }

  const bg = v.thumb ? `style="background-image:url('${v.thumb}')"` : "";
  el.innerHTML = `<button class="frame poster" ${bg} aria-label="Reproducir ${item.titulo || "video"}"><span class="play"></span></button>${meta}`;
  el.querySelector(".poster").addEventListener("click", (e) => {
    const f = document.createElement("div");
    f.className = "frame";
    f.innerHTML = `<iframe src="${v.src}" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture"></iframe>`;
    e.currentTarget.replaceWith(f);
  });
  return el;
}

function render(list, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid || !Array.isArray(list)) return;
  list.forEach((item, i) => grid.appendChild(card(item, i)));
}

// Reels agrupados por cliente: una fila por cliente
(function () {
  const wrap = document.getElementById("grid-reels");
  const grupos = new Map();
  REELS.forEach((r) => {
    const k = r.cliente || "Otros";
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(r);
  });
  grupos.forEach((items, nombre) => {
    const g = document.createElement("div");
    g.className = "reel-group";
    g.innerHTML = `<div class="reel-group-head"><h3>${nombre}</h3><span>${items.length} ${items.length === 1 ? "video" : "videos"}</span></div>${
      typeof GRUPOS !== "undefined" && GRUPOS[nombre] ? `<p class="reel-group-desc">${GRUPOS[nombre]}</p>` : ""
    }`;
    const row = document.createElement("div");
    row.className = "reel-row";
    items.forEach((it) => row.appendChild(card({ ...it, cliente: "" })));
    g.appendChild(row);
    wrap.appendChild(g);
  });
})();

// Carrusel de reels en la portada: arrastra con el mouse/dedo o usa las flechas
(function () {
  const box = document.getElementById("hero-reel");
  const items = REELS.filter((r) => r.url && !r.soloLink && parseVideo(r.url));
  if (!box || !items.length) return;

  box.innerHTML = `
    <div class="carousel">
      <div class="car-viewport">
        <div class="car-track"></div>
        <div class="car-drag" title="Arrastra para ver otro clip · clic para reproducir"></div>
      </div>
      <div class="car-ui">
        <button class="car-btn" data-dir="-1" aria-label="Clip anterior">‹</button>
        <div class="car-meta"><span class="car-title"></span><span class="card-client car-client"></span></div>
        <button class="car-btn" data-dir="1" aria-label="Clip siguiente">›</button>
      </div>
      <div class="car-dots"></div>
    </div>`;

  const track = box.querySelector(".car-track");
  const drag = box.querySelector(".car-drag");
  const dots = box.querySelector(".car-dots");
  const n = items.length;
  let idx = 0;

  const slides = items.map((it, i) => {
    const s = document.createElement("div");
    s.className = "car-slide";
    s.innerHTML = `<div class="frame${/instagram/.test(it.url) ? " ig" : ""}"></div>`;
    track.appendChild(s);
    const d = document.createElement("button");
    d.className = "car-dot";
    d.setAttribute("aria-label", "Ir al clip " + (i + 1));
    d.addEventListener("click", () => go(i));
    dots.appendChild(d);
    return s;
  });

  // Solo carga el clip actual y sus vecinos (más rápido)
  function ensure(i) {
    const frame = slides[(i + n) % n].querySelector(".frame");
    if (frame.firstChild) return;
    const v = parseVideo(items[(i + n) % n].url);
    frame.innerHTML =
      v.type === "video"
        ? `<video src="${v.src}" controls playsinline preload="metadata"></video>`
        : `<iframe src="${v.src.replace("autoplay=1", "autoplay=0")}" scrolling="no" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture"></iframe>`;
  }

  function go(i) {
    idx = (i + n) % n;
    track.style.transition = "";
    track.style.transform = `translateX(${-idx * 100}%)`;
    [idx - 1, idx, idx + 1].forEach(ensure);
    box.querySelector(".car-title").textContent = items[idx].titulo || "";
    box.querySelector(".car-client").textContent = items[idx].cliente || "";
    dots.querySelectorAll(".car-dot").forEach((d, k) => d.classList.toggle("active", k === idx));
    drag.style.pointerEvents = "";
  }

  box.querySelectorAll(".car-btn").forEach((b) => b.addEventListener("click", () => go(idx + Number(b.dataset.dir))));

  let startX = null, dx = 0;
  drag.addEventListener("pointerdown", (e) => {
    startX = e.clientX; dx = 0;
    drag.setPointerCapture(e.pointerId);
    track.style.transition = "none";
  });
  drag.addEventListener("pointermove", (e) => {
    if (startX === null) return;
    dx = e.clientX - startX;
    track.style.transform = `translateX(calc(${-idx * 100}% + ${dx}px))`;
  });
  const end = () => {
    if (startX === null) return;
    startX = null;
    if (Math.abs(dx) < 6) {
      // Fue un clic: deja pasar los clics al video para reproducirlo
      go(idx);
      drag.style.pointerEvents = "none";
    } else if (dx < -50) go(idx + 1);
    else if (dx > 50) go(idx - 1);
    else go(idx);
  };
  drag.addEventListener("pointerup", end);
  drag.addEventListener("pointercancel", end);

  go(0);
})();
render(YOUTUBE, "grid-youtube");
render(GAMEPLAYS, "grid-gameplays");



// Timecode del hero
(function () {
  const tc = document.getElementById("tc");
  if (!tc || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start = performance.now();
  const pad = (n) => String(n).padStart(2, "0");
  (function tick(now) {
    const ms = now - start;
    const f = Math.floor((ms % 1000) / (1000 / 30));
    const s = Math.floor(ms / 1000);
    tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
    requestAnimationFrame(tick);
  })(start);
})();

document.getElementById("year").textContent = new Date().getFullYear();

// Botón de modo claro / oscuro
document.getElementById("theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("tema", next); } catch (e) {}
});

// Reels de Instagram: el reproductor se carga a 400px y se escala para que el video llene la tarjeta.
// A 400px de ancho, Instagram pone una barra de ~54px arriba y el video 9:16 centrado (281px de ancho).
(function () {
  const IG_W = 400, HEADER = 54, VIDEO_W = 500 * 9 / 16, VIDEO_X = (IG_W - VIDEO_W) / 2;
  const fit = (frame) => {
    const ifr = frame.querySelector("iframe");
    if (!ifr) return;
    const s = frame.clientWidth / VIDEO_W;
    ifr.style.transform = `translate(${-VIDEO_X * s}px, ${-HEADER * s}px) scale(${s})`;
  };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target)));
  document.querySelectorAll(".reel-row .frame.ig").forEach((f) => { fit(f); ro.observe(f); });
})();
