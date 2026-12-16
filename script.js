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
// 3. DAILY COUNTER, SPEECH BUBBLE & STATE LOGIC
// ==========================================
const ufoCanvas = document.getElementById("ufoCanvas");
const uCtx = ufoCanvas.getContext("2d");
const ufoWidget = document.getElementById("ufoWidget");
const ufoCounterText = document.getElementById("ufoCounterText");
const bobCountEl = document.getElementById("bobCount");
const bobSpeechEl = document.getElementById("bobSpeech");

const BOB_HURT_QUOTES = [
  "OUCH!", "YOUCH!", "OW!", "HEY!!", "STOP THAT!",
  "MY DOME!", "ZAP?!", "OOF!", "NOT COOL!", "BZZZT!"
];
let speechTimer = null;

function bobSay(text, mood = "hurt", duration = 950) {
  if (!bobSpeechEl) return;
  bobSpeechEl.textContent = text;
  bobSpeechEl.className = `bob-speech show ${mood}`;
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => {
    bobSpeechEl.classList.remove("show");
  }, duration);
}

function getTodayKey() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}-${String(now.getUTCDate()).padStart(2, "0")}`;
}

const API_BASE = "https://counterapi.dev";
const NAMESPACE = "dd3vv-cyber-vault-bob";
let currentDayKey = getTodayKey();
let shotCount = 0;

function hydrateLocalBobCount() {
  const dayKey = getTodayKey();
  if (dayKey !== currentDayKey) {
    currentDayKey = dayKey;
    shotCount = 0;
  }
  const cached = parseInt(localStorage.getItem("bob_shots_" + dayKey), 10) || 0;
  shotCount = Math.max(shotCount, cached);
  if (bobCountEl) {
    bobCountEl.textContent = shotCount.toLocaleString();
  }
  return shotCount;
}

hydrateLocalBobCount();

let hideCounterTimeout = null;
function showCounterTemporarily() {
  if (!ufoCounterText) return;
  ufoCounterText.classList.add("visible");
  clearTimeout(hideCounterTimeout);
  hideCounterTimeout = setTimeout(() => {
    ufoCounterText.classList.remove("visible");
  }, 4000);
}

async function syncBobCounter(increment = false) {
  const dayKey = getTodayKey();
  hydrateLocalBobCount();

  if (increment) {
    localStorage.setItem("bob_shots_" + dayKey, shotCount);
  }

  const endpoint = increment
    ? `${API_BASE}/${NAMESPACE}/${dayKey}/up?t=${Date.now()}`
    : `${API_BASE}/${NAMESPACE}/${dayKey}?t=${Date.now()}`;

  try {
    const res = await fetch(endpoint, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const apiVal = typeof data.count === "number" ? data.count : Number(data.data);
      if (!Number.isNaN(apiVal) && apiVal >= 0) {
        shotCount = Math.max(shotCount, apiVal);
        localStorage.setItem("bob_shots_" + dayKey, shotCount);
        if (bobCountEl) {
          bobCountEl.textContent = shotCount.toLocaleString();
        }
      }
    }
  } catch (err) {
    localStorage.setItem("bob_shots_" + dayKey, shotCount);
    if (bobCountEl) {
      bobCountEl.textContent = shotCount.toLocaleString();
    }
  }
}

// Initial load + mobile Back/Forward cache (bfcache) & tab return sync
syncBobCounter(false);

window.addEventListener("pageshow", () => {
  hydrateLocalBobCount();
  syncBobCounter(false);
  if (typeof trackVaultVisitor === "function") {
    trackVaultVisitor();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    hydrateLocalBobCount();
    syncBobCounter(false);
  }
});

const P = 2; // 120x96 canvas -> 60x48 pixel grid
let tick = 0;
let laserTimer = 0;
let isMegaLaser = false;
let hitTimer = 0;
let laserTargetX = 30;
let sparks = [];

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
  for (let i = 0; i < 46; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.8 + Math.random() * 3.2;
    explosionParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.1,
      size: Math.random() > 0.55 ? 2 : 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 28 + Math.floor(Math.random() * 20)
    });
  }
}

function spawnHealSparkles(cx, cy) {
  const colors = ["#00f0ff", "#38bdf8", "#ffffff", "#7dd3fc"];
  for (let i = 0; i < 36; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.5 + Math.random() * 2.2;
    healParticles.push({
      x: cx + (Math.random() - 0.5) * 20,
      y: cy + (Math.random() - 0.5) * 14,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 24 + Math.floor(Math.random() * 14)
    });
  }
}

function triggerLaser(isMega) {
  isMegaLaser = isMega;
  laserTimer = isMega ? 18 : 10;
  hitTimer = isMega ? 24 : 14;
  laserTargetX = isMega ? 30 : 23 + Math.floor(Math.random() * 15);

  if (isMega) {
    ufoWidget.classList.add("mega-flash");
    setTimeout(() => ufoWidget.classList.remove("mega-flash"), 450);
    ufoState = "crashing";
    ufoOffsetY = 0;
  }

  const sparkCount = isMega ? 32 : 14;
  for (let i = 0; i < sparkCount; i++) {
    sparks.push({
      x: laserTargetX + (isMega ? (Math.random() - 0.5) * 8 : 0),
      y: 22 + Math.round(ufoOffsetY),
      vx: (Math.random() - 0.5) * (isMega ? 4.2 : 2.8),
      vy: (Math.random() - 0.8) * (isMega ? 3.8 : 2.5),
      life: 14 + Math.floor(Math.random() * 10)
    });
  }
}
// ==========================================
// 4. PIXEL RENDER LOOP & VISITOR COUNTER
// ==========================================
function drawBobUFO() {
  uCtx.clearRect(0, 0, ufoCanvas.width, ufoCanvas.height);
  tick++;

  const isBroken = ufoState === "crashing" || ufoState === "rising_broken";

  if (ufoState === "crashing") {
    ufoOffsetY += 1.25;
    ufoTilt = Math.round(Math.sin(tick * 0.5) * 4);

    if (tick % 2 === 0) {
      sparks.push({ x: 30 + ufoTilt, y: 14 + ufoOffsetY, vx: (Math.random() - 0.5) * 1.5, vy: -0.7, life: 16 });
    }

    if (ufoOffsetY >= 26) {
      ufoState = "exploded";
      stateStartTime = performance.now();
      spawnExplosion(30, 41);
    }
  } else if (ufoState === "exploded") {
    if (tick % 8 === 0) {
      explosionParticles.push({
        x: 25 + Math.random() * 10,
        y: 44,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.6 - Math.random() * 0.5,
        size: 1,
        color: tick % 16 === 0 ? "#64748b" : "#ff7700",
        life: 26
      });
    }

    if (performance.now() - stateStartTime >= 4000) {
      ufoState = "rising_broken";
      ufoOffsetY = 28;
      ufoTilt = -2;
      bobSay("*COUGH* OW...", "hurt", 1200);
    }
  } else if (ufoState === "rising_broken") {
    const sputterClimb = Math.sin(tick * 0.25) > -0.35 ? 0.28 : -0.06;
    ufoOffsetY -= sputterClimb;
    ufoTilt = Math.round(Math.sin(tick * 0.35) * 3);

    if (tick % 95 === 0) bobSay("ENGINE FAILING...", "hurt", 1000);

    if (tick % 4 === 0) {
      explosionParticles.push({
        x: 21 + ufoTilt + Math.random() * 16,
        y: 20 + Math.round(ufoOffsetY),
        vx: (Math.random() - 0.5) * 1.0,
        vy: 0.5 + Math.random() * 0.6,
        size: 1,
        color: tick % 8 === 0 ? "#475569" : "#ff7700",
        life: 20
      });
    }

    if (ufoOffsetY <= 0) {
      ufoOffsetY = 0;
      ufoTilt = 0;
      ufoState = "healing";
      healBeamTimer = 34;
      play8BitHeal();
      bobSay("ALL HEALED!", "heal", 1400);
      spawnHealSparkles(30, 16);
    }
  } else if (ufoState === "healing") {
    healBeamTimer--;
    if (healBeamTimer <= 0) ufoState = "hover";
  }

  if (ufoState !== "exploded") {
    const hoverY = ufoState === "hover" ? Math.round(Math.sin(tick * 0.08) * 2) : 0;
    const shakeX = hitTimer > 0 ? (hitTimer % 2 === 0 ? -2 : 2) : 0;
    const shakeY = hitTimer > 0 ? -1 : 0;

    const ox = 18 + shakeX + ufoTilt;
    const oy = 7 + hoverY + shakeY + Math.round(ufoOffsetY);

    // Glass Dome
    if (isBroken) {
      px(ox + 8, oy + 0, 7, 1, "rgba(148, 163, 184, 0.35)");
      px(ox + 5, oy + 1, 13, 1, "rgba(148, 163, 184, 0.25)");
      px(ox + 4, oy + 2, 15, 2, "rgba(148, 163, 184, 0.2)");
      px(ox + 3, oy + 4, 17, 7, "rgba(148, 163, 184, 0.14)");
      px(ox + 15, oy + 2, 1, 3, "#04060b");
      px(ox + 14, oy + 5, 1, 3, "#04060b");
      px(ox + 13, oy + 8, 1, 2, "#04060b");
      px(ox + 6, oy + 4, 1, 3, "#cbd5e1");
    } else {
      const domeAlpha = ufoState === "healing" ? "0.55" : "0.22";
      px(ox + 8, oy + 0, 8, 1, "rgba(0, 240, 255, 0.65)");
      px(ox + 5, oy + 1, 14, 1, "rgba(0, 240, 255, 0.45)");
      px(ox + 4, oy + 2, 16, 2, "rgba(0, 240, 255, 0.3)");
      px(ox + 3, oy + 4, 18, 7, `rgba(0, 240, 255, ${domeAlpha})`);
      px(ox + 6, oy + 2, 3, 1, "#ffffff");
      px(ox + 5, oy + 3, 1, 3, "#ffffff");
    }

    // Alien Bob
    const bobJump = hitTimer > 0 || ufoState === "crashing" ? -1 : 0;
    if (isBroken) {
      px(ox + 11, oy + 2, 1, 1, "#00cc7a");
      px(ox + 12, oy + 2, 2, 1, "#00cc7a");
      px(ox + 14, oy + 3, 1, 1, "#64748b");
    } else {
      px(ox + 11, oy + 1 + bobJump, 2, 1, tick % 12 < 6 ? "#ff2a85" : "#00f0ff");
      px(ox + 11, oy + 2 + bobJump, 1, 1, "#00ff9d");
    }

    const skinMain = isBroken ? "#4ade80" : "#00ff9d";
    const skinShade = isBroken ? "#22c55e" : "#00cc7a";
    px(ox + 9, oy + 3 + bobJump, 6, 3, skinMain);
    px(ox + 10, oy + 6 + bobJump, 4, 1, skinShade);

    if (hitTimer > 0 || isBroken) {
      px(ox + 9, oy + 4 + bobJump, 2, 2, "#ff2a55");
      px(ox + 13, oy + 4 + bobJump, 2, 2, "#ff2a55");
      px(ox + 10, oy + 4 + bobJump, 1, 1, "#ffffff");
      px(ox + 14, oy + 4 + bobJump, 1, 1, "#ffffff");
    } else {
      px(ox + 9, oy + 4 + bobJump, 2, 2, "#04060b");
      px(ox + 13, oy + 4 + bobJump, 2, 2, "#04060b");
      px(ox + 9, oy + 4 + bobJump, 1, 1, "#ffffff");
      px(ox + 13, oy + 4 + bobJump, 1, 1, "#ffffff");
    }

    if (hitTimer > 0 || ufoState === "crashing") px(ox + 11, oy + 6 + bobJump, 2, 1, "#04060b");

    px(ox + 9, oy + 7 + bobJump, 6, 1, "#00f0ff");
    px(ox + 9, oy + 8 + bobJump, 6, 3, "#1e293b");
    px(ox + 11, oy + 8 + bobJump, 2, 2, "#ff2a85");

    if (hitTimer > 0 || ufoState === "crashing") {
      px(ox + 7, oy + 4 + bobJump, 2, 1, skinMain);
      px(ox + 8, oy + 5 + bobJump, 1, 3, skinMain);
      px(ox + 15, oy + 4 + bobJump, 2, 1, skinMain);
      px(ox + 15, oy + 5 + bobJump, 1, 3, skinMain);
    } else if (ufoState === "rising_broken") {
      px(ox + 8, oy + 8, 1, 3, skinShade);
      px(ox + 15, oy + 8, 1, 3, skinShade);
    } else {
      const wave = Math.floor(tick / 14) % 2;
      px(ox + 7, oy + 6 - wave, 1, 2, skinMain);
      px(ox + 8, oy + 7, 1, 2, skinMain);
      px(ox + 15, oy + 8, 1, 2, skinMain);
    }
    // UFO Saucer Hull
    if (isBroken) {
      px(ox + 3, oy + 11, 17, 1, "#64748b");
      px(ox + 1, oy + 12, 21, 1, "#475569");
      px(ox + 0, oy + 13, 23, 2, "#334155");
      px(ox + 18, oy + 12, 3, 2, "#04060b");
      px(ox + 2, oy + 15, 19, 1, "#1e293b");
      px(ox + 6, oy + 16, 11, 1, "#0f172a");

      if (tick % 3 !== 0) {
        px(ox + 9, oy + 17, 5, 1, "#ff7700");
        if (tick % 2 === 0) px(ox + 10, oy + 18, 3, 2, "#ffdd00");
      }
      if (tick % 7 === 0) px(ox + 5, oy + 14, 2, 1, "#ff2a55");
    } else {
      const hullTop = hitTimer > 0 ? "#fda4af" : ufoState === "healing" ? "#e0f2fe" : "#cbd5e1";
      const hullMain = hitTimer > 0 ? "#ff6b8b" : ufoState === "healing" ? "#7dd3fc" : "#94a3b8";
      const hullDark = hitTimer > 0 ? "#be123c" : ufoState === "healing" ? "#0284c7" : "#475569";

      px(ox + 3, oy + 11, 18, 1, hullTop);
      px(ox + 1, oy + 12, 22, 1, hullTop);
      px(ox + 0, oy + 13, 24, 2, hullMain);
      px(ox + 2, oy + 15, 20, 1, hullDark);
      px(ox + 6, oy + 16, 12, 1, "#1e293b");

      const lp = Math.floor(tick / 8) % 4;
      px(ox + 3, oy + 14, 2, 1, lp === 0 ? "#00ff9d" : "#00f0ff");
      px(ox + 8, oy + 14, 2, 1, lp === 1 ? "#ff2a85" : "#00ff9d");
      px(ox + 14, oy + 14, 2, 1, lp === 2 ? "#00ff9d" : "#ff2a85");
      px(ox + 19, oy + 14, 2, 1, lp === 3 ? "#00f0ff" : "#00ff9d");
    }

    // Blue Healing Ray
    if (ufoState === "healing" && healBeamTimer > 0) {
      const beamAlpha = Math.min(0.68, healBeamTimer / 28);
      px(ox + 1, 0, 22, oy + 16, `rgba(0, 180, 255, ${beamAlpha * 0.42})`);
      px(ox + 5, 0, 14, oy + 16, `rgba(56, 189, 248, ${beamAlpha * 0.72})`);
      px(ox + 9, 0, 6, oy + 16, `rgba(224, 242, 254, ${beamAlpha})`);
      px(ox - 1, oy + 13, 26, 2, `rgba(0, 240, 255, ${beamAlpha})`);
    }
  }

  // Red Laser Beam
  if (laserTimer > 0) {
    const startX = 30;
    const startY = 47;
    const endX = laserTargetX;
    const endY = Math.min(40, 22 + Math.round(ufoOffsetY));
    const steps = Math.max(1, startY - endY);

    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const lx = Math.round(startX + (endX - startX) * t);
      const ly = startY - s;

      if (isMegaLaser) {
        px(lx - 5, ly, 11, 1, "rgba(255, 0, 51, 0.35)");
        px(lx - 3, ly, 7, 1, "#ff1a40");
        px(lx - 1, ly, 3, 1, "#ffffff");
      } else {
        px(lx - 1, ly, 3, 1, "rgba(255, 0, 51, 0.45)");
        px(lx, ly, 1, 1, laserTimer > 5 ? "#ffffff" : "#ff1a40");
      }
    }

    if (isMegaLaser) {
      px(endX - 6, endY - 4, 13, 8, "rgba(255, 42, 85, 0.75)");
      px(endX - 4, endY - 2, 9, 4, "#ffaa00");
      px(endX - 2, endY - 1, 5, 2, "#ffffff");
    } else {
      px(endX - 2, endY - 1, 5, 3, "rgba(255, 42, 85, 0.7)");
      px(endX - 1, endY, 3, 1, "#ffffff");
    }

    laserTimer--;
  }

  sparks.forEach((sp) => {
    sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.15; sp.life--;
    px(sp.x, sp.y, 1, 1, sp.life % 2 === 0 ? "#ff1a40" : "#ffaa00");
  });
  sparks = sparks.filter((sp) => sp.life > 0);

  explosionParticles.forEach((ep) => {
    ep.x += ep.vx; ep.y += ep.vy; ep.vy += 0.12; ep.life--;
    px(ep.x, ep.y, ep.size, ep.size, ep.color);
  });
  explosionParticles = explosionParticles.filter((ep) => ep.life > 0);

  healParticles.forEach((hp) => {
    hp.x += hp.vx; hp.y += hp.vy; hp.life--;
    px(hp.x, hp.y, 1, 1, hp.color);
  });
  healParticles = healParticles.filter((hp) => hp.life > 0);

  if (hitTimer > 0) hitTimer--;
  requestAnimationFrame(drawBobUFO);
}

ufoWidget.addEventListener("click", () => {
  if (ufoState === "exploded" || ufoState === "healing") return;

  hydrateLocalBobCount();
  shotCount++;
  const dayKey = getTodayKey();
  localStorage.setItem("bob_shots_" + dayKey, shotCount);
  bobCountEl.textContent = shotCount.toLocaleString();
  showCounterTemporarily();

  const isMega = shotCount % 100 === 0;
  if (isMega) {
    bobSay("NOOOOOO!!", "hurt", 1600);
  } else {
    const quote = BOB_HURT_QUOTES[Math.floor(Math.random() * BOB_HURT_QUOTES.length)];
    bobSay(quote, "hurt", 900);
  }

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

  const cachedVisitors = parseInt(localStorage.getItem("dd3vv_cached_visitors"), 10);
  if (!Number.isNaN(cachedVisitors) && cachedVisitors > 0) {
    visitorEl.textContent = cachedVisitors.toLocaleString();
  }

  const hasVisited = localStorage.getItem("dd3vv_vault_visited");
  const key = "total-visitors";
  const endpoint = hasVisited
    ? `${API_BASE}/${NAMESPACE}/${key}?t=${Date.now()}`
    : `${API_BASE}/${NAMESPACE}/${key}/up?t=${Date.now()}`;

  try {
    const res = await fetch(endpoint, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const countVal = typeof data.count === "number" ? data.count : Number(data.data);
      if (!Number.isNaN(countVal) && countVal > 0) {
        visitorEl.textContent = countVal.toLocaleString();
        localStorage.setItem("dd3vv_vault_visited", "true");
        localStorage.setItem("dd3vv_cached_visitors", countVal);
        return;
      }
    }
  } catch (err) {}

  const fallback = parseInt(localStorage.getItem("dd3vv_cached_visitors"), 10) || 1;
  visitorEl.textContent = fallback.toLocaleString();
}

trackVaultVisitor();
// ==========================================
// 6. DETAILED QUADCOPTER CURSOR DRONE
// ==========================================
const droneBar = document.getElementById("droneBar");
const dronePowerBtn = document.getElementById("dronePowerBtn");
const droneHullInput = document.getElementById("droneHullColor");
const droneLedInput = document.getElementById("droneLedColor");
const droneLedToggle = document.getElementById("droneLedToggle");

const dCanvas = document.createElement("canvas");
dCanvas.id = "droneOverlayCanvas";
dCanvas.style.position = "fixed";
dCanvas.style.top = "0";
dCanvas.style.left = "0";
dCanvas.style.width = "100vw";
dCanvas.style.height = "100vh";
dCanvas.style.pointerEvents = "none";
dCanvas.style.zIndex = "9999";
document.body.appendChild(dCanvas);
const dCtx = dCanvas.getContext("2d");

function resizeDroneCanvas() {
  dCanvas.width = window.innerWidth;
  dCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeDroneCanvas);
resizeDroneCanvas();

let droneOn = false;
let droneLedOn = true;
let hullColor = droneHullInput ? droneHullInput.value : "#94a3b8";
let ledColor = droneLedInput ? droneLedInput.value : "#ff2a55";

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let dX = targetX;
let dY = targetY;
let dVx = 0;
let dVy = 0;
let rotorTick = 0;

let droneCrashed = false;
let droneRespawnTimer = 0;
let droneShockwave = null;
let droneDebris = [];

function playDroneCrash() {
  try {
    initAudio();
    const now = audioCtx.currentTime;

    // Low square sub-boom
    const boom = audioCtx.createOscillator();
    const boomGain = audioCtx.createGain();
    boom.type = "square";
    boom.frequency.setValueAtTime(160, now);
    boom.frequency.exponentialRampToValueAtTime(30, now + 0.38);

    boomGain.gain.setValueAtTime(0.2, now);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    boom.connect(boomGain);
    boomGain.connect(audioCtx.destination);
    boom.start(now);
    boom.stop(now + 0.4);

    // Sawtooth metallic crunch
    const crunch = audioCtx.createOscillator();
    const crunchGain = audioCtx.createGain();
    crunch.type = "sawtooth";
    crunch.frequency.setValueAtTime(420, now);
    crunch.frequency.exponentialRampToValueAtTime(55, now + 0.24);

    crunchGain.gain.setValueAtTime(0.14, now);
    crunchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    crunch.connect(crunchGain);
    crunchGain.connect(audioCtx.destination);
    crunch.start(now);
    crunch.stop(now + 0.25);
  } catch (e) {}
}

function triggerDroneBlast(x, y) {
  droneCrashed = true;
  droneRespawnTimer = 95; // ~1.6s at 60fps
  dVx = 0;
  dVy = 0;
  droneShockwave = { x, y, radius: 6, alpha: 0.95 };
  playDroneCrash();

  const colors = ["#ff2a55", "#ff7700", "#ffdd00", "#ffffff", hullColor, ledColor];
  for (let i = 0; i < 42; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 6.5;
    droneDebris.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: 2 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.35,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 32 + Math.floor(Math.random() * 24)
    });
  }
}

window.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

window.addEventListener("touchstart", (e) => {
  if (e.touches && e.touches.length > 0) {
    targetX = e.touches[0].clientX;
    targetY = e.touches[0].clientY;
  }
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  if (e.touches && e.touches.length > 0) {
    targetX = e.touches[0].clientX;
    targetY = e.touches[0].clientY;
  }
}, { passive: true });

if (dronePowerBtn) {
  dronePowerBtn.addEventListener("click", () => {
    droneOn = !droneOn;
    dronePowerBtn.textContent = droneOn ? "ON" : "OFF";
    dronePowerBtn.classList.toggle("on", droneOn);
    if (droneBar) droneBar.classList.toggle("active", droneOn);
    if (droneOn) {
      droneCrashed = false;
      droneRespawnTimer = 0;
      dX = Math.min(dCanvas.width - 60, Math.max(60, targetX - 35));
      dY = Math.min(dCanvas.height - 60, Math.max(60, targetY - 35));
      dVx = 0;
      dVy = 0;
    }
  });
}

if (droneHullInput) {
  droneHullInput.addEventListener("input", (e) => {
    hullColor = e.target.value;
  });
}

if (droneLedInput) {
  droneLedInput.addEventListener("input", (e) => {
    ledColor = e.target.value;
  });
}

if (droneLedToggle) {
  droneLedToggle.addEventListener("click", () => {
    droneLedOn = !droneLedOn;
    droneLedToggle.textContent = droneLedOn ? "LIGHT: ON" : "LIGHT: OFF";
    droneLedToggle.classList.toggle("active", droneLedOn);
  });
}

function shadeHex(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, Math.max(0, (num >> 16) + amt));
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  const B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

function renderCyberDrone() {
  dCtx.clearRect(0, 0, dCanvas.width, dCanvas.height);

  // Render explosion shockwave
  if (droneShockwave) {
    dCtx.save();
    dCtx.strokeStyle = `rgba(255, 42, 85, ${droneShockwave.alpha})`;
    dCtx.lineWidth = 3;
    dCtx.beginPath();
    dCtx.arc(droneShockwave.x, droneShockwave.y, droneShockwave.radius, 0, Math.PI * 2);
    dCtx.stroke();
    dCtx.restore();

    droneShockwave.radius += 4.5;
    droneShockwave.alpha -= 0.045;
    if (droneShockwave.alpha <= 0) droneShockwave = null;
  }

  // Render flying debris & fire particles
  if (droneDebris.length > 0) {
    droneDebris.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravity
      p.rot += p.vRot;
      p.life--;

      dCtx.save();
      dCtx.translate(p.x, p.y);
      dCtx.rotate(p.rot);
      dCtx.fillStyle = p.color;
      dCtx.globalAlpha = Math.max(0, p.life / 45);
      dCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      dCtx.restore();
    });
    droneDebris = droneDebris.filter((p) => p.life > 0);
  }

  if (droneOn) {
    if (droneCrashed) {
      droneRespawnTimer--;
      if (droneRespawnTimer <= 0) {
        droneCrashed = false;
        dX = dCanvas.width / 2;
        dY = dCanvas.height / 2;
        dVx = 0;
        dVy = 0;
      }
    } else {
      rotorTick++;

      const hoverOffset = Math.sin(rotorTick * 0.08) * 3;
      const dx = targetX - dX;
      const dy = (targetY - 26 + hoverOffset) - dY;

      dVx = dVx * 0.84 + dx * 0.018;
      dVy = dVy * 0.84 + dy * 0.018;
      dX += dVx;
      dY += dVy;

      // Edge & Corner Collision Check
      const marginX = 28;
      const marginTop = 14;
      const marginBottom = 18;
      const hitLeft = dX <= marginX;
      const hitRight = dX >= dCanvas.width - marginX;
      const hitTop = dY <= marginTop;
      const hitBottom = dY >= dCanvas.height - marginBottom;

      if (hitLeft || hitRight || hitTop || hitBottom) {
        const crashX = Math.min(dCanvas.width - marginX, Math.max(marginX, dX));
        const crashY = Math.min(dCanvas.height - marginBottom, Math.max(marginTop, dY));
        triggerDroneBlast(crashX, crashY);
        requestAnimationFrame(renderCyberDrone);
        return;
      }

      const tilt = Math.max(-0.35, Math.min(0.35, dVx * 0.032));

      dCtx.save();
      dCtx.translate(dX, dY);
      dCtx.rotate(tilt);

      const hullDark = shadeHex(hullColor, -32);
      const hullLight = shadeHex(hullColor, 26);

      // Landing Skids
      dCtx.strokeStyle = "#334155";
      dCtx.lineWidth = 2.2;
      dCtx.beginPath();
      dCtx.moveTo(-10, 6);
      dCtx.lineTo(-14, 15);
      dCtx.lineTo(-20, 15);
      dCtx.moveTo(10, 6);
      dCtx.lineTo(14, 15);
      dCtx.lineTo(20, 15);
      dCtx.stroke();

      // Quadcopter Carbon Arms
      dCtx.fillStyle = hullDark;
      dCtx.fillRect(-26, -3, 52, 4);

      dCtx.strokeStyle = hullColor;
      dCtx.lineWidth = 2;
      dCtx.beginPath();
      dCtx.moveTo(-12, 2);
      dCtx.lineTo(-23, -2);
      dCtx.moveTo(12, 2);
      dCtx.lineTo(23, -2);
      dCtx.stroke();

      // Motor Pods
      dCtx.fillStyle = "#1e293b";
      dCtx.fillRect(-27, -7, 6, 7);
      dCtx.fillRect(21, -7, 6, 7);
      dCtx.fillStyle = hullLight;
      dCtx.fillRect(-26, -6, 4, 2);
      dCtx.fillRect(22, -6, 4, 2);

      // Spinning Rotor Blades
      const bladeSpan = 14 + Math.sin(rotorTick * 1.4) * 5;
      dCtx.strokeStyle = "rgba(226, 232, 240, 0.75)";
      dCtx.lineWidth = 2;
      dCtx.beginPath();
      dCtx.moveTo(-24 - bladeSpan, -8);
      dCtx.lineTo(-24 + bladeSpan, -8);
      dCtx.moveTo(24 - bladeSpan, -8);
      dCtx.lineTo(24 + bladeSpan, -8);
      dCtx.stroke();

      dCtx.fillStyle = "rgba(0, 240, 255, 0.12)";
      dCtx.fillRect(-38, -9, 28, 3);
      dCtx.fillRect(10, -9, 28, 3);

      // Main Chassis
      dCtx.fillStyle = hullColor;
      dCtx.beginPath();
      dCtx.moveTo(-14, -5);
      dCtx.lineTo(14, -5);
      dCtx.lineTo(17, 2);
      dCtx.lineTo(11, 7);
      dCtx.lineTo(-11, 7);
      dCtx.lineTo(-17, 2);
      dCtx.closePath();
      dCtx.fill();

      dCtx.fillStyle = hullLight;
      dCtx.fillRect(-9, -7, 18, 3);

      dCtx.strokeStyle = hullDark;
      dCtx.lineWidth = 1;
      dCtx.strokeRect(-11, -3, 22, 7);

      // Camera Gimbal
      dCtx.fillStyle = "#0f172a";
      dCtx.beginPath();
      dCtx.arc(0, 8, 5, 0, Math.PI * 2);
      dCtx.fill();
      dCtx.fillStyle = "#00f0ff";
      dCtx.beginPath();
      dCtx.arc(0, 8, 2.2, 0, Math.PI * 2);
      dCtx.fill();

      // Blinking Tactical LED Light
      const isBlinkOn = droneLedOn && Math.floor(rotorTick / 14) % 2 === 0;
      if (isBlinkOn) {
        dCtx.fillStyle = ledColor;
        dCtx.shadowColor = ledColor;
        dCtx.shadowBlur = 14;

        dCtx.beginPath();
        dCtx.arc(0, 0, 3, 0, Math.PI * 2);
        dCtx.fill();

        dCtx.fillRect(-26, -1, 2, 2);
        dCtx.fillRect(24, -1, 2, 2);
        dCtx.shadowBlur = 0;
      } else {
        dCtx.fillStyle = "#1e293b";
        dCtx.beginPath();
        dCtx.arc(0, 0, 2.5, 0, Math.PI * 2);
        dCtx.fill();
      }

      dCtx.restore();
    }
  }

  requestAnimationFrame(renderCyberDrone);
}

renderCyberDrone();

