// ============================================================
// CONFIGURACIÓN FÁCIL — Edita aquí tu playlist, videos y fecha
// ============================================================
const CONFIG = {
  // 1) Link de tu playlist de Spotify
  SPOTIFY_PLAYLIST_URL: "https://open.spotify.com/playlist/5ZYasn4ByJZOZ2QOC5FHos?si=L9bhJTiEQg6N8t75AGk3Yw&utm_source=copy-link&pi=VMtGNsZaQa-YC&sci=spotify%3Acard-config%3A3XInwSzgKTKa8hdh1rBLr7",

  // 2) Fecha de la boda (Año-Mes-Día)
  WEDDING_DATE: "2027-04-17T00:00:00",

  // 3) Tus videos
  VIDEOS: [
    { title: "Momento especial I", src: "assets/videos/video_01.mp4", note: "" },
    { title: "Momento especial II", src: "assets/videos/video_02.mp4", note: "" },
    { title: "Momento especial III", src: "assets/videos/video_03.mp4", note: "" },
    { title: "Momento especial IV", src: "assets/videos/video_04.mp4", note: "" },
    { title: "Este sí — Nuestro video", src: "assets/videos/video_05.mp4", note: "" }
  ],

  // 4) Detrás de cámaras / Problemas guardando el secreto (agrega aquí nuevas capturas cuando pasen!)
  BACKSTAGE: [
    {
      badge: "Alerta Roja 🚨",
      date: "Capítulo 1",
      title: "Cuando le escribí a Giss por ayuda",
      note: "Todo iba bajo control hasta que Giss no sabía con quién hablaba... y luego ató cabos.",
      img: "assets/detras/giss_02.jpg"
    },
    {
      badge: "Peligro de spoiler 😅",
      date: "Capítulo 2",
      title: "«La Génesis ya sospecha»",
      note: "Giss le escribió a Génesis y casi se nos cae el teatro antes de tiempo.",
      img: "assets/detras/sospecha_01.png"
    }
  ]
};

const FRASES = [
  "Mi lugar favorito siempre eres tú",
  "Contigo todo tiene más magia",
  "Nuestro amor, mi mejor historia",
  "Cada día te elijo otra vez",
  "Eres mi hoy y todos mis mañanas",
  "Juntos somos invencibles",
  "Tu sonrisa es mi paz",
  "Aquí empezó mi para siempre",
  "Contigo hasta el fin del mundo",
  "Eres mi sueño hecho realidad",
  "Un viaje llamado nosotros",
  "Amar es poco para lo que siento",
  "Tu mano en la mía, hogar",
  "Mi corazón late a tu ritmo",
  "Mil vidas más contigo",
  "Eres lo mejor que me pasó",
  "Cada momento contigo es oro",
  "Mi persona favorita en el mundo",
  "Contigo aprendí lo que es amar",
  "Nuestra aventura apenas comienza",
  "Me haces inmensamente feliz",
  "Eres mi calma y mi alegría",
  "Por siempre tú y yo",
  "Gracias por existir en mi vida",
  "Eres mi casualidad más bonita",
  "A tu lado todo es perfecto",
  "Tu abrazo es mi lugar seguro",
  "Juntos escribimos nuestro destino",
  "Eres luz en todos mis días",
  "Te amo más de lo que imaginas",
  "Contigo el tiempo se detiene",
  "Mi cielo cabe en tu mirada",
  "Siempre serás mi mejor decisión",
  "Lo nuestro es para toda la vida",
  "Eres el amor de mi vida",
  "Cada foto guarda un te amo",
  "Sonriendo contigo siempre es fácil",
  "Mi corazón es todo tuyo",
  "Contigo quiero envejecer",
  "Eres mi principio y mi fin",
  "Nuestros recuerdos, mi mayor tesoro",
  "Juntos brillamos más fuerte",
  "Tu amor me hace mejor cada día",
  "No cambiaría nada de nosotros",
  "Eres mi respuesta a todo",
  "Donde estés tú, ahí es mi hogar",
  "Por mil aventuras más juntos",
  "Me completas de la mejor forma",
  "Eres mi presente y mi futuro",
  "Tu risa es mi melodía favorita",
  "Caminando de tu mano siempre",
  "Contigo hasta las estrellas",
  "Eres mi mayor bendición",
  "Te elegiría en todas mis vidas",
  "Nuestro amor no tiene límites",
  "Eres la razón de mi sonrisa",
  "Un amor bonito, real y nuestro",
  "Contigo todo vale la pena",
  "Eres mi paz en medio del mundo",
  "Lo mejor está por venir juntos",
  "Gracias por tantos momentos mágicos",
  "Eres mi todo, hoy y siempre",
  "En tus ojos encontré mi hogar",
  "Cada instante contigo es eterno",
  "Mi alma reconoce a la tuya",
  "Siempre tú, siempre nosotros",
  "El mejor capítulo de mi vida",
  "Te amo hoy, mañana y siempre",
  "Prometo cuidarte toda la vida",
  "¿Quieres casarte conmigo?"
];

const LANDSCAPE_SET = new Set([17, 18, 20, 21, 24, 26, 40, 43, 48, 51, 54, 61]);

const PHOTOS = FRASES.map((frase, i) => ({
  src: `assets/fotos/img_${String(i + 1).padStart(2, "0")}.jpg`,
  caption: frase,
  landscape: LANDSCAPE_SET.has(i + 1)
}));

// Renderizar guirnaldas y fotos
const garlandContainer = document.getElementById("garland-container");
const toggleAllBtn = document.getElementById("toggle-all-btn");
let showAll = false;
const INITIAL_COUNT = 15; // 3 tiras iniciales de 5 fotos, ampliable a las 70

function renderGarlands() {
  garlandContainer.innerHTML = "";
  const list = showAll ? PHOTOS : PHOTOS.slice(0, INITIAL_COUNT);
  const perRow = 5;

  for (let start = 0; start < list.length; start += perRow) {
    const chunk = list.slice(start, start + perRow);
    const row = document.createElement("div");
    row.className = "garland-row";

    // Cable curvo SVG
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "garland-wire");
    svg.setAttribute("viewBox", "0 0 1000 58");
    svg.setAttribute("preserveAspectRatio", "none");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M 0 12 Q 250 42 500 20 T 1000 12");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#2c2523");
    path.setAttribute("stroke-width", "3");
    svg.appendChild(path);
    row.appendChild(svg);

    // Focos de guirnalda
    const bulbsStrip = document.createElement("div");
    bulbsStrip.className = "bulbs-strip";
    for (let b = 0; b < 11; b++) {
      const wrap = document.createElement("div");
      wrap.className = "bulb-wrap";
      const cap = document.createElement("div");
      cap.className = "bulb-cap";
      const bulb = document.createElement("div");
      bulb.className = "bulb";
      bulb.style.setProperty("--twinkle-dur", `${(2.4 + (b % 4) * 0.6).toFixed(1)}s`);
      bulb.style.setProperty("--twinkle-delay", `${((b * 0.35) % 2).toFixed(2)}s`);
      wrap.appendChild(cap);
      wrap.appendChild(bulb);
      bulbsStrip.appendChild(wrap);
    }
    row.appendChild(bulbsStrip);

    // Tira de fotos Instax Mini colgantes
    const strip = document.createElement("div");
    strip.className = "photos-strip";
    const tilts = [-3.2, 2.1, -1.6, 3.0, -2.2];
    const drops = [6, 14, 4, 12, 8];

    chunk.forEach((photo, idx) => {
      const globalIndex = start + idx;
      const card = document.createElement("article");
      card.className = photo.landscape ? "polaroid is-landscape" : "polaroid";
      card.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);
      card.style.setProperty("--drop", `${drops[idx % drops.length]}px`);
      card.setAttribute("tabindex", "0");

      card.innerHTML = `
        <div class="polaroid-img-wrap">
          <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
        </div>
        <p class="polaroid-caption">${photo.caption}</p>
      `;

      card.addEventListener("click", () => openLightbox(globalIndex));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(globalIndex);
        }
      });

      strip.appendChild(card);
    });

    row.appendChild(strip);
    garlandContainer.appendChild(row);
  }

  toggleAllBtn.textContent = showAll
    ? "Ver solo las primeras 15 fotos"
    : `Mostrar las ${PHOTOS.length} fotos en la guirnalda`;
}

toggleAllBtn.addEventListener("click", () => {
  showAll = !showAll;
  renderGarlands();
});

renderGarlands();

// Spotify embed + botón + QR
function renderSpotify() {
  const container = document.getElementById("spotify-container");
  const url = CONFIG.SPOTIFY_PLAYLIST_URL.trim();
  if (url && url.includes("spotify.com/")) {
    const cleanUrl = url.split("?")[0];
    const embedUrl = cleanUrl.replace("open.spotify.com/", "open.spotify.com/embed/");
    container.innerHTML = `
      <div class="spotify-layout">
        <div class="spotify-player">
          <iframe style="border-radius:12px" src="${embedUrl}?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0"
            allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
          <div class="spotify-actions">
            <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-warm">Abrir playlist en Spotify ↗</a>
          </div>
        </div>
        <div class="spotify-qr-box">
          <img src="assets/qr_spotify.png" alt="Código QR de nuestra playlist en Spotify" />
          <span>Escanea para abrir en tu celular</span>
        </div>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="spotify-placeholder">
        <div class="icon">🎵</div>
        <h3>Espacio reservado para nuestra playlist</h3>
        <p>Cuando tengas el enlace de Spotify, pégalo en <code>SPOTIFY_PLAYLIST_URL</code> dentro de <code>app.js</code> y aparecerá el reproductor aquí mismo.</p>
      </div>
    `;
  }
}
renderSpotify();

// Videos
function renderVideos() {
  const grid = document.getElementById("videos-grid");
  grid.innerHTML = "";
  CONFIG.VIDEOS.forEach((v) => {
    const card = document.createElement("div");
    card.className = "glass-card video-card";
    if (v.src) {
      card.innerHTML = `
        <video controls preload="metadata" src="${v.src}"></video>
        <h3 class="video-title">${v.title}</h3>
      `;
    } else {
      card.innerHTML = `
        <div class="video-placeholder">
          <span>🎬</span>
          <strong>${v.note}</strong>
        </div>
        <h3 class="video-title">${v.title}</h3>
      `;
    }
    grid.appendChild(card);
  });
}
renderVideos();

// Detrás de cámaras / Diario secreto
function renderBackstage() {
  const container = document.getElementById("backstage-timeline");
  if (!container) return;
  container.innerHTML = "";
  CONFIG.BACKSTAGE.forEach((item) => {
    const card = document.createElement("article");
    card.className = "glass-card backstage-card";
    card.innerHTML = `
      <div class="backstage-meta">
        <span class="backstage-badge">${item.badge}</span>
        <span class="backstage-date">${item.date}</span>
      </div>
      <h3 class="backstage-title">${item.title}</h3>
      <p class="backstage-note">${item.note}</p>
      ${item.img ? `<div class="backstage-shot"><img src="${item.img}" alt="${item.title}" loading="lazy" /></div>` : ""}
    `;
    const shot = card.querySelector(".backstage-shot");
    if (shot) {
      shot.addEventListener("click", () => {
        lbImg.src = item.img;
        lbCaption.textContent = item.title;
        lbCounter.textContent = item.badge;
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
      });
    }
    container.appendChild(card);
  });
}
renderBackstage();

// El Gran Día — Galería de 146 fotos de la Pedida de Mano
const PEDIDA_PHOTOS = Array.from({ length: 146 }, (_, i) => ({
  src: `assets/pedida/pedida_${String(i + 1).padStart(3, "0")}.jpg`,
  caption: `Nuestra Pedida de Mano · Recuerdo #${i + 1}`
}));

const pedidaGrid = document.getElementById("pedida-grid");
const togglePedidaBtn = document.getElementById("toggle-pedida-btn");
let showAllPedida = false;
const INITIAL_PEDIDA = 12;

function renderPedidaGallery() {
  if (!pedidaGrid) return;
  pedidaGrid.innerHTML = "";
  const list = showAllPedida ? PEDIDA_PHOTOS : PEDIDA_PHOTOS.slice(0, INITIAL_PEDIDA);

  list.forEach((photo, idx) => {
    const item = document.createElement("div");
    item.className = "pedida-item";
    item.setAttribute("tabindex", "0");
    item.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" loading="lazy" />`;
    item.addEventListener("click", () => openLightbox(idx, PEDIDA_PHOTOS));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx, PEDIDA_PHOTOS);
      }
    });
    pedidaGrid.appendChild(item);
  });

  if (togglePedidaBtn) {
    togglePedidaBtn.textContent = showAllPedida
      ? "Mostrar solo las primeras 12 fotos"
      : `Ver todas las fotos de la pedida (${PEDIDA_PHOTOS.length})`;
  }
}

if (togglePedidaBtn) {
  togglePedidaBtn.addEventListener("click", () => {
    showAllPedida = !showAllPedida;
    renderPedidaGallery();
  });
}
renderPedidaGallery();

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");
const lbCounter = document.getElementById("lb-counter");
let activeLightboxList = PHOTOS;
let currentLbIndex = 0;

function openLightbox(index, list = PHOTOS) {
  activeLightboxList = list;
  currentLbIndex = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function updateLightbox() {
  const p = activeLightboxList[currentLbIndex];
  lbImg.src = p.src;
  lbCaption.textContent = p.caption;
  lbCounter.textContent = `${currentLbIndex + 1} / ${activeLightboxList.length}`;
}

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => {
  currentLbIndex = (currentLbIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
  updateLightbox();
});
document.getElementById("lb-next").addEventListener("click", () => {
  currentLbIndex = (currentLbIndex + 1) % activeLightboxList.length;
  updateLightbox();
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") document.getElementById("lb-prev").click();
  if (e.key === "ArrowRight") document.getElementById("lb-next").click();
});

// Cuenta regresiva al 17 de Abril
function updateCountdown() {
  const target = new Date(CONFIG.WEDDING_DATE).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = days;
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Botón "¡Sí, para siempre!" + destellos dorados
const yesBtn = document.getElementById("yes-btn");
const yesMsg = document.getElementById("yes-message");
yesBtn.addEventListener("click", () => {
  yesMsg.hidden = false;
  burstGoldParticles();
});

// Fondo de luciérnagas cálidas + ráfaga dorada
const canvas = document.getElementById("fireflies-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 42; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 0.25,
    vy: -0.15 - Math.random() * 0.25,
    alpha: 0.2 + Math.random() * 0.6,
    burst: false
  });
}

function burstGoldParticles() {
  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4.5;
    particles.push({
      x: canvas.width / 2,
      y: canvas.height * 0.7,
      r: 1.8 + Math.random() * 2.8,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      alpha: 1,
      burst: true
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => !p.burst || p.alpha > 0.02);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.burst) {
      p.vy += 0.05;
      p.alpha *= 0.975;
    } else {
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 212, 133, ${p.alpha})`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "rgba(255, 200, 100, 0.8)";
    ctx.fill();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();
