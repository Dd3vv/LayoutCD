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

let audioCtx = null;

function play8BitLaser() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // 1. Classic 8-bit square wave laser pitch sweep ("PEW!")
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(1150, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.15);

    const hitOsc = audioCtx.createOscillator();
    const hitGain = audioCtx.createGain();
    hitOsc.type = "sawtooth";
    hitOsc.frequency.setValueAtTime(190, now + 0.04);
    hitOsc.frequency.exponentialRampToValueAtTime(55, now + 0.16);

    hitGain.gain.setValueAtTime(0.08, now + 0.04);
    hitGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    hitOsc.connect(hitGain);
    hitGain.connect(audioCtx.destination);
    hitOsc.start(now + 0.04);
    hitOsc.stop(now + 0.16);
  } catch (e) {
  }
}

const ufoCanvas = document.getElementById("ufoCanvas");
const uCtx = ufoCanvas.getContext("2d");
const ufoWidget = document.getElementById("ufoWidget");
const bobCountEl = document.getElementById("bobCount");

function getTodayKey() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}-${String(now.getUTCDate()).padStart(2, "0")}`;
}

const NAMESPACE = "dd3vv-cyber-vault-bob";
let currentDayKey = getTodayKey();
let shotCount = parseInt(localStorage.getItem("bob_shots_" + currentDayKey)) || 0;
bobCountEl.textContent = shotCount.toLocaleString();

async function syncBobCounter(increment = false) {
  const dayKey = getTodayKey();
  if (dayKey !== currentDayKey) {
    currentDayKey = dayKey;
    shotCount = 0;
  }

  const endpoint = increment
    ? `https://counterapi.dev{NAMESPACE}/${dayKey}/up`
    : `https://counterapi.dev{NAMESPACE}/${dayKey}`;

  try {
    const res = await fetch(endpoint);
    if (res.ok) {
      const data = await res.json();
      if (typeof data.count === "number") {
        shotCount = Math.max(shotCount, data.count);
        localStorage.setItem("bob_shots_" + dayKey, shotCount);
        bobCountEl.textContent = shotCount.toLocaleString();
      }
    }
  } catch (err) {
    localStorage.setItem("bob_shots_" + dayKey, shotCount);
    bobCountEl.textContent = shotCount.toLocaleString();
  }
}

syncBobCounter(false);

const P = 2;
let tick = 0;
let laserTimer = 0;
let hitTimer = 0;
let laserTargetX = 19;
let sparks = [];

function px(x, y, w, h, color) {
  uCtx.fillStyle = color;
  uCtx.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P);
}

function triggerLaser() {
  laserTimer = 10;
  hitTimer = 14;
  laserTargetX = 15 + Math.floor(Math.random() * 9);

  for (let i = 0; i < 12; i++) {
    sparks.push({
      x: laserTargetX,
      y: 16,
      vx: (Math.random() - 0.5) * 2.4,
      vy: (Math.random() - 0.8) * 2.2,
      life: 12 + Math.floor(Math.random() * 8)
    });
  }
}

function drawBobUFO() {
  uCtx.clearRect(0, 0, ufoCanvas.width, ufoCanvas.height);
  tick++;

  const hoverY = Math.round(Math.sin(tick * 0.08) * 1.5);
  const shakeX = hitTimer > 0 ? (hitTimer % 2 === 0 ? -2 : 2) : 0;
  const shakeY = hitTimer > 0 ? -1 : 0;

  const ox = 11 + shakeX;
  const oy = 6 + hoverY + shakeY;

  px(ox + 5, oy + 0, 6, 1, "rgba(0, 240, 255, 0.55)");
  px(ox + 3, oy + 1, 10, 1, "rgba(0, 240, 255, 0.35)");
  px(ox + 2, oy + 2, 12, 5, "rgba(0, 240, 255, 0.22)");
  px(ox + 4, oy + 2, 2, 1, "#ffffff");
  px(ox + 3, oy + 3, 1, 2, "#ffffff");

  const bobJump = hitTimer > 0 ? -1 : 0;
  px(ox + 7, oy + 1 + bobJump, 1, 1, "#00ff9d");
  px(ox + 6, oy + 2 + bobJump, 4, 3, "#00ff9d");

  if (hitTimer > 0) {
    px(ox + 6, oy + 3 + bobJump, 1, 1, "#ff2a55");
    px(ox + 9, oy + 3 + bobJump, 1, 1, "#ff2a55");
  } else {
    px(ox + 6, oy + 3 + bobJump, 1, 1, "#04060b");
    px(ox + 9, oy + 3 + bobJump, 1, 1, "#04060b");
  }

  px(ox + 6, oy + 5 + bobJump, 4, 2, "#00cc7a");

  if (hitTimer > 0) {
    px(ox + 5, oy + 3 + bobJump, 1, 2, "#00ff9d");
    px(ox + 10, oy + 3 + bobJump, 1, 2, "#00ff9d");
  } else {
    const wave = Math.floor(tick / 15) % 2;
    px(ox + 5, oy + 5 - wave, 1, 1, "#00ff9d");
    px(ox + 10, oy + 5, 1, 1, "#00ff9d");
  }

  const hullMain = hitTimer > 0 ? "#ff6b8b" : "#94a3b8";
  const hullDark = hitTimer > 0 ? "#b81d3a" : "#475569";

  px(ox + 2, oy + 7, 12, 1, "#cbd5e1");
  px(ox + 0, oy + 8, 16, 2, hullMain);
  px(ox + 2, oy + 10, 12, 1, hullDark);
  px(ox + 5, oy + 11, 6, 1, "#1e293b");

  const lightPhase = Math.floor(tick / 10) % 3;
  px(ox + 3, oy + 9, 1, 1, lightPhase === 0 ? "#00ff9d" : "#00f0ff");
  px(ox + 7, oy + 9, 2, 1, lightPhase === 1 ? "#ff2a85" : "#00ff9d");
  px(ox + 12, oy + 9, 1, 1, lightPhase === 2 ? "#00ff9d" : "#00f0ff");

  if (laserTimer > 0) {
    const startX = 19;
    const startY = 31;
    const endX = laserTargetX;
    const endY = oy + 10;
    const steps = startY - endY;

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const lx = Math.round(startX + (endX - startX) * t);
      const ly = startY - s;
      px(lx - 1, ly, 3, 1, "rgba(255, 0, 51, 0.45)");
      px(lx, ly, 1, 1, laserTimer > 5 ? "#ffffff" : "#ff1a40");
    }

    px(endX - 2, endY - 1, 5, 3, "rgba(255, 42, 85, 0.7)");
    px(endX - 1, endY, 3, 1, "#ffffff");
    laserTimer--;
  }

  sparks.forEach((sp) => {
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.15;
    sp.life--;
    px(sp.x, sp.y, 1, 1, sp.life % 2 === 0 ? "#ff1a40" : "#ffaa00");
  });
  sparks = sparks.filter((sp) => sp.life > 0);

  if (hitTimer > 0) hitTimer--;

  requestAnimationFrame(drawBobUFO);
}

ufoWidget.addEventListener("click", () => {
  shotCount++;
  bobCountEl.textContent = shotCount.toLocaleString();
  play8BitLaser();
  triggerLaser();
  syncBobCounter(true);
});

drawBobUFO();
