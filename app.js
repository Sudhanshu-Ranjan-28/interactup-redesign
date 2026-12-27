/*
 * InteractUp Redesign — Interactive Stage Logic (app.js)
 * Plain ES6+ JavaScript. Zero dependencies, zero build step.
 * Reads all content and URLs from window.INTERACTUP_DATA (data.js).
 */

(function () {
  "use strict";

  const DATA = window.INTERACTUP_DATA;
  if (!DATA) return;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
   * Helpers
   * ------------------------------------------------------------------------ */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        if (key === "className") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else if (key.startsWith("on") && typeof attrs[key] === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), attrs[key]);
        } else if (attrs[key] !== undefined && attrs[key] !== null) {
          node.setAttribute(key, String(attrs[key]));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child === null || child === undefined) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function copyText(text, statusEl, defaultMsg) {
    if (!text || !text.trim()) return;
    const onSuccess = () => {
      if (statusEl) {
        statusEl.textContent = "Copied to clipboard.";
        setTimeout(() => {
          if (statusEl.textContent === "Copied to clipboard.") {
            statusEl.textContent = defaultMsg || "";
          }
        }, 2800);
      }
    };
    const fallback = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        onSuccess();
      } catch (_err) {
        if (statusEl) statusEl.textContent = "Select the text manually to copy.";
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(fallback);
    } else {
      fallback();
    }
  }

  /* ------------------------------------------------------------------------
   * 1. Cursor / Touch Stage Spotlight
   * ------------------------------------------------------------------------ */
  function initSpotlight() {
    const spot = document.getElementById("stage-spotlight");
    if (!spot || prefersReducedMotion) return;

    let targetX = window.innerWidth * 0.52;
    let targetY = window.innerHeight * 0.22;
    let curX = targetX;
    let curY = targetY;
    let rafId = null;

    function tick() {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      spot.style.setProperty("--spot-x", curX.toFixed(1) + "px");
      spot.style.setProperty("--spot-y", curY.toFixed(1) + "px");
      if (Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function updateTarget(x, y) {
      targetX = x;
      targetY = y;
      if (rafId === null) rafId = requestAnimationFrame(tick);
    }

    window.addEventListener(
      "pointermove",
      (e) => updateTarget(e.clientX, e.clientY),
      { passive: true }
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches[0]) {
          updateTarget(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
   * 2. Mobile Navigation Drawer
   * ------------------------------------------------------------------------ */
  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-nav");
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.hidden = !open;
    }

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 3. Audience Switcher (Student / College / Company / Founder)
   * Reorders sections dynamically & updates hero focus + CTA.
   * ------------------------------------------------------------------------ */
  function initAudienceSwitcher() {
    const buttons = document.querySelectorAll("#audience-buttons .audience-btn");
    const kickerEl = document.getElementById("audience-kicker");
    const noteEl = document.getElementById("audience-note");
    const primaryCta = document.getElementById("hero-primary-cta");
    const secondaryCta = document.getElementById("hero-secondary-cta");
    const main = document.getElementById("main-content");
    if (!buttons.length || !main) return;

    function applyAudience(id, userTriggered) {
      const cfg = DATA.audiences[id];
      if (!cfg) return;

      buttons.forEach((b) => {
        const active = b.dataset.audience === id;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      if (kickerEl) kickerEl.textContent = cfg.kicker;
      if (noteEl) noteEl.textContent = cfg.note;

      if (primaryCta) {
        primaryCta.textContent = cfg.ctaLabel;
        if (cfg.ctaHref) {
          primaryCta.setAttribute("href", cfg.ctaHref);
          primaryCta.setAttribute("target", "_blank");
          primaryCta.setAttribute("rel", "noopener noreferrer");
        } else {
          primaryCta.setAttribute("href", cfg.ctaTarget || "#main-content");
          primaryCta.removeAttribute("target");
          primaryCta.removeAttribute("rel");
        }
      }

      if (secondaryCta) {
        secondaryCta.textContent = cfg.secondaryLabel;
        secondaryCta.setAttribute("href", cfg.secondaryTarget || "#explore");
      }

      // Keep the top and mobile menus in the same order as the page sections
      document.querySelectorAll(".primary-nav, .mobile-nav-inner").forEach((nav) => {
        const cta = nav.querySelector(".mobile-nav-cta");
        cfg.sectionOrder.forEach((key) => {
          const link = nav.querySelector('a[href="#' + key + '"]');
          if (link) nav.insertBefore(link, cta);
        });
      });

      const sections = main.querySelectorAll(".stage-section[data-section]");
      sections.forEach((sec) => {
        const key = sec.dataset.section;
        const idx = cfg.sectionOrder.indexOf(key);
        sec.style.order = idx >= 0 ? String(idx + 1) : "99";
        sec.classList.toggle("is-spotlighted", idx === 0);
        // Re-alternate subtle surface shading based on visual order
        sec.classList.toggle("stage-section--alt", idx % 2 === 1);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => applyAudience(btn.dataset.audience, true));
    });

    applyAudience("student", false);
  }

  /* ------------------------------------------------------------------------
   * 4. All 13 Initiatives + Search + 4 Category Filters + Accessible Modal
   * ------------------------------------------------------------------------ */
  let openInitiativeModal = () => {};

  function initInitiatives() {
    const filterWrap = document.getElementById("initiative-filters");
    const grid = document.getElementById("initiatives-grid");
    const searchInput = document.getElementById("initiative-search");
    const countEl = document.getElementById("initiative-count");
    const modal = document.getElementById("initiative-modal");
    if (!filterWrap || !grid || !modal) return;

    const modalMeta = document.getElementById("modal-meta");
    const modalTitle = document.getElementById("modal-title");
    const modalSummary = document.getElementById("modal-summary");
    const modalDetails = document.getElementById("modal-details");
    const modalBenefits = document.getElementById("modal-benefits");
    const modalActionLink = document.getElementById("modal-action-link");
    const modalClose = document.getElementById("modal-close");
    const modalCancel = document.getElementById("modal-cancel");

    let activeCategory = "all";
    let searchTerm = "";
    let lastTrigger = null;

    openInitiativeModal = (item, triggerEl) => {
      if (!item) return;
      lastTrigger = triggerEl || document.activeElement;
      modalMeta.textContent = `${item.categoryLabel} · ${item.cost} · ${item.duration}`;
      modalTitle.textContent = item.name;
      modalSummary.textContent = item.summary;
      modalDetails.textContent = item.details;
      modalBenefits.replaceChildren(
        ...item.benefits.map((b) => el("li", { text: b }))
      );
      modalActionLink.textContent = item.actionLabel;
      modalActionLink.setAttribute("href", item.actionUrl);

      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
      modalClose.focus();
    };

    function closeModal() {
      if (typeof modal.close === "function" && modal.open) {
        modal.close();
      } else {
        modal.removeAttribute("open");
      }
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    modalClose.addEventListener("click", closeModal);
    modalCancel.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeModal();
    });

    function renderFilters() {
      filterWrap.replaceChildren(
        ...DATA.categories.map((cat) =>
          el("button", {
            type: "button",
            className: "filter-btn" + (cat.id === activeCategory ? " is-active" : ""),
            "aria-pressed": cat.id === activeCategory ? "true" : "false",
            text: cat.label,
            onClick: () => {
              activeCategory = cat.id;
              renderFilters();
              renderGrid();
            }
          })
        )
      );
    }

    function renderGrid() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = DATA.initiatives.filter((item) => {
        const catOk = activeCategory === "all" || item.category === activeCategory;
        if (!catOk) return false;
        if (!q) return true;
        const haystack = [
          item.name,
          item.categoryLabel,
          item.summary,
          item.details,
          item.cost,
          item.duration
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      countEl.textContent = `Showing ${filtered.length} of ${DATA.initiatives.length} initiatives`;

      if (!filtered.length) {
        grid.replaceChildren(
          el("div", { className: "empty-state" }, [
            el("p", { text: "No initiatives match your search and category filter." }),
            el("button", {
              type: "button",
              className: "btn btn-secondary",
              text: "Reset filters",
              onClick: () => {
                activeCategory = "all";
                searchTerm = "";
                if (searchInput) searchInput.value = "";
                renderFilters();
                renderGrid();
              }
            })
          ])
        );
        return;
      }

      grid.replaceChildren(
        ...filtered.map((item) => {
          const card = el(
            "button",
            {
              type: "button",
              className: "initiative-card",
              "aria-label": `${item.name}. ${item.categoryLabel}. View details.`,
              onClick: (e) => openInitiativeModal(item, e.currentTarget)
            },
            [
              el("span", {
                className: "initiative-meta",
                text: `${item.categoryLabel} · ${item.cost} · ${item.duration}`
              }),
              el("h3", { className: "initiative-title", text: item.name }),
              el("p", { className: "initiative-desc", text: item.summary }),
              el("span", { className: "initiative-link-hint", text: "View details" })
            ]
          );
          return card;
        })
      );
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value;
        renderGrid();
      });
    }

    renderFilters();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
   * 5. Find Your Circle (3 questions -> up to 3 matches, each explaining why)
   * ------------------------------------------------------------------------ */
  function initCircleQuiz() {
    const body = document.getElementById("quiz-body");
    const meta = document.getElementById("quiz-step-meta");
    const fill = document.getElementById("quiz-progress-fill");
    const backBtn = document.getElementById("quiz-back-btn");
    const restartBtn = document.getElementById("quiz-restart-btn");
    if (!body || !meta || !fill) return;

    const questions = DATA.circleQuiz.questions;
    let step = 0; // 0..2 questions, 3 = results
    const answers = {};

    function computeMatches() {
      const { profile, priority, commitment } = answers;
      const scored = DATA.initiatives.map((item) => {
        let score = 0;
        const reasons = [];
        const rMap = DATA.circleQuiz.matchReasons[item.id] || {};

        if (priority === "speaking") {
          if (["fluency-sessions", "core-student-community", "theatre-group"].includes(item.id)) score += 5;
          if (item.id === "fluency-sessions") score += 2;
        } else if (priority === "branding") {
          if (["linkedin-branding", "mind-nutrients"].includes(item.id)) score += 6;
          if (item.id === "inspiretalk") score += 3;
        } else if (priority === "friendship") {
          if (["connect-circle", "interactup-social", "theatre-group"].includes(item.id)) score += 5;
          if (item.id === "connect-circle") score += 2;
        } else if (priority === "casing") {
          if (["mind-nutrients", "live-projects", "blueprint-syndicate"].includes(item.id)) score += 5;
        } else if (priority === "funding") {
          if (["startup-group", "blueprint-syndicate", "linkedin-branding"].includes(item.id)) score += 6;
        }

        if (profile === "student" && ["core-student-community", "fluency-sessions", "connect-circle"].includes(item.id)) score += 3;
        if (profile === "mba-ca" && ["mind-nutrients", "linkedin-branding", "live-projects"].includes(item.id)) score += 3;
        if (profile === "founder" && ["startup-group", "blueprint-syndicate", "linkedin-branding"].includes(item.id)) score += 4;
        if (profile === "corporate" && ["interactup-professionals", "linkedin-branding", "connect-circle"].includes(item.id)) score += 4;
        if (profile === "creative" && ["theatre-group", "connect-circle", "fluency-sessions"].includes(item.id)) score += 4;

        if (commitment === "weekly" && ["fluency-sessions", "mind-nutrients", "startup-group"].includes(item.id)) score += 2;
        if (commitment === "biweekly" && ["connect-circle", "interactup-international", "interactup-professionals", "interactup-social"].includes(item.id)) score += 2;
        if (commitment === "casual" && ["fluency-sessions", "core-student-community", "theatre-group"].includes(item.id)) score += 2;

        if (priority && rMap[priority]) reasons.push(rMap[priority]);
        if (profile && rMap[profile] && !reasons.includes(rMap[profile])) reasons.push(rMap[profile]);
        if (!reasons.length && commitment && rMap[commitment]) reasons.push(rMap[commitment]);
        if (!reasons.length) reasons.push(rMap.default || item.summary);

        return { item, score, why: reasons[0] };
      });

      scored.sort((a, b) => b.score - a.score);
      return scored.slice(0, 3);
    }

    function render() {
      if (step < questions.length) {
        const q = questions[step];
        meta.textContent = `Question ${step + 1} of ${questions.length}`;
        fill.style.width = `${((step + 1) / (questions.length + 1)) * 100}%`;
        backBtn.hidden = step === 0;
        restartBtn.hidden = step === 0;

        body.replaceChildren(
          el("h3", { className: "quiz-question", text: q.prompt }),
          el(
            "div",
            { className: "quiz-options" },
            q.options.map((opt) =>
              el("button", {
                type: "button",
                className:
                  "quiz-option-btn" + (answers[q.id] === opt.value ? " is-selected" : ""),
                text: opt.label,
                onClick: () => {
                  answers[q.id] = opt.value;
                  step += 1;
                  render();
                }
              })
            )
          )
        );
      } else {
        const matches = computeMatches();
        meta.textContent = "Your top 3 matched circles";
        fill.style.width = "100%";
        backBtn.hidden = false;
        restartBtn.hidden = false;

        body.replaceChildren(
          el("h3", { className: "quiz-question", text: "Recommended starting points for you" }),
          el(
            "div",
            { className: "match-list" },
            matches.map(({ item, why }) =>
              el("div", { className: "match-item" }, [
                el("div", { className: "match-head" }, [
                  el("h4", { className: "match-title", text: item.name }),
                  el("span", { className: "meta-text", text: `${item.cost} · ${item.duration}` })
                ]),
                el("p", { className: "match-why" }, [
                  el("strong", { text: "Why it matches: " }),
                  why
                ]),
                el("div", { className: "match-actions" }, [
                  el("a", {
                    href: item.actionUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "btn btn-primary btn-sm",
                    text: item.actionLabel
                  }),
                  el("button", {
                    type: "button",
                    className: "btn btn-secondary btn-sm",
                    text: "View details",
                    onClick: (e) => openInitiativeModal(item, e.currentTarget)
                  })
                ])
              ])
            )
          )
        );
      }
    }

    backBtn.addEventListener("click", () => {
      if (step > 0) {
        step -= 1;
        render();
      }
    });

    restartBtn.addEventListener("click", () => {
      Object.keys(answers).forEach((k) => delete answers[k]);
      step = 0;
      render();
    });

    render();
  }

  /* ------------------------------------------------------------------------
   * 6. 30-Second Speaker Booth
   * Timer, random topic, live mic waveform, Web Speech API with graceful fallback.
   * ------------------------------------------------------------------------ */
  function initSpeakerBooth() {
    const topicEl = document.getElementById("booth-topic");
    const timerEl = document.getElementById("booth-timer");
    const canvas = document.getElementById("booth-waveform");
    const waveHint = document.getElementById("waveform-hint");
    const noticeEl = document.getElementById("booth-notice");
    const startBtn = document.getElementById("booth-start-btn");
    const stopBtn = document.getElementById("booth-stop-btn");
    const topicBtn = document.getElementById("booth-topic-btn");
    const transcriptEl = document.getElementById("booth-transcript-input");
    const analyzeBtn = document.getElementById("booth-analyze-btn");
    const copyBtn = document.getElementById("booth-copy-btn");
    const copyStatus = document.getElementById("booth-copy-status");

    const mWpm = document.getElementById("metric-wpm");
    const mFillers = document.getElementById("metric-fillers");
    const mWords = document.getElementById("metric-words");
    const mDuration = document.getElementById("metric-duration");
    const feedbackEl = document.getElementById("booth-feedback");
    const breakdownEl = document.getElementById("filler-breakdown");

    if (!startBtn || !canvas || !timerEl) return;

    const ctx = canvas.getContext("2d");
    const DURATION = DATA.speakerBooth.durationSeconds || 30;
    const topics = DATA.speakerBooth.topics;
    const fillerRegex = new RegExp(
      "\\b(" + DATA.speakerBooth.fillers.map((f) => f.replace(/\s+/g, "\\s+")).join("|") + ")\\b",
      "gi"
    );

    let lastTopicIdx = -1;
    let currentTopic = "";
    let running = false;
    let remaining = DURATION;
    let startedAt = 0;
    let tickTimer = null;

    let audioCtx = null;
    let analyser = null;
    let micStream = null;
    let waveRaf = null;
    let recognition = null;
    let finalTranscript = "";
    let lastSummaryText = "";

    function drawIdleWave() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(242, 184, 75, 0.25)";
      const bars = 44;
      const gap = w / bars;
      for (let i = 0; i < bars; i++) {
        const barH = 4 + (i % 5 === 0 ? 6 : 0);
        ctx.fillRect(i * gap + 2, (h - barH) / 2, Math.max(2, gap - 6), barH);
      }
    }

    function drawLiveWave() {
      if (!analyser) {
        drawIdleWave();
        return;
      }
      const data = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(data);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const bars = 44;
      const step = Math.max(1, Math.floor(data.length / bars));
      const gap = w / bars;
      ctx.fillStyle = "#f2b84b";
      for (let i = 0; i < bars; i++) {
        const val = data[i * step] || 0;
        const barH = Math.max(4, (val / 255) * (h - 16));
        ctx.fillRect(i * gap + 2, (h - barH) / 2, Math.max(2, gap - 6), barH);
      }
      if (running) {
        waveRaf = requestAnimationFrame(drawLiveWave);
      }
    }

    function pickRandomTopic() {
      let idx = Math.floor(Math.random() * topics.length);
      if (topics.length > 1 && idx === lastTopicIdx) {
        idx = (idx + 1) % topics.length;
      }
      lastTopicIdx = idx;
      currentTopic = topics[idx];
      topicEl.textContent = currentTopic;
    }

    function setNotice(msg, isInfo) {
      noticeEl.textContent = msg || "";
      noticeEl.classList.toggle("is-info", Boolean(isInfo));
    }

    function evaluateTranscript(rawText, elapsedSec) {
      const clean = (rawText || "").trim();
      const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
      const wordCount = words.length;
      const safeSec = Math.max(1, Math.round(elapsedSec));

      mWords.textContent = String(wordCount);
      mDuration.textContent = `${safeSec}s`;

      if (wordCount === 0) {
        mWpm.textContent = "0 WPM";
        mFillers.textContent = "0";
        breakdownEl.textContent = "";
        feedbackEl.textContent =
          "No words captured yet. If your browser does not support speech recognition or mic access was denied, speak aloud with the timer or type your draft above and click Analyze text.";
        lastSummaryText = "";
        return;
      }

      const wpm = Math.round((wordCount / safeSec) * 60);
      const matches = clean.match(fillerRegex) || [];
      const counts = {};
      matches.forEach((m) => {
        const key = m.toLowerCase();
        counts[key] = (counts[key] || 0) + 1;
      });
      const fillerSummary = Object.entries(counts)
        .map(([k, v]) => `"${k}" (${v}×)`)
        .join(", ");

      mWpm.textContent = `${wpm} WPM`;
      mFillers.textContent = String(matches.length);
      breakdownEl.textContent = fillerSummary
        ? `Estimated filler words detected: ${fillerSummary}`
        : "Estimated filler words detected: none from our list.";

      let note = "";
      if (wpm > 165) {
        note = "Estimated pace is brisk. Try slowing slightly toward 120–150 WPM so key ideas land clearly.";
      } else if (wpm < 95) {
        note = "Estimated pace is deliberate and measured. Keep linking phrases smoothly across pauses.";
      } else {
        note = "Estimated pace sits in a comfortable conversational range (95–165 WPM).";
      }

      if (matches.length > 0) {
        note += ` Try swapping the ${matches.length} estimated filler word${matches.length === 1 ? "" : "s"} for a brief silent breath.`;
      } else {
        note += " Great control keeping filler words out of this run.";
      }

      feedbackEl.textContent = `${note} (All figures are browser-based estimates.)`;
      lastSummaryText = `InteractUp 30s Speaker Booth (estimate)\nTopic: ${currentTopic || "Impromptu practice"}\nDuration: ${safeSec}s | Words: ${wordCount} | Est. pace: ${wpm} WPM | Est. fillers: ${matches.length}`;
    }

    function stopHardware() {
      if (waveRaf) {
        cancelAnimationFrame(waveRaf);
        waveRaf = null;
      }
      if (recognition) {
        try {
          recognition.stop();
        } catch (_err) {
          // ignore stop errors
        }
        recognition = null;
      }
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
      if (audioCtx) {
        try {
          audioCtx.close();
        } catch (_err) {
          // ignore close errors
        }
        audioCtx = null;
        analyser = null;
      }
    }

    function finishRun() {
      if (!running) return;
      running = false;
      if (tickTimer) {
        clearInterval(tickTimer);
        tickTimer = null;
      }
      const elapsed = Math.min(DURATION, Math.max(1, (Date.now() - startedAt) / 1000));
      stopHardware();
      drawIdleWave();
      waveHint.textContent = "Run finished. Click Start 30s challenge to practice again.";
      startBtn.hidden = false;
      startBtn.textContent = "Try again";
      stopBtn.hidden = true;
      evaluateTranscript(transcriptEl.value, elapsed);
    }

    async function startRun() {
      if (running) return;
      if (!currentTopic) pickRandomTopic();
      running = true;
      remaining = DURATION;
      startedAt = Date.now();
      finalTranscript = "";
      transcriptEl.value = "";
      timerEl.textContent = `${DURATION}s`;
      startBtn.hidden = true;
      stopBtn.hidden = false;
      copyStatus.textContent = "";
      setNotice("Timer running. Speak clearly on the topic above.", true);

      // Start countdown FIRST so timer always works even without mic or Speech API
      tickTimer = setInterval(() => {
        remaining -= 1;
        timerEl.textContent = `${Math.max(0, remaining)}s`;
        if (remaining <= 0) finishRun();
      }, 1000);

      const messages = [];

      // Try Web Audio mic waveform
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function") {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (!running) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          micStream = stream;
          const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
          if (AudioContextCtor) {
            audioCtx = new AudioContextCtor();
            const source = audioCtx.createMediaStreamSource(micStream);
            analyser = audioCtx.createAnalyser();
            analyser.fftSize = 128;
            source.connect(analyser);
            waveHint.textContent = "Live microphone waveform active.";
            drawLiveWave();
          }
        } catch (_err) {
          if (!running) return;
          messages.push("Microphone permission was denied or unavailable. Timer is still running.");
          waveHint.textContent = "Waveform unavailable (no mic access). Timer keeps running.";
        }
      } else {
        messages.push("Microphone waveform is unavailable in this browser. Timer is still running.");
        waveHint.textContent = "Waveform unavailable in this browser.";
      }

      if (!running) return;

      // Try Web Speech API live transcript
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          recognition = new SpeechRecognition();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-US";
          recognition.onresult = (event) => {
            let interim = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
              const phrase = event.results[i][0].transcript;
              if (event.results[i].isFinal) finalTranscript += phrase + " ";
              else interim += phrase;
            }
            transcriptEl.value = (finalTranscript + interim).trim();
          };
          recognition.onerror = () => {
            setNotice(
              "Live transcription stopped or mic access was denied. Keep speaking with the timer, or paste/type your speech below to analyze.",
              false
            );
          };
          recognition.start();
        } catch (_err) {
          messages.push("Live transcript could not start. Timer is still running.");
        }
      } else {
        messages.push(
          "Your browser does not support Web Speech API live transcription. The 30s timer will continue; paste or type your speech afterward for estimated stats."
        );
      }

      if (messages.length) {
        setNotice(messages.join(" "), false);
      }
    }

    topicBtn.addEventListener("click", () => {
      pickRandomTopic();
      setNotice("New topic drawn. Click Start 30s challenge when ready.", true);
    });
    startBtn.addEventListener("click", startRun);
    stopBtn.addEventListener("click", finishRun);
    analyzeBtn.addEventListener("click", () => {
      const elapsed = running
        ? Math.max(1, (Date.now() - startedAt) / 1000)
        : Math.max(1, DURATION - remaining || DURATION);
      evaluateTranscript(transcriptEl.value, elapsed);
    });
    copyBtn.addEventListener("click", () => {
      const text =
        lastSummaryText ||
        (transcriptEl.value.trim()
          ? `InteractUp 30s Speaker Booth\nTopic: ${currentTopic || "Impromptu practice"}\nNotes: ${transcriptEl.value.trim()}`
          : "");
      if (!text) {
        copyStatus.textContent = "Complete a practice run or type text above first.";
        return;
      }
      copyText(text, copyStatus, "");
    });

    drawIdleWave();
  }

  /* ------------------------------------------------------------------------
   * 7. Live Projects (6 tracks with keyboard-friendly tablist)
   * ------------------------------------------------------------------------ */
  function initLiveProjects() {
    const list = document.getElementById("project-list");
    const spot = document.getElementById("project-spotlight");
    if (!list || !spot) return;

    let activeIdx = 0;

    function renderSpotlight(track) {
      const waMsg = encodeURIComponent(
        `Hi InteractUp team! I'd like to enquire about the ${track.title} live project track.`
      );
      spot.replaceChildren(
        el("p", { className: "meta-text", text: `${track.status} · ${track.cohort}` }),
        el("h3", { className: "project-spotlight-title", text: track.title }),
        el("p", { className: "project-spotlight-desc", text: track.desc }),
        el("p", {
          className: "project-cities",
          text: "Scope & reach: " + track.cities.join(" · ")
        }),
        el("a", {
          href: `${DATA.links.whatsappPartnerBase}?text=${waMsg}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "btn btn-primary",
          text: `Enquire about ${track.title}`
        })
      );
    }

    function renderTabs(focusIndex) {
      const tabs = DATA.liveProjects.map((track, idx) =>
        el(
          "button",
          {
            type: "button",
            role: "tab",
            id: `proj-tab-${track.id}`,
            "aria-selected": idx === activeIdx ? "true" : "false",
            tabindex: idx === activeIdx ? "0" : "-1",
            className: "project-tab" + (idx === activeIdx ? " is-active" : ""),
            onClick: () => {
              activeIdx = idx;
              renderTabs(null);
            },
            onKeydown: (e) => {
              let next = null;
              if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % DATA.liveProjects.length;
              else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + DATA.liveProjects.length) % DATA.liveProjects.length;
              if (next !== null) {
                e.preventDefault();
                activeIdx = next;
                renderTabs(next);
              }
            }
          },
          [
            el("span", { className: "project-tab-meta", text: track.status }),
            el("span", { className: "project-tab-title", text: track.title }),
            el("span", { className: "project-tab-desc", text: track.shortDesc })
          ]
        )
      );
      list.replaceChildren(...tabs);
      renderSpotlight(DATA.liveProjects[activeIdx]);
      if (focusIndex !== null && tabs[focusIndex]) {
        tabs[focusIndex].focus();
      }
    }

    renderTabs(null);
  }

  /* ------------------------------------------------------------------------
   * 8. For Colleges: 7 Benefits, Immersion Details, Cost Estimator & Proposal Form
   * ------------------------------------------------------------------------ */
  function initColleges() {
    const benefitsWrap = document.getElementById("college-benefits");
    const pedagogyWrap = document.getElementById("pedagogy-grid");
    const highlightsWrap = document.getElementById("immersion-highlights");

    if (benefitsWrap) {
      benefitsWrap.replaceChildren(
        ...DATA.colleges.benefits.map((b) =>
          el("article", { className: "benefit-item" }, [
            el("span", { className: "benefit-num", text: b.num }),
            el("div", null, [
              el("p", { className: "meta-text", text: b.kicker }),
              el("h3", { className: "benefit-title", text: b.title }),
              el("p", { className: "benefit-desc", text: b.desc })
            ])
          ])
        )
      );
    }

    if (pedagogyWrap) {
      pedagogyWrap.replaceChildren(
        ...DATA.colleges.immersion.pedagogy.map((p) =>
          el("div", { className: "pedagogy-item" }, [
            el("span", { className: "benefit-num", text: p.num }),
            el("h4", { text: p.title }),
            el("p", { text: p.desc })
          ])
        )
      );
    }

    if (highlightsWrap) {
      highlightsWrap.replaceChildren(
        ...DATA.colleges.immersion.highlights.map((h) => el("li", { text: h }))
      );
    }

    // Cost estimator
    const studentsRange = document.getElementById("est-students");
    const studentsNum = document.getElementById("est-students-num");
    const daysRange = document.getElementById("est-days");
    const daysLabel = document.getElementById("est-days-label");
    const presets = document.querySelectorAll(".day-preset");
    const perStudentEl = document.getElementById("est-per-student");
    const totalEl = document.getElementById("est-total");

    const { ratePerStudentPerDay, minStudents, maxStudents, minDays, maxDays } = DATA.colleges.immersion;
    let students = minStudents;
    let days = minDays;

    function updateEstimate() {
      students = Math.min(maxStudents, Math.max(minStudents, Number(students) || minStudents));
      days = Math.min(maxDays, Math.max(minDays, Number(days) || minDays));

      if (studentsRange) studentsRange.value = String(students);
      if (studentsNum) studentsNum.value = String(students);
      if (daysRange) daysRange.value = String(days);
      if (daysLabel) daysLabel.textContent = `${days} day${days === 1 ? "" : "s"}`;

      presets.forEach((btn) => {
        btn.classList.toggle("is-active", Number(btn.dataset.days) === days);
      });

      const perStudent = days * ratePerStudentPerDay;
      const total = students * perStudent;
      if (perStudentEl) perStudentEl.textContent = formatINR(perStudent);
      if (totalEl) totalEl.textContent = formatINR(total);
    }

    if (studentsRange) {
      studentsRange.addEventListener("input", () => {
        students = Number(studentsRange.value);
        updateEstimate();
      });
    }
    if (studentsNum) {
      studentsNum.addEventListener("change", () => {
        students = Number(studentsNum.value);
        updateEstimate();
      });
    }
    if (daysRange) {
      daysRange.addEventListener("input", () => {
        days = Number(daysRange.value);
        updateEstimate();
      });
    }
    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        days = Number(btn.dataset.days);
        updateEstimate();
      });
    });

    updateEstimate();

    // Proposal form -> validates & builds prefilled WhatsApp link (popup-blocker safe)
    const form = document.getElementById("proposal-form");
    const errEl = document.getElementById("proposal-error");
    const readyWrap = document.getElementById("proposal-ready");
    const waLink = document.getElementById("proposal-wa-link");

    if (form && errEl && readyWrap && waLink) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const college = document.getElementById("prop-college").value.trim();
        const name = document.getElementById("prop-name").value.trim();
        const email = document.getElementById("prop-email").value.trim();
        const phone = document.getElementById("prop-phone").value.trim();
        const month = document.getElementById("prop-month").value.trim();

        if (!college || !name || !email || !phone) {
          errEl.textContent = "Please complete all required fields marked with *.";
          readyWrap.hidden = true;
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errEl.textContent = "Please enter a valid official email address.";
          readyWrap.hidden = true;
          return;
        }
        if (phone.replace(/\D/g, "").length < 7) {
          errEl.textContent = "Please enter a valid phone or WhatsApp number.";
          readyWrap.hidden = true;
          return;
        }

        errEl.textContent = "";
        const perStudent = days * ratePerStudentPerDay;
        const total = students * perStudent;
        const message = [
          "Hello InteractUp team! I'd like to request a University Immersion / Chapter proposal:",
          `• Institution: ${college}`,
          `• Coordinator: ${name}`,
          `• Email: ${email}`,
          `• Phone / WhatsApp: ${phone}`,
          `• Cohort size: ${students} students`,
          `• Duration: ${days} days`,
          `• Starting estimate: ${formatINR(total)} (${formatINR(perStudent)} per student, starting from ₹3,000/student/day)`,
          month ? `• Preferred month: ${month}` : null
        ]
          .filter(Boolean)
          .join("\n");

        waLink.setAttribute(
          "href",
          `${DATA.links.whatsappPartnerBase}?text=${encodeURIComponent(message)}`
        );
        readyWrap.hidden = false;
        waLink.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
   * 9. Streak Simulator (Loss PAUSES, never resets!) & LinkedIn Post Generator
   * ------------------------------------------------------------------------ */
  function initStreakSection() {
    const ladderList = document.getElementById("ladder-list");
    const currLevelName = document.getElementById("curr-level-name");
    const streakCountEl = document.getElementById("streak-count");
    const streakStateEl = document.getElementById("streak-state");
    const statusTextEl = document.getElementById("streak-status-text");
    const feedEl = document.getElementById("streak-feed");
    const winBtn = document.getElementById("btn-streak-win");
    const loseBtn = document.getElementById("btn-streak-lose");
    const resetBtn = document.getElementById("btn-streak-reset");

    const levels = DATA.streak.levels;
    let levelIdx = -1; // -1 = Newcomer
    let streak = 0;
    let paused = false;

    function addFeedEntry(label, text, cls) {
      if (!feedEl) return;
      const p = el("p", { className: cls || "" }, [
        el("strong", { text: `${label}: ` }),
        text
      ]);
      feedEl.prepend(p);
    }

    function renderLadder() {
      const levelLabel = levelIdx >= 0 ? levels[levelIdx].name : "Newcomer";
      if (currLevelName) currLevelName.textContent = levelLabel;
      if (streakCountEl) streakCountEl.textContent = String(streak);
      if (streakStateEl) {
        streakStateEl.textContent = paused ? "Paused" : "Active";
        streakStateEl.classList.toggle("is-paused", paused);
      }
      if (statusTextEl) {
        statusTextEl.textContent = paused
          ? "Paused on loss — win next to resume"
          : levelIdx >= 0
          ? `Progress saved at ${levelLabel}`
          : "Ready to climb";
      }

      if (ladderList) {
        ladderList.replaceChildren(
          ...levels.map((lvl, idx) => {
            const isReached = idx < levelIdx;
            const isCurrent = idx === levelIdx;
            const rowCls = [
              "ladder-row",
              isReached ? "is-reached" : "",
              isCurrent ? "is-current" : "",
              isCurrent && paused ? "is-paused" : ""
            ]
              .filter(Boolean)
              .join(" ");
            return el("li", { className: rowCls }, [
              el("span", { text: lvl.name }),
              el("span", {
                className: "meta-text",
                text: isCurrent && paused ? "Paused here" : lvl.badge
              })
            ]);
          })
        );
      }
    }

    if (winBtn) {
      winBtn.addEventListener("click", () => {
        if (paused) {
          paused = false;
          streak += 1;
          const levelLabel = levelIdx >= 0 ? levels[levelIdx].name : "Newcomer";
          addFeedEntry(
            "Resumed",
            `Streak resumed at ${levelLabel} with zero lost progress. Streak: ${streak}.`,
            "entry-win"
          );
        } else {
          streak += 1;
          if (levelIdx < levels.length - 1) {
            levelIdx += 1;
            addFeedEntry(
              "Win",
              `Promoted to ${levels[levelIdx].name}. Streak: ${streak}.`,
              "entry-win"
            );
          } else {
            addFeedEntry(
              "Win",
              `Streak continues at top rung ${levels[levelIdx].name}. Streak: ${streak}.`,
              "entry-win"
            );
          }
        }
        renderLadder();
      });
    }

    if (loseBtn) {
      loseBtn.addEventListener("click", () => {
        // Explicit product rule: a loss PAUSES, never resets!
        paused = true;
        const levelLabel = levelIdx >= 0 ? levels[levelIdx].name : "Newcomer";
        addFeedEntry(
          "Paused",
          `Loss recorded — nothing reset. Your level (${levelLabel}) and streak (${streak}) are safely paused until your next win.`,
          "entry-pause"
        );
        renderLadder();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        levelIdx = -1;
        streak = 0;
        paused = false;
        if (feedEl) {
          feedEl.replaceChildren(
            el("p", {
              text: "Simulator reset to Newcomer. Win or lose matches to see how a loss pauses your saved progress instead of resetting it."
            })
          );
        }
        renderLadder();
      });
    }

    renderLadder();

    // LinkedIn Post Generator
    const selectEl = document.getElementById("li-milestone");
    const winInput = document.getElementById("li-win");
    const genBtn = document.getElementById("li-generate-btn");
    const copyBtn = document.getElementById("li-copy-btn");
    const previewEl = document.getElementById("li-preview");
    const copyStatusEl = document.getElementById("li-copy-status");

    if (selectEl && genBtn && previewEl) {
      selectEl.replaceChildren(
        ...DATA.streak.milestones.map((m) =>
          el("option", { value: m.id, text: m.label })
        )
      );

      let generated = false;

      function generatePost() {
        const key = selectEl.value || "fluency";
        const winText =
          (winInput && winInput.value.trim()) ||
          "I showed up, practiced live, and unlocked a fresh communication milestone.";
        const template = DATA.streak.templates[key];
        if (template) {
          previewEl.textContent = template(winText);
          generated = true;
          if (copyStatusEl) copyStatusEl.textContent = "";
        }
      }

      genBtn.addEventListener("click", generatePost);
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          if (!generated) generatePost();
          copyText(previewEl.textContent, copyStatusEl, "");
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
   * 10. FAQ Accordion
   * ------------------------------------------------------------------------ */
  function initFaq() {
    const faqList = document.getElementById("faq-list");
    if (!faqList) return;
    faqList.replaceChildren(
      ...DATA.faqs.map((item) =>
        el("details", { className: "faq-item" }, [
          el("summary", { text: item.q }),
          el("p", { text: item.a })
        ])
      )
    );
  }

  /* ------------------------------------------------------------------------
   * 11. Story Progress Rail & Active Navigation Cue
   * ------------------------------------------------------------------------ */
  function initScrollCue() {
    const bar = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const tracked = navLinks
      .map((link) => {
        const id = (link.getAttribute("href") || "").replace(/^#/, "");
        return { link, el: id ? document.getElementById(id) : null };
      })
      .filter((item) => item.el);

    let rafId = null;

    function update() {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

      const pivot = window.scrollY + window.innerHeight * 0.34;
      let activeItem = null;
      tracked.forEach((item) => {
        const rect = item.el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const bottom = top + rect.height;
        if (pivot >= top && pivot <= bottom) activeItem = item;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", Boolean(activeItem && activeItem.link === link));
      });
    }

    function schedule() {
      if (rafId === null) rafId = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
   * 12. Subtle 3D Tilt & Warm Glare on Hero Stage Frame
   * ------------------------------------------------------------------------ */
  function initHeroTilt() {
    if (prefersReducedMotion) return;
    if (typeof window.matchMedia === "function" && !window.matchMedia("(pointer: fine)").matches) return;
    const frame = document.querySelector(".hero-photo-frame");
    if (!frame) return;

    frame.addEventListener("pointermove", (e) => {
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const tiltY = (px - 0.5) * 7.5;
      const tiltX = (0.5 - py) * 6.5;
      frame.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      frame.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      frame.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      frame.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    });

    frame.addEventListener("pointerleave", () => {
      frame.style.setProperty("--tilt-x", "0deg");
      frame.style.setProperty("--tilt-y", "0deg");
      frame.style.setProperty("--glare-x", "50%");
      frame.style.setProperty("--glare-y", "35%");
    });
  }

  /* ------------------------------------------------------------------------
   * 13. Subtle Ambient Tungsten Dust Motes in Spotlight Beam
   * ------------------------------------------------------------------------ */
  function initStageDust() {
    const canvas = document.getElementById("stage-dust");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;

    const motes = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -0.00008 - Math.random() * 0.00016,
      alpha: 0.12 + Math.random() * 0.28
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function step() {
      ctx.clearRect(0, 0, width, height);
      motes.forEach((m) => {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -0.02) {
          m.y = 1.02;
          m.x = Math.random();
        }
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;
        ctx.beginPath();
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 184, 75, ${m.alpha.toFixed(3)})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(step);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(step);
      }
    });
    rafId = requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
   * 14. Cursor-Lit Rim Glow on Initiative Cards
   * ------------------------------------------------------------------------ */
  function initCardGlow() {
    if (prefersReducedMotion) return;
    const grid = document.getElementById("initiatives-grid");
    if (!grid) return;
    grid.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target.closest(".initiative-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
   * 15. Gentle Stage Cue Reveals on Scroll
   * ------------------------------------------------------------------------ */
  function initSectionReveals() {
    const sections = document.querySelectorAll(".stage-section");
    if (!sections.length) return;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );
    sections.forEach((sec) => {
      sec.classList.add("reveal-stage");
      io.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
   * Pages: show one group of sections at a time, based on the address (#...)
   * ------------------------------------------------------------------------ */
  function initPages() {
    const pages = {
      home: ["circle", "faq"],
      explore: ["explore"],
      speak: ["speak", "streak"],
      colleges: ["colleges"],
      projects: ["projects", "launchpad"]
    };
    const titles = { home: "The Stage Is Yours", explore: "Explore", speak: "Speak", colleges: "For Colleges", projects: "Live Projects" };
    const hero = document.querySelector(".hero");
    const sections = document.querySelectorAll(".stage-section[data-section]");

    function show() {
      const id = window.location.hash.slice(1);
      if (id === "main-content") return; // skip link stays on the current page
      const target = id ? document.getElementById(id) : null;
      const holder = target ? target.closest(".stage-section") : null;
      const key = holder ? holder.id : id;
      let page = Object.keys(pages).find((p) => pages[p].includes(key)) || "home";
      const isFooter = id === "join";

      // Stop the microphone when leaving the speaker page
      const stop = document.getElementById("booth-stop-btn");
      if (page !== "speak" && stop && !stop.hidden) stop.click();

      if (hero) hero.style.display = page === "home" ? "" : "none";
      sections.forEach((sec) => {
        sec.style.display = pages[page].includes(sec.id) ? "" : "none";
      });
      document.title = "InteractUp: " + titles[page];
      const home = document.querySelector(".nav-home");
      if (home) {
        if (page === "home") home.setAttribute("aria-current", "page");
        else home.removeAttribute("aria-current");
      }

      // Start at the top of a page, or jump to a block inside it
      const startsPage = !target || id === "top" || pages[page][0] === id && page !== "home";
      if (startsPage && !isFooter) window.scrollTo({ top: 0, behavior: "instant" });
      else target.scrollIntoView({ behavior: "instant", block: "start" });
      window.dispatchEvent(new Event("resize"));
    }

    window.addEventListener("hashchange", show);
    show();
  }

  /* ------------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------------ */
  function boot() {
    initSpotlight();
    initMobileNav();
    initAudienceSwitcher();
    initInitiatives();
    initCircleQuiz();
    initSpeakerBooth();
    initLiveProjects();
    initColleges();
    initStreakSection();
    initFaq();
    initScrollCue();
    initHeroTilt();
    initStageDust();
    initCardGlow();
    initSectionReveals();
    initPages();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
