// ==========================================
// 1. MATRIX RAIN BACKGROUND
// ==========================================
const rainCanvas = document.getElementById("matrixRain");
const rCtx = rainCanvas.getContext("2d");
const fontSize = 15;
let columns = 0;
let drops = new Array();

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
// 2. RETRO 8-BIT LASER, EXPLOSION, POD & DOGFIGHT AUDIO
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
    const notes = new Array(440, 554.37, 659.25, 880, 1108.73);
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

function playPodDeploySound() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const freqs = new Array(320, 480, 640, 960);
    freqs.forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, now + i * 0.055);
      gain.gain.setValueAtTime(0.12, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.13);
    });
  } catch (e) {}
}

function playChargeHum(progress) {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    const freq = 220 + progress * 520;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  } catch (e) {}
}

function playBobPlasmaShot() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.12);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  } catch (e) {}
}

// ==========================================
// 3. DAILY COUNTER, SPEECH BUBBLE & MOBILE SYNC
// ==========================================
const ufoCanvas = document.getElementById("ufoCanvas");
const uCtx = ufoCanvas.getContext("2d");
const ufoWidget = document.getElementById("ufoWidget");
const ufoCounterText = document.getElementById("ufoCounterText");
const bobCountEl = document.getElementById("bobCount");
const bobSpeechEl = document.getElementById("bobSpeech");

const BOB_HURT_QUOTES = new Array(
  "OUCH!", "YOUCH!", "OW!", "HEY!!", "STOP THAT!",
  "MY DOME!", "ZAP?!", "OOF!", "NOT COOL!", "BZZZT!"
);
let speechTimer = null;

function bobSay(text, mood = "hurt", duration = 950) {
  if (!bobSpeechEl) return;
  bobSpeechEl.textContent = text;
  bobSpeechEl.className = "bob-speech show " + mood;
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => {
    bobSpeechEl.classList.remove("show");
  }, duration);
}

function getTodayKey() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

const API_BASE = "https://api." + "counterapi.dev/v1";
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
    ? API_BASE + "/" + NAMESPACE + "/" + dayKey + "/up?t=" + Date.now()
    : API_BASE + "/" + NAMESPACE + "/" + dayKey + "?t=" + Date.now();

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

const P = 2;
let tick = 0;
let laserTimer = 0;
let isMegaLaser = false;
let hitTimer = 0;
let laserTargetX = 30;
let sparks = new Array();

let ufoState = "hover";
let stateStartTime = 0;
let ufoOffsetY = 0;
let ufoTilt = 0;
let healBeamTimer = 0;
let explosionParticles = new Array();
let healParticles = new Array();

let miniPodHitsRemaining = 0;
let abductedCard = null;
let podLaunchProgress = 0;
let podActive = false;
let podPhase = "idle";
let podX = 0;
let podY = 0;
let podVx = 0;
let podVy = 0;
let podScaleProgress = 0;
let podHitFlash = 0;
let cardDocX = 0;
let cardDocY = 0;
let cardOriginW = 300;

function clearAbductedCardStyles(card) {
  if (!card) return;
  card.classList.remove("bob-abducted");
  card.style.setProperty("transition", "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease", "important");
  card.style.removeProperty("transform");
  card.style.removeProperty("opacity");
  card.style.removeProperty("box-shadow");
  card.style.removeProperty("border-color");
  card.style.removeProperty("z-index");
  card.style.removeProperty("animation");
  card.style.removeProperty("transform-origin");
  setTimeout(() => {
    if (card) {
      card.style.removeProperty("transition");
      card.style.removeProperty("position");
    }
  }, 500);
}

function startMiniPodAbduction() {
  ufoState = "mini_pod";
  miniPodHitsRemaining = 5;
  podLaunchProgress = 0;
  podScaleProgress = 0;
  podHitFlash = 0;
  playPodDeploySound();
  bobSay("ENOUGH!! ESCAPE POD!", "hurt", 1600);

  if (ufoCanvas) {
    const uRect = ufoCanvas.getBoundingClientRect();
    podX = uRect.left + uRect.width * 0.5;
    podY = uRect.top + 22;
  } else {
    podX = window.innerWidth * 0.7;
    podY = 60;
  }
  podVx = 0;
  podVy = 0;

  const cards = Array.from(document.querySelectorAll(".card"));
  if (cards.length > 0) {
    if (abductedCard) clearAbductedCardStyles(abductedCard);
    abductedCard = cards[Math.floor(Math.random() * cards.length)];
    abductedCard.style.setProperty("transform", "none", "important");
    const startRect = abductedCard.getBoundingClientRect();

    cardDocX = startRect.left + window.scrollX + startRect.width * 0.5;
    cardDocY = startRect.top + window.scrollY + startRect.height * 0.5;
    cardOriginW = startRect.width;

    const viewTop = window.scrollY;
    const viewBottom = viewTop + window.innerHeight;
    if (cardDocY < viewTop + 120 || cardDocY > viewBottom - 100) {
      window.scrollTo({
        top: Math.max(0, cardDocY - window.innerHeight * 0.52),
        behavior: "smooth"
      });
    }

    abductedCard.classList.add("bob-abducted");
    abductedCard.style.setProperty("position", "relative", "important");
    abductedCard.style.setProperty("z-index", "60", "important");
    abductedCard.style.setProperty("transition", "none", "important");
    abductedCard.style.setProperty("animation", "none", "important");
    abductedCard.style.setProperty("transform-origin", "center center", "important");
  }

  podActive = true;
  podPhase = "flying_to_card";
}

function endMiniPodAbduction(wasDefeated) {
  if (abductedCard) {
    clearAbductedCardStyles(abductedCard);
    abductedCard = null;
  }
  podActive = false;
  podPhase = "idle";
  ufoState = "hover";
  miniPodHitsRemaining = 0;
  podScaleProgress = 0;

  if (wasDefeated) {
    play8BitHeal();
    bobSay("MY FAMILY NEEDED THAT!!", "hurt", 1500);
    spawnExplosion(30, 14);
    if (typeof droneShockwaves !== "undefined") {
      droneShockwaves.push({
        x: podX,
        y: podY,
        radius: 8,
        speed: 5.5,
        alpha: 0.95,
        color: "#ff2a85",
        width: 3
      });
    }
  } else {
    if (typeof payDownBobDebt === "function") {
      payDownBobDebt(125000);
    }
    const msg = typeof bobMarsDebt !== "undefined" && bobMarsDebt === 0
      ? "DEBT PAID!! MARS HERE I COME!"
      : "-125,000 ZN SENT TO MARS!";
    bobSay(msg, "heal", 1700);
  }
}

function px(x, y, w, h, color) {
  uCtx.fillStyle = color;
  uCtx.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P);
}

function spawnExplosion(cx, cy) {
  const colors = new Array("#ff1a40", "#ff7700", "#ffdd00", "#ffffff", "#00ff9d");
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
  const colors = new Array("#00f0ff", "#38bdf8", "#ffffff", "#7dd3fc");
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
    if (abductedCard) {
      clearAbductedCardStyles(abductedCard);
      abductedCard = null;
    }
    podActive = false;
    podPhase = "idle";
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

  if (ufoState === "mini_pod") {
    podLaunchProgress = Math.min(1, podLaunchProgress + 0.06);
  } else if (ufoState === "crashing") {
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
    const shakeX = hitTimer > 0 && ufoState !== "mini_pod" ? (hitTimer % 2 === 0 ? -2 : 2) : 0;
    const shakeY = hitTimer > 0 && ufoState !== "mini_pod" ? -1 : 0;

    const mothershipDrop = ufoState === "mini_pod" ? Math.round(podLaunchProgress * 10) : 0;
    const ox = 18 + shakeX + ufoTilt;
    const oy = 7 + hoverY + shakeY + Math.round(ufoOffsetY) + mothershipDrop;

    if (ufoState === "mini_pod") {
      px(ox + 3, oy + 6, 4, 5, "rgba(0, 240, 255, 0.25)");
      px(ox + 17, oy + 6, 4, 5, "rgba(0, 240, 255, 0.25)");
      px(ox + 7, oy + 10, 10, 1, "#00f0ff");
    } else if (isBroken) {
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
      px(ox + 3, oy + 4, 18, 7, "rgba(0, 240, 255, " + domeAlpha + ")");
      px(ox + 6, oy + 2, 3, 1, "#ffffff");
      px(ox + 5, oy + 3, 1, 3, "#ffffff");
    }

    if (ufoState !== "mini_pod") {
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
    }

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
      const hullTop = hitTimer > 0 && ufoState !== "mini_pod" ? "#fda4af" : ufoState === "healing" ? "#e0f2fe" : "#cbd5e1";
      const hullMain = hitTimer > 0 && ufoState !== "mini_pod" ? "#ff6b8b" : ufoState === "healing" ? "#7dd3fc" : "#94a3b8";
      const hullDark = hitTimer > 0 && ufoState !== "mini_pod" ? "#be123c" : ufoState === "healing" ? "#0284c7" : "#475569";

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

    if (ufoState === "healing" && healBeamTimer > 0) {
      const beamAlpha = Math.min(0.68, healBeamTimer / 28);
      px(ox + 1, 0, 22, oy + 16, "rgba(0, 180, 255, " + (beamAlpha * 0.42) + ")");
      px(ox + 5, 0, 14, oy + 16, "rgba(56, 189, 248, " + (beamAlpha * 0.72) + ")");
      px(ox + 9, 0, 6, oy + 16, "rgba(224, 242, 254, " + beamAlpha + ")");
      px(ox - 1, oy + 13, 26, 2, "rgba(0, 240, 255, " + beamAlpha + ")");
    }
  }

  if (laserTimer > 0 && ufoState !== "mini_pod") {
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

  if (bobHoldProgress > 0 && ufoState === "hover") {
    const barW = 46;
    const barX = 7;
    const barY = 44;
    px(barX, barY, barW, 3, "rgba(15, 23, 42, 0.9)");
    const fillW = Math.round((barW - 2) * bobHoldProgress);
    const barColor = bobHoldProgress > 0.75 ? "#ff2a85" : "#00f0ff";
    if (fillW > 0) {
      px(barX + 1, barY + 1, fillW, 1, barColor);
    }
  }

  if (hitTimer > 0) hitTimer--;
  requestAnimationFrame(drawBobUFO);
}

function registerBobHit(fromDroneRam = false) {
  if (ufoState === "exploded" || ufoState === "healing") return;

  hydrateLocalBobCount();
  shotCount++;
  const dayKey = getTodayKey();
  localStorage.setItem("bob_shots_" + dayKey, shotCount);
  bobCountEl.textContent = shotCount.toLocaleString();
  showCounterTemporarily();

  const isMega = shotCount % 100 === 0;

  if (isMega) {
    cancelBobHold();
    bobSay("I JUST WANTED TO GO HOME!!", "hurt", 1700);
    play8BitLaser(true);
    triggerLaser(true);
  } else if (ufoState === "mini_pod" && podActive) {
    miniPodHitsRemaining--;
    podHitFlash = 8;
    play8BitLaser(false);
    if (miniPodHitsRemaining <= 0) {
      endMiniPodAbduction(true);
    } else {
      bobSay("POD HP: " + miniPodHitsRemaining + "!", "hurt", 850);
    }
  } else {
    const quote = fromDroneRam
      ? "MY SON'S TOY!! YOU MONSTER!"
      : BOB_HURT_QUOTES[Math.floor(Math.random() * BOB_HURT_QUOTES.length)];
    bobSay(quote, "hurt", 950);
    play8BitLaser(false);
    triggerLaser(false);
  }

  syncBobCounter(true);
}

let bobHoldTimer = null;
let bobHoldRaf = null;
let bobHoldStart = 0;
let bobHoldProgress = 0;
let lastChargeBeepStep = -1;

function cancelBobHold() {
  if (bobHoldTimer) {
    clearTimeout(bobHoldTimer);
    bobHoldTimer = null;
  }
  if (bobHoldRaf) {
    cancelAnimationFrame(bobHoldRaf);
    bobHoldRaf = null;
  }
  bobHoldProgress = 0;
  lastChargeBeepStep = -1;
}

function updateBobHoldCharge() {
  if (!bobHoldTimer) return;
  const elapsed = performance.now() - bobHoldStart;
  bobHoldProgress = Math.min(1, elapsed / 2000);

  const step = Math.floor(bobHoldProgress * 4);
  if (step > lastChargeBeepStep && step < 4) {
    lastChargeBeepStep = step;
    playChargeHum(bobHoldProgress);
    if (step === 1) bobSay("STOP HOLDING THAT!!", "hurt", 900);
    if (step === 3) bobSay("WARNING: OVERLOAD!!", "hurt", 800);
  }

  if (bobHoldProgress < 1 && ufoState === "hover") {
    bobHoldRaf = requestAnimationFrame(updateBobHoldCharge);
  }
}

ufoWidget.addEventListener("pointerdown", (e) => {
  if (e.button !== undefined && e.button !== 0) return;
  if (ufoState === "exploded" || ufoState === "healing") return;

  registerBobHit(false);

  if (ufoState === "hover") {
    cancelBobHold();
    bobHoldStart = performance.now();
    bobHoldRaf = requestAnimationFrame(updateBobHoldCharge);

    bobHoldTimer = setTimeout(() => {
      cancelBobHold();
      if (ufoState === "hover") {
        startMiniPodAbduction();
      }
    }, 2000);
  }
});

window.addEventListener("pointerup", cancelBobHold);
window.addEventListener("pointercancel", cancelBobHold);
ufoWidget.addEventListener("pointerleave", cancelBobHold);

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
    ? API_BASE + "/" + NAMESPACE + "/" + key + "?t=" + Date.now()
    : API_BASE + "/" + NAMESPACE + "/" + key + "/up?t=" + Date.now();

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
// 6. QUADCOPTER DRONE, IDLE RUST DECAY, DOGFIGHT & FLYING HEIST
// ==========================================
const droneBar = document.getElementById("droneBar");
const dronePowerBtn = document.getElementById("dronePowerBtn");
const droneHullInput = document.getElementById("droneHullColor");
const droneLedInput = document.getElementById("droneLedColor");
const droneLedToggle = document.getElementById("droneLedToggle");
const bobFireToggle = document.getElementById("bobFireToggle");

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
let bobCanShootDrone = false;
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
let droneHitstop = 0;
let screenShakeFrames = 0;
let blastFlashAlpha = 0;
let droneShockwaves = new Array();
let droneDebris = new Array();
let droneSmoke = new Array();

let bobPlasmaBolts = new Array();
let bobFireCooldown = 0;
let droneRamCooldown = 0;

let lastUserActivityTime = performance.now();
let droneRustLevel = 0;
let droneRustGrounded = false;
let droneGroundAngle = 0;
let droneRebootTimer = 0;
let droneCrashDecided = false;

let droneHeistActive = false;
let droneHeistPhase = "idle";
let droneHeistScale = 1;
let droneHeistShrinkProgress = 0;
let droneHeistAnchorX = 0;
let droneHeistAnchorY = 0;

function registerUserActivity() {
  lastUserActivityTime = performance.now();
  if (droneOn && !droneCrashed && !droneHeistActive && (droneRustLevel > 0.05 || droneRustGrounded)) {
    triggerDroneReboot();
  }
}

function triggerDroneReboot() {
  if (droneRebootTimer > 0) return;
  droneRebootTimer = 36;
  droneRustGrounded = false;
  droneRustLevel = 0;
  droneGroundAngle = 0;
  droneCrashDecided = false;
  dVy = -4.2;
  playDroneRebootSound();

  droneShockwaves.push({
    x: dX,
    y: dY,
    radius: 6,
    speed: 4.5,
    alpha: 0.9,
    color: "#00f0ff",
    width: 2.5
  });

  for (let i = 0; i < 18; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 4.5;
    droneDebris.push({
      x: dX,
      y: dY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      w: 2.5,
      h: 2.5,
      rot: Math.random() * Math.PI,
      vRot: 0.2,
      color: i % 2 === 0 ? "#00f0ff" : "#b45309",
      isWreckage: false,
      life: 22 + Math.floor(Math.random() * 12)
    });
  }
}

function playDroneSputterSound() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(115 + Math.random() * 45, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch (e) {}
}

function playDroneThudSound() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.22);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  } catch (e) {}
}

function playDroneRebootSound() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const freqs = new Array(240, 360, 540, 780);
    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      gain.gain.setValueAtTime(0.08, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.13);
    });
  } catch (e) {}
}

function playDroneCrash() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.75);
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

    const noise = audioCtx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(85, now + 0.7);

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.32, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + 0.75);

    const sub = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();
    sub.type = "sawtooth";
    sub.frequency.setValueAtTime(140, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + 0.65);

    subGain.gain.setValueAtTime(0.28, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

    sub.connect(subGain);
    subGain.connect(audioCtx.destination);
    sub.start(now);
    sub.stop(now + 0.68);
  } catch (e) {}
}

function triggerDroneBlast(x, y) {
  droneCrashed = true;
  droneRespawnTimer = 120;
  droneHitstop = 4;
  screenShakeFrames = 22;
  blastFlashAlpha = 0.55;
  droneRustLevel = 0;
  droneRustGrounded = false;
  droneCrashDecided = false;
  droneHeistActive = false;
  droneHeistScale = 1;
  dVx = 0;
  dVy = 0;

  playDroneCrash();

  droneShockwaves.push({ x, y, radius: 8, speed: 6.5, alpha: 1.0, color: "#ffffff", width: 4 });
  droneShockwaves.push({ x, y, radius: 4, speed: 4.8, alpha: 0.9, color: "#ff2a55", width: 2.5 });

  const parts = new Array(
    { w: 18, h: 4, color: hullColor },
    { w: 16, h: 4, color: hullColor },
    { w: 22, h: 2, color: "#e2e8f0" },
    { w: 22, h: 2, color: "#e2e8f0" },
    { w: 10, h: 8, color: hullColor },
    { w: 12, h: 3, color: "#334155" },
    { w: 6, h: 6, color: ledColor }
  );

  parts.forEach((pt) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3.0 + Math.random() * 6.5;
    droneDebris.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.2,
      w: pt.w,
      h: pt.h,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.45,
      color: pt.color,
      isWreckage: true,
      life: 65 + Math.floor(Math.random() * 25)
    });
  });

  const fireColors = new Array("#ffffff", "#ffea00", "#ff7700", "#ff2a55", "#00f0ff");
  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 9.5;
    droneDebris.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.0,
      w: 2 + Math.random() * 3.5,
      h: 2 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.3,
      color: fireColors[Math.floor(Math.random() * fireColors.length)],
      isWreckage: false,
      life: 30 + Math.floor(Math.random() * 30)
    });
  }

  for (let i = 0; i < 18; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.6 + Math.random() * 2.8;
    droneSmoke.push({
      x: x + (Math.random() - 0.5) * 16,
      y: y + (Math.random() - 0.5) * 16,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.8,
      r: 8 + Math.random() * 14,
      grow: 0.35 + Math.random() * 0.3,
      alpha: 0.75,
      hot: i < 7
    });
  }
}

window.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
  registerUserActivity();
});

window.addEventListener("touchstart", (e) => {
  if (e.touches && e.touches.length > 0) {
    targetX = e.touches[0].clientX;
    targetY = e.touches[0].clientY;
  }
  registerUserActivity();
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  if (e.touches && e.touches.length > 0) {
    targetX = e.touches[0].clientX;
    targetY = e.touches[0].clientY;
  }
  registerUserActivity();
}, { passive: true });

window.addEventListener("pointerdown", (e) => {
  registerUserActivity();
  if (podActive && ufoState === "mini_pod") {
    const dist = Math.hypot(e.clientX - podX, e.clientY - podY);
    if (dist <= 52) {
      e.stopPropagation();
      registerBobHit(false);
    }
  }
});

if (dronePowerBtn) {
  dronePowerBtn.addEventListener("click", () => {
    droneOn = !droneOn;
    dronePowerBtn.textContent = droneOn ? "ON" : "OFF";
    dronePowerBtn.classList.toggle("on", droneOn);
    if (droneBar) droneBar.classList.toggle("active", droneOn);
    if (droneOn) {
      lastUserActivityTime = performance.now();
      droneRustLevel = 0;
      droneRustGrounded = false;
      droneCrashDecided = false;
      droneHeistActive = false;
      droneHeistScale = 1;
      droneCrashed = false;
      droneRespawnTimer = 0;
      dX = Math.min(dCanvas.width - 60, Math.max(60, targetX - 35));
      dY = Math.min(dCanvas.height - 60, Math.max(60, targetY - 35));
      dVx = 0;
      dVy = 0;
    }
  });
}

if (droneHullInput) droneHullInput.addEventListener("input", (e) => { hullColor = e.target.value; });
if (droneLedInput) droneLedInput.addEventListener("input", (e) => { ledColor = e.target.value; });

if (droneLedToggle) {
  droneLedToggle.addEventListener("click", () => {
    droneLedOn = !droneLedOn;
    droneLedToggle.textContent = droneLedOn ? "LIGHT: ON" : "LIGHT: OFF";
    droneLedToggle.classList.toggle("active", droneLedOn);
  });
}

if (bobFireToggle) {
  bobFireToggle.addEventListener("click", () => {
    bobCanShootDrone = !bobCanShootDrone;
    bobFireToggle.textContent = bobCanShootDrone ? "BOB FIRE: ON" : "BOB FIRE: OFF";
    bobFireToggle.classList.toggle("active", bobCanShootDrone);
    if (!bobCanShootDrone) {
      bobPlasmaBolts = new Array();
    }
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

function mixHexColors(hexA, hexB, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const numA = parseInt(hexA.replace("#", ""), 16);
  const numB = parseInt(hexB.replace("#", ""), 16);
  const rA = (numA >> 16) & 255;
  const gA = (numA >> 8) & 255;
  const bA = numA & 255;
  const rB = (numB >> 16) & 255;
  const gB = (numB >> 8) & 255;
  const bB = numB & 255;
  const R = Math.round(rA + (rB - rA) * clamped);
  const G = Math.round(gA + (gB - gA) * clamped);
  const B = Math.round(bA + (bB - bA) * clamped);
  return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

function renderCyberDrone() {
  dCtx.clearRect(0, 0, dCanvas.width, dCanvas.height);

  if (podActive && ufoState === "mini_pod" && abductedCard) {
    const uRect = ufoCanvas ? ufoCanvas.getBoundingClientRect() : { left: window.innerWidth * 0.7, top: 30, width: 120 };
    const homeX = uRect.left + uRect.width * 0.5;
    const homeY = uRect.top + 22;

    const cardScreenX = cardDocX - window.scrollX;
    const cardScreenY = cardDocY - window.scrollY;

    if (podPhase === "flying_to_card") {
      const destX = cardScreenX;
      const destY = cardScreenY - 125;
      const dx = destX - podX;
      const dy = destY - podY;
      podVx = podVx * 0.85 + dx * 0.028;
      podVy = podVy * 0.85 + dy * 0.028;
      podX += podVx;
      podY += podVy;

      if (Math.hypot(dx, dy) < 24) {
        podPhase = "shrinking";
        bobSay("SHRINKING FOR MY MARS DEBT!", "hurt", 1300);
      }
    } else if (podPhase === "shrinking") {
      const hoverX = cardScreenX + Math.sin(rotorTick * 0.14) * 6;
      const hoverY = (cardScreenY - 125) + Math.cos(rotorTick * 0.16) * 2;
      podX = hoverX;
      podY = hoverY;
      podVx = 0;

      podScaleProgress = Math.min(1, podScaleProgress + 0.0085);

      const currentScale = 1 - podScaleProgress * 0.88;
      const targetPullY = (podY + 18) - cardScreenY;
      const currentY = targetPullY * podScaleProgress;
      const wobble = Math.sin(rotorTick * 0.28) * (3 * (1 - podScaleProgress));

      abductedCard.style.setProperty(
        "transform",
        "translate(0px, " + currentY + "px) scale(" + currentScale + ") rotate(" + wobble + "deg)",
        "important"
      );

      const curCardCenterY = cardScreenY + currentY;
      const beamHalfW = (cardOriginW * 0.46) * currentScale + 10;
      const beamPulse = 0.25 + Math.abs(Math.sin(rotorTick * 0.18)) * 0.2;

      const grad = dCtx.createLinearGradient(podX, podY + 10, podX, curCardCenterY);
      grad.addColorStop(0, "rgba(0, 255, 157, " + (beamPulse + 0.35) + ")");
      grad.addColorStop(1, "rgba(0, 240, 255, " + (beamPulse * 0.55) + ")");

      dCtx.save();
      dCtx.fillStyle = grad;
      dCtx.beginPath();
      dCtx.moveTo(podX - 10, podY + 10);
      dCtx.lineTo(podX + 10, podY + 10);
      dCtx.lineTo(podX + beamHalfW, curCardCenterY);
      dCtx.lineTo(podX - beamHalfW, curCardCenterY);
      dCtx.closePath();
      dCtx.fill();

      for (let r = 0; r < 3; r++) {
        const t = 1 - ((rotorTick * 0.03 + r * 0.33) % 1);
        const ry = podY + 12 + (curCardCenterY - (podY + 12)) * t;
        const rw = 8 + t * (beamHalfW - 6);
        dCtx.strokeStyle = "rgba(0, 255, 157, " + ((1 - t) * 0.85) + ")";
        dCtx.lineWidth = 2;
        dCtx.beginPath();
        dCtx.ellipse(podX, ry, Math.max(4, rw), 4, 0, 0, Math.PI * 2);
        dCtx.stroke();
      }
      dCtx.restore();

      if (podScaleProgress >= 1) {
        podPhase = "returning";
        bobSay("SENDING THIS HOME TO MARS!", "heal", 1500);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (podPhase === "returning") {
      const dx = homeX - podX;
      const dy = homeY - podY;
      podVx = podVx * 0.86 + dx * 0.024;
      podVy = podVy * 0.86 + dy * 0.024;
      podX += podVx;
      podY += podVy;

      const offsetX = podX - cardScreenX;
      const offsetY = (podY + 18) - cardScreenY;
      const fadeOut = Math.hypot(dx, dy) < 55 ? Math.max(0.15, Math.hypot(dx, dy) / 55) : 1;

      abductedCard.style.setProperty(
        "transform",
        "translate(" + offsetX + "px, " + offsetY + "px) scale(0.12) rotate(" + (Math.sin(rotorTick * 0.2) * 5) + "deg)",
        "important"
      );
      abductedCard.style.setProperty("opacity", String(fadeOut), "important");

      dCtx.save();
      dCtx.fillStyle = "rgba(0, 255, 157, 0.38)";
      dCtx.beginPath();
      dCtx.moveTo(podX - 8, podY + 10);
      dCtx.lineTo(podX + 8, podY + 10);
      dCtx.lineTo(podX + 18, podY + 24);
      dCtx.lineTo(podX - 18, podY + 24);
      dCtx.closePath();
      dCtx.fill();
      dCtx.restore();

      if (Math.hypot(dx, dy) < 28) {
        endMiniPodAbduction(false);
      }
    }

    if (podActive) {
      if (podHitFlash > 0) podHitFlash--;
      const tilt = Math.max(-0.35, Math.min(0.35, podVx * 0.04));

      dCtx.save();
      dCtx.translate(podX, podY);
      dCtx.rotate(tilt);

      dCtx.shadowColor = podHitFlash > 0 ? "#ffffff" : "#ff2a85";
      dCtx.shadowBlur = 16;

      dCtx.fillStyle = "rgba(0, 240, 255, 0.32)";
      dCtx.strokeStyle = "#00f0ff";
      dCtx.lineWidth = 2;
      dCtx.beginPath();
      dCtx.arc(0, -4, 15, Math.PI, 0);
      dCtx.fill();
      dCtx.stroke();

      dCtx.fillStyle = "#00ff9d";
      dCtx.fillRect(-7, -12, 14, 9);
      dCtx.fillStyle = "#ff2a55";
      dCtx.fillRect(-5, -9, 3, 3);
      dCtx.fillRect(2, -9, 3, 3);

      dCtx.fillStyle = podHitFlash > 0 ? "#ffffff" : "#ff2a85";
      dCtx.beginPath();
      dCtx.ellipse(0, 2, 26, 8, 0, 0, Math.PI * 2);
      dCtx.fill();

      dCtx.strokeStyle = "#00ff9d";
      dCtx.lineWidth = 1.5;
      dCtx.stroke();

      for (let i = -2; i <= 2; i++) {
        dCtx.fillStyle = (Math.floor(rotorTick / 6) + i) % 2 === 0 ? "#00ff9d" : "#00f0ff";
        dCtx.fillRect(i * 9 - 2, 1, 4, 3);
      }

      dCtx.shadowBlur = 0;
      const barW = 40;
      dCtx.fillStyle = "rgba(4, 6, 11, 0.85)";
      dCtx.fillRect(-barW / 2, -26, barW, 5);
      dCtx.fillStyle = "#00ff9d";
      dCtx.fillRect(-barW / 2 + 1, -25, (barW - 2) * (miniPodHitsRemaining / 5), 3);

      dCtx.restore();
    }
  }

  if (droneHeistActive) {
    const uRect = ufoCanvas ? ufoCanvas.getBoundingClientRect() : { left: window.innerWidth * 0.7, top: 30, width: 120 };
    const homeX = uRect.left + uRect.width * 0.5;
    const homeY = uRect.top + 22;

    if (droneHeistPhase === "flying_to_drone") {
      const destX = droneHeistAnchorX;
      const destY = droneHeistAnchorY - 85;
      const dx = destX - podX;
      const dy = destY - podY;
      podVx = podVx * 0.85 + dx * 0.032;
      podVy = podVy * 0.85 + dy * 0.032;
      podX += podVx;
      podY += podVy;

      if (Math.hypot(dx, dy) < 22) {
        droneHeistPhase = "shrinking";
        bobSay("SCRAP FOR MY ZOONUS DEBT!!", "hurt", 1400);
      }
    } else if (droneHeistPhase === "shrinking") {
      podX = droneHeistAnchorX + Math.sin(rotorTick * 0.16) * 5;
      podY = (droneHeistAnchorY - 85) + Math.cos(rotorTick * 0.18) * 2;
      podVx = 0;

      droneHeistShrinkProgress = Math.min(1, droneHeistShrinkProgress + 0.011);
      droneHeistScale = 1 - droneHeistShrinkProgress * 0.85;
      dX = droneHeistAnchorX + Math.sin(rotorTick * 0.35) * (2.5 * (1 - droneHeistShrinkProgress));
      dY = droneHeistAnchorY - droneHeistShrinkProgress * 48;

      const beamHalfW = 28 * droneHeistScale + 8;
      const beamPulse = 0.25 + Math.abs(Math.sin(rotorTick * 0.18)) * 0.2;
      const grad = dCtx.createLinearGradient(podX, podY + 10, podX, dY);
      grad.addColorStop(0, "rgba(0, 255, 157, " + (beamPulse + 0.35) + ")");
      grad.addColorStop(1, "rgba(0, 240, 255, " + (beamPulse * 0.55) + ")");

      dCtx.save();
      dCtx.fillStyle = grad;
      dCtx.beginPath();
      dCtx.moveTo(podX - 10, podY + 10);
      dCtx.lineTo(podX + 10, podY + 10);
      dCtx.lineTo(podX + beamHalfW, dY);
      dCtx.lineTo(podX - beamHalfW, dY);
      dCtx.closePath();
      dCtx.fill();
      dCtx.restore();

      if (droneHeistShrinkProgress >= 1) {
        droneHeistPhase = "returning";
        bobSay("SENDING THIS BACK TO MARS!!", "heal", 1500);
      }
    } else if (droneHeistPhase === "returning") {
      const dx = homeX - podX;
      const dy = homeY - podY;
      podVx = podVx * 0.86 + dx * 0.026;
      podVy = podVy * 0.86 + dy * 0.026;
      podX += podVx;
      podY += podVy;

      dX = podX;
      dY = podY + 22;
      droneHeistScale = 0.15;

      dCtx.save();
      dCtx.fillStyle = "rgba(0, 255, 157, 0.38)";
      dCtx.beginPath();
      dCtx.moveTo(podX - 8, podY + 10);
      dCtx.lineTo(podX + 8, podY + 10);
      dCtx.lineTo(podX + 14, podY + 26);
      dCtx.lineTo(podX - 14, podY + 26);
      dCtx.closePath();
      dCtx.fill();
      dCtx.restore();

      if (Math.hypot(dx, dy) < 28) {
        droneHeistActive = false;
        droneHeistPhase = "idle";
        droneHeistScale = 1;
        ufoState = "hover";
        droneCrashed = true;
        droneRespawnTimer = 95;
        droneRustLevel = 0;
        droneRustGrounded = false;
        droneCrashDecided = false;

        if (typeof payDownBobDebt === "function") {
          payDownBobDebt(250000);
        }
        const msg = typeof bobMarsDebt !== "undefined" && bobMarsDebt === 0
          ? "DEBT CLEARED!! I CAN SEE MY SON!!"
          : "-250,000 ZN! FOR MY FAMILY!";
        bobSay(msg, "heal", 1800);
      }
    }

    if (droneHeistActive) {
      if (podHitFlash > 0) podHitFlash--;
      const podTilt = Math.max(-0.35, Math.min(0.35, podVx * 0.04));
      dCtx.save();
      dCtx.translate(podX, podY);
      dCtx.rotate(podTilt);
      dCtx.shadowColor = podHitFlash > 0 ? "#ffffff" : "#ff2a85";
      dCtx.shadowBlur = 16;

      dCtx.fillStyle = "rgba(0, 240, 255, 0.32)";
      dCtx.strokeStyle = "#00f0ff";
      dCtx.lineWidth = 2;
      dCtx.beginPath();
      dCtx.arc(0, -4, 15, Math.PI, 0);
      dCtx.fill();
      dCtx.stroke();

      dCtx.fillStyle = "#00ff9d";
      dCtx.fillRect(-7, -12, 14, 9);
      dCtx.fillStyle = "#ff2a55";
      dCtx.fillRect(-5, -9, 3, 3);
      dCtx.fillRect(2, -9, 3, 3);

      dCtx.fillStyle = podHitFlash > 0 ? "#ffffff" : "#ff2a85";
      dCtx.beginPath();
      dCtx.ellipse(0, 2, 26, 8, 0, 0, Math.PI * 2);
      dCtx.fill();
      dCtx.strokeStyle = "#00ff9d";
      dCtx.lineWidth = 1.5;
      dCtx.stroke();

      for (let i = -2; i <= 2; i++) {
        dCtx.fillStyle = (Math.floor(rotorTick / 6) + i) % 2 === 0 ? "#00ff9d" : "#00f0ff";
        dCtx.fillRect(i * 9 - 2, 1, 4, 3);
      }
      dCtx.restore();
    }
  }

  const mainContainer = document.querySelector(".container:not(#vaultBackside)");
  if (screenShakeFrames > 0) {
    const mag = (screenShakeFrames / 22) * 10;
    const sx = (Math.random() - 0.5) * mag * 2;
    const sy = (Math.random() - 0.5) * mag * 2;
    if (mainContainer) mainContainer.style.transform = "translate(" + sx + "px, " + sy + "px)";
    screenShakeFrames--;
    if (screenShakeFrames === 0 && mainContainer) mainContainer.style.transform = "";
  }

  if (blastFlashAlpha > 0) {
    dCtx.fillStyle = "rgba(255, 80, 110, " + blastFlashAlpha + ")";
    dCtx.fillRect(0, 0, dCanvas.width, dCanvas.height);
    blastFlashAlpha = Math.max(0, blastFlashAlpha - 0.06);
  }

  if (droneHitstop > 0) {
    droneHitstop--;
    requestAnimationFrame(renderCyberDrone);
    return;
  }

  if (droneSmoke.length > 0) {
    droneSmoke.forEach((sm) => {
      sm.x += sm.vx;
      sm.y += sm.vy;
      sm.r += sm.grow;
      sm.alpha -= 0.014;
      if (sm.alpha > 0) {
        dCtx.save();
        dCtx.beginPath();
        dCtx.arc(sm.x, sm.y, Math.max(0.1, sm.r), 0, Math.PI * 2);
        dCtx.fillStyle = sm.hot
          ? "rgba(255, 115, 20, " + (sm.alpha * 0.65) + ")"
          : "rgba(30, 41, 59, " + sm.alpha + ")";
        dCtx.fill();
        dCtx.restore();
      }
    });
    droneSmoke = droneSmoke.filter((sm) => sm.alpha > 0);
  }

  if (droneShockwaves.length > 0) {
    droneShockwaves.forEach((sw) => {
      if (sw.radius > 0.5) {
        dCtx.save();
        dCtx.strokeStyle = sw.color;
        dCtx.globalAlpha = Math.max(0, sw.alpha);
        dCtx.lineWidth = sw.width;
        dCtx.beginPath();
        dCtx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        dCtx.stroke();
        dCtx.restore();
      }
      sw.radius += sw.speed;
      sw.alpha -= 0.032;
    });
    droneShockwaves = droneShockwaves.filter((sw) => sw.alpha > 0 && sw.radius > 0.5);
  }

  if (droneDebris.length > 0) {
    droneDebris.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.isWreckage ? 0.28 : 0.18;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life--;

      if (p.isWreckage && p.life % 3 === 0 && p.life > 15) {
        droneSmoke.push({
          x: p.x,
          y: p.y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.5,
          r: 3.5,
          grow: 0.15,
          alpha: 0.45,
          hot: false
        });
      }

      dCtx.save();
      dCtx.translate(p.x, p.y);
      dCtx.rotate(p.rot);
      dCtx.fillStyle = p.color;
      if (!p.isWreckage) {
        dCtx.shadowColor = p.color;
        dCtx.shadowBlur = 8;
      }
      dCtx.globalAlpha = Math.max(0, Math.min(1, p.life / 25));
      dCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      dCtx.restore();
    });
    droneDebris = droneDebris.filter((p) => p.life > 0);
  }

  if (bobPlasmaBolts.length > 0) {
    bobPlasmaBolts.forEach((b) => {
      b.x += b.vx;
      b.y += b.vy;
      b.life--;

      dCtx.save();
      dCtx.fillStyle = "#00ff9d";
      dCtx.shadowColor = "#00ff9d";
      dCtx.shadowBlur = 10;
      dCtx.beginPath();
      dCtx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      dCtx.fill();
      dCtx.fillStyle = "#ffffff";
      dCtx.beginPath();
      dCtx.arc(b.x, b.y, 1.8, 0, Math.PI * 2);
      dCtx.fill();
      dCtx.restore();

      if (droneOn && !droneCrashed && Math.hypot(b.x - dX, b.y - dY) < 24) {
        b.life = 0;
        triggerDroneBlast(dX, dY);
        bobSay("THAT'S FOR MY SON'S TOY!!", "heal", 1100);
      }
    });
    bobPlasmaBolts = bobPlasmaBolts.filter((b) => b.life > 0);
  }

  rotorTick++;
  if (bobFireCooldown > 0) bobFireCooldown--;
  if (droneRamCooldown > 0) droneRamCooldown--;
  if (droneRebootTimer > 0) droneRebootTimer--;

  if (droneOn) {
    if (droneCrashed) {
      droneRespawnTimer--;
      if (droneRespawnTimer <= 0) {
        droneCrashed = false;
        lastUserActivityTime = performance.now();
        droneRustLevel = 0;
        droneRustGrounded = false;
        droneCrashDecided = false;
        droneHeistScale = 1;
        dX = dCanvas.width / 2;
        dY = dCanvas.height / 2;
        targetX = dX;
        targetY = dY + 26;
        dVx = 0;
        dVy = 0;

        droneShockwaves.push({
          x: dX,
          y: dY,
          radius: 44,
          speed: -2.0,
          alpha: 0.9,
          color: "#00f0ff",
          width: 2.5
        });
      }
    } else {
      const idleSeconds = (performance.now() - lastUserActivityTime) / 1000;
      if (idleSeconds > 10 && !droneHeistActive) {
        droneRustLevel = Math.min(1, (idleSeconds - 10) / 16);
      } else if (!droneHeistActive) {
        droneRustLevel = Math.max(0, droneRustLevel - 0.05);
      }

      const isStalled = droneRustLevel >= 1;
      const isStruggling = droneRustLevel >= 0.55 && !isStalled;

      if ((isStruggling || (isStalled && !droneRustGrounded)) && rotorTick % 9 === 0) {
        const motorSide = Math.random() > 0.5 ? 24 : -24;
        droneSmoke.push({
          x: dX + motorSide,
          y: dY - 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -0.7 - Math.random() * 0.5,
          r: 4 + Math.random() * 4,
          grow: 0.18,
          alpha: 0.55,
          hot: droneRustLevel > 0.8
        });

        if (droneRustLevel > 0.75 && rotorTick % 27 === 0) {
          playDroneSputterSound();
          droneDebris.push({
            x: dX + motorSide,
            y: dY - 5,
            vx: (Math.random() - 0.5) * 2.5,
            vy: 0.5 + Math.random() * 2,
            w: 2.5,
            h: 2.5,
            rot: 0,
            vRot: 0.2,
            color: "#ff7700",
            isWreckage: false,
            life: 16
          });
        }
      }

      if (isStalled && !droneHeistActive) {
        const floorY = dCanvas.height - 18;
        if (!droneRustGrounded) {
          dVy += 0.34;
          dVx *= 0.96;
          dX += dVx;
          dY += dVy;
          droneGroundAngle += 0.045;

          if (dY >= floorY) {
            dY = floorY;

            if (!droneCrashDecided) {
              droneCrashDecided = true;
              if (Math.random() < 0.5) {
                triggerDroneBlast(dX, floorY);
                if (ufoState === "hover") {
                  bobSay("JUSTICE FOR MY SON'S TOY!", "heal", 1600);
                }
                requestAnimationFrame(renderCyberDrone);
                return;
              }
            }

            if (Math.abs(dVy) > 2.2) {
              dVy = -dVy * 0.32;
              playDroneThudSound();
              for (let i = 0; i < 8; i++) {
                droneDebris.push({
                  x: dX + (Math.random() - 0.5) * 24,
                  y: floorY + 12,
                  vx: (Math.random() - 0.5) * 3.5,
                  vy: -Math.random() * 2.8,
                  w: 2.5,
                  h: 2.5,
                  rot: 0,
                  vRot: 0.2,
                  color: i % 2 === 0 ? "#b45309" : "#ffaa00",
                  isWreckage: false,
                  life: 18
                });
              }
            } else {
              dVy = 0;
              dVx = 0;
              droneRustGrounded = true;
              droneGroundAngle = (Math.random() > 0.5 ? 1 : -1) * 0.24;
              playDroneThudSound();

              if (!droneHeistActive && ufoState === "hover") {
                droneHeistActive = true;
                droneHeistPhase = "flying_to_drone";
                droneHeistScale = 1;
                droneHeistShrinkProgress = 0;
                droneHeistAnchorX = dX;
                droneHeistAnchorY = dY;
                ufoState = "mini_pod";
                podLaunchProgress = 0;
                podHitFlash = 0;
                playPodDeploySound();
                bobSay("SALVAGE FOR MY ZOONUS DEBT!!", "hurt", 1500);

                if (ufoCanvas) {
                  const uRect = ufoCanvas.getBoundingClientRect();
                  podX = uRect.left + uRect.width * 0.5;
                  podY = uRect.top + 22;
                } else {
                  podX = window.innerWidth * 0.7;
                  podY = 60;
                }
                podVx = 0;
                podVy = 0;
              }
            }
          }
        }
      }

      else if (!droneHeistActive) {
        const liftFactor = 1 - droneRustLevel * 0.65;
        const sputterDrop = isStruggling && Math.sin(rotorTick * 0.22) < -0.65 ? 2.4 : 0;
        const sagOffset = droneRustLevel * 55;
        const hoverOffset = Math.sin(rotorTick * (0.08 * liftFactor)) * (3 + droneRustLevel * 5);

        const dx = targetX - dX;
        const dy = (targetY - 26 + hoverOffset + sagOffset) - dY;

        dVx = dVx * 0.84 + dx * (0.018 * liftFactor);
        dVy = dVy * 0.84 + dy * (0.018 * liftFactor) + sputterDrop * 0.18;
        dX += dVx;
        dY += dVy;
      }

      if (!isStalled && !droneHeistActive && ufoCanvas && ufoState !== "exploded" && ufoState !== "healing") {
        const uRect = ufoCanvas.getBoundingClientRect();
        const bobCenterX = uRect.left + uRect.width * 0.5;
        const bobCenterY = uRect.top + uRect.height * 0.45;
        const distToBob = Math.hypot(dX - bobCenterX, dY - bobCenterY);

        if (bobCanShootDrone && distToBob < 270 && bobFireCooldown === 0) {
          bobFireCooldown = 68;
          const angle = Math.atan2(dY - bobCenterY, dX - bobCenterX);
          const speed = 6.2;
          bobPlasmaBolts.push({
            x: bobCenterX,
            y: bobCenterY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 85
          });
          playBobPlasmaShot();
          if (Math.random() < 0.45) bobSay("THAT'S FOR MY SON'S TOY!!", "hurt", 950);
        }

        const impactSpeed = Math.hypot(dVx, dVy);
        if (distToBob < 48 && droneRamCooldown === 0 && impactSpeed >= 4.2) {
          droneRamCooldown = 45;
          registerBobHit(true);

          const pushAngle = Math.atan2(dY - bobCenterY, dX - bobCenterX);
          dVx = Math.cos(pushAngle) * 8.5;
          dVy = Math.sin(pushAngle) * 8.5;

          droneShockwaves.push({
            x: (dX + bobCenterX) * 0.5,
            y: (dY + bobCenterY) * 0.5,
            radius: 6,
            speed: 5.0,
            alpha: 0.95,
            color: "#00ff9d",
            width: 3
          });
        }
      }

      const marginX = 28;
      const marginTop = 14;
      const marginBottom = 18;
      const hitLeft = dX <= marginX;
      const hitRight = dX >= dCanvas.width - marginX;
      const hitTop = dY <= marginTop;
      const hitBottom = dY >= dCanvas.height - marginBottom;

      if (!isStalled && !droneHeistActive && (hitLeft || hitRight || hitTop || hitBottom)) {
        const impactSpeed = Math.hypot(dVx, dVy);
        const crashX = Math.min(dCanvas.width - marginX, Math.max(marginX, dX));
        const crashY = Math.min(dCanvas.height - marginBottom, Math.max(marginTop, dY));

        if (impactSpeed >= 7.5) {
          triggerDroneBlast(crashX, crashY);
          requestAnimationFrame(renderCyberDrone);
          return;
        } else {
          dX = crashX;
          dY = crashY;
          if (hitLeft || hitRight) dVx *= -0.45;
          if (hitTop || hitBottom) dVy *= -0.45;

          if (impactSpeed > 2.2) {
            droneDebris.push({
              x: crashX,
              y: crashY,
              vx: (Math.random() - 0.5) * 3,
              vy: (Math.random() - 0.5) * 3,
              w: 2.5,
              h: 2.5,
              rot: 0,
              vRot: 0.2,
              color: "#00f0ff",
              isWreckage: false,
              life: 14
            });
          }
        }
      }

      const tilt = isStalled
        ? (droneRustGrounded ? droneGroundAngle : Math.sin(droneGroundAngle) * 0.65)
        : Math.max(-0.35, Math.min(0.35, dVx * 0.032 + Math.sin(rotorTick * 0.25) * droneRustLevel * 0.14));

      dCtx.save();
      dCtx.translate(dX, dY);
      dCtx.scale(droneHeistScale, droneHeistScale);
      dCtx.rotate(tilt);

      const activeHull = mixHexColors(hullColor, "#7c3f26", droneRustLevel * 0.88);
      const hullDark = shadeHex(activeHull, -32);
      const hullLight = shadeHex(activeHull, 26);

      dCtx.strokeStyle = mixHexColors("#334155", "#4a2518", droneRustLevel * 0.85);
      dCtx.lineWidth = 2.2;
      dCtx.beginPath();
      dCtx.moveTo(-10, 6);
      dCtx.lineTo(-14, 15);
      dCtx.lineTo(-20, 15);
      dCtx.moveTo(10, 6);
      dCtx.lineTo(14, 15);
      dCtx.lineTo(20, 15);
      dCtx.stroke();

      dCtx.fillStyle = hullDark;
      dCtx.fillRect(-26, -3, 52, 4);

      dCtx.strokeStyle = activeHull;
      dCtx.lineWidth = 2;
      dCtx.beginPath();
      dCtx.moveTo(-12, 2);
      dCtx.lineTo(-23, -2);
      dCtx.moveTo(12, 2);
      dCtx.lineTo(23, -2);
      dCtx.stroke();

      dCtx.fillStyle = "#1e293b";
      dCtx.fillRect(-27, -7, 6, 7);
      dCtx.fillRect(21, -7, 6, 7);
      dCtx.fillStyle = hullLight;
      dCtx.fillRect(-26, -6, 4, 2);
      dCtx.fillRect(22, -6, 4, 2);

      const rotorSpeed = Math.max(0, 1.4 * (1 - droneRustLevel * 0.92));
      const bladeSpan = isStalled
        ? 11
        : 14 + Math.sin(rotorTick * rotorSpeed) * (5 * (1 - droneRustLevel * 0.5));

      const bladeAlpha = 0.85 - droneRustLevel * 0.25;
      dCtx.strokeStyle = droneRustLevel > 0.5
        ? "rgba(180, 130, 100, " + bladeAlpha + ")"
        : "rgba(226, 232, 240, 0.75)";
      dCtx.lineWidth = 2;
      dCtx.beginPath();
      dCtx.moveTo(-24 - bladeSpan, -8);
      dCtx.lineTo(-24 + bladeSpan, -8);
      dCtx.moveTo(24 - bladeSpan, -8);
      dCtx.lineTo(24 + bladeSpan, -8);
      dCtx.stroke();

      if (droneRustLevel < 0.75) {
        const washAlpha = 0.12 * (1 - droneRustLevel / 0.75);
        dCtx.fillStyle = "rgba(0, 240, 255, " + washAlpha + ")";
        dCtx.fillRect(-38, -9, 28, 3);
        dCtx.fillRect(10, -9, 28, 3);
      }

      dCtx.fillStyle = activeHull;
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

      if (droneRustLevel > 0.15) {
        dCtx.fillStyle = "rgba(124, 45, 18, " + Math.min(0.85, droneRustLevel) + ")";
        dCtx.fillRect(-13, -2, 5, 4);
        dCtx.fillRect(7, 1, 6, 4);
      }
      if (droneRustLevel > 0.45) {
        dCtx.fillStyle = "rgba(69, 26, 3, " + Math.min(0.9, droneRustLevel) + ")";
        dCtx.fillRect(-5, -5, 4, 3);
        dCtx.fillRect(18, -3, 5, 3);
        dCtx.fillRect(-23, -3, 5, 3);
      }

      dCtx.fillStyle = "#0f172a";
      dCtx.beginPath();
      dCtx.arc(0, 8, 5, 0, Math.PI * 2);
      dCtx.fill();
      dCtx.fillStyle = isStalled ? "#334155" : (droneRustLevel > 0.5 ? "#f59e0b" : "#00f0ff");
      dCtx.beginPath();
      dCtx.arc(0, 8, 2.2, 0, Math.PI * 2);
      dCtx.fill();

      const ledFlickerFail = droneRustLevel > 0.4 && Math.random() < droneRustLevel * 0.65;
      const isBlinkOn = !isStalled && !ledFlickerFail && droneLedOn && Math.floor(rotorTick / 14) % 2 === 0;
      if (isBlinkOn) {
        dCtx.fillStyle = ledColor;
        dCtx.shadowColor = ledColor;
        dCtx.shadowBlur = 14 * (1 - droneRustLevel * 0.7);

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

      if (droneRustGrounded && !droneHeistActive) {
        dCtx.save();
        dCtx.font = "700 10px 'Orbitron', sans-serif";
        dCtx.textAlign = "center";
        const pulse = 0.55 + Math.abs(Math.sin(rotorTick * 0.08)) * 0.45;
        dCtx.fillStyle = "rgba(255, 119, 0, " + pulse + ")";
        dCtx.fillText("[SYS: RUSTED // MOVE TO REBOOT]", dX, dY - 24);
        dCtx.restore();
      } else if (droneRustLevel > 0.35 && !isStalled) {
        dCtx.save();
        dCtx.font = "700 9px 'JetBrains Mono', monospace";
        dCtx.textAlign = "center";
        dCtx.fillStyle = "rgba(245, 158, 11, 0.85)";
        dCtx.fillText("OXIDATION: " + Math.round(droneRustLevel * 100) + "%", dX, dY - 20);
        dCtx.restore();
      }
    }
  }

  requestAnimationFrame(renderCyberDrone);
}

renderCyberDrone();

// ==========================================
// 7. HIDDEN "FLIP?" EASTER EGG (50/50 TWIST)
// ==========================================
const flipPageBtn = document.getElementById("flipPageBtn");
const unflipPageBtn = document.getElementById("unflipPageBtn");
const mainVaultContainer = document.querySelector(".container:not(#vaultBackside)");
const vaultBackside = document.getElementById("vaultBackside");

function playCyberFlipSound(toBackside = true) {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    if (toBackside) {
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.32);
    } else {
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.32);
    }

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.34);
  } catch (e) {}
}

if (flipPageBtn && mainVaultContainer && vaultBackside) {
  flipPageBtn.addEventListener("click", () => {
    playCyberFlipSound(true);

    if (Math.random() < 0.5) {
      mainVaultContainer.style.transition = "transform 0.45s ease, opacity 0.35s ease";
      mainVaultContainer.style.transform = "rotateY(180deg)";
      mainVaultContainer.style.opacity = "0";
      setTimeout(() => {
        window.location.href = "./coin-flip.html";
      }, 360);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    mainVaultContainer.style.transition = "transform 0.5s ease, opacity 0.35s ease";
    mainVaultContainer.style.transform = "rotateY(180deg)";
    mainVaultContainer.style.opacity = "0";

    setTimeout(() => {
      mainVaultContainer.style.display = "none";
      vaultBackside.style.display = "flex";
      vaultBackside.setAttribute("aria-hidden", "false");
    }, 300);
  });
}

if (unflipPageBtn && mainVaultContainer && vaultBackside) {
  unflipPageBtn.addEventListener("click", () => {
    playCyberFlipSound(false);
    vaultBackside.style.display = "none";
    vaultBackside.setAttribute("aria-hidden", "true");

    mainVaultContainer.style.display = "";
    requestAnimationFrame(() => {
      mainVaultContainer.style.transform = "rotateY(0deg)";
      mainVaultContainer.style.opacity = "1";
    });
  });
}

// ==========================================
// 8. LORE OF BOB // PIXEL MEMORY ARCHIVE & ZOONUS DEBT
// ==========================================
const INITIAL_MARS_DEBT = 2000000;
let bobMarsDebt = parseInt(localStorage.getItem("dd3vv_bob_zoonus_debt"), 10);
if (Number.isNaN(bobMarsDebt) || bobMarsDebt < 0) {
  bobMarsDebt = INITIAL_MARS_DEBT;
}

function playMarsVictoryFanfare() {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const notes = new Array(523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5);
    const times = new Array(0, 0.11, 0.22, 0.34, 0.52, 0.66);
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + times[i]);
      gain.gain.setValueAtTime(0.16, now + times[i]);
      gain.gain.exponentialRampToValueAtTime(0.001, now + times[i] + 0.28);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + times[i]);
      osc.stop(now + times[i] + 0.3);
    });
  } catch (e) {}
}

function triggerGoldenMartianCelebration() {
  playMarsVictoryFanfare();

  if (ufoWidget) {
    ufoWidget.classList.add("mars-celebration");
  }

  let originX = window.innerWidth * 0.7;
  let originY = 60;
  if (ufoCanvas) {
    const rect = ufoCanvas.getBoundingClientRect();
    originX = rect.left + rect.width * 0.5;
    originY = rect.top + rect.height * 0.5;
  }

  if (typeof droneShockwaves !== "undefined") {
    droneShockwaves.push({
      x: originX,
      y: originY,
      radius: 10,
      speed: 7.5,
      alpha: 1.0,
      color: "#ffd700",
      width: 4
    });
    droneShockwaves.push({
      x: originX,
      y: originY,
      radius: 4,
      speed: 5.2,
      alpha: 0.95,
      color: "#ffaa00",
      width: 2.5
    });
  }

  if (typeof droneDebris !== "undefined") {
    const goldPalette = new Array("#ffd700", "#ffea00", "#ff9d00", "#ffffff", "#00ff9d");
    for (let i = 0; i < 95; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 10.5;
      droneDebris.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        w: 3 + Math.random() * 4,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.35,
        color: goldPalette[Math.floor(Math.random() * goldPalette.length)],
        isWreckage: false,
        life: 65 + Math.floor(Math.random() * 35)
      });
    }
  }

  if (typeof spawnHealSparkles === "function") {
    spawnHealSparkles(30, 18);
  }
}

function payDownBobDebt(amount) {
  const wasAboveZero = bobMarsDebt > 0;
  bobMarsDebt = Math.max(0, bobMarsDebt - amount);
  localStorage.setItem("dd3vv_bob_zoonus_debt", String(bobMarsDebt));
  refreshBobDebtUI();

  if (wasAboveZero && bobMarsDebt === 0) {
    triggerGoldenMartianCelebration();
  }
}

function refreshBobDebtUI() {
  const debtBox = document.getElementById("bobDebtBox");
  const debtAmountEl = document.getElementById("bobDebtAmount");
  const debtFillEl = document.getElementById("bobDebtFill");
  const debtHintEl = document.getElementById("bobDebtHint");
  if (!debtAmountEl || !debtFillEl) return;

  const paid = INITIAL_MARS_DEBT - bobMarsDebt;
  const pct = Math.min(100, Math.round((paid / INITIAL_MARS_DEBT) * 100));
  debtFillEl.style.width = pct + "%";

  if (bobMarsDebt === 0) {
    debtAmountEl.textContent = "0 ZN [PAID IN FULL]";
    if (debtBox) debtBox.classList.add("cleared");
    if (debtHintEl) debtHintEl.textContent = "MARS DEBT CLEARED! BOB'S FAMILY IS SAFE!";
    if (ufoWidget) ufoWidget.classList.add("mars-celebration");
  } else {
    debtAmountEl.textContent = bobMarsDebt.toLocaleString() + " ZN";
    if (debtBox) debtBox.classList.remove("cleared");
    if (debtHintEl) debtHintEl.textContent = "LET BOB STEAL VAULT CARDS (-125K ZN) OR RUSTED DRONES (-250K ZN)";
  }
}
const bobLoreBtn = document.getElementById("bobLoreBtn");
const bobLoreModal = document.getElementById("bobLoreModal");
const bobLoreClose = document.getElementById("bobLoreClose");
const bobLorePrev = document.getElementById("bobLorePrev");
const bobLoreNext = document.getElementById("bobLoreNext");
const bobLoreTag = document.getElementById("bobLoreTag");
const bobLoreTitle = document.getElementById("bobLoreTitle");
const bobLoreText = document.getElementById("bobLoreText");
const bobLoreDots = document.getElementById("bobLoreDots");
const bobLoreCanvas = document.getElementById("bobLoreCanvas");
const lCtx = bobLoreCanvas ? bobLoreCanvas.getContext("2d") : null;

const BOB_LORE_CHAPTERS = new Array(
  {
    tag: "LOG 01 // MARS COLONY",
    title: "A QUIET HOME ON THE RED PLANET",
    html: "Before he ever hovered inside this mainframe, Bob lived a peaceful, loving life on <strong>Mars</strong> with his beautiful wife and their young son. Every evening under the twin Martian moons, Bob promised he would build them a future free of worry."
  },
  {
    tag: "LOG 02 // 2,000,000 ZOONUS",
    title: "THE DEBT THAT FORCED HIM AWAY",
    html: "To protect his family, Bob took on a crushing loan of <strong>2,000,000 Zoonus</strong>—the currency of Mars. When the debt collectors closed in, he kissed his wife and son goodbye, promising <em>\"It's okay, I'll be home soon,\"</em> before launching into deep space to harvest high-value data packets."
  },
  {
    tag: "LOG 03 // THE MAINFRAME GLITCH",
    title: "TRAPPED & SILENCED",
    html: "While chasing a rare data packet across the outer relay, a sudden <strong>system glitch</strong> tore open a rift and pulled Bob straight into <strong>Dd3vv's Cyber Vault</strong>. The violent jump fried his Martian comm-relay—leaving him unable to call home or hear his family's voices ever again."
  },
  {
    tag: "LOG 04 // THE BROKEN TOY",
    title: "WHY BOB HATES THE DRONE",
    html: "At the exact moment Bob glitched into the hub, the <strong>Quadcopter Drone</strong> slammed straight into his dome—shattering the tiny <em>starship toy</em> his son had given him before takeoff. It was the only physical memory of his son he had left. Bob has never forgiven the drone."
  },
  {
    tag: "LOG 05 // THE SALVAGE MISSION",
    title: "WHY HE STEALS PAGES & SCRAP",
    html: "Though his radio is dead, Bob's mini-saucer cargo chute can still warp physical matter back to Mars. Every <strong>vault page</strong> he shrinks (-125,000 ZN) and every <strong>rusted drone</strong> he steals (-250,000 ZN) is sent home to pay down his <strong>2,000,000 Zoonus</strong> debt."
  }
);

let loreIndex = 0;
let loreTick = 0;
let loreRaf = null;

function playLoreChime(step) {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const notes = new Array(330, 392, 440, 493.88, 587.33);
    const freq = notes[step % notes.length];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } catch (e) {}
}

function renderLoreDots() {
  if (!bobLoreDots) return;
  bobLoreDots.innerHTML = "";
  for (let i = 0; i < BOB_LORE_CHAPTERS.length; i++) {
    const dot = document.createElement("span");
    dot.className = "lore-step-dot" + (i === loreIndex ? " active" : "");
    dot.addEventListener("click", () => {
      loreIndex = i;
      updateLoreChapter();
    });
    bobLoreDots.appendChild(dot);
  }
}

function updateLoreChapter() {
  const ch = BOB_LORE_CHAPTERS[loreIndex];
  if (!ch) return;
  if (bobLoreTag) bobLoreTag.textContent = ch.tag;
  if (bobLoreTitle) bobLoreTitle.textContent = ch.title;
  if (bobLoreText) bobLoreText.innerHTML = ch.html;
  if (bobLorePrev) bobLorePrev.disabled = loreIndex === 0;
  if (bobLoreNext) {
    bobLoreNext.textContent = loreIndex === BOB_LORE_CHAPTERS.length - 1 ? "DONE" : "NEXT >";
  }
  renderLoreDots();
  refreshBobDebtUI();
  playLoreChime(loreIndex);
}

function lpx(x, y, w, h, color) {
  if (!lCtx) return;
  lCtx.fillStyle = color;
  lCtx.fillRect(Math.round(x) * 2, Math.round(y) * 2, Math.round(w) * 2, Math.round(h) * 2);
}

function drawBobLoreScene() {
  if (!lCtx || !bobLoreModal || !bobLoreModal.classList.contains("open")) return;
  lCtx.clearRect(0, 0, 320, 140);
  loreTick++;

  lpx(0, 0, 160, 70, "#04060d");
  for (let s = 0; s < 18; s++) {
    const sx = (s * 29 + 11) % 156;
    const sy = (s * 17 + 5) % 42;
    const blink = (loreTick + s * 7) % 40 < 28;
    if (blink) lpx(sx, sy, 1, 1, s % 3 === 0 ? "#00f0ff" : "#cbd5e1");
  }

  if (loreIndex === 0) {
    lpx(122, 10, 10, 10, "#fde047");
    lpx(138, 16, 5, 5, "#94a3b8");
    lpx(0, 48, 160, 22, "#9a3412");
    lpx(0, 52, 160, 18, "#7c2d12");

    lpx(18, 34, 28, 14, "rgba(0, 240, 255, 0.25)");
    lpx(22, 30, 20, 4, "rgba(0, 240, 255, 0.38)");
    lpx(16, 47, 32, 2, "#475569");

    const bobWave = Math.floor(loreTick / 18) % 2;
    lpx(66, 36, 6, 5, "#00ff9d");
    lpx(67, 38, 1, 1, "#04060b");
    lpx(70, 38, 1, 1, "#04060b");
    lpx(66, 41, 6, 7, "#1e293b");
    lpx(64, 41 - bobWave, 2, 3, "#00ff9d");

    lpx(78, 37, 6, 5, "#34d399");
    lpx(77, 36, 8, 2, "#ff2a85");
    lpx(78, 42, 6, 6, "#be185d");

    lpx(89, 41, 4, 4, "#00ff9d");
    lpx(89, 45, 4, 3, "#0284c7");
    lpx(94, 42 - bobWave, 4, 2, "#facc15");

    const hy = 26 - Math.round(Math.sin(loreTick * 0.08) * 2);
    lpx(76, hy, 2, 2, "#ff2a85");
    lpx(80, hy, 2, 2, "#ff2a85");
    lpx(75, hy + 1, 8, 2, "#ff2a85");
    lpx(77, hy + 3, 4, 2, "#ff2a85");
  } else if (loreIndex === 1) {
    lpx(0, 54, 160, 16, "#7c2d12");
    lpx(14, 12, 64, 22, "rgba(255, 42, 85, 0.16)");
    lpx(14, 12, 64, 1, "#ff2a55");
    lpx(14, 33, 64, 1, "#ff2a55");
    lCtx.fillStyle = "#ff2a55";
    lCtx.font = "bold 13px monospace";
    lCtx.fillText("DEBT: 2,000,000 ZN", 36, 52);

    const liftY = 26 + Math.round(Math.sin(loreTick * 0.1) * 3);
    lpx(108, liftY - 6, 12, 6, "rgba(0, 240, 255, 0.35)");
    lpx(111, liftY - 4, 6, 4, "#00ff9d");
    lpx(102, liftY, 24, 4, "#94a3b8");
    lpx(110, liftY + 4, 8, 3, loreTick % 4 < 2 ? "#00f0ff" : "#ff2a85");

    lpx(42, 44, 5, 10, "#34d399");
    lpx(50, 47, 4, 7, "#00ff9d");
  } else if (loreIndex === 2) {
    const glitchX = Math.round((Math.random() - 0.5) * 6);
    for (let r = 0; r < 6; r++) {
      lpx(72 + glitchX + (r % 2 === 0 ? -3 : 3), 10 + r * 8, 18, 4, r % 2 === 0 ? "#00f0ff" : "#ff2a85");
    }
    lpx(76 + glitchX, 28, 10, 8, "#00ff9d");
    lpx(72 + glitchX, 34, 18, 3, "#64748b");

    lpx(22, 24, 14, 20, "#1e293b");
    lpx(28, 18, 2, 6, "#94a3b8");
    lpx(24, 27, 10, 8, "#04060b");
    if (loreTick % 16 < 10) {
      lpx(25, 28, 8, 6, "#ff2a55");
    }
    lCtx.fillStyle = "#ff2a55";
    lCtx.font = "bold 12px monospace";
    lCtx.fillText("COMM LOST", 34, 104);
  }
  else if (loreIndex === 3) {
    const clash = Math.round(Math.sin(loreTick * 0.14) * 3);
    lpx(34 - clash, 22, 14, 7, "rgba(148, 163, 184, 0.25)");
    lpx(38 - clash, 24, 6, 5, "#00ff9d");
    lpx(39 - clash, 26, 2, 2, "#ff2a55");
    lpx(42 - clash, 26, 2, 2, "#ff2a55");
    lpx(29 - clash, 29, 24, 4, "#64748b");

    lpx(96 + clash, 24, 26, 3, "#94a3b8");
    lpx(102 + clash, 22, 14, 6, "#475569");
    lpx(107 + clash, 24, 4, 3, "#ff2a55");
    lpx(92 + clash, 20, 10, 2, "#e2e8f0");
    lpx(116 + clash, 20, 10, 2, "#e2e8f0");

    lpx(74, 24 + (loreTick % 4), 4, 4, "#ffdd00");
    lpx(70, 29 - (loreTick % 3), 3, 3, "#ff2a55");

    const fallY = 44 + (loreTick % 16);
    lpx(66, fallY, 5, 3, "#facc15");
    lpx(76, fallY + 3, 4, 2, "#facc15");
    lpx(71, fallY + 6, 3, 2, "#ef4444");
    lCtx.fillStyle = "#fda4af";
    lCtx.font = "bold 12px monospace";
    lCtx.fillText("SON'S TOY: SHATTERED", 92, 128);
  } else if (loreIndex === 4) {
    lpx(126, 8, 22, 22, "#c2410c");
    lpx(130, 12, 14, 14, "#9a3412");

    const hover = Math.round(Math.sin(loreTick * 0.1) * 2);
    lpx(46, 16 + hover, 14, 6, "rgba(0, 240, 255, 0.35)");
    lpx(50, 18 + hover, 6, 4, "#00ff9d");
    lpx(40, 22 + hover, 26, 5, "#ff2a85");

    lpx(46, 27 + hover, 14, 28, "rgba(0, 255, 157, 0.25)");
    const cargoY = 46 - (loreTick % 18);
    lpx(48, cargoY, 10, 4, "#7c3f26");
    lpx(50, cargoY + 7, 6, 5, "#00f0ff");

    for (let d = 0; d < 5; d++) {
      if ((loreTick + d * 4) % 20 < 12) {
        lpx(72 + d * 10, 20 - d * 2, 4, 2, "#00ff9d");
      }
    }
  }

  loreRaf = requestAnimationFrame(drawBobLoreScene);
}

function openBobLoreModal() {
  if (!bobLoreModal) return;
  loreIndex = 0;
  bobLoreModal.classList.add("open");
  bobLoreModal.setAttribute("aria-hidden", "false");
  updateLoreChapter();
  refreshBobDebtUI();
  cancelAnimationFrame(loreRaf);
  drawBobLoreScene();
}

function closeBobLoreModal() {
  if (!bobLoreModal) return;
  bobLoreModal.classList.remove("open");
  bobLoreModal.setAttribute("aria-hidden", "true");
  cancelAnimationFrame(loreRaf);
}

if (bobLoreBtn) {
  bobLoreBtn.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
  });
  bobLoreBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openBobLoreModal();
  });
}

if (bobLoreClose) {
  bobLoreClose.addEventListener("click", closeBobLoreModal);
}

if (bobLoreModal) {
  bobLoreModal.addEventListener("click", (e) => {
    if (e.target === bobLoreModal) closeBobLoreModal();
  });
}

if (bobLorePrev) {
  bobLorePrev.addEventListener("click", () => {
    if (loreIndex > 0) {
      loreIndex--;
      updateLoreChapter();
    }
  });
}

if (bobLoreNext) {
  bobLoreNext.addEventListener("click", () => {
    if (loreIndex < BOB_LORE_CHAPTERS.length - 1) {
      loreIndex++;
      updateLoreChapter();
    } else {
      closeBobLoreModal();
    }
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bobLoreModal && bobLoreModal.classList.contains("open")) {
    closeBobLoreModal();
  }
});

refreshBobDebtUI();
var minerState = {
  zn: 0,
  heat: 0,
  overheated: false,
  upgs: [
    { id: "clk", name: "Pulse Injector (+25/click)", base: 50, lvl: 0, type: "click", val: 25 },
    { id: "bot", name: "Packet Scraper (+40 ZN/s)", base: 150, lvl: 0, type: "ps", val: 40 },
    { id: "fan", name: "Cryo-Cooler (-4% Heat/s)", base: 300, lvl: 0, type: "cool", val: 4 },
    { id: "sat", name: "Mars Relay (+350 ZN/s)", base: 1200, lvl: 0, type: "ps", val: 350 }
  ]
};

function loadMinerSave() {
  var raw = localStorage.getItem("dd3vv_zoonus_miner");
  if (!raw) return;
  try {
    var saved = JSON.parse(raw);
    minerState.zn = saved.zn || 0;
    if (saved.lvls) {
      for (var i = 0; i < minerState.upgs.length; i++) {
        minerState.upgs[i].lvl = saved.lvls[i] || 0;
      }
    }
  } catch (e) {}
}

function saveMinerData() {
  var lvls = [];
  for (var i = 0; i < minerState.upgs.length; i++) {
    lvls.push(minerState.upgs[i].lvl);
  }
  localStorage.setItem("dd3vv_zoonus_miner", JSON.stringify({ zn: minerState.zn, lvls: lvls }));
}
function getMinerStats() {
  var clickPower = 10, perSec = 0, coolRate = 14;
  for (var i = 0; i < minerState.upgs.length; i++) {
    var u = minerState.upgs[i];
    if (u.type === "click") clickPower += u.lvl * u.val;
    if (u.type === "ps") perSec += u.lvl * u.val;
    if (u.type === "cool") coolRate += u.lvl * u.val;
  }
  return { clickPower: clickPower, perSec: perSec, coolRate: coolRate };
}

function getUpgCost(u) {
  return Math.floor(u.base * Math.pow(1.45, u.lvl));
}

function renderMinerUI() {
  var stats = getMinerStats();
  var debt = parseInt(localStorage.getItem("dd3vv_bob_zoonus_debt") || "2000000", 10);
  document.getElementById("znBalance").textContent = Math.floor(minerState.zn).toLocaleString() + " ZN";
  document.getElementById("znPerSec").textContent = stats.perSec.toLocaleString() + " ZN/s";
  document.getElementById("minerBobDebt").textContent = Math.max(0, debt).toLocaleString() + " ZN";

  var fill = document.getElementById("heatFill");
  var lbl = document.getElementById("heatLabel");
  var btn = document.getElementById("mineCoreBtn");
  fill.style.width = Math.min(100, minerState.heat) + "%";
  btn.className = "core-btn";

  if (minerState.overheated) {
    fill.style.background = "var(--magenta)";
    lbl.textContent = "THERMAL MELTDOWN! COOLING (" + Math.ceil(minerState.heat) + "%)";
    btn.className = "core-btn meltdown";
  } else if (minerState.heat >= 70) {
    fill.style.background = "var(--green)";
    lbl.textContent = "OVERCLOCK ZONE: " + Math.floor(minerState.heat) + "% (2X ZN!)";
    btn.className = "core-btn overclock";
  } else {
    fill.style.background = "var(--cyan)";
    lbl.textContent = "CORE TEMP: " + Math.floor(minerState.heat) + "% (NORMAL)";
  }
  renderUpgradeList();
}
function renderUpgradeList() {
  var box = document.getElementById("minerUpgrades");
  var html = "";
  for (var i = 0; i < minerState.upgs.length; i++) {
    var u = minerState.upgs[i];
    var cost = getUpgCost(u);
    var dis = minerState.zn < cost ? " disabled" : "";
    html += "<div class='upg-row'><span>" + u.name + " [Lv." + u.lvl + "]</span>";
    html += "<button class='upg-buy' data-idx='" + i + "'" + dis + ">" + cost + " ZN</button></div>";
  }
  box.innerHTML = html;
}

document.getElementById("openMinerBtn").onclick = function () {
  loadMinerSave();
  document.getElementById("minerModal").classList.remove("hidden");
  renderMinerUI();
};

document.getElementById("closeMinerBtn").onclick = function () {
  document.getElementById("minerModal").classList.add("hidden");
};

document.getElementById("mineCoreBtn").onclick = function () {
  if (minerState.overheated) return;
  var stats = getMinerStats();
  var mult = minerState.heat >= 70 ? 2 : 1;
  minerState.zn += stats.clickPower * mult;
  minerState.heat += 11;
  if (minerState.heat >= 100) {
    minerState.heat = 100;
    minerState.overheated = true;
  }
  saveMinerData();
  renderMinerUI();
};

document.getElementById("minerUpgrades").onclick = function (e) {
  var idx = e.target.getAttribute("data-idx");
  if (idx === null) return;
  var u = minerState.upgs[parseInt(idx, 10)];
  var cost = getUpgCost(u);
  if (minerState.zn >= cost) {
    minerState.zn -= cost;
    u.lvl += 1;
    saveMinerData();
    renderMinerUI();
  }
};

document.getElementById("wireDebtBtn").onclick = function () {
  var send = Math.floor(minerState.zn);
  if (send <= 0) return;
  var debt = parseInt(localStorage.getItem("dd3vv_bob_zoonus_debt") || "2000000", 10);
  var nextDebt = Math.max(0, debt - send);
  localStorage.setItem("dd3vv_bob_zoonus_debt", String(nextDebt));
  minerState.zn -= send;
  saveMinerData();
  renderMinerUI();
  if (nextDebt === 0 && typeof triggerGoldenMartianCelebration === "function") {
    triggerGoldenMartianCelebration();
  }
};

setInterval(function () {
  var modal = document.getElementById("minerModal");
  if (!modal || modal.classList.contains("hidden")) return;
  var stats = getMinerStats();
  minerState.zn += stats.perSec / 10;
  minerState.heat = Math.max(0, minerState.heat - stats.coolRate / 10);
  if (minerState.overheated && minerState.heat <= 25) {
    minerState.overheated = false;
  }
  saveMinerData();
  renderMinerUI();
}, 100);
var minerState = {
  zn: 0,
  heat: 0,
  overheated: false,
  upgs: [
    { id: "clk", name: "Pulse Injector (+25/click)", base: 50, lvl: 0, type: "click", val: 25 },
    { id: "bot", name: "Packet Scraper (+40 ZN/s)", base: 150, lvl: 0, type: "ps", val: 40 },
    { id: "fan", name: "Cryo-Cooler (-4% Heat/s)", base: 300, lvl: 0, type: "cool", val: 4 },
    { id: "sat", name: "Mars Relay (+350 ZN/s)", base: 1200, lvl: 0, type: "ps", val: 350 }
  ]
};

function loadMinerSave() {
  var raw = localStorage.getItem("dd3vv_zoonus_miner");
  if (!raw) return;
  try {
    var saved = JSON.parse(raw);
    minerState.zn = saved.zn || 0;
    if (saved.lvls) {
      for (var i = 0; i < minerState.upgs.length; i++) {
        minerState.upgs[i].lvl = saved.lvls[i] || 0;
      }
    }
  } catch (e) {}
}

function saveMinerData() {
  var lvls = [];
  for (var i = 0; i < minerState.upgs.length; i++) {
    lvls.push(minerState.upgs[i].lvl);
  }
  localStorage.setItem("dd3vv_zoonus_miner", JSON.stringify({ zn: minerState.zn, lvls: lvls }));
}

function getMinerStats() {
  var clickPower = 10, perSec = 0, coolRate = 14;
  for (var i = 0; i < minerState.upgs.length; i++) {
    var u = minerState.upgs[i];
    if (u.type === "click") clickPower += u.lvl * u.val;
    if (u.type === "ps") perSec += u.lvl * u.val;
    if (u.type === "cool") coolRate += u.lvl * u.val;
  }
  return { clickPower: clickPower, perSec: perSec, coolRate: coolRate };
}

function getUpgCost(u) {
  return Math.floor(u.base * Math.pow(1.45, u.lvl));
}
function renderMinerUI() {
  var stats = getMinerStats();
  var debt = parseInt(localStorage.getItem("dd3vv_bob_zoonus_debt") || "2000000", 10);
  document.getElementById("znBalance").textContent = Math.floor(minerState.zn).toLocaleString() + " ZN";
  document.getElementById("znPerSec").textContent = stats.perSec.toLocaleString() + " ZN/s";
  document.getElementById("znClickPow").textContent = stats.clickPower.toLocaleString() + " ZN";
  document.getElementById("minerBobDebt").textContent = Math.max(0, debt).toLocaleString() + " ZN";

  var fill = document.getElementById("heatFill");
  var lbl = document.getElementById("heatLabel");
  var btn = document.getElementById("mineCoreBtn");
  fill.style.width = Math.min(100, minerState.heat) + "%";
  btn.className = "core-btn";

  if (minerState.overheated) {
    fill.style.background = "var(--magenta)";
    lbl.textContent = "MELTDOWN! COOLING (" + Math.ceil(minerState.heat) + "%)";
    btn.className = "core-btn meltdown";
  } else if (minerState.heat >= 70) {
    fill.style.background = "var(--green)";
    lbl.textContent = "OVERCLOCK: " + Math.floor(minerState.heat) + "% (2X ZN!)";
    btn.className = "core-btn overclock";
  } else {
    fill.style.background = "var(--cyan)";
    lbl.textContent = "CORE TEMP: " + Math.floor(minerState.heat) + "% (NORMAL)";
  }

  var box = document.getElementById("minerUpgrades");
  var html = "";
  for (var i = 0; i < minerState.upgs.length; i++) {
    var u = minerState.upgs[i];
    var cost = getUpgCost(u);
    var dis = minerState.zn < cost ? " disabled" : "";
    html += "<div class='upg-row'><span>" + u.name + " [Lv." + u.lvl + "]</span>";
    html += "<button class='upg-buy' data-idx='" + i + "'" + dis + ">" + cost + " ZN</button></div>";
  }
  box.innerHTML = html;
}

document.getElementById("mineCoreBtn").onclick = function () {
  if (minerState.overheated) return;
  var stats = getMinerStats();
  minerState.zn += stats.clickPower * (minerState.heat >= 70 ? 2 : 1);
  minerState.heat += 11;
  if (minerState.heat >= 100) {
    minerState.heat = 100;
    minerState.overheated = true;
  }
  saveMinerData();
  renderMinerUI();
};

document.getElementById("minerUpgrades").onclick = function (e) {
  var idx = e.target.getAttribute("data-idx");
  if (idx === null) return;
  var u = minerState.upgs[parseInt(idx, 10)];
  var cost = getUpgCost(u);
  if (minerState.zn >= cost) {
    minerState.zn -= cost;
    u.lvl += 1;
    saveMinerData();
    renderMinerUI();
  }
};

document.getElementById("wireDebtBtn").onclick = function () {
  var send = Math.floor(minerState.zn);
  if (send <= 0) return;
  var debt = parseInt(localStorage.getItem("dd3vv_bob_zoonus_debt") || "2000000", 10);
  var nextDebt = Math.max(0, debt - send);
  localStorage.setItem("dd3vv_bob_zoonus_debt", String(nextDebt));
  minerState.zn -= send;
  saveMinerData();
  renderMinerUI();
  if (nextDebt === 0 && typeof triggerGoldenMartianCelebration === "function") {
    triggerGoldenMartianCelebration();
  }
};

loadMinerSave();
renderMinerUI();
setInterval(function () {
  var stats = getMinerStats();
  minerState.zn += stats.perSec / 10;
  minerState.heat = Math.max(0, minerState.heat - stats.coolRate / 10);
  if (minerState.overheated && minerState.heat <= 25) {
    minerState.overheated = false;
  }
  saveMinerData();
  renderMinerUI();
}, 100);
