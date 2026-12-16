// ==========================================
// 1. MATRIX RAIN BACKGROUND
// ==========================================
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

// ==========================================
// 2. RETRO 8-BIT LASER & MEGA-EXPLOSION AUDIO
// ==========================================
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function play8BitLaser(isMega = false) {
  try {
    initAudio();
    const now = audioCtx.currentTime;

    if (!isMega) {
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
    } else {
      const beam = audioCtx.createOscillator();
      const beamGain = audioCtx.createGain();
      beam.type = "sawtooth";
      beam.frequency.setValueAtTime(920, now);
      beam.frequency.exponentialRampToValueAtTime(65, now + 0.35);

      beamGain.gain.setValueAtTime(0.18, now);
      beamGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      beam.connect(beamGain);
      beamGain.connect(audioCtx.destination);
      beam.start(now);
      beam.stop(now + 0.36);

      setTimeout(() => {
        try {
          const boomNow = audioCtx.currentTime;
          const sub = audioCtx.createOscillator();
          const subGain = audioCtx.createGain();
          sub.type = "square";
          sub.frequency.setValueAtTime(130, boomNow);
          sub.frequency.exponentialRampToValueAtTime(28, boomNow + 0.45);

          subGain.gain.setValueAtTime(0.22, boomNow);
          subGain.gain.exponentialRampToValueAtTime(0.001, boomNow + 0.46);

          sub.connect(subGain);
          subGain.connect(audioCtx.destination);
          sub.start(boomNow);
          sub.stop(boomNow + 0.46);
        } catch (e) {}
      }, 280);
    }
  } catch (e) {}
}

// ==========================================
// 3. DAILY COUNTER & 4-SECOND FADE TIMER
// ==========================================
const ufoCanvas = document.getElementById("ufoCanvas");
const uCtx = ufoCanvas.getContext("2d");
const ufoWidget = document.getElementById("ufoWidget");
const ufoCounterText = document.getElementById("ufoCounterText");
const bobCountEl = document.getElementById("bobCount");

function getTodayKey() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}-${String(now.getUTCDate()).padStart(2, "0")}`;
}

const NAMESPACE = "dd3vv-cyber-vault-bob";
let currentDayKey = getTodayKey();
let shotCount = parseInt(localStorage.getItem("bob_shots_" + currentDayKey)) || 0;
bobCountEl.textContent = shotCount.toLocaleString();

let hideCounterTimeout = null;
function showCounterTemporarily() {
  ufoCounterText.classList.add("visible");
  clearTimeout(hideCounterTimeout);
  hideCounterTimeout = setTimeout(() => {
    ufoCounterText.classList.remove("visible");
  }, 4000);
}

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
// ==========================================
// 4. PIXELATED ALIEN UFO ("BOB") & BOSS CRASH
// ==========================================
const P = 2;
let tick = 0;
let laserTimer = 0;
let isMegaLaser = false;
let hitTimer = 0;
let laserTargetX = 21;
let sparks = [];

let ufoState = "hover";
let stateTimer = 0;
let ufoOffsetY = 0;
let ufoTilt = 0;
let explosionParticles = [];

function px(x, y, w, h, color) {
  uCtx.fillStyle = color;
  uCtx.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P);
}

function spawnExplosion(cx, cy) {
  const colors = ["#ff1a40", "#ff7700", "#ffdd00", "#ffffff", "#00ff9d"];
  for (let i = 0; i < 34; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.6 + Math.random() * 2.5;
    explosionParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      size: Math.random() > 0.6 ? 2 : 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 24 + Math.floor(Math.random() * 16)
    });
  }
}

function triggerLaser(isMega) {
  isMegaLaser = isMega;
  laserTimer = isMega ? 18 : 10;
  hitTimer = isMega ? 24 : 14;
  laserTargetX = isMega ? 21 : 17 + Math.floor(Math.random() * 9);

  if (isMega) {
    ufoWidget.classList.add("mega-flash");
    setTimeout(() => ufoWidget.classList.remove("mega-flash"), 450);
    ufoState = "crashing";
    stateTimer = 0;
    ufoOffsetY = 0;
  }

  const sparkCount = isMega ? 26 : 12;
  for (let i = 0; i < sparkCount; i++) {
    sparks.push({
      x: laserTargetX + (isMega ? (Math.random() - 0.5) * 6 : 0),
      y: 16,
      vx: (Math.random() - 0.5) * (isMega ? 3.6 : 2.4),
      vy: (Math.random() - 0.8) * (isMega ? 3.2 : 2.2),
      life: 12 + Math.floor(Math.random() * 10)
    });
  }
}

function drawBobUFO() {
  uCtx.clearRect(0, 0, ufoCanvas.width, ufoCanvas.height);
  tick++;

  if (ufoState === "crashing") {
    stateTimer++;
    ufoOffsetY += 0.95;
    ufoTilt = Math.round(Math.sin(stateTimer * 0.5) * 3);

    if (stateTimer % 2 === 0) {
      sparks.push({
        x: 21 + ufoTilt,
        y: 10 + ufoOffsetY,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -0.6,
        life: 14
      });
    }

    if (ufoOffsetY >= 18) {
      ufoState = "exploded";
      stateTimer = 0;
      spawnExplosion(21, 28);
    }
  } else if (ufoState === "exploded") {
    stateTimer++;
    if (stateTimer >= 48) {
      ufoState = "rising";
      stateTimer = 0;
      ufoOffsetY = 24;
      ufoTilt = 0;
    }
  } else if (ufoState === "rising") {
    ufoOffsetY -= 0.65;
    if (ufoOffsetY <= 0) {
      ufoOffsetY = 0;
      ufoState = "hover";
    }
  }

  if (ufoState !== "exploded") {
    const hoverY = ufoState === "hover" ? Math.round(Math.sin(tick * 0.08) * 1.5) : 0;
    const shakeX = hitTimer > 0 ? (hitTimer % 2 === 0 ? -2 : 2) : 0;
    const shakeY = hitTimer > 0 ? -1 : 0;

    const ox = 13 + shakeX + ufoTilt;
    const oy = 6 + hoverY + shakeY + Math.round(ufoOffsetY);

    // Glass Dome
    px(ox + 5, oy + 0, 6, 1, "rgba(0, 240, 255, 0.55)");
    px(ox + 3, oy + 1, 10, 1, "rgba(0, 240, 255, 0.35)");
    px(ox + 2, oy + 2, 12, 5, "rgba(0, 240, 255, 0.22)");
    px(ox + 4, oy + 2, 2, 1, "#ffffff");
    px(ox + 3, oy + 3, 1, 2, "#ffffff");

    // Little Alien Bob
    const bobJump = hitTimer > 0 || ufoState === "crashing" ? -1 : 0;
    px(ox + 7, oy + 1 + bobJump, 1, 1, "#00ff9d");
    px(ox + 6, oy + 2 + bobJump, 4, 3, "#00ff9d");

    if (hitTimer > 0 || ufoState === "crashing") {
      px(ox + 6, oy + 3 + bobJump, 1, 1, "#ff2a55");
      px(ox + 9, oy + 3 + bobJump, 1, 1, "#ff2a55");
    } else {
      px(ox + 6, oy + 3 + bobJump, 1, 1, "#04060b");
      px(ox + 9, oy + 3 + bobJump, 1, 1, "#04060b");
    }

    px(ox + 6, oy + 5 + bobJump, 4, 2, "#00cc7a");

    if (hitTimer > 0 || ufoState === "crashing") {
      px(ox + 5, oy + 3 + bobJump, 1, 2, "#00ff9d");
      px(ox + 10, oy + 3 + bobJump, 1, 2, "#00ff9d");
    } else {
      const wave = Math.floor(tick / 15) % 2;
      px(ox + 5, oy + 5 - wave, 1, 1, "#00ff9d");
      px(ox + 10, oy + 5, 1, 1, "#00ff9d");
    }

    // UFO Saucer Hull
    const hullMain = hitTimer > 0 ? "#ff6b8b" : "#94a3b8";
    const hullDark = hitTimer > 0 ? "#b81d3a" : "#475569";

    px(ox + 2, oy + 7, 12, 1, "#cbd5e1");
    px(ox + 0, oy + 8, 16, 2, hullMain);
    px(ox + 2, oy + 10, 12, 1, hullDark);
    px(ox + 5, oy + 11, 6, 1, "#1e293b");

    // Thruster flame when flying back up
    if (ufoState === "rising") {
      px(ox + 6, oy + 12, 4, 2, tick % 2 === 0 ? "#00f0ff" : "#00ff9d");
      px(ox + 7, oy + 14, 2, 2, "#ffffff");
    }

    const lightPhase = Math.floor(tick / 10) % 3;
    px(ox + 3, oy + 9, 1, 1, lightPhase === 0 ? "#00ff9d" : "#00f0ff");
    px(ox + 7, oy + 9, 2, 1, lightPhase === 1 ? "#ff2a85" : "#00ff9d");
    px(ox + 12, oy + 9, 1, 1, lightPhase === 2 ? "#00ff9d" : "#00f0ff");
  }

  // Pixelated Red Laser Beam
  if (laserTimer > 0) {
    const startX = 21;
    const startY = 33;
    const endX = laserTargetX;
    const endY = Math.min(28, 16 + Math.round(ufoOffsetY));
    const steps = Math.max(1, startY - endY);

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const lx = Math.round(startX + (endX - startX) * t);
      const ly = startY - s;

      if (isMegaLaser) {
        px(lx - 4, ly, 9, 1, "rgba(255, 0, 51, 0.35)");
        px(lx - 2, ly, 5, 1, "#ff1a40");
        px(lx - 1, ly, 3, 1, "#ffffff");
      } else {
        px(lx - 1, ly, 3, 1, "rgba(255, 0, 51, 0.45)");
        px(lx, ly, 1, 1, laserTimer > 5 ? "#ffffff" : "#ff1a40");
      }
    }

    if (isMegaLaser) {
      px(endX - 5, endY - 3, 11, 6, "rgba(255, 42, 85, 0.75)");
      px(endX - 3, endY - 2, 7, 4, "#ffaa00");
      px(endX - 2, endY - 1, 5, 2, "#ffffff");
    } else {
      px(endX - 2, endY - 1, 5, 3, "rgba(255, 42, 85, 0.7)");
      px(endX - 1, endY, 3, 1, "#ffffff");
    }

    laserTimer--;
  }

  // Sparks & Explosion Particles
  sparks.forEach((sp) => {
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.15;
    sp.life--;
    px(sp.x, sp.y, 1, 1, sp.life % 2 === 0 ? "#ff1a40" : "#ffaa00");
  });
  sparks = sparks.filter((sp) => sp.life > 0);

  explosionParticles.forEach((ep) => {
    ep.x += ep.vx;
    ep.y += ep.vy;
    ep.vy += 0.12;
    ep.life--;
    px(ep.x, ep.y, ep.size, ep.size, ep.color);
  });
  explosionParticles = explosionParticles.filter((ep) => ep.life > 0);

  if (hitTimer > 0) hitTimer--;

  requestAnimationFrame(drawBobUFO);
}

ufoWidget.addEventListener("click", () => {
  shotCount++;
  bobCountEl.textContent = shotCount.toLocaleString();
  showCounterTemporarily();

  const isMega = shotCount % 100 === 0;
  play8BitLaser(isMega);
  triggerLaser(isMega);
  syncBobCounter(true);
});

drawBobUFO();
