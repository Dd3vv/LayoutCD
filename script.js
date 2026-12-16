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
// 4. ENLARGED PIXELATED ALIEN UFO ("BOB") & BOSS CRASH
// ==========================================
const P = 2; // 120x96 canvas -> 60x48 crisp pixel grid
let tick = 0;

let laserTimer = 0;
let isMegaLaser = false;
let hitTimer = 0;
let laserTargetX = 30;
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

function drawBobUFO() {
  uCtx.clearRect(0, 0, ufoCanvas.width, ufoCanvas.height);
  tick++;

  const isBroken = ufoState === "crashing" || ufoState === "rising_broken";

  if (ufoState === "crashing") {
    ufoOffsetY += 1.25;
    ufoTilt = Math.round(Math.sin(tick * 0.5) * 4);

    if (tick % 2 === 0) {
      sparks.push({
        x: 30 + ufoTilt,
        y: 14 + ufoOffsetY,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -0.7,
        life: 16
      });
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
    }
  } else if (ufoState === "rising_broken") {
    const sputterClimb = Math.sin(tick * 0.25) > -0.35 ? 0.28 : -0.06;
    ufoOffsetY -= sputterClimb;
    ufoTilt = Math.round(Math.sin(tick * 0.35) * 3);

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
      spawnHealSparkles(30, 16);
    }
  } else if (ufoState === "healing") {
    healBeamTimer--;
    if (healBeamTimer <= 0) {
      ufoState = "hover";
    }
  }
  if (ufoState !== "exploded") {
    const hoverY = ufoState === "hover" ? Math.round(Math.sin(tick * 0.08) * 2) : 0;
    const shakeX = hitTimer > 0 ? (hitTimer % 2 === 0 ? -2 : 2) : 0;
    const shakeY = hitTimer > 0 ? -1 : 0;

    // Centered at x=18 (width 24 -> 18..42, center 30)
    const ox = 18 + shakeX + ufoTilt;
    const oy = 7 + hoverY + shakeY + Math.round(ufoOffsetY);

    // --- 1. DETAILED GLASS DOME (20px wide) ---
    if (isBroken) {
      px(ox + 8, oy + 0, 7, 1, "rgba(148, 163, 184, 0.35)");
      px(ox + 5, oy + 1, 13, 1, "rgba(148, 163, 184, 0.25)");
      px(ox + 4, oy + 2, 15, 2, "rgba(148, 163, 184, 0.2)");
      px(ox + 3, oy + 4, 17, 7, "rgba(148, 163, 184, 0.14)");
      // Jagged glass cracks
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
      // Glossy glass reflections
      px(ox + 6, oy + 2, 3, 1, "#ffffff");
      px(ox + 5, oy + 3, 1, 3, "#ffffff");
    }

    // --- 2. DETAILED ALIEN BOB ---
    const bobJump = hitTimer > 0 || ufoState === "crashing" ? -1 : 0;

    // Antenna + Glowing Bulb Tip
    if (isBroken) {
      px(ox + 11, oy + 2, 1, 1, "#00cc7a");
      px(ox + 12, oy + 2, 2, 1, "#00cc7a");
      px(ox + 14, oy + 3, 1, 1, "#64748b");
    } else {
      px(ox + 11, oy + 1 + bobJump, 2, 1, tick % 12 < 6 ? "#ff2a85" : "#00f0ff");
      px(ox + 11, oy + 2 + bobJump, 1, 1, "#00ff9d");
    }

    // Alien Head (6x4 sculpted shape)
    const skinMain = isBroken ? "#4ade80" : "#00ff9d";
    const skinShade = isBroken ? "#22c55e" : "#00cc7a";
    px(ox + 9, oy + 3 + bobJump, 6, 3, skinMain);
    px(ox + 10, oy + 6 + bobJump, 4, 1, skinShade);

    // Big Expressive Eyes with White Specular Glint
    if (hitTimer > 0 || isBroken) {
      // Dizzy X-eyes!
      px(ox + 9, oy + 4 + bobJump, 2, 2, "#ff2a55");
      px(ox + 13, oy + 4 + bobJump, 2, 2, "#ff2a55");
      px(ox + 10, oy + 4 + bobJump, 1, 1, "#ffffff");
      px(ox + 14, oy + 4 + bobJump, 1, 1, "#ffffff");
    } else {
      px(ox + 9, oy + 4 + bobJump, 2, 2, "#04060b");
      px(ox + 13, oy + 4 + bobJump, 2, 2, "#04060b");
      // Eye sparkle
      px(ox + 9, oy + 4 + bobJump, 1, 1, "#ffffff");
      px(ox + 13, oy + 4 + bobJump, 1, 1, "#ffffff");
    }

    // Mouth expression
    if (hitTimer > 0 || ufoState === "crashing") {
      // Shocked "O" mouth
      px(ox + 11, oy + 6 + bobJump, 2, 1, "#04060b");
    }

    // Cyber Space-Suit Torso & Collar
    px(ox + 9, oy + 7 + bobJump, 6, 1, "#00f0ff"); // Glowing collar
    px(ox + 9, oy + 8 + bobJump, 6, 3, "#1e293b"); // Dark suit
    px(ox + 11, oy + 8 + bobJump, 2, 2, "#ff2a85"); // Chest core badge

    // Animated Arms
    if (hitTimer > 0 || ufoState === "crashing") {
      // Both hands up in panic!
      px(ox + 7, oy + 4 + bobJump, 2, 1, skinMain);
      px(ox + 8, oy + 5 + bobJump, 1, 3, skinMain);
      px(ox + 15, oy + 4 + bobJump, 2, 1, skinMain);
      px(ox + 15, oy + 5 + bobJump, 1, 3, skinMain);
    } else if (ufoState === "rising_broken") {
      // Tired slumped arms
      px(ox + 8, oy + 8, 1, 3, skinShade);
      px(ox + 15, oy + 8, 1, 3, skinShade);
    } else {
      // Friendly wave
      const wave = Math.floor(tick / 14) % 2;
      px(ox + 7, oy + 6 - wave, 1, 2, skinMain);
      px(ox + 8, oy + 7, 1, 2, skinMain);
      px(ox + 15, oy + 8, 1, 2, skinMain);
    }

    // --- 3. MULTI-TIERED UFO SAUCER HULL (24px wide) ---
    if (isBroken) {
      // Dented, charred hull
      px(ox + 3, oy + 11, 17, 1, "#64748b");
      px(ox + 1, oy + 12, 21, 1, "#475569");
      px(ox + 0, oy + 13, 23, 2, "#334155");
      px(ox + 18, oy + 12, 3, 2, "#04060b"); // Blast crater notch
      px(ox + 2, oy + 15, 19, 1, "#1e293b");
      px(ox + 6, oy + 16, 11, 1, "#0f172a");

      // Sputtering orange thruster
      if (tick % 3 !== 0) {
        px(ox + 9, oy + 17, 5, 1, "#ff7700");
        if (tick % 2 === 0) px(ox + 10, oy + 18, 3, 2, "#ffdd00");
      }
      if (tick % 7 === 0) {
        px(ox + 5, oy + 14, 2, 1, "#ff2a55");
      }
    } else {
      const hullTop = hitTimer > 0 ? "#fda4af" : ufoState === "healing" ? "#e0f2fe" : "#cbd5e1";
      const hullMain = hitTimer > 0 ? "#ff6b8b" : ufoState === "healing" ? "#7dd3fc" : "#94a3b8";
      const hullDark = hitTimer > 0 ? "#be123c" : ufoState === "healing" ? "#0284c7" : "#475569";

      px(ox + 3, oy + 11, 18, 1, hullTop);
      px(ox + 1, oy + 12, 22, 1, hullTop);
      px(ox + 0, oy + 13, 24, 2, hullMain);
      px(ox + 2, oy + 15, 20, 1, hullDark);
      px(ox + 6, oy + 16, 12, 1, "#1e293b");

      // 4 Chasing Neon Saucer Lights
      const lp = Math.floor(tick / 8) % 4;
      px(ox + 3, oy + 14, 2, 1, lp === 0 ? "#00ff9d" : "#00f0ff");
      px(ox + 8, oy + 14, 2, 1, lp === 1 ? "#ff2a85" : "#00ff9d");
      px(ox + 14, oy + 14, 2, 1, lp === 2 ? "#00ff9d" : "#ff2a85");
      px(ox + 19, oy + 14, 2, 1, lp === 3 ? "#00f0ff" : "#00ff9d");
    }

    // --- 4. BLUE HEALING RAY OF LIGHT FROM ABOVE ---
    if (ufoState === "healing" && healBeamTimer > 0) {
      const beamAlpha = Math.min(0.68, healBeamTimer / 28);
      px(ox + 1, 0, 22, oy + 16, `rgba(0, 180, 255, ${beamAlpha * 0.42})`);
      px(ox + 5, 0, 14, oy + 16, `rgba(56, 189, 248, ${beamAlpha * 0.72})`);
      px(ox + 9, 0, 6, oy + 16, `rgba(224, 242, 254, ${beamAlpha})`);
      px(ox - 1, oy + 13, 26, 2, `rgba(0, 240, 255, ${beamAlpha})`);
    }
  }

  // --- 5. PIXELATED RED LASER BEAM ---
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

  // --- 6. PARTICLES ---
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
