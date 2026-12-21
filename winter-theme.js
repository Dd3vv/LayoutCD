(function () {
  function initCyberWinter() {
    if (document.getElementById("cvWinterSnowCanvas")) return;

    const style = document.createElement("style");
    style.id = "cvWinterStyles";
    style.textContent = [
      "body { background-color: #030814 !important; background-image: radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.32), transparent 65%), radial-gradient(circle at 85% 20%, rgba(0, 240, 255, 0.14), transparent 45%), linear-gradient(rgba(186, 230, 253, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(186, 230, 253, 0.06) 1px, transparent 1px) !important; }",
      "header { border-bottom: 2px solid rgba(186, 230, 253, 0.45) !important; box-shadow: 0 6px 24px rgba(56, 189, 248, 0.14); }",
      ".card { border: 1px solid rgba(186, 230, 253, 0.52) !important; box-shadow: inset 0 4px 0 rgba(240, 249, 255, 0.65), 0 8px 24px rgba(2, 132, 199, 0.18) !important; }",
      ".card:hover { border-color: #e0f2fe !important; box-shadow: inset 0 4px 0 #ffffff, 0 16px 38px rgba(56, 189, 248, 0.35) !important; }",
      ".card::after { content: '❄'; position: absolute; top: 8px; left: 10px; font-size: 0.95rem; color: #e0f2fe; text-shadow: 0 0 8px #38bdf8; pointer-events: none; z-index: 4; }",
      ".uplink-note { border-color: rgba(125, 211, 252, 0.55) !important; border-left: 4px solid #38bdf8 !important; background: rgba(7, 20, 36, 0.9) !important; }",
      ".cv-winter-tag { display: inline-flex; align-items: center; gap: 6px; margin-left: 8px; padding: 2px 9px; font-family: 'Orbitron', sans-serif; font-size: 0.64rem; font-weight: 800; letter-spacing: 1.2px; color: #e0f2fe; background: rgba(56, 189, 248, 0.22); border: 1px solid #7dd3fc; }",
      "#cvSnowToggle { background: rgba(56, 189, 248, 0.18); border: 1px solid #38bdf8; color: #e0f2fe; font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; font-weight: 700; padding: 2px 6px; cursor: pointer; transition: 0.15s; }",
      "#cvSnowToggle.off { opacity: 0.45; border-color: rgba(124, 141, 166, 0.4); color: #7c8da6; }"
    ].join("\n");
    document.head.appendChild(style);

    const statusEl = document.querySelector(".status");
    if (statusEl && !document.getElementById("cvWinterBadge")) {
      const badge = document.createElement("span");
      badge.id = "cvWinterBadge";
      badge.className = "cv-winter-tag";
      badge.textContent = "❄ WINTER_OS // BLIZZARD";
      statusEl.appendChild(badge);
    }

    let snowEnabled = true;
    const droneControls = document.querySelector(".drone-controls");
    if (droneControls && !document.getElementById("cvSnowToggle")) {
      const snowBtn = document.createElement("button");
      snowBtn.id = "cvSnowToggle";
      snowBtn.type = "button";
      snowBtn.textContent = "❄ SNOW: ON";
      snowBtn.addEventListener("click", function () {
        snowEnabled = !snowEnabled;
        snowBtn.textContent = snowEnabled ? "❄ SNOW: ON" : "❄ SNOW: OFF";
        snowBtn.classList.toggle("off", !snowEnabled);
      });
      droneControls.appendChild(snowBtn);
    }

    // Pre-render 3 intricate 6-pointed snowflake sprites for 60 FPS rotation & scaling
    function buildSnowflakeSprite(variant, strokeColor, coreColor) {
      const size = 48;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const c = off.getContext("2d");
      const cx = size / 2;
      const cy = size / 2;
      const radius = 19;

      c.translate(cx, cy);
      c.strokeStyle = strokeColor;
      c.lineCap = "round";

      for (let arm = 0; arm < 6; arm++) {
        c.save();
        c.rotate((Math.PI / 3) * arm);

        // Main crystal spine
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, -radius);
        c.stroke();

        // Outer V-branches
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(0, -radius * 0.68);
        c.lineTo(-5.5, -radius * 0.88);
        c.moveTo(0, -radius * 0.68);
        c.lineTo(5.5, -radius * 0.88);
        c.stroke();

        // Inner V-branches
        c.beginPath();
        c.moveTo(0, -radius * 0.38);
        c.lineTo(-4.5, -radius * 0.55);
        c.moveTo(0, -radius * 0.38);
        c.lineTo(4.5, -radius * 0.55);
        c.stroke();

        // Variant crystal tips
        if (variant === 1) {
          c.fillStyle = coreColor;
          c.beginPath();
          c.arc(0, -radius, 1.8, 0, Math.PI * 2);
          c.fill();
        } else if (variant === 2) {
          c.beginPath();
          c.moveTo(-2.5, -radius * 0.85);
          c.lineTo(0, -radius - 1.5);
          c.lineTo(2.5, -radius * 0.85);
          c.stroke();
        }

        c.restore();
      }

      // Hexagonal center ice core
      c.fillStyle = coreColor;
      c.beginPath();
      c.arc(0, 0, 2.6, 0, Math.PI * 2);
      c.fill();

      return off;
    }

    const flakeSprites = new Array(
      buildSnowflakeSprite(0, "rgba(240, 249, 255, 0.92)", "#ffffff"),
      buildSnowflakeSprite(1, "rgba(125, 211, 252, 0.92)", "#e0f2fe"),
      buildSnowflakeSprite(2, "rgba(0, 240, 255, 0.85)", "#ffffff")
    );

    const snowCanvas = document.createElement("canvas");
    snowCanvas.id = "cvWinterSnowCanvas";
    snowCanvas.style.position = "fixed";
    snowCanvas.style.inset = "0";
    snowCanvas.style.width = "100vw";
    snowCanvas.style.height = "100vh";
    snowCanvas.style.pointerEvents = "none";
    snowCanvas.style.zIndex = "0";
    document.body.insertBefore(snowCanvas, document.body.firstChild);
    const sCtx = snowCanvas.getContext("2d");

    let flakes = new Array();
    function resizeSnow() {
      snowCanvas.width = window.innerWidth;
      snowCanvas.height = window.innerHeight;
      const count = Math.min(75, Math.max(36, Math.floor((snowCanvas.width * snowCanvas.height) / 18000)));
      flakes = Array.from({ length: count }, function () {
        return {
          x: Math.random() * snowCanvas.width,
          y: Math.random() * snowCanvas.height,
          scale: 0.34 + Math.random() * 0.44, // 16px to 37px detailed crystals
          vy: 0.65 + Math.random() * 1.25,
          vx: (Math.random() - 0.5) * 0.45,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.022,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.55 + Math.random() * 0.42,
          sprite: flakeSprites[Math.floor(Math.random() * flakeSprites.length)]
        };
      });
    }
    window.addEventListener("resize", resizeSnow);
    resizeSnow();

    let snowTick = 0;
    function renderSnow() {
      sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
      if (snowEnabled) {
        snowTick += 0.018;
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.vy;
          f.x += f.vx + Math.sin(snowTick + f.phase) * 0.55;
          f.rot += f.vRot;

          if (f.y > snowCanvas.height + 24) {
            f.y = -24;
            f.x = Math.random() * snowCanvas.width;
          }
          if (f.x > snowCanvas.width + 24) f.x = -24;
          if (f.x < -24) f.x = snowCanvas.width + 24;

          const drawSize = 48 * f.scale;
          sCtx.save();
          sCtx.globalAlpha = f.alpha;
          sCtx.translate(f.x, f.y);
          sCtx.rotate(f.rot);
          sCtx.drawImage(f.sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
          sCtx.restore();
        }
      }
      requestAnimationFrame(renderSnow);
    }
    renderSnow();

    const ufoCanvas = document.getElementById("ufoCanvas");
    const ufoWidget = document.getElementById("ufoWidget");
    const bobSpeechEl = document.getElementById("bobSpeech");

    if (ufoWidget && bobSpeechEl) {
      const XMAS_QUOTES = new Array(
        "MY SANTA HAT!!",
        "HO-HO-OUCH!!",
        "NOT ON THE NICE LIST!",
        "FROSTBITE!!",
        "MY POM-POM!!"
      );
      ufoWidget.addEventListener("pointerdown", function () {
        if (Math.random() < 0.45 && bobSpeechEl) {
          setTimeout(function () {
            bobSpeechEl.textContent = XMAS_QUOTES[Math.floor(Math.random() * XMAS_QUOTES.length)];
          }, 15);
        }
      });
    }

    if (ufoCanvas) {
      const uCtx = ufoCanvas.getContext("2d");
      const P = 2;
      function wpx(x, y, w, h, color) {
        uCtx.fillStyle = color;
        uCtx.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P);
      }

      let hatTick = 0;
      function overlayBobSantaHat() {
        hatTick++;
        const isExploded = typeof ufoState !== "undefined" && ufoState === "exploded";
        const isMiniPod = typeof ufoState !== "undefined" && ufoState === "mini_pod";

        if (!isExploded && !isMiniPod) {
          const hoverY = (typeof ufoState === "undefined" || ufoState === "hover")
            ? Math.round(Math.sin(hatTick * 0.08) * 2)
            : 0;
          const offY = typeof ufoOffsetY !== "undefined" ? Math.round(ufoOffsetY) : 0;
          const tiltX = typeof ufoTilt !== "undefined" ? ufoTilt : 0;

          const hx = 24 + tiltX;
          const hy = 5 + hoverY + offY;
          const pomSwing = Math.round(Math.sin(hatTick * 0.14) * 1.5);

          // Red Santa Cap Cone
          wpx(hx + 2, hy - 3, 8, 2, "#ff2a55");
          wpx(hx + 3, hy - 5, 6, 2, "#ff2a55");
          wpx(hx + 5, hy - 6, 5, 2, "#e11d48");
          wpx(hx + 8, hy - 5 + pomSwing, 3, 2, "#e11d48");

          // White Fur Trim Band
          wpx(hx + 1, hy - 1, 10, 2, "#ffffff");
          wpx(hx + 2, hy - 1, 8, 1, "#e0f2fe");

          // Dangling White Pom-Pom
          wpx(hx + 10, hy - 4 + pomSwing, 2, 2, "#ffffff");
        }
        requestAnimationFrame(overlayBobSantaHat);
      }
      requestAnimationFrame(overlayBobSantaHat);
    }

    const dCanvas = document.getElementById("droneOverlayCanvas");
    if (dCanvas) {
      const dCtx = dCanvas.getContext("2d");
      let dHatTick = 0;

      function overlayDroneSantaHat() {
        dHatTick++;
        if (typeof droneOn !== "undefined" && droneOn && typeof droneCrashed !== "undefined" && !droneCrashed) {
          const x = typeof dX !== "undefined" ? dX : 0;
          const y = typeof dY !== "undefined" ? dY : 0;
          const vx = typeof dVx !== "undefined" ? dVx : 0;
          const scale = typeof droneHeistScale !== "undefined" ? droneHeistScale : 1;
          const tilt = Math.max(-0.35, Math.min(0.35, vx * 0.032));

          dCtx.save();
          dCtx.translate(x, y);
          dCtx.scale(scale, scale);
          dCtx.rotate(tilt);

          // Red Hat Body
          dCtx.fillStyle = "#ff2a55";
          dCtx.beginPath();
          dCtx.moveTo(-10, -7);
          dCtx.lineTo(10, -7);
          dCtx.lineTo(2, -21);
          dCtx.lineTo(-4, -18);
          dCtx.closePath();
          dCtx.fill();

          // Drooping Tail
          const sway = Math.sin(dHatTick * 0.16) * 2.5 - vx * 0.8;
          dCtx.fillStyle = "#e11d48";
          dCtx.beginPath();
          dCtx.moveTo(-2, -19);
          dCtx.lineTo(3, -19);
          dCtx.lineTo(11 + sway, -13);
          dCtx.closePath();
          dCtx.fill();

          // White Fur Brim
          dCtx.fillStyle = "#ffffff";
          dCtx.fillRect(-11, -9, 22, 3.5);

          // White Pom-Pom
          dCtx.beginPath();
          dCtx.arc(12 + sway, -12, 3.2, 0, Math.PI * 2);
          dCtx.fill();

          dCtx.restore();
        }
        requestAnimationFrame(overlayDroneSantaHat);
      }
      requestAnimationFrame(overlayDroneSantaHat);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCyberWinter);
  } else {
    initCyberWinter();
  }
})();

