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
// 2. RETRO 8-BIT LASER, EXPLOSION & HEAL AUDIO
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

function play8BitHeal() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      gain.gain.setValueAtTime(0.12, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.14);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.14);
    });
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
// 4. PIXELATED ALIEN UFO ("BOB"), BROKEN ASCENT & HEAL BEAM
// ==========================================
const P = 2;
let tick = 0;

let laserTimer = 0;
let isMegaLaser = false;
let hitTimer = 0;
let laserTargetX = 21;
let sparks = [];

// States: "hover" | "crashing" | "exploded" | "rising_broken" | "healing"
let ufoState = "hover";
let stateStartTime = 0;
let ufoOffsetY = 0;
let ufoTilt = 0;
let healBeamTimer = 0;
let explosionParticles = [];
let healParticles = [];

function px(x, y, w, h, color) {
  uCtx.fillStyle = color;
  uCtx.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P);
}

function spawnExplosion(cx, cy) {
  const colors = ["#ff1a40", "#ff7700", "#ffdd00", "#ffffff", "#00ff9d"];
  for (let i = 0; i < 36; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.6 + Math.random() * 2.5;
    explosionParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      size: Math.random() > 0.6 ? 2 : 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 26 + Math.floor(Math.random() * 18)
    });
  }
}

function spawnHealSparkles(cx, cy) {
  const colors = ["#00f0ff", "#38bdf8", "#ffffff", "#7dd3fc"];
  for (let i = 0; i < 28; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.4 + Math.random() * 1.8;
    healParticles.push({
      x: cx + (Math.random() - 0.5) * 14,
      y: cy + (Math.random() - 0.5) * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 22 + Math.floor(Math.random() * 14)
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
    ufoOffsetY = 0;
  }

  const sparkCount = isMega ? 26 : 12;
  for (let i = 0; i < sparkCount; i++) {
    sparks.push({
      x: laserTargetX + (isMega ? (Math.random() - 0.5) * 6 : 0),
      y: 16 + Math.round(ufoOffsetY),
      vx: (Math.random() - 0.5) * (isMega ? 3.6 : 2.4),
      vy: (Math.random() - 0.8) * (isMega ? 3.2 : 2.2),
      life: 12 + Math.floor(Math.random() * 10)
    });
  }
}

function drawBobUFO() {
  uCtx.clearRect(0, 0, ufoCanvas.width, ufoCanvas.height);
  tick++;

  const isBroken = ufoState === "crashing" || ufoState === "rising_broken";

  if (ufoState === "crashing") {
    ufoOffsetY += 0.95;
    ufoTilt = Math.round(Math.sin(tick * 0.5) * 3);

    if (tick % 2 === 0) {
      sparks.push({
        x: 21 + ufoTilt,
        y: 10 + ufoOffsetY,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -0.6,
        life: 14
      });
    }

    if (ufoOffsetY >= 19) {
      ufoState = "exploded";
      stateStartTime = performance.now();
      spawnExplosion(21, 29);
    }
  } else if (ufoState === "exploded") {
    if (tick % 10 === 0) {
      explosionParticles.push({
        x: 18 + Math.random() * 6,
        y: 31,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.5 - Math.random() * 0.4,
        size: 1,
        color: tick % 20 === 0 ? "#64748b" : "#ff7700",
        life: 24
      });
    }

    if (performance.now() - stateStartTime >= 4000) {
      ufoState = "rising_broken";
      ufoOffsetY = 21;
      ufoTilt = -2;
    }
  } else if (ufoState === "rising_broken") {
    const sputterClimb = Math.sin(tick * 0.25) > -0.35 ? 0.22 : -0.05;
    ufoOffsetY -= sputterClimb;
    ufoTilt = Math.round(Math.sin(tick * 0.35) * 2.5);

    if (tick % 4 === 0) {
      explosionParticles.push({
        x: 15 + ufoTilt + Math.random() * 10,
        y: 14 + Math.round(ufoOffsetY),
        vx: (Math.random() - 0.5) * 0.8,
        vy: 0.4 + Math.random() * 0.5,
        size: 1,
        color: tick % 8 === 0 ? "#475569" : "#ff7700",
        life: 18
      });
    }

    if (ufoOffsetY <= 0) {
      ufoOffsetY = 0;
      ufoTilt = 0;
      ufoState = "healing";
      healBeamTimer = 32;
      play8BitHeal();
      spawnHealSparkles(21, 12);
    }
  } else if (ufoState === "healing") {
    healBeamTimer--;
    if (healBeamTimer <= 0) {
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
    if (isBroken) {
      px(ox + 5, oy + 0, 5, 1, "rgba(148, 163, 184, 0.35)");
      px(ox + 3, oy + 1, 9, 1, "rgba(148, 163, 184, 0.25)");
      px(ox + 2, oy + 2, 11, 5, "rgba(148, 163, 184, 0.16)");
      px(ox + 10, oy + 2, 1, 2, "#04060b");
      px(ox + 9, oy + 4, 1, 2, "#04060b");
      px(ox + 4, oy + 3, 1, 2, "#cbd5e1");
    } else {
      const domeAlpha = ufoState === "healing" ? "0.55" : "0.22";
      px(ox + 5, oy + 0, 6, 1, "rgba(0, 240, 255, 0.55)");
      px(ox + 3, oy + 1, 10, 1, "rgba(0, 240, 255, 0.35)");
      px(ox + 2, oy + 2, 12, 5, `rgba(0, 240, 255, ${domeAlpha})`);
      px(ox + 4, oy + 2, 2, 1, "#ffffff");
      px(ox + 3, oy + 3, 1, 2, "#ffffff");
    }

    // Little Alien Bob
    const bobJump = hitTimer > 0 || ufoState === "crashing" ? -1 : 0;
    if (isBroken) {
      px(ox + 7, oy + 1, 1, 1, "#00cc7a");
      px(ox + 8, oy + 1, 1, 1, "#00cc7a");
    } else {
      px(ox + 7, oy + 1 + bobJump, 1, 1, "#00ff9d");
    }

    px(ox + 6, oy + 2 + bobJump, 4, 3, isBroken ? "#4ade80" : "#00ff9d");

    if (hitTimer > 0 || isBroken) {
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
    } else if (ufoState === "rising_broken") {
      px(ox + 5, oy + 6, 1, 1, "#4ade80");
      px(ox + 10, oy + 6, 1, 1, "#4ade80");
    } else {
      const wave = Math.floor(tick / 15) % 2;
      px(ox + 5, oy + 5 - wave, 1, 1, "#00ff9d");
      px(ox + 10, oy + 5, 1, 1, "#00ff9d");
    }

    // UFO Saucer Hull
    if (isBroken) {
      px(ox + 2, oy + 7, 11, 1, "#64748b");
      px(ox + 0, oy + 8, 15, 2, "#334155");
      px(ox + 12, oy + 8, 2, 1, "#04060b");
      px(ox + 2, oy + 10, 11, 1, "#1e293b");
      px(ox + 5, oy + 11, 5, 1, "#0f172a");

      if (tick % 3 !== 0) {
        px(ox + 6, oy + 12, 3, 1, "#ff7700");
        if (tick % 2 === 0) px(ox + 7, oy + 13, 2, 1, "#ffdd00");
      }

      if (tick % 7 === 0) {
        px(ox + 3, oy + 9, 1, 1, "#ff2a55");
      }
    } else {
      const hullMain = hitTimer > 0 ? "#ff6b8b" : ufoState === "healing" ? "#bae6fd" : "#94a3b8";
      const hullDark = hitTimer > 0 ? "#b81d3a" : ufoState === "healing" ? "#0284c7" : "#475569";

      px(ox + 2, oy + 7, 12, 1, "#cbd5e1");
      px(ox + 0, oy + 8, 16, 2, hullMain);
      px(ox + 2, oy + 10, 12, 1, hullDark);
      px(ox + 5, oy + 11, 6, 1, "#1e293b");

      const lightPhase = Math.floor(tick / 10) % 3;
      px(ox + 3, oy + 9, 1, 1, lightPhase === 0 ? "#00ff9d" : "#00f0ff");
      px(ox + 7, oy + 9, 2, 1, lightPhase === 1 ? "#ff2a85" : "#00ff9d");
      px(ox + 12, oy + 9, 1, 1, lightPhase === 2 ? "#00ff9d" : "#00f0ff");
    }

    // Blue Healing Ray of Light from Above
    if (ufoState === "healing" && healBeamTimer > 0) {
      const beamAlpha = Math.min(0.65, healBeamTimer / 28);
      px(ox + 1, 0, 14, oy + 11, `rgba(0, 180, 255, ${beamAlpha * 0.45})`);
      px(ox + 4, 0, 8, oy + 11, `rgba(56, 189, 248, ${beamAlpha * 0.75})`);
      px(ox + 6, 0, 4, oy + 11, `rgba(224, 242, 254, ${beamAlpha})`);
      px(ox - 1, oy + 8, 18, 2, `rgba(0, 240, 255, ${beamAlpha})`);
    }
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

  // Particles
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

  healParticles.forEach((hp) => {
    hp.x += hp.vx;
    hp.y += hp.vy;
    hp.life--;
    px(hp.x, hp.y, 1, 1, hp.color);
  });
  healParticles = healParticles.filter((hp) => hp.life > 0);

  if (hitTimer > 0) hitTimer--;

  requestAnimationFrame(drawBobUFO);
}

ufoWidget.addEventListener("click", () => {
  if (ufoState === "exploded" || ufoState === "healing") return;

  shotCount++;
  bobCountEl.textContent = shotCount.toLocaleString();
  showCounterTemporarily();

  const isMega = shotCount % 100 === 0;
  play8BitLaser(isMega);
  triggerLaser(isMega);
  syncBobCounter(true);
});

drawBobUFO();

// ==========================================
// 5. LIVE TOTAL VAULT VISITORS COUNTER
// ==========================================
const visitorEl = document.getElementById("totalVisitors");

async function trackVaultVisitor() {
  if (!visitorEl) return;

  const hasVisited = localStorage.getItem("dd3vv_vault_visited");
  const namespace = "dd3vv-cyber-vault-bob";
  const key = "total-visitors";
  const endpoint = hasVisited
    ? "https://api." + "counterapi.dev/v1/" + namespace + "/" + key
    : "https://api." + "counterapi.dev/v1/" + namespace + "/" + key + "/up";

  try {
    const res = await fetch(endpoint);
    if (res.ok) {
      const data = await res.json();
      if (typeof data.count === "number") {
        visitorEl.textContent = data.count.toLocaleString();
        localStorage.setItem("dd3vv_vault_visited", "true");
        localStorage.setItem("dd3vv_cached_visitors", data.count);
        return;
      }
    }
  } catch (err) {
    // Fallback if offline
  }

  const fallback = parseInt(localStorage.getItem("dd3vv_cached_visitors")) || 1;
  visitorEl.textContent = fallback.toLocaleString();
}

trackVaultVisitor();
