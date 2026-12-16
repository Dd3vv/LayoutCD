// Matrix Rain Background
const rainCanvas = document.getElementById("matrixRain");
const rCtx = rainCanvas.getContext("2d");
const fontSize = 15;
let columns = 0;
let drops = [];

function resizeRain() {
  rainCanvas.width = window.innerWidth;
  rainCanvas.height = window.innerHeight;
  columns = Math.floor(rainCanvas.width / fontSize);
  drops = Array.from({ length: columns }, () => Math.random() * -40);
}

function drawRain() {
  rCtx.fillStyle = "rgba(4, 6, 11, 0.08)";
  rCtx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);
  rCtx.fillStyle = "#00ff66";
  rCtx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const bit = Math.random() > 0.5 ? "1" : "0";
    rCtx.fillText(bit, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > rainCanvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i] += 0.65;
  }
  requestAnimationFrame(drawRain);
}

window.addEventListener("resize", resizeRain);
resizeRain();
drawRain();

// Interactive Bio-Flora Plant Widget
const fCanvas = document.getElementById("floraCanvas");
const fCtx = fCanvas.getContext("2d");
const floraWidget = document.getElementById("floraWidget");
const floraStage = document.getElementById("floraStage");
const floraMsg = document.getElementById("floraMsg");

let hydration = parseInt(localStorage.getItem("dd3vv_flora_xp")) || 0;
let droplets = [];
let sway = 0;
let swayVel = 0;

function spawnWater() {
  for (let i = 0; i < 6; i++) {
    droplets.push({
      x: 20 + Math.random() * 14,
      y: 4 + Math.random() * 6,
      vy: 1.4 + Math.random() * 1.2,
      life: 1
    });
  }
}

function drawLeaf(x, y, angle, scale, color) {
  fCtx.save();
  fCtx.translate(x, y);
  fCtx.rotate(angle);
  fCtx.scale(scale, scale);
  fCtx.fillStyle = color;
  fCtx.beginPath();
  fCtx.moveTo(0, 0);
  fCtx.quadraticCurveTo(8, -6, 16, 0);
  fCtx.quadraticCurveTo(8, 6, 0, 0);
  fCtx.fill();
  fCtx.restore();
}

function renderFlora() {
  fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);

  swayVel += -sway * 0.12;
  swayVel *= 0.82;
  sway += swayVel;

  // Cyber Pot
  fCtx.fillStyle = "#0d1726";
  fCtx.strokeStyle = "#00f0ff";
  fCtx.lineWidth = 1.5;
  fCtx.beginPath();
  fCtx.moveTo(15, 42);
  fCtx.lineTo(39, 42);
  fCtx.lineTo(35, 55);
  fCtx.lineTo(19, 55);
  fCtx.closePath();
  fCtx.fill();
  fCtx.stroke();

  // Growth stage (0 to 25 clicks max visual)
  const growth = Math.min(hydration, 25);
  const stemH = 5 + growth * 1.15;
  const baseX = 27;
  const baseY = 42;
  const tipX = baseX + sway * 3;
  const tipY = baseY - stemH;

  // Curved Stem
  fCtx.strokeStyle = "#00ff9d";
  fCtx.lineWidth = 2.2;
  fCtx.beginPath();
  fCtx.moveTo(baseX, baseY);
  fCtx.quadraticCurveTo(baseX + sway, baseY - stemH * 0.5, tipX, tipY);
  fCtx.stroke();

  // Progressive Leaves
  if (growth >= 1) drawLeaf(baseX + sway * 0.8, baseY - stemH * 0.35, -0.5 + sway * 0.1, 0.65, "#00ff9d");
  if (growth >= 4) drawLeaf(baseX + sway * 1.2, baseY - stemH * 0.55, 2.6 + sway * 0.1, 0.75, "#00ff9d");
  if (growth >= 9) drawLeaf(baseX + sway * 1.8, baseY - stemH * 0.75, -0.35 + sway * 0.1, 0.85, "#00e68a");
  if (growth >= 15) drawLeaf(baseX + sway * 2.3, baseY - stemH * 0.9, 2.8 + sway * 0.1, 0.8, "#00e68a");

  // Bioluminescent Flower at 20+
  if (growth >= 20) {
    fCtx.fillStyle = "#ff2a85";
    fCtx.shadowColor = "#ff2a85";
    fCtx.shadowBlur = 10;
    fCtx.beginPath();
    fCtx.arc(tipX, tipY - 2, 4.2, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.shadowBlur = 0;
  }

  // Water Droplets
  droplets.forEach((d) => {
    d.y += d.vy;
    d.life -= 0.04;
    fCtx.fillStyle = `rgba(0, 240, 255, ${Math.max(0, d.life)})`;
    fCtx.beginPath();
    fCtx.arc(d.x, d.y, 1.8, 0, Math.PI * 2);
    fCtx.fill();
  });
  droplets = droplets.filter((d) => d.life > 0 && d.y < 43);

  const pct = Math.min(100, Math.round((hydration / 25) * 100));
  floraStage.textContent = pct >= 100 ? "CYBER-BLOOM // MAX" : `BIO-FLORA // ${pct}%`;

  requestAnimationFrame(renderFlora);
}

floraWidget.addEventListener("click", () => {
  hydration++;
  localStorage.setItem("dd3vv_flora_xp", hydration);
  swayVel = (Math.random() > 0.5 ? 1 : -1) * 1.6;
  spawnWater();
  floraMsg.textContent = "HYDRATED +1";
  clearTimeout(window.floraTimer);
  window.floraTimer = setTimeout(() => {
    floraMsg.textContent = "[CLICK TO WATER]";
  }, 850);
});

renderFlora();
