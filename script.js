/* =========================
   ELEMENTS
========================= */

const sky = document.getElementById("sky");
const card = document.getElementById("card");
const openBtn = document.getElementById("openBtn");
const errorMsg = document.getElementById("errorMsg");
const sound = document.getElementById("sound");

/* =========================
   FLOCON DESSIN (SVG UNIQUE)
========================= */

const snowflakeSVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g
    stroke="currentColor"
    stroke-width="4"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  >
    <line x1="50" y1="8" x2="50" y2="92" />
    <line x1="8" y1="50" x2="92" y2="50" />
    <line x1="18" y1="18" x2="82" y2="82" />
    <line x1="18" y1="82" x2="82" y2="18" />

    <line x1="50" y1="20" x2="44" y2="26" />
    <line x1="50" y1="20" x2="56" y2="26" />
    <line x1="50" y1="80" x2="44" y2="74" />
    <line x1="50" y1="80" x2="56" y2="74" />
    <line x1="20" y1="50" x2="26" y2="44" />
    <line x1="20" y1="50" x2="26" y2="56" />
    <line x1="80" y1="50" x2="74" y2="44" />
    <line x1="80" y1="50" x2="74" y2="56" />
  </g>
</svg>
`;

/* =========================
   FLOCONS ANIMATION
========================= */

function spawnSnowflake() {
  const el = document.createElement("div");
  el.className = "floating snowflake";

  const depth = Math.floor(Math.random() * 3) + 1;
  el.classList.add(`depth-${depth}`);

  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 14 + Math.random() * 36 + "px";
  el.style.animationDuration = 12 + Math.random() * 10 + "s";

  el.innerHTML = snowflakeSVG;
  sky.appendChild(el);

  setTimeout(() => el.remove(), 30000);
}

setInterval(spawnSnowflake, 320);

/* =========================
   LOGIQUE OUVERTURE 21H
========================= */

function canOpen() {
  const now = new Date();
  return now.getHours() >= 21;
}

openBtn.addEventListener("click", () => {
  if (!canOpen()) {
    errorMsg.textContent =
      "⏳ Le cadeau pourra être ouvert à partir de 21h.";
    return;
  }

  errorMsg.textContent = "";
  card.classList.add("open");

  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }
});
