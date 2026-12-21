(function () {
  // ==========================================
  // CONFIG: Set your Ko-fi URL & Goal here
  // ==========================================
  const KOFI_BASE_URL = "https://ko-fi.com";
  const GOAL_CURRENT = 12;
  const GOAL_TARGET = 100;

  // 1. Inject Styles
  const style = document.createElement("style");
  style.textContent = `
    :root {
      --bg-void: #04060b;
      --bg-panel: #0a0f1d;
      --bg-card: #0f172a;
      --cyan: #00f0ff;
      --magenta: #ff2a85;
      --emerald: #00ff9d;
      --gold: #ffaa00;
      --text-main: #e2e8f0;
      --text-dim: #94a3b8;
    }
    .kofi-trigger-pill {
      position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%);
      z-index: 900; display: inline-flex; align-items: center; gap: 10px;
      background: rgba(10, 15, 29, 0.94); border: 1px solid var(--cyan);
      border-radius: 999px; padding: 8px 18px; color: var(--text-main);
      font-family: 'Courier New', Courier, monospace; font-size: 13px;
      cursor: pointer; transition: transform 0.15s ease, border-color 0.15s ease;
    }
    .kofi-trigger-pill:hover { transform: translateX(-50%) translateY(-2px); border-color: var(--magenta); }
    .kofi-trigger-pill span.accent { color: var(--cyan); font-weight: bold; }

    .bob-kofi-overlay {
      position: fixed; inset: 0; z-index: 9999; background: rgba(4, 6, 11, 0.9);
      display: none; align-items: center; justify-content: center; padding: 16px;
      font-family: 'Courier New', Courier, monospace;
    }
    .bob-kofi-overlay.open { display: flex; }

    .bob-terminal {
      position: relative; width: 100%; max-width: 520px; background: var(--bg-panel);
      border: 2px solid var(--cyan); border-radius: 12px; overflow: hidden; color: var(--text-main);
    }
    .bob-terminal.glitch-hit { animation: terminalGlitch 0.42s steps(2, end); border-color: var(--magenta); }
    @keyframes terminalGlitch {
      0%   { transform: translate(0, 0) skew(0deg); filter: hue-rotate(0deg); }
      20%  { transform: translate(-8px, 4px) skew(-4deg); filter: hue-rotate(90deg); }
      40%  { transform: translate(8px, -4px) skew(5deg); filter: hue-rotate(180deg); }
      60%  { transform: translate(-6px, -2px) skew(-3deg); filter: hue-rotate(270deg); }
      80%  { transform: translate(5px, 3px) skew(2deg); }
      100% { transform: translate(0, 0) skew(0deg); filter: hue-rotate(0deg); }
    }

    .bob-term-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 14px; background: #070b16;
      border-bottom: 1px solid rgba(0, 240, 255, 0.28);
      font-size: 12px; letter-spacing: 0.08em; color: var(--cyan);
    }
    .bob-close-btn {
      background: transparent; border: 1px solid rgba(255, 42, 133, 0.6);
      color: var(--magenta); font-family: inherit; font-weight: bold;
      padding: 2px 8px; border-radius: 4px; cursor: pointer;
    }
    .bob-close-btn:hover { background: var(--magenta); color: #fff; }

    .bob-stage-wrap {
      position: relative; width: 100%; height: 165px; background: #03050a;
      border-bottom: 1px solid rgba(0, 240, 255, 0.25);
    }
    #bobStageCanvas { width: 100%; height: 100%; display: block; }
    .stage-badge {
      position: absolute; top: 8px; left: 10px; font-size: 11px; color: var(--emerald);
      background: rgba(4, 6, 11, 0.78); padding: 2px 7px;
      border: 1px solid rgba(0, 255, 157, 0.35); border-radius: 4px; pointer-events: none;
    }

    #crackOverlay {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 20; opacity: 0; transition: opacity 0.15s ease;
    }
    #crackOverlay.active { opacity: 1; }

    .bob-term-body { position: relative; z-index: 10; padding: 22px 20px 24px; text-align: center; }
    .bob-title { font-size: 24px; font-weight: bold; color: #fff; margin-bottom: 6px; letter-spacing: 0.04em; }
    .bob-sub { font-size: 13px; color: var(--text-dim); margin-bottom: 16px; }

    .goal-box {
      background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(0, 240, 255, 0.25);
      border-radius: 8px; padding: 10px 12px; margin-bottom: 18px; text-align: left;
    }
    .goal-row { display: flex; justify-content: space-between; font-size: 11px; color: var(--cyan); margin-bottom: 6px; }
    .goal-track {
      width: 100%; height: 8px; background: #04060b; border-radius: 999px;
      overflow: hidden; border: 1px solid rgba(0, 240, 255, 0.2);
    }
    .goal-fill { height: 100%; background: linear-gradient(90deg, var(--cyan), var(--emerald)); }

    .tip-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 10px; }
    .tip-btn {
      background: var(--bg-card); border: 1px solid var(--cyan); border-radius: 8px;
      padding: 14px 8px; color: #fff; font-family: inherit; cursor: pointer;
      transition: transform 0.12s ease, background 0.12s ease, border-color 0.12s ease;
    }
    .tip-btn:hover { background: rgba(0, 240, 255, 0.14); border-color: var(--emerald); transform: translateY(-2px); }
    .tip-btn .price { display: block; font-size: 22px; font-weight: bold; color: var(--cyan); margin-bottom: 4px; }
    .tip-btn .label { font-size: 11px; color: var(--text-dim); }

    .wide-btn {
      width: 100%; padding: 13px 16px; border-radius: 8px; font-family: inherit;
      font-size: 14px; font-weight: bold; letter-spacing: 0.05em; cursor: pointer;
      margin-bottom: 10px; transition: transform 0.12s ease, background 0.12s ease;
    }
    .wide-btn.primary { background: var(--cyan); color: #04060b; border: none; }
    .wide-btn.primary:hover { background: var(--emerald); transform: translateY(-1px); }
    .wide-btn.secondary { background: rgba(255, 42, 133, 0.1); color: var(--magenta); border: 1px solid rgba(255, 42, 133, 0.55); }
    .wide-btn.secondary:hover { background: rgba(255, 42, 133, 0.22); }
    .wide-btn.kofi-pay { background: var(--gold); color: #04060b; border: none; font-size: 15px; }
    .wide-btn.kofi-pay:hover { background: #ffc233; }

    .back-link {
      background: none; border: none; color: var(--text-dim); font-family: inherit;
      font-size: 13px; text-decoration: underline; cursor: pointer; margin-top: 6px;
    }
    .back-link:hover { color: #fff; }

    .custom-counter {
      display: flex; align-items: center; justify-content: center;
      gap: 12px; margin: 18px 0 8px; font-size: 20px; color: #fff;
    }
    .custom-counter input {
      width: 84px; padding: 8px; font-size: 20px; font-family: inherit; font-weight: bold;
      text-align: center; background: #04060b; color: var(--cyan);
      border: 2px solid var(--cyan); border-radius: 6px;
    }
    .custom-total { font-size: 18px; color: var(--emerald); font-weight: bold; margin-bottom: 18px; }

    .reunion-banner {
      background: rgba(0, 255, 157, 0.12); border: 1px solid var(--emerald);
      border-radius: 8px; padding: 10px 12px; margin-bottom: 14px; font-size: 12px; color: var(--emerald);
    }
    .bob-view { display: none; }
    .bob-view.active { display: block; }
  `;
  document.head.appendChild(style);
  // 2. Inject HTML Pill & Modal
  const pct = Math.min(100, Math.round((GOAL_CURRENT / GOAL_TARGET) * 100));
  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <button class="kofi-trigger-pill" id="bobKofiPillBtn">
      <span>Made by <span class="accent">Dd3vv</span></span>
      <span>•</span>
      <span>🛸 Buy Bob a Ko-fi</span>
    </button>

    <div class="bob-kofi-overlay" id="bobKofiOverlay">
      <div class="bob-terminal" id="bobTerminal">
        <svg id="crackOverlay" viewBox="0 0 520 520" preserveAspectRatio="none">
          <g stroke="#00f0ff" stroke-width="1.6" fill="none" opacity="0.75">
            <polyline points="260,260 215,190 140,145 55,60" />
            <polyline points="260,260 315,180 410,120 495,35" />
            <polyline points="260,260 340,295 435,345 515,430" />
            <polyline points="260,260 205,335 120,400 25,490" />
            <polyline points="260,260 175,255 85,275 0,245" />
            <polyline points="260,260 270,150 250,65 280,0" />
            <polyline points="260,260 280,375 265,455 295,520" />
            <polygon points="215,190 315,180 340,295 205,335 175,255" stroke="#ff2a85" stroke-width="1.2" />
            <polygon points="140,145 270,150 410,120 435,345 280,375 120,400 85,275" opacity="0.5" />
          </g>
        </svg>

        <div class="bob-term-header">
          <span>🛸 BOB_OS // CREDIT TERMINAL</span>
          <button class="bob-close-btn" id="bobCloseBtn">[X]</button>
        </div>

        <div class="bob-stage-wrap">
          <canvas id="bobStageCanvas" width="520" height="165"></canvas>
          <div class="stage-badge" id="stageStatusText">ORBIT: STANDBY</div>
        </div>

        <div class="bob-term-body">
          <div class="bob-view active" id="viewMenu">
            <div class="bob-title">Add a tip?</div>
            <div class="bob-sub">Your support funds new Cyber Vault builds &amp; Bob's Mars debt.</div>
            <div class="goal-box">
              <div class="goal-row">
                <span>GOAL // SERVER &amp; MARS FUEL</span>
                <span>$${GOAL_CURRENT} / $${GOAL_TARGET} (${pct}%)</span>
              </div>
              <div class="goal-track"><div class="goal-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="tip-grid">
              <button class="tip-btn" data-amount="3" data-label="1 Coffee"><span class="price">$3</span><span class="label">1 Coffee</span></button>
              <button class="tip-btn" data-amount="9" data-label="3 Coffees"><span class="price">$9</span><span class="label">3 Coffees</span></button>
              <button class="tip-btn" data-amount="15" data-label="5 Coffees"><span class="price">$15</span><span class="label">5 Coffees</span></button>
            </div>
            <button class="wide-btn primary" id="bobCustomBtn">CUSTOM AMOUNT</button>
            <button class="wide-btn secondary" id="bobNoTipBtn">NO TIP</button>
          </div>

          <div class="bob-view" id="viewCustom">
            <div class="bob-title">How many coffees?</div>
            <div class="bob-sub">Engaging warp drive to Mars sector...</div>
            <div class="custom-counter">
              <span>☕ ×</span>
              <input type="number" id="coffeeCountInput" min="1" max="999" value="2" />
            </div>
            <div class="custom-total" id="customTotalDisplay">= $6</div>
            <button class="wide-btn primary" id="bobConfirmCustomBtn">CONTINUE</button>
            <button class="back-link" data-back>Back</button>
          </div>

          <div class="bob-view" id="viewCheckout">
            <div class="reunion-banner" id="reunionBanner" style="display:none;">
              ★ SECRET CUTSCENE UNLOCKED: BOB REUNITED WITH HIS FAMILY ON MARS! ★
            </div>
            <div class="bob-title" id="checkoutTitle">$3 tip</div>
            <div class="bob-sub" id="checkoutSub">One coffee, coming right up.</div>
            <button class="wide-btn kofi-pay" id="bobPayKofiBtn">⚡ COMPLETE TIP ON KO-FI</button>
            <button class="back-link" data-back>Back</button>
          </div>

          <div class="bob-view" id="viewNoTip">
            <div class="bob-title" style="color: var(--magenta);">HULL BREACH // NO WORRIES</div>
            <div class="bob-sub">Cyber Vault is free either way — thanks for stopping by :)</div>
            <button class="wide-btn primary" id="bobRepairBtn">ACTUALLY, LET ME TIP</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);
  // 3. State, Audio & Event Bindings
  const overlay = document.getElementById("bobKofiOverlay");
  const terminal = document.getElementById("bobTerminal");
  const crackOverlay = document.getElementById("crackOverlay");
  const stageStatus = document.getElementById("stageStatusText");
  const canvas = document.getElementById("bobStageCanvas");
  const ctx = canvas.getContext("2d");

  let animState = "idle";
  let stateTimer = 0;
  let rafId = null;
  const bob = { x: 260, y: 88, vx: 0, vy: 0, angle: 0, scale: 1 };
  let particles = [];

  const stars = Array.from({ length: 42 }, () => ({
    x: Math.random() * 520,
    y: Math.random() * 165,
    speed: 0.4 + Math.random() * 1.4,
    size: Math.random() > 0.7 ? 2 : 1
  }));

  let audioCtx = null;
  function playTone(freq, endFreq, duration, type = "square", gainVal = 0.06) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playReunionJingle() {
    [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50].forEach((n, i) => {
      setTimeout(() => playTone(n, n * 1.02, 0.16, "triangle", 0.08), i * 110);
    });
  }

  function showView(id) {
    wrapper.querySelectorAll(".bob-view").forEach(v => v.classList.remove("active"));
    document.getElementById(id).classList.add("active");
  }

  function resetToMenu() {
    crackOverlay.classList.remove("active");
    terminal.classList.remove("glitch-hit");
    document.getElementById("reunionBanner").style.display = "none";
    animState = "idle";
    stateTimer = 0;
    bob.x = 260; bob.y = 88; bob.vx = 0; bob.vy = 0; bob.angle = 0; bob.scale = 1;
    particles = [];
    stageStatus.textContent = "ORBIT: STANDBY";
    stageStatus.style.color = "#00ff9d";
    showView("viewMenu");
  }

  window.openBobKofiModal = function () {
    overlay.classList.add("open");
    resetToMenu();
    if (!rafId) loop();
  };

  function closeModal() {
    overlay.classList.remove("open");
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  document.getElementById("bobKofiPillBtn").addEventListener("click", window.openBobKofiModal);
  document.getElementById("bobCloseBtn").addEventListener("click", closeModal);
  wrapper.querySelectorAll("[data-back]").forEach(btn => btn.addEventListener("click", resetToMenu));

  wrapper.querySelectorAll(".tip-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const amount = btn.dataset.amount;
      const label = btn.dataset.label;
      animState = "fly_up";
      stateTimer = 0;
      bob.vy = -1.2;
      stageStatus.textContent = "THRUSTERS: ASCENDING TO ORBIT";
      stageStatus.style.color = "#00f0ff";
      playTone(240, 880, 0.35, "sawtooth", 0.06);
      document.getElementById("reunionBanner").style.display = "none";
      document.getElementById("checkoutTitle").textContent = `$${amount} tip`;
      document.getElementById("checkoutSub").textContent = `${label}, coming right up.`;
      showView("viewCheckout");
    });
  });

  const coffeeInput = document.getElementById("coffeeCountInput");
  function updateCustomTotal() {
    const count = Math.max(1, parseInt(coffeeInput.value || "1", 10));
    document.getElementById("customTotalDisplay").textContent = `= $${count * 3}`;
  }
  coffeeInput.addEventListener("input", updateCustomTotal);

  document.getElementById("bobCustomBtn").addEventListener("click", () => {
    animState = "warp";
    stateTimer = 0;
    stageStatus.textContent = "HYPERDRIVE: WARPING TO MARS";
    stageStatus.style.color = "#ff2a85";
    playTone(180, 920, 0.45, "sine", 0.08);
    updateCustomTotal();
    showView("viewCustom");
  });

  document.getElementById("bobConfirmCustomBtn").addEventListener("click", () => {
    const count = Math.max(1, parseInt(coffeeInput.value || "1", 10));
    animState = "reunion";
    stateTimer = 0;
    bob.x = 185; bob.y = 40; bob.angle = 0;
    stageStatus.textContent = "MARS COLONY // FAMILY REUNION";
    stageStatus.style.color = "#ffaa00";
    playReunionJingle();
    document.getElementById("reunionBanner").style.display = "block";
    document.getElementById("checkoutTitle").textContent = `$${count * 3} custom tip`;
    document.getElementById("checkoutSub").textContent = `${count} coffee${count > 1 ? "s" : ""} — Bob made it home!`;
    showView("viewCheckout");
  });

  document.getElementById("bobNoTipBtn").addEventListener("click", () => {
    animState = "crash";
    stateTimer = 0;
    bob.vy = 2.5; bob.vx = 1.4;
    stageStatus.textContent = "CRITICAL ERROR // HULL CRASH";
    stageStatus.style.color = "#ff2a85";
    terminal.classList.remove("glitch-hit");
    void terminal.offsetWidth;
    terminal.classList.add("glitch-hit");
    crackOverlay.classList.add("active");
    playTone(320, 55, 0.45, "sawtooth", 0.09);
    showView("viewNoTip");
  });

  document.getElementById("bobRepairBtn").addEventListener("click", () => {
    playTone(300, 620, 0.2, "triangle", 0.06);
    resetToMenu();
  });

  document.getElementById("bobPayKofiBtn").addEventListener("click", () => {
    window.open(KOFI_BASE_URL, "_blank", "noopener,noreferrer");
  });
  // 4. 60 FPS Canvas Renderer (Zero shadowBlur)
  function spawnParticle(x, y, vx, vy, color, life = 35) {
    particles.push({ x, y, vx, vy, color, life, maxLife: life });
  }

  function drawSaucer(x, y, angle, scale, damaged = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    if (animState === "fly_up") {
      ctx.fillStyle = "rgba(0, 255, 157, 0.35)";
      ctx.beginPath();
      ctx.moveTo(-14, 10); ctx.lineTo(14, 10); ctx.lineTo(24, 42); ctx.lineTo(-24, 42);
      ctx.closePath(); ctx.fill();
    }

    ctx.fillStyle = "rgba(0, 240, 255, 0.32)";
    ctx.beginPath(); ctx.arc(0, -4, 15, Math.PI, 0); ctx.fill();

    ctx.fillStyle = "#00ff9d";
    ctx.beginPath(); ctx.arc(0, -6, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#04060b";
    ctx.fillRect(-4, -8, 2.5, 3);
    ctx.fillRect(1.5, -8, 2.5, 3);

    ctx.fillStyle = damaged ? "#64748b" : "#94a3b8";
    ctx.beginPath(); ctx.ellipse(0, 3, 28, 9, 0, 0, Math.PI * 2); ctx.fill();

    const ledColors = damaged ? ["#ff2a55", "#334155", "#ff2a55"] : ["#ff2a55", "#00f0ff", "#ff2a55"];
    [-16, 0, 16].forEach((lx, idx) => {
      ctx.fillStyle = ledColors[idx];
      ctx.beginPath(); ctx.arc(lx, 3, 2.6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawMartianFamily(baseX, groundY, bounce) {
    [
      { dx: 0, h: 22, color: "#ff2a85" },
      { dx: 28, h: 15, color: "#00f0ff" },
      { dx: 54, h: 11, color: "#ffaa00" }
    ].forEach((m, idx) => {
      const jump = Math.abs(Math.sin(bounce + idx * 0.9)) * 7;
      const mx = baseX + m.dx;
      const my = groundY - jump;
      ctx.fillStyle = m.color;
      ctx.fillRect(mx - 6, my - m.h, 12, m.h);
      ctx.fillStyle = "#00ff9d";
      ctx.beginPath(); ctx.arc(mx, my - m.h - 6, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#04060b";
      ctx.fillRect(mx - 3, my - m.h - 8, 2, 2.5);
      ctx.fillRect(mx + 1, my - m.h - 8, 2, 2.5);
      ctx.fillStyle = "#ff2a85";
      ctx.fillText("♥", mx - 3, my - m.h - 16);
    });
  }

  function loop() {
    stateTimer++;
    ctx.clearRect(0, 0, 520, 165);

    if (animState === "warp") {
      ctx.fillStyle = "#04060b";
      ctx.fillRect(0, 0, 520, 165);
      stars.forEach((s, i) => {
        s.x -= s.speed * 14;
        if (s.x < 0) { s.x = 520; s.y = Math.random() * 165; }
        ctx.strokeStyle = i % 2 === 0 ? "#00f0ff" : "#ff2a85";
        ctx.lineWidth = s.size;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + 28, s.y); ctx.stroke();
      });
      const marsRadius = Math.min(46, 12 + stateTimer * 0.18);
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.arc(475, 82, marsRadius, 0, Math.PI * 2); ctx.fill();
      bob.x = 190 + Math.sin(stateTimer * 0.25) * 8;
      bob.y = 82 + Math.cos(stateTimer * 0.3) * 5;
      bob.angle = Math.sin(stateTimer * 0.2) * 0.08;
      drawSaucer(bob.x, bob.y, bob.angle, 1.05);

    } else if (animState === "reunion") {
      ctx.fillStyle = "#070814";
      ctx.fillRect(0, 0, 520, 165);
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath(); ctx.arc(70, 34, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath(); ctx.arc(102, 24, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#7c2d12";
      ctx.fillRect(0, 134, 520, 31);
      ctx.fillStyle = "#ea580c";
      ctx.fillRect(0, 134, 520, 3);

      bob.y = bob.y < 118 ? bob.y + 1.6 : 118 - Math.abs(Math.sin(stateTimer * 0.14)) * 5;
      drawSaucer(175, bob.y, 0, 0.95);
      drawMartianFamily(265, 134, stateTimer * 0.14);

      if (stateTimer % 24 === 0) {
        const fx = 120 + Math.random() * 280;
        const fy = 25 + Math.random() * 55;
        const colors = ["#00f0ff", "#ff2a85", "#00ff9d", "#ffaa00"];
        const c = colors[Math.floor(Math.random() * colors.length)];
        for (let k = 0; k < 14; k++) {
          const a = (Math.PI * 2 * k) / 14;
          spawnParticle(fx, fy, Math.cos(a) * 2.2, Math.sin(a) * 2.2, c, 36);
        }
      }
    } else {
      stars.forEach(s => {
        s.x -= s.speed;
        if (s.x < 0) s.x = 520;
        ctx.fillStyle = "#64748b";
        ctx.fillRect(s.x, s.y, s.size, s.size);
      });

      if (animState === "idle") {
        bob.x = 260 + Math.sin(stateTimer * 0.03) * 18;
        bob.y = 85 + Math.sin(stateTimer * 0.06) * 7;
        bob.angle = Math.sin(stateTimer * 0.03) * 0.06;
        drawSaucer(bob.x, bob.y, bob.angle, 1);
      } else if (animState === "fly_up") {
        bob.vy -= 0.16;
        bob.y += bob.vy;
        spawnParticle(bob.x + (Math.random() - 0.5) * 16, bob.y + 12, 0, 2.5, "#00ff9d", 22);
        if (bob.y < -35) bob.y = 185;
        drawSaucer(bob.x, bob.y, 0, 1);
      } else if (animState === "crash") {
        if (bob.y < 146) {
          bob.vy += 0.35; bob.y += bob.vy; bob.x += bob.vx; bob.angle += 0.14;
          spawnParticle(bob.x, bob.y - 6, (Math.random() - 0.5) * 2, -1.5, "#ff2a85", 28);
        } else {
          bob.y = 146; bob.angle = 0.38;
          if (stateTimer % 4 === 0) {
            spawnParticle(bob.x + (Math.random() - 0.5) * 24, 142, (Math.random() - 0.5) * 2.4, -1.8, "#ffaa00", 26);
            spawnParticle(bob.x, 140, (Math.random() - 0.5) * 1.2, -1.4, "#64748b", 35);
          }
        }
        drawSaucer(bob.x, bob.y, bob.angle, 1, true);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.life--;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.life / p.maxLife;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(loop);
  }
})();
