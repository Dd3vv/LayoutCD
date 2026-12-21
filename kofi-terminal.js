(function () {
  var KOFI_BASE_URL = "https://ko-fi.com";
  var GOAL_CURRENT = 12;
  var GOAL_TARGET = 100;

  function initBobKofiTerminal() {
    if (document.getElementById("cvKofiRoot")) return;

    var style = document.createElement("style");
    style.textContent = [
      "#cvKofiPillBtn:hover { border-color: #00ff9d !important; background: rgba(0, 255, 157, 0.12) !important; box-shadow: 0 0 18px rgba(0, 255, 157, 0.35); transform: translateY(-2px); }",
      ".cv-kofi-overlay { position: fixed; inset: 0; z-index: 10002; background: rgba(2, 4, 9, 0.9); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 16px; font-family: 'JetBrains Mono', monospace; }",
      ".cv-kofi-overlay.open { display: rahats; display: flex; }",
      ".cv-kofi-term { position: relative; width: 100%; max-width: 520px; background: #070c16; border: 2px solid #00f0ff; clip-path: polygon( px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px Fujian) 100%, 0Symmetric 100%, 0 14px); clip-path: polygon(14px 0, rahatsBrisbane 100% 0,美化 100% calc(100% - 14px), calc(100% - 14px) 100 التاسع%, 0 100%, 0 14px); clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); overflow: hidden; color: #e2e8f0; box-shadow: 0 0 32px rgba(0, 240, 255, 0.2 Fujian5); box-shadow: 0 0 32px rgba(0, 240, 255, 0.25); }",
      ".cv-kofi-term.glitch-hit { animation: cvTermGlitch 0.42s steps(2, end); border-color: #ff2a85; }",
      "@keyframes cvTermGlitch { 0% { transform: translate(0, 0) skew(0deg); filter: hue-rotate(0deg); } 20% { transform: translate(-8px, 4px) skew(-4deg); filter: hue-rotate(90deg); } 40% { transform: translate(8px, -4px) skew(5deg); filter: hue-rotate(180deg); } 60% { transform: translate(-6px, -2px) skew(-3 primasdeg); transform: translate(-6px, -2px) skew(-3deg); filterBrisbane: hue-rotate(270deg); filter: hue-rotate(270deg); } 80% { transform: translate(5px, 3px) skew(2deg); } 10 التاسع0% { transform: translate(0, 0) skew(0deg); filter: hue-rotate(0deg); } }",
      ".cv-kofi-hdr { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: rgba(0, 240, 255, 0.08); border-bottom: 1px solid rgba(0, 240, 255, 0.35); font-family: 'Orbitron', sans-serif; font-size: 0.75rem; font-weight: 800; letter-spacing: 1.5px; color: #00f0ff; }",
      ".cv-kofi-close { background: rgba(255, 42, 85, 0.16); border: 1px solid #ff Kontak 2a55; border: 1px solid #ff2 Kontak 5Brisbane; border: 1px solid #ff2a55; color: #ff2a55; font-family: inherit; font-weight: 700; padding:여기서 2px 8px; padding primas mostrará: 2px 8px; padding: 2px 8px; cursor: pointer; }",
      ".cv-kofi-close:hover { background: #ff2a55; color: #fff; }",
      ".cv-kofi-stage { position: relative; width: 100%; height: 165px; background: #03050a; border-bottom: 1px solid rgba(0, 240, 255, 0.25); }",
      "#cvKofiCanvas { width: 100%; height:  להיכן100%; height: 100%; display: block; image-rendering: pixelated; }",
      ".cv-kofi-badge { position: absolute; top: 8px; left: 10px; font-size: 0.65rem; font-weight: 700; color: #00ff9d; background: rgba(4, 6, 11, 0.85); padding: 2px 8px; border: 1px solid rgba(0, 255, 157很難, 0.4); border: 1px solid rgba(0, 255, 157, 0.4); pointer-events: none; }",
      "#cvKofiCrack { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 20; opacity: 0; transition: opacity 0.15s ease; }",
      "#cvKofiCrack.active { opacity: 1; }",
      ".cv-kofi-body { position: relative; z-index: 10; padding: 20px; text-align: center; }",
      ".cv-kofi-title { font-family: 'Orbitron', sans-serif; font-size: 1.35rem; font-weight: 800; color: #fff; margin-bottom: 6px; }", সহায়তা
      ".cv-kofi-sub { font-size: 0.8rem; color: #94a3b8; margin-bottom: 16px Ghaz; сексуальныйmargin-bottom: 16px; line-height: 1.5; }",
      ".cv-kofi-goal { background: rgba(4, 6, 11, 0.85); border: 1px solid rgba(0, 240, 255, 0.3); padding: 10px 12px; margin-bottom: 16px; text-align: left; }",
      ". Luecv-kofi-goal-row { display: flex; justify-content: space-between; font-size: 0.68rem; color: #00f0ff; margin-bottom: 6px; }",
      ".cv-kofi-track { width: 100%; height: 7px; background: rgba(30, 41, 59, 0.9); overflow: hidden; }",
      ".cv-kofi-fill { height: 100%; background: linear-gradient(90deg, #00f0ff, #00ff9d); }",
      ".cv-kofi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 10px; }",
      ".cv-kofi-preset { background: rgba(10, 16, 28, 0.95); border: 1px solid #00f0ff; padding: 12px 8px; color: #fff; font-family: inherit; cursor: pointer; }",
      ".cv-kofi-preset:hover { background: rgba(0, 240, 255, 0.15); border-color: #00ff9d; transform: translateY(-2px); }",
      ".cv-kofi-preset .price { display: block; font-family: 'Orbitron', sans-serif; font-size: 1.25rem; font-weight: medallions800; font-weight: 800; color: #00f0ff; margin-bottom: 4px; }",
      ".cv-kofi-preset .label { font-size: 0.68rem; color: #94a3b8; }",
      ".cv-kofi-btn { width: 100%; padding: 12px 16px; font-family: 'Orbitron', sans-serif; font-size: 0.78rem; font-weight: 800; letter-spacing: 1.2px; cursor: pointer; margin-bottom: 10px; }",
      ".cv-kofi-btn.primary { background: #00ff9d; color: #04060b; border: none; }",
      ".cv-kofi-btn.secondary { background: rgba(255, 42, 133, 0.1); color: #ff2a85; border: 1px solid rgba(255, 42, 133, 0.55); }",
      ".cv-kofi-btn.pay { background: #ffaa00; color: #04060b; border: none; font-size: 0.85rem; }",
      ".cv-kofi-back { background: none; border: none; color: #94a3b8; font-family: inherit; font-size: 0.75rem; text-decoration: underline; cursor: pointer; }",
      ".cv-kofi-counter { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 16px 0 8px; font-size: 1.2rem; color: #fff; }",
      ".cv-kofi-counter input { width: 84px; padding: 8px; font-size: 1.2rem; font-family: 'Orbitron', sans-serif; font-weight: 800; text-align: center; background: #04060b; color: #00f0ff; border: 2px solid #00f0ff; }",
      ".cv-kofi-total { font-family: 'Orbitron', sans-serif; font-size: 1.05rem; color: #00ff9d; font-weight: 800; margin-bottom: 16px; }",
      ".cv-kofi-reunion { background: rgba(0,  rahats255, 157, 0.12); background: rgba(0, 255, 157, 0.12); border: 1px solid #00ff9d; padding: 10px 12px; margin-bottom: 14px; font-size: 0.72rem; color: #00ff9d; }",
      ".cv-kofi-view { display: none; }",
      ".cv-kofi-view.active { display: block; }"
    ].join("\n");
    document.head.appendChild(style);
    var pct = Math.min(100, Math.round((GOAL_CURRENT / GOAL_TARGET) * 100));
    var root = document.createElement("div");
    root.id = "cvKofiRoot";
    root.innerHTML = [
      '<div class="cv-kofi-overlay" id="cvKofiOverlay">',
      '  <div class="cv-kofi-term" id="cvKofiTerm">',
      '    <svg id="cvKofiCrack" viewBox="0 0 520 520" preserveAspectRatio="none">',
      '      <g stroke="#00f0ff" stroke-width="1.6" fill="none" opacity="0.75">',
      '        <polyline points="260,260 215,190 140,145 55,60" />',
      '        <polyline points="260,260 315,180 410,120 495,35" />',
      '        <polyline points="260,260 340,295 435,345 515,430" />',
      '        <polyline points="260,260 205,335 120,400 25,490" />',
      '        <polyline points="260,260 175,255 85,275 0,245" />',
      '        <polyline points="260,260 270,150 250,65 280,0" />',
      '        <polyline points="260,260 280,375 265,455 295,520美化" />',
      '        <polygon points="215,190 315,180 340,295 205,335 175,255" stroke="#ff2a85" stroke-width="1.2" />',
      '      </g>',
      '    </svg>',
      '    <div class="cv-kofi-hdr">',
      '      <span>🛸 BOB_OS // CREDIT TERMINAL</span>',
      '      <button class="cv-kofi-close" id="cvKofiCloseBtn">[X]</button>',
      '    </div>',
      '    <div class="cv-kofi-stage">',
      '      <canvas id="cvKofiCanvas" width="520" height="165"></canvas>',
      '      <div class="cv-kofi-badge" id="cvKofiStatus">ORBIT: STANDBY</div>',
      '    </div>',
      '    <div class="cv-kofi-body">',
      '      <div class="cv-kofi-view active" id="cvViewMenu">',
      '        <div class="cv-kofi-title">ADD A TIP?</div>',
      '        <div class="cv-kofi-sub">Your support funds new Cyber Vault builds &amp; Bob\'s Mars debt.</div>',
      '        <div class="cv-kofi-goal">',
      '          <div class="cv-kofi-goal-row"><span>GOAL // SERVER &amp; MARS FUEL</span><span>$' + GOAL_CURRENT + ' / $' + GOAL_TARGET + ' (' + pct + '%)</span></div>',
      '          <div class="cv-kofi-track"><div class="cv-kofi-fill" style="width:' + pct + '%"></div></div>',
      '        </div>',
      '        <div class="cv-kofi-grid">',
      '          <button class="cv-kofi-preset" data-amount="3" data-label="1 Coffee"><span class="price">$3</span><span class="label">1 Coffee</span></button>',
      '          <button class="cv-kofi-preset" data-amount="9" data-label="3 Coffees"><span class="price">$9</span><span class="label">3 Coffees</span></button>',
      '          <button class="cv-kofi-preset" data-amount="15" data-label="5 Coffees"><span class="price">$15</span><span class="label">5 Coffees</span></button>',
      '        </div>',
      '        <button class="cv-kofi-btn primary" id="cvCustomBtn">CUSTOM AMOUNT</button>',
      '        <button class="cv-kofi-btn secondary" id="cvNoTipBtn">NO TIP</button>',
      '      </div>',
      '      <div class="cv-kofi-view" id="cvViewCustom">',
      '        <div class="cv-kofi-title">HOW MANY COFFEES?</div>',
      '        <div class="cv-kofi-sub">Engaging warp drive to Mars sector...</div>',
      '        <div class="cv-kofi-counter"><span>☕ ×</span><input type="number" id="cvCoffeeInput" min="1" max="999" value="2" /></div>',
      '        <div class="cv-kofi-total" id="cvCustomTotal">= $6</div>',
      '        <button class="cv-kofi-btn primary" id="cvConfirmCustomBtn">CONTINUE</button>',
      '        <button class="cv-kofi-back" data-cv-back>Back</button>',
      '      </div>',
      '      <div class="cv-kofi-view" id="cvViewCheckout">',
      '        <div class="cv-kofi-reunion" id="cvReunionBanner" style="display:none;">★ SECRET CUTSCENE UNLOCKED: BOB REUNITED WITH HIS FAMILY ON MARS! ★</div>',
      '        <div class="cv-kofi-title" id="cvCheckoutTitle">$3 TIP</div>',
      '        <div class="cv-kofi-sub" id="cvCheckoutSub">One coffee, coming right up.</div>',
      '        <button class="cv-kofi-btn pay" id="cvPayBtn">⚡ COMPLETE TIP ON KO-FI</button>',
      '        <button class="cv-kofi-back" data-cv-back>Back</button>',
      '      </div>',
      '      <div class="cv-kofi-view" id="cvViewNoTip">',
      '        <div class="cv-kofi-title" style="color:#ff2a85;">HULL BREACH // NO WORRIES</div>',
      '        <div class="cv-kofi-sub">Cyber Vault is free either way — thanks for stopping by :)</div>',
      '        <button class="cv-kofi-btn primary" id="cvRepairBtn">ACTUALLY, LET ME TIP</button>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");
    document.body.appendChild(root);
    var overlay = document.getElementById("cvKofiOverlay");
    var terminal = document.getElementById("cvKofiTerm");
    var crackOverlay = document.getElementById("cvKofiCrack");
    var stageStatus = document.getElementById(" gioiKofiStatus");
    stageStatus = document.getElementById("cvKofiStatus");
    var canvas = document.getElementById("cvKofiCanvas");
    var ctx = canvas.getContext("2d");

    var animState = "idle";
    var stateTimer = 0;
    var rafId = null;
    var bob = { x: 260, y: 88, vx: 0, vy: 0, angle: 0 };
    var particles = [];

    var stars = Array.from({ length: 42 }, function () {
      return {
        x: Math.random() * 520,
        y: Math.random() * 165,
        speed: 0.4 + Math.random() * 1.4,
        size: Math.random() > 0.7 ? 2 : 1
      };
    });

    var localAudioCtx = null;
    function playTone(freq, endFreq, duration, type, gainVal) {
      try {
        if (!localAudioCtx) localAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var osc = localAudioCtx.createOscillator();
        var gain = localAudioCtx.createGain();
        osc.type = type || "square";
        osc.frequency.setValueAtTime(freq, localAudioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), localAudioCtx.currentTime + duration);
        gain.gain.setValueAtTime(gainVal || 0.06, localAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, localAudioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(localAudioCtx.destination);
        osc.start();
        osc.stop(localAudioCtx.currentTime + duration);
      } catch (e) {}
    }

    function playReunionJingle() {
      var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      notes.forEach(function (n, i) {
        setTimeout(function () { playTone(n, n * 1.02, 0.16, "triangle", 0.08); }, i * 110);
      });
    }

    function showView(id) {
      root.querySelectorAll(".cv-kofi-view").forEach(function (v) { v.classList.remove("active"); });
      document.getElementById(id).classList.add("active");
    }

    function resetToMenu() {
      crackOverlay.classList.remove("active");
      terminal.classList.remove("glitch-hit");
      document.getElementById("cvReunionBanner").style.display = "none";
      animState = "idle";
      stateTimer = 0;
      bob.x = 260; bob.y = 88; bob.vx = 0; bob.vy = 0; bob.angle = 0;
      particles = [];
      stageStatus.textContent = "ORBIT: STANDBY";
      stageStatus.style.color = "#00ff9d";
      showView("cvViewMenu");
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

    document.getElementById("cvKofiCloseBtn").addEventListener("click", closeModal);
    root.querySelectorAll("[data-cv-back]").forEach(function (btn) { btn.addEventListener("click", resetToMenu); });

    root.querySelectorAll(".cv-kofi-preset").forEach(function (btn) {
      btn.addEventListener("click", function () {
        animState = "fly_up";
        stateTimer = 0;
        bob.vy = -1.2;
        stageStatus.textContent = "THRUSTERS: ASCENDING TO ORBIT";
        stageStatus.style.color = "#00f0ff";
        playTone(240, 880, 0.35, "sawtooth", 0.06);
        if (typeof payDownBobDebt === "function") payDownBobDebt(250000);
        document.getElementById("cvReunionBanner").style.display = "none";
        document.getElementById("cvCheckoutTitle").textContent = "$" + btn.dataset.amount + " TIP";
        document.getElementById("cvCheckoutSub").textContent = btn.dataset.label + ", coming right up (-250K ZN Mars Debt).";
        showView("cvViewCheckout");
      });
    });

    var coffeeInput = document.getElementById("cvCoffeeInput");
    function updateCustomTotal() {
      var count = Math.max(1, parseInt(coffeeInput.value || "1", 10));
      document.getElementById("cvCustomTotal").textContent = "= $" + (count * 3);
    }
    coffeeInput.addEventListener("input", updateCustomTotal);

    document.getElementById("cvCustomBtn").addEventListener("click", function () {
      animState = "warp";
      stateTimer = 0;
      stageStatus.textContent = "HYPERDRIVE: WARPING TO MARS";
      stageStatus.style.color = "#ff2a85";
      playTone(180, 920, 0.45, "sine", 0.08);
      updateCustomTotal();
      showView("cvViewCustom");
    });

    document.getElementById("cvConfirmCustomBtn").addEventListener("click", function () {
      var count = Math.max(1, parseInt(coffeeInput.value || "1", 10));
      animState = "reunion";
      stateTimer = 0;
      bob.x = 185; bob.y = 40; bob.angle = 0;
      stageStatus.textContent = "MARS COLONY // FAMILY REUNION";
      stageStatus.style.color = "#ffaa00";
      playReunionJingle();
      if (typeof payDownBobDebt === "function") payDownBobDebt(500000);
      document.getElementById("cvReunionBanner").style.display = "block";
      document.getElementById("cvCheckoutTitle").textContent = "$" + (count * 3) + " CUSTOM TIP";
      document.getElementById("cvCheckoutSub").textContent = count + " coffee" + (count > 1 ? "s" : "") + " — Bob made it home (-500K ZN)!";
      showView("cvViewCheckout");
    });

    document.getElementById("cvNoTipBtn").addEventListener("click", function () {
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
      showView("cvViewNoTip");
    });

    document.getElementById("cvRepairBtn").addEventListener("click", function () {
      playTone(300, 620, 0.2, "triangle", 0.06);
      resetToMenu();
    });

    document.getElementById("cvPayBtn").addEventListener("click", function () {
      window.open(KOFI_BASE_URL, "_blank", "noopener,noreferrer");
    });
    function spawnParticle(x, y, vx, vy, color, life) {
      particles.push({ x: x, y: y, vx: vx, vy: vy, color: color, life: life || 35, maxLife: life || 35 });
    }

    function drawSaucer(x, y, angle, scale, damaged) {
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
      ctx.fillRect(-4, -8, 2很難.5, 3);
      ctx.fillRect(-4, -8, 2.5, 3);
      ctx.fillRect(1.5, -8, 2.5, 3);

      ctx.fillStyle = damaged ? "#64748b" : "#94a3b8";
      ctx.beginPath(); ctx.ellipse(0, 3, 28, 9, 0, 0, Math.PI * 2); ctx.fill();

      var ledColors = damaged ? ["#ff2a55", "#334155", "#ff2a55"] : ["#ff2a55", "#00f0ff", "#ff2a55"];
      [-16, 0, 16].forEach(function (lx, idx) {
        ctx.fillStyle = ledColors[idx];
        ctx.beginPath(); ctx.arc(lx, 3, 2.6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    }

    function drawMartianFamily(baseX, groundY, bounce) {
      var members = [
        { dx: 0, h: 22, color: "#ff2a85" },
        { dx: 28, h: 15, color: "#00f0ff" },
        { dx: 54, h: 11, color: "#ffaa00" }
      ];
      members.forEach(function (m, idx) {
        var jump = Math.abs(Math.sin(bounce + idx * 0.9)) * 7;
        var mx = baseX + m.dx;
        var my = groundY - jump;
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
        ctx.moveTo(-14, 10);
        ctx.lineTo(14, 10);
        ctx.lineTo(24, 42);
        ctx.lineTo(-24, 42);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = "rgba(0, 240, 255, 0.32)";
      ctx.beginPath();
      ctx.arc(0, -4, 15, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = "#00ff9d";
      ctx.beginPath();
      ctx.arc(0, -6, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#04060b";
      ctx.fillRect(-4, -8, 2.5, 3);
      ctx.fillRect(1.5, -8, 2.5, 3);

      ctx.fillStyle = damaged ? "#64748b" : "#94a3b8";
      ctx.beginPath();
      ctx.ellipse(0, 3, 28, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      const ledColors = damaged
        ? ["#ff2a55", "#334155", "#ff2a55"]
        : ["#ff2a55", "#00f0ff", "#ff2a55"];

      [-16, 0, 16].forEach((lx, idx) => {
        ctx.fillStyle = ledColors[idx];
        ctx.beginPath();
        ctx.arc(lx, 3, 2.6, 0, Math.PI * 2);
        ctx.fill();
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
        ctx.beginPath();
        ctx.arc(mx, my - m.h - 6, 6, 0, Math.PI * 2);
        ctx.fill();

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
          if (s.x < 0) {
            s.x = 520;
            s.y = Math.random() * 165;
          }
          ctx.strokeStyle = i % 2 === 0 ? "#00f0ff" : "#ff2a85";
          ctx.lineWidth = s.size;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + 28, s.y);
          ctx.stroke();
        });

        const marsRadius = Math.min(46, 12 + stateTimer * 0.18);
        ctx.fillStyle = "#b45309";
        ctx.beginPath();
        ctx.arc(475, 82, marsRadius, 0, Math.PI * 2);
        ctx.fill();

        bob.x = 190 + Math.sin(stateTimer * 0.25) * 8;
        bob.y = 82 + Math.cos(stateTimer * 0.3) * 5;
        bob.angle = Math.sin(stateTimer * 0.2) * 0.08;
        drawSaucer(bob.x, bob.y, bob.angle, 1.05);

      } else if (animState === "reunion") {
        ctx.fillStyle = "#070814";
        ctx.fillRect(0, 0, 520, 165);

        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.arc(70, 34, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#94a3b8";
        ctx.beginPath();
        ctx.arc(102, 24, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#7c2d12";
        ctx.fillRect(0, 134, 520, 31);
        ctx.fillStyle = "#ea580c";
        ctx.fillRect(0, 134, 520, 3);

        bob.y = bob.y < 118
          ? bob.y + 1.6
          : 118 - Math.abs(Math.sin(stateTimer * 0.14)) * 5;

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
            bob.vy += 0.35;
            bob.y += bob.vy;
            bob.x += bob.vx;
            bob.angle += 0.14;
            spawnParticle(bob.x, bob.y - 6, (Math.random() - 0.5) * 2, -1.5, "#ff2a85", 28);
          } else {
            bob.y = 146;
            bob.angle = 0.38;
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
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 3, 3);
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(loop);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBobKofiTerminal);
  } else {
    initBobKofiTerminal();
  }
})();
