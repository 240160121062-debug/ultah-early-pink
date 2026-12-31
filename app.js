/* ============================================================
   INTERACTIVE 20TH BIRTHDAY APP ENGINE — EARLY RISMA DEVI
   - Preview Hari H ON/OFF Switch inside Birthday & Gift menus
   - LOUD, RICH, CLEAR Happy Birthday Song (G-Major Synth + Chords + Compressor)
   - Interactive Tappable Bubu & Dudu Bears + Tappable Pastel Balloons + Confetti Button
   - Twin "2" & "0" Blowable Candles (Mic + Click Fallback)
   - Glowing Flower Night-Sky Modal + Fireflies + Sparkle Burst
   ============================================================ */

(() => {
  const CFG = window.BIRTHDAY_CONFIG;

  const MONTHS_ID = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const previewParam = new URLSearchParams(window.location.search).get("preview");
  const state = {
    route: "home",
    previewHariH:
      previewParam === "1"
        ? true
        : previewParam === "0"
          ? false
          : Boolean(CFG.defaultPreviewHariH),
    candleBlown: false,
    flowerOpen: false,
    musicOn: false,
    musicUserMuted: false,
    micActive: false,
    micStream: null,
    micCtx: null,
    micRaf: null,
    blowFrames: 0,
    bearQuoteIdx: 0,
  };

  /* -------------------- DATE & LOCK LOGIC -------------------- */
  function getBirthdayInfo() {
    const now = new Date();
    const isTodayBirthday =
      now.getDate() === CFG.birthDay && now.getMonth() + 1 === CFG.birthMonth;

    let targetYear = now.getFullYear();
    const thisYearBday = new Date(targetYear, CFG.birthMonth - 1, CFG.birthDay, 0, 0, 0, 0);

    if (!isTodayBirthday && now > thisYearBday) {
      targetYear += 1;
    }

    const targetDate = new Date(targetYear, CFG.birthMonth - 1, CFG.birthDay, 0, 0, 0, 0);
    const age = targetYear - CFG.birthYear;
    const monthName = MONTHS_ID[CFG.birthMonth - 1];
    const formattedTarget = `${CFG.birthDay} ${monthName} ${targetYear}`;
    const formattedBirth = `${CFG.birthDay} ${monthName} ${CFG.birthYear}`;

    return {
      isTodayBirthday,
      isUnlocked: isTodayBirthday || state.previewHariH,
      targetDate,
      age,
      formattedTarget,
      formattedBirth,
    };
  }

  /* -------------------- HYDRATE CONFIG TEXT -------------------- */
  function hydrateContent() {
    const info = getBirthdayInfo();

    document.title = `Happy ${info.age}th Birthday, ${CFG.recipientName}! 🎂💗`;
    setText("splash-name", CFG.recipientNickname);

    // Home
    setText("home-top-label", CFG.home.topLabel);
    setText("home-name", CFG.recipientName);
    setText("home-age-badge", `🎂 ${info.age}th!`);
    setText("home-headline", CFG.home.headline);
    setText("home-target-date", info.formattedTarget);
    setText("home-birth-tag", `Lahir • ${info.formattedBirth} • Sweet ${info.age}th ✨`);
    setText("home-quote", `"${CFG.home.quote}"`);
    setText("home-sender", `- ${CFG.senderName}`);
    setText("home-cta-label", CFG.home.ctaLabel);

    // Gift
    setText("gift-prompt", CFG.gift.prompt);
    setText("gift-opening-text", CFG.gift.openingText);

    // Celebration
    setText("celebration-title-text", CFG.celebration.headline);
    setText("celebration-instruction", CFG.celebration.instruction);
    setText("celebration-blown-msg", CFG.celebration.blownMessage);

    // Countdown
    setText("countdown-title-prefix", CFG.countdown.titlePrefix);
    setText("countdown-accent-name", CFG.recipientName);
    setText("countdown-subheading", CFG.countdown.subheading);
    setText("cd-target-date", info.formattedTarget);
    setText("cd-date-caption", CFG.countdown.dateCaption);
    setText("cd-bottom-quote", `"${CFG.countdown.bottomQuote}"`);

    // Wishes
    setText("wishes-heading", CFG.wishes.heading);
    const wishesLetter = document.getElementById("wishes-letter");
    wishesLetter.innerHTML = CFG.wishes.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    setText("wishes-sign", `— ${CFG.senderName}`);
    setText("wishes-glow-btn-label", CFG.wishes.glowButtonLabel);
    setText("glow-modal-name", CFG.wishes.glowTitle);
    setText("glow-modal-badge", `✨ ${CFG.wishes.glowBadge} ✨`);
    setText("glow-modal-caption", CFG.wishes.glowCaption);

    // Memories
    setText("memories-heading", CFG.memories.heading);
    const memoriesLetter = document.getElementById("memories-letter");
    const greetingHtml = `<p>${escapeHtml(CFG.memories.greeting)}</p>`;
    const memParas = CFG.memories.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    memoriesLetter.innerHTML = greetingHtml + memParas;
    setText("btn-toggle-flower", CFG.memories.openFlowerLabel);
    setText("memories-flower-caption", CFG.memories.flowerCaption);

    // Preview Switch visibility (only inside Birthday & Gift menus!)
    if (!CFG.showPreviewToggle) {
      document.getElementById("home-preview-card").classList.add("hidden");
      document.getElementById("gift-preview-card").classList.add("hidden");
    }

    syncPreviewSwitchUI();
    updateGiftStatusUI();
  }

  function syncPreviewSwitchUI() {
    const info = getBirthdayInfo();
    const isOn = state.previewHariH;

    const pairs = [
      { btn: "switch-preview-home", txt: "switch-text-home" },
      { btn: "switch-preview-gift", txt: "switch-text-gift" },
    ];

    pairs.forEach(({ btn, txt }) => {
      const el = document.getElementById(btn);
      const t = document.getElementById(txt);
      if (!el || !t) return;
      el.classList.toggle("is-on", isOn);
      el.setAttribute("aria-checked", String(isOn));
      t.textContent = isOn ? "ON" : "OFF";
    });

    setText(
      "home-preview-desc",
      isOn
        ? "Simulasi Hari H aktif — kado langsung bisa dibuka!"
        : info.isTodayBirthday
          ? "Hari ini ulang tahun Er! Kado sudah terbuka otomatis 🎂"
          : `Mode asli — kado terkunci sampai ${info.formattedTarget}`
    );

    setText(
      "gift-preview-desc",
      isOn
        ? "Simulasi aktif — klik kadonya untuk buka kejutan!"
        : "Nyalakan untuk tes buka kado sebelum hari H"
    );
  }

  function updateGiftStatusUI() {
    const info = getBirthdayInfo();
    const alertEl = document.getElementById("gift-locked-alert");
    const statusLabel = document.getElementById("gift-status-label");
    const statusDate = document.getElementById("gift-status-date");
    const previewHint = document.getElementById("gift-preview-hint");

    if (info.isUnlocked) {
      alertEl.classList.add("hidden");
      statusLabel.textContent = CFG.gift.unlockedSubtitle;
      statusDate.textContent = info.formattedTarget;
      if (state.previewHariH && !info.isTodayBirthday) {
        previewHint.classList.remove("hidden");
      } else {
        previewHint.classList.add("hidden");
      }
    } else {
      statusLabel.textContent = "Hadiah ini terkunci sampai:";
      statusDate.textContent = info.formattedTarget;
      previewHint.classList.add("hidden");
    }

    setText("gift-locked-title", `Hadiah belum bisa dibuka sampai ${info.formattedTarget}!`);
    setText("gift-locked-sub", CFG.gift.lockedSubtitle);
  }

  function togglePreviewHariH() {
    state.previewHariH = !state.previewHariH;
    syncPreviewSwitchUI();
    updateGiftStatusUI();
    playCutePopSound(state.previewHariH ? 660 : 440);
  }

  /* -------------------- ROUTING -------------------- */
  const VALID_ROUTES = ["home", "gift", "celebration", "countdown", "wishes", "memories"];

  function navigateTo(route, pushHash = true) {
    if (!VALID_ROUTES.includes(route)) route = "home";

    if (state.route === "celebration" && route !== "celebration") {
      stopMicListening();
    }

    state.route = route;

    document.querySelectorAll(".page-view").forEach((sec) => {
      sec.classList.toggle("active", sec.dataset.route === route);
    });

    document.body.classList.toggle("dark-route", route === "celebration");

    const dockRoute = route === "gift" || route === "celebration" ? "home" : route;
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === dockRoute);
    });

    if (pushHash) {
      const nextHash = route === "home" ? "#/" : `#/${route}`;
      try {
        if (window.location.hash !== nextHash) {
          if (window.location.protocol === "http:" || window.location.protocol === "https:") {
            history.pushState(null, "", nextHash);
          } else {
            window.location.hash = nextHash;
          }
        }
      } catch (_) {}
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncRouteFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    const target = VALID_ROUTES.includes(raw) ? raw : "home";
    navigateTo(target, false);
  }

  /* -------------------- CUTE INTERACTIVE BEARS & STICKER BURST -------------------- */
  function spawnMiniStickers(x, y, count = 8) {
    const layer = document.getElementById("sticker-burst-layer");
    const icons = ["🎂", "💗", "✨", "🌸", "🎀", "🎉", "🌷", "⭐"];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "mini-sticker-pop";
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 48 + Math.random() * 58;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
      el.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist - 28)}px`);
      el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 60)}deg`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    }
  }

  function spawnFloatText(x, y, text) {
    const layer = document.getElementById("sticker-burst-layer");
    const el = document.createElement("span");
    el.className = "pop-float-text";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  const bubbleTimers = {};

  function setupCuteBearTaps() {
    document.querySelectorAll(".bear-tap-target").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const key = btn.dataset.bear;
        const rect = btn.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;

        // Squish bounce
        btn.classList.remove("squish");
        void btn.offsetWidth;
        btn.classList.add("squish");

        // Speech bubble with cute message
        const bubble = document.getElementById(`bubble-${key}`);
        if (bubble) {
          const quote = CFG.cuteBearQuotes[state.bearQuoteIdx % CFG.cuteBearQuotes.length];
          state.bearQuoteIdx++;
          bubble.textContent = quote;
          bubble.classList.remove("hidden");
          clearTimeout(bubbleTimers[key]);
          bubbleTimers[key] = setTimeout(() => {
            bubble.classList.add("hidden");
          }, 2600);
        }

        spawnMiniStickers(cx, cy, 9);
        playCutePopSound(587.33);
      });
    });
  }

  /* -------------------- CUTE TAPPABLE FLOATING BALLOONS -------------------- */
  function startFloatingBalloons() {
    const layer = document.getElementById("balloon-layer");
    const palette = [
      "linear-gradient(145deg, #ff9ebb, #ff6b9d)",
      "linear-gradient(145deg, #ffe28a, #ffb84d)",
      "linear-gradient(145deg, #b8e3ff, #6ec3ff)",
      "linear-gradient(145deg, #dfc4ff, #b185ff)",
      "linear-gradient(145deg, #b6f5cf, #63d997)",
    ];

    function spawnOne() {
      // Only keep balloons active on Home, Countdown, or Wishes so screen stays clean
      if (state.route !== "home" && state.route !== "countdown") return;
      if (layer.childElementCount >= 5) return;

      const b = document.createElement("div");
      b.className = "cute-balloon";
      const leftPct = 8 + Math.random() * 82;
      const dur = 11 + Math.random() * 6;
      const sway = (Math.random() > 0.5 ? 1 : -1) * (16 + Math.random() * 24);
      b.style.left = `${leftPct}%`;
      b.style.background = palette[Math.floor(Math.random() * palette.length)];
      b.style.setProperty("--dur", `${dur}s`);
      b.style.setProperty("--sway", `${sway}px`);

      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (b.classList.contains("popping")) return;
        b.classList.add("popping");
        const r = b.getBoundingClientRect();
        const px = e.clientX || r.left + r.width / 2;
        const py = e.clientY || r.top + r.height / 2;
        const txt = CFG.balloonPopTexts[Math.floor(Math.random() * CFG.balloonPopTexts.length)];
        spawnFloatText(px, py, txt);
        spawnMiniStickers(px, py, 7);
        playCutePopSound(784);
        setTimeout(() => b.remove(), 240);
      });

      layer.appendChild(b);
      setTimeout(() => {
        if (b.parentNode) b.remove();
      }, dur * 1000 + 300);
    }

    // Spawn a couple right after splash fades
    setTimeout(spawnOne, 1600);
    setTimeout(spawnOne, 3000);
    setInterval(spawnOne, 3200);
  }

  /* -------------------- GIFT INTERACTION -------------------- */
  function setupGiftInteraction() {
    const giftBtn = document.getElementById("gift-box-btn");
    const giftBox = document.getElementById("gift-box");
    const lockedAlert = document.getElementById("gift-locked-alert");
    const openingOverlay = document.getElementById("gift-opening-overlay");

    giftBtn.addEventListener("click", () => {
      const info = getBirthdayInfo();

      if (!info.isUnlocked) {
        giftBox.classList.remove("shake");
        void giftBox.offsetWidth;
        giftBox.classList.add("shake");
        lockedAlert.classList.remove("hidden");
        playCutePopSound(320);
        return;
      }

      // Unlocked! Auto-start loud Happy Birthday music if not manually muted
      if (!state.musicOn && !state.musicUserMuted) {
        startMusic();
      }

      lockedAlert.classList.add("hidden");
      openingOverlay.classList.remove("hidden");
      playSparkleChime();

      setTimeout(() => {
        openingOverlay.classList.add("hidden");
        resetCandleState();
        navigateTo("celebration");
      }, 1450);
    });
  }

  /* -------------------- CELEBRATION: TWIN 2-0 CANDLES + MIC BLOW -------------------- */
  function resetCandleState() {
    state.candleBlown = false;
    state.blowFrames = 0;

    ["candle-flame-1", "candle-flame-2"].forEach((id) => {
      const f = document.getElementById(id);
      if (f) f.classList.remove("extinguished", "blowing");
    });

    ["smoke-group-1", "smoke-group-2"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) s.classList.remove("rising");
    });

    document.getElementById("mic-panel").classList.remove("hidden");
    document.getElementById("blown-result").classList.add("hidden");
  }

  function blowOutCandle() {
    if (state.candleBlown) return;
    state.candleBlown = true;
    stopMicListening();

    ["candle-flame-1", "candle-flame-2"].forEach((id) => {
      const f = document.getElementById(id);
      if (f) {
        f.classList.remove("blowing");
        f.classList.add("extinguished");
      }
    });

    ["smoke-group-1", "smoke-group-2"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) {
        s.classList.remove("rising");
        void s.offsetWidth;
        s.classList.add("rising");
      }
    });

    document.getElementById("mic-panel").classList.add("hidden");
    document.getElementById("blown-result").classList.remove("hidden");

    launchConfettiBurst();
    playCelebrationFanfare();
    if (!state.musicOn && !state.musicUserMuted) {
      setTimeout(() => {
        if (!state.musicOn && !state.musicUserMuted) startMusic();
      }, 750);
    }
  }

  async function startMicListening() {
    if (state.micActive || state.candleBlown) return;

    const micBtn = document.getElementById("btn-enable-mic");
    const micBtnText = document.getElementById("mic-btn-text");
    const meterWrap = document.getElementById("mic-meter-wrap");
    const meterFill = document.getElementById("mic-meter-fill");
    const f1 = document.getElementById("candle-flame-1");
    const f2 = document.getElementById("candle-flame-2");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micBtnText.textContent = "Mic tidak tersedia — klik lilinnya saja ya!";
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      state.micActive = true;
      state.micStream = stream;
      state.micCtx = ctx;
      state.blowFrames = 0;

      micBtn.classList.add("hidden");
      meterWrap.classList.remove("hidden");

      const data = new Uint8Array(analyser.frequencyBinCount);

      const detect = () => {
        if (!state.micActive || state.candleBlown) return;

        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;

        const pct = Math.min(100, Math.max(6, Math.round((avg / 62) * 100)));
        meterFill.style.width = `${pct}%`;

        if (avg > 20) {
          f1.classList.add("blowing");
          f2.classList.add("blowing");
        } else {
          f1.classList.remove("blowing");
          f2.classList.remove("blowing");
        }

        if (avg > 40) {
          state.blowFrames += 1;
          if (state.blowFrames >= 5) {
            blowOutCandle();
            return;
          }
        } else {
          state.blowFrames = Math.max(0, state.blowFrames - 1);
        }

        state.micRaf = requestAnimationFrame(detect);
      };

      detect();
    } catch (_) {
      micBtnText.textContent = "Izin mic ditolak — klik lilinnya saja ya!";
    }
  }

  function stopMicListening() {
    state.micActive = false;
    if (state.micRaf) {
      cancelAnimationFrame(state.micRaf);
      state.micRaf = null;
    }
    if (state.micStream) {
      state.micStream.getTracks().forEach((t) => t.stop());
      state.micStream = null;
    }
    if (state.micCtx) {
      state.micCtx.close().catch(() => {});
      state.micCtx = null;
    }

    const micBtn = document.getElementById("btn-enable-mic");
    const meterWrap = document.getElementById("mic-meter-wrap");
    if (micBtn) micBtn.classList.remove("hidden");
    if (meterWrap) meterWrap.classList.add("hidden");
  }

  function setupCelebrationInteraction() {
    document.getElementById("btn-enable-mic").addEventListener("click", startMicListening);
    document.getElementById("cake-btn").addEventListener("click", blowOutCandle);
    document.getElementById("btn-click-blow").addEventListener("click", blowOutCandle);
    document.getElementById("btn-relight").addEventListener("click", resetCandleState);
    document.getElementById("btn-to-wishes-after-cake").addEventListener("click", () => {
      navigateTo("wishes");
    });
  }

  /* -------------------- CONFETTI ENGINE (WORKS ON ALL PAGES!) -------------------- */
  let confettiParticles = [];
  let confettiRunning = false;

  function launchConfettiBurst(count = 160) {
    const canvas = document.getElementById("confetti-canvas");
    // Temporarily lift canvas above light views too if launched from top Confetti button
    canvas.style.display = "block";
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ff5c8a", "#ffd23f", "#4cc9f0", "#a5f367", "#c77dff", "#ff9f1c", "#ffffff"];

    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 7 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 5,
        vy: 2.3 + Math.random() * 4.8,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 11,
        shape: Math.random() > 0.25 ? "rect" : "circle",
        alpha: 1,
      });
    }

    if (confettiRunning) return;
    confettiRunning = true;

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      for (const p of confettiParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.rot += p.vrot;
        if (p.y > canvas.height * 0.82) p.alpha -= 0.015;

        if (p.alpha > 0 && p.y < canvas.height + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          if (p.shape === "rect") {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive > 0) {
        confettiParticles = confettiParticles.filter((p) => p.alpha > 0 && p.y < canvas.height + 40);
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles = [];
        confettiRunning = false;
      }
    }

    requestAnimationFrame(tick);
  }

  /* -------------------- REAL-TIME COUNTDOWN -------------------- */
  function startCountdownLoop() {
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function update() {
      const info = getBirthdayInfo();
      if (info.isUnlocked) {
        setText("cd-days", "00");
        setText("cd-hours", "00");
        setText("cd-mins", "00");
        setText("cd-secs", "00");
        return;
      }

      const diff = info.targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setText("cd-days", "00");
        setText("cd-hours", "00");
        setText("cd-mins", "00");
        setText("cd-secs", "00");
        syncPreviewSwitchUI();
        updateGiftStatusUI();
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setText("cd-days", pad(days));
      setText("cd-hours", pad(hours));
      setText("cd-mins", pad(mins));
      setText("cd-secs", pad(secs));
    }

    update();
    setInterval(update, 1000);
  }

  /* -------------------- GLOWING FLOWER MODAL + FIREFLIES -------------------- */
  let firefliesRaf = null;
  let fireflies = [];
  let burstSparks = [];

  function startFireflies() {
    const canvas = document.getElementById("fireflies-canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    fireflies = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.15 - Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.45 ? "#ff9ed2" : "#ffe999",
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of fireflies) {
        f.x += f.vx;
        f.y += f.vy;
        f.phase += 0.035;

        if (f.y < -10) {
          f.y = canvas.height + 10;
          f.x = Math.random() * canvas.width;
        }
        if (f.x < -10) f.x = canvas.width + 10;
        if (f.x > canvas.width + 10) f.x = -10;

        const alpha = 0.25 + (Math.sin(f.phase) + 1) * 0.35;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 14;
        ctx.shadowColor = f.color;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      burstSparks = burstSparks.filter((s) => s.alpha > 0.02);
      for (const s of burstSparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy *= 0.97;
        s.alpha -= 0.02;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.shadowBlur = 16;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      firefliesRaf = requestAnimationFrame(draw);
    }

    firefliesRaf = requestAnimationFrame(draw);
  }

  function spawnGlowBurst() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.44;
    const palette = ["#ffffff", "#ff85c8", "#ffd86b", "#ffb5e2", "#9bf6ff"];
    for (let i = 0; i < 38; i++) {
      const angle = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.2;
      const speed = 2 + Math.random() * 5.2;
      burstSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.8 + Math.random() * 2.8,
        alpha: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  function stopFireflies() {
    if (firefliesRaf) {
      cancelAnimationFrame(firefliesRaf);
      firefliesRaf = null;
    }
    burstSparks = [];
  }

  function setupGlowFlowerModal() {
    const modal = document.getElementById("glow-flower-modal");
    const openBtn = document.getElementById("btn-open-glow-flower");
    const closeBtn = document.getElementById("btn-close-glow-modal");
    const flowerBtn = document.getElementById("glow-flower-interactive");

    const open = () => {
      modal.classList.remove("hidden");
      document.body.classList.add("modal-open");
      startFireflies();
      spawnGlowBurst();
      playSparkleChime();
    };

    const close = () => {
      modal.classList.add("hidden");
      document.body.classList.remove("modal-open");
      stopFireflies();
    };

    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    flowerBtn.addEventListener("click", () => {
      spawnGlowBurst();
      playSparkleChime();
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) close();
    });
  }

  /* -------------------- MEMORIES: BLOOMING FLOWER TOGGLE -------------------- */
  function setupMemoriesFlower() {
    const toggleBtn = document.getElementById("btn-toggle-flower");
    const panel = document.getElementById("flower-reveal-panel");
    const stage = document.getElementById("blooming-flower-stage");

    toggleBtn.addEventListener("click", () => {
      state.flowerOpen = !state.flowerOpen;
      if (state.flowerOpen) {
        panel.classList.remove("hidden");
        toggleBtn.textContent = CFG.memories.closeFlowerLabel;
        stage.classList.remove("is-blooming");
        void stage.offsetWidth;
        stage.classList.add("is-blooming");
        playSparkleChime();
        setTimeout(() => {
          panel.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
      } else {
        panel.classList.add("hidden");
        stage.classList.remove("is-blooming");
        toggleBtn.textContent = CFG.memories.openFlowerLabel;
      }
    });
  }

  /* -------------------- LIGHT-PAGE PASTEL PARTICLES -------------------- */
  function startBackgroundParticles() {
    const canvas = document.getElementById("bg-particles");
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#f7a1bc", "#ffd166", "#a8dadc", "#cdb4db", "#ffafcc"];
    const dots = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 3.5 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.22 + Math.random() * 0.45,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.02,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.35 + Math.random() * 0.35,
    }));

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        d.rot += d.vrot;
        if (d.y > canvas.height + 12) {
          d.y = -12;
          d.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.globalAlpha = d.alpha;
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        ctx.fillStyle = d.color;
        ctx.fillRect(-d.size / 2, -d.size / 2, d.size, d.size * 0.7);
        ctx.restore();
      }
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  /* ============================================================
     LOUD, RICH, CLEAR "HAPPY BIRTHDAY TO YOU" AUDIO ENGINE
     Key of G Major (392Hz–784Hz) — crystal clear & loud on phone!
     ============================================================ */
  let audioCtx = null;
  let masterBus = null;
  let bgmTimer = null;
  let bgmStep = 0;

  function ensureAudioBus() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, audioCtx.currentTime);
      compressor.knee.setValueAtTime(18, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.005, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.15, audioCtx.currentTime);

      const masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.95, audioCtx.currentTime);

      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);
      masterBus = masterGain;
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return { ctx: audioCtx, bus: masterBus };
  }

  // [leadFreqHz, beats, optionalChordFreqs[]] — Bright C Major Happy Birthday (G4–G5)
  const C_CHORD = [261.63, 329.63, 392.0];
  const G7_CHORD = [196.0, 246.94, 293.66, 349.23];
  const F_CHORD = [174.61, 220.0, 261.63, 349.23];

  const HBD_MELODY = [
    // "Hap-py birth-day to you"
    [392.0, 0.72, null],
    [392.0, 0.28, null],
    [440.0, 1.0, C_CHORD],
    [392.0, 1.0, null],
    [523.25, 1.0, C_CHORD],
    [493.88, 2.0, G7_CHORD],

    // "Hap-py birth-day to you"
    [392.0, 0.72, null],
    [392.0, 0.28, null],
    [440.0, 1.0, G7_CHORD],
    [392.0, 1.0, null],
    [587.33, 1.0, G7_CHORD],
    [523.25, 2.0, C_CHORD],

    // "Hap-py birth-day dear Ear-ly"
    [392.0, 0.72, null],
    [392.0, 0.28, null],
    [783.99, 1.0, C_CHORD],
    [659.25, 1.0, null],
    [523.25, 1.0, F_CHORD],
    [493.88, 1.0, F_CHORD],
    [440.0, 1.8, F_CHORD],

    // "Hap-py birth-day to you!"
    [698.46, 0.72, null],
    [698.46, 0.28, null],
    [659.25, 1.0, C_CHORD],
    [523.25, 1.0, C_CHORD],
    [587.33, 1.0, G7_CHORD],
    [523.25, 2.6, C_CHORD],
  ];

  function playRichBirthdayNote(freq, durSec, chord) {
    const { ctx, bus } = ensureAudioBus();
    const now = ctx.currentTime;

    // 1) Main loud warm triangle lead
    const lead = ctx.createOscillator();
    const leadGain = ctx.createGain();
    lead.type = "triangle";
    lead.frequency.setValueAtTime(freq, now);
    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.linearRampToValueAtTime(0.46, now + 0.018);
    leadGain.gain.exponentialRampToValueAtTime(0.14, now + durSec * 0.75);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + durSec * 1.08);
    lead.connect(leadGain);
    leadGain.connect(bus);
    lead.start(now);
    lead.stop(now + durSec * 1.12);

    // 2) Bright harmonic overtone (makes it punch through phone speakers!)
    const bright = ctx.createOscillator();
    const brightFilter = ctx.createBiquadFilter();
    const brightGain = ctx.createGain();
    bright.type = "sawtooth";
    bright.frequency.setValueAtTime(freq, now);
    brightFilter.type = "lowpass";
    brightFilter.frequency.setValueAtTime(2400, now);
    brightGain.gain.setValueAtTime(0.001, now);
    brightGain.gain.linearRampToValueAtTime(0.16, now + 0.015);
    brightGain.gain.exponentialRampToValueAtTime(0.001, now + durSec * 0.9);
    bright.connect(brightFilter);
    brightFilter.connect(brightGain);
    brightGain.connect(bus);
    bright.start(now);
    bright.stop(now + durSec * 0.95);

    // 3) Music-box bell sparkle octave-up
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = "sine";
    bell.frequency.setValueAtTime(freq * 2, now);
    bellGain.gain.setValueAtTime(0.001, now);
    bellGain.gain.linearRampToValueAtTime(0.15, now + 0.01);
    bellGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.45, durSec * 0.85));
    bell.connect(bellGain);
    bellGain.connect(bus);
    bell.start(now);
    bell.stop(now + Math.min(0.48, durSec * 0.9));

    // 4) Warm Piano Accompaniment Chords
    if (chord && chord.length) {
      chord.forEach((cf, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const startT = now + idx * 0.018;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(cf, startT);
        g.gain.setValueAtTime(0.001, startT);
        g.gain.linearRampToValueAtTime(0.13, startT + 0.025);
        g.gain.exponentialRampToValueAtTime(0.001, startT + durSec * 1.45);
        osc.connect(g);
        g.connect(bus);
        osc.start(startT);
        osc.stop(startT + durSec * 1.5);
      });
    }
  }

  function scheduleNextBgmNote() {
    if (!state.musicOn) return;
    const [freq, beats, chord] = HBD_MELODY[bgmStep % HBD_MELODY.length];
    const beatMs = 430;
    playRichBirthdayNote(freq, (beats * beatMs) / 1000, chord);
    bgmStep++;
    bgmTimer = setTimeout(scheduleNextBgmNote, beats * beatMs);
  }

  function startMusic() {
    if (state.musicOn) return;
    state.musicOn = true;
    state.musicUserMuted = false;
    ensureAudioBus();
    bgmStep = 0;
    scheduleNextBgmNote();

    const btn = document.getElementById("music-toggle");
    document.getElementById("music-icon").textContent = "🔊";
    document.getElementById("music-label").textContent = "Lagu HBD ON";
    document.getElementById("music-eq").classList.remove("hidden");
    btn.classList.add("active-mode");
    btn.classList.remove("pulse-invite");
  }

  function stopMusic() {
    state.musicOn = false;
    state.musicUserMuted = true;
    clearTimeout(bgmTimer);

    const btn = document.getElementById("music-toggle");
    document.getElementById("music-icon").textContent = "🔇";
    document.getElementById("music-label").textContent = "Putar Lagu HBD";
    document.getElementById("music-eq").classList.add("hidden");
    btn.classList.remove("active-mode");
  }

  function toggleMusic() {
    if (state.musicOn) {
      stopMusic();
    } else {
      startMusic();
    }
  }

  function playCutePopSound(startFreq = 640) {
    try {
      const { ctx, bus } = ensureAudioBus();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.65, now + 0.08);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(g);
      g.connect(bus);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch (_) {}
  }

  function playSparkleChime() {
    try {
      const { ctx, bus } = ensureAudioBus();
      [587.33, 739.99, 880.0, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = ctx.currentTime + idx * 0.065;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.25, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        osc.connect(g);
        g.connect(bus);
        osc.start(t);
        osc.stop(t + 0.45);
      });
    } catch (_) {}
  }

  function playCelebrationFanfare() {
    try {
      const { ctx, bus } = ensureAudioBus();
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = ctx.currentTime + idx * 0.075;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.35, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(g);
        g.connect(bus);
        osc.start(t);
        osc.stop(t + 0.58);
      });
    } catch (_) {}
  }

  /* -------------------- UTILITIES -------------------- */
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* -------------------- BOOTSTRAP -------------------- */
  function init() {
    setTimeout(() => {
      const splash = document.getElementById("splash-screen");
      if (splash) {
        splash.classList.add("fade-out");
        splash.setAttribute("aria-hidden", "true");
      }
    }, 1250);

    try { hydrateContent(); } catch (_) {}
    try { startBackgroundParticles(); } catch (_) {}
    try { startFloatingBalloons(); } catch (_) {}
    try { startCountdownLoop(); } catch (_) {}
    try { setupCuteBearTaps(); } catch (_) {}
    try { setupGiftInteraction(); } catch (_) {}
    try { setupCelebrationInteraction(); } catch (_) {}
    try { setupGlowFlowerModal(); } catch (_) {}
    try { setupMemoriesFlower(); } catch (_) {}

    // Home CTA -> Gift page
    document.getElementById("btn-go-gift").addEventListener("click", () => {
      navigateTo("gift");
    });

    // Preview Hari H ON/OFF switches inside Birthday & Gift menus
    document.getElementById("switch-preview-home").addEventListener("click", togglePreviewHariH);
    document.getElementById("switch-preview-gift").addEventListener("click", togglePreviewHariH);

    // Cute Confetti Cannon Button
    document.getElementById("confetti-pop-btn").addEventListener("click", (e) => {
      launchConfettiBurst(110);
      spawnMiniStickers(e.clientX || window.innerWidth * 0.25, e.clientY || 60, 10);
      playSparkleChime();
    });

    // Loud Happy Birthday Music Toggle
    document.getElementById("music-toggle").addEventListener("click", toggleMusic);

    // Bottom Dock navigation
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.dataset.nav);
      });
    });

    // Hash routing support
    window.addEventListener("hashchange", syncRouteFromHash);
    try { syncRouteFromHash(); } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
