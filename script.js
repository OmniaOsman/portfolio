(function () {
  // ---------- Theme Toggle ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    iconSun.style.display = theme === "light" ? "block" : "none";
    iconMoon.style.display = theme === "dark" ? "block" : "none";
    try { localStorage.setItem("omnia_theme", theme); } catch (_) { }
  }

  const savedTheme = (() => {
    try { return localStorage.getItem("omnia_theme"); } catch (_) { return null; }
  })();
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  themeBtn.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // ---------- Toast Helper ----------
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  let toastTimer;

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(label); } catch (_) { }
    document.body.removeChild(ta);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => copyText("omniaosman4@gmail.com", "Email copied: omniaosman4@gmail.com"));
  });

  // ---------- Interactive API Console ----------
  const consoleData = {
    profile: {
      route: "GET /api/v1/omnia",
      raw: {
        name: "Omnia Osman",
        role: "Backend Software Engineer",
        experience: "3+ years",
        current_company: "GEN-TECH",
        focus: ["APIs", "Migrations", "Performance"],
        based_in: "Egypt"
      }
    },
    impact: {
      route: "GET /api/v1/impact",
      raw: {
        latency_optimization: "1 min -> 600 ms",
        modules_documented: "50+",
        api_contract_parity: "100%",
        data_migration_loss: 0,
        domains: ["transport", "hr", "education"]
      }
    },
    stack: {
      route: "GET /api/v1/stack",
      raw: {
        core: ["NestJS", "Django REST", "Python", "TypeScript"],
        databases: ["PostgreSQL", "PostGIS", "MongoDB", "Redis"],
        async: ["Celery", "BullMQ", "WebSockets"],
        auth_billing: ["OAuth2", "JWT", "Stripe", "PayTabs"],
        learning: ["Google Cloud", "React", "Next.js"]
      }
    }
  };

  function highlightJSON(obj) {
    const json = JSON.stringify(obj, null, 2);
    return json
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, (match) => {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            return `<span class="tok-key">${match.slice(0, -1)}</span><span class="tok-punct">:</span>`;
          }
          return `<span class="tok-str">${match}</span>`;
        }
        if (/true|false/.test(match)) return `<span class="tok-bool">${match}</span>`;
        return `<span class="tok-num">${match}</span>`;
      });
  }

  const consoleOutput = document.getElementById("consoleOutput");
  const consoleRoute = document.getElementById("consoleRoute");
  const copyJsonBtn = document.getElementById("copyJsonBtn");
  let activeTab = "profile";

  function renderTab(key) {
    activeTab = key;
    consoleOutput.innerHTML = highlightJSON(consoleData[key].raw);
    consoleRoute.textContent = consoleData[key].route;
    document.querySelectorAll(".console-tab").forEach((t) => {
      const isMatch = t.dataset.tab === key;
      t.classList.toggle("active", isMatch);
      t.setAttribute("aria-selected", String(isMatch));
    });
  }

  renderTab("profile");

  document.querySelectorAll(".console-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderTab(tab.dataset.tab));
  });

  copyJsonBtn.addEventListener("click", () => {
    copyText(JSON.stringify(consoleData[activeTab].raw, null, 2), "JSON payload copied");
  });

  // ---------- Pipeline Hover Tips ----------
  const pipelineTip = document.getElementById("pipelineTip");
  const defaultTip = pipelineTip.textContent;
  document.querySelectorAll(".p-node").forEach((node) => {
    node.addEventListener("mouseenter", () => { pipelineTip.textContent = node.dataset.tip; });
    node.addEventListener("mouseleave", () => { pipelineTip.textContent = defaultTip; });
  });

  // ---------- Spotlight Card Glow ----------
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // ---------- Scroll Progress Bar ----------
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // ---------- Reveal on Scroll ----------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // ---------- Active Nav Link Highlight ----------
  const navLinks = document.querySelectorAll(".nav-links a");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  document.querySelectorAll("section[id]").forEach((s) => sectionObserver.observe(s));

  // ---------- Ambient Stars & Grid Data-Pulse Background ----------
  const bgCanvas = document.getElementById("bgCanvas");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (bgCanvas && !reducedMotionQuery.matches) {
    const ctx = bgCanvas.getContext("2d");
    const GRID_SIZE = 56;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let pulses = [];
    let rafId = null;
    let lastTime = 0;

    function getPalette() {
      const isLight = root.getAttribute("data-theme") === "light";
      return isLight
        ? {
            accent: "104, 66, 232",
            pink: "201, 59, 136",
            star: "83, 47, 209",
            starMaxAlpha: 0.18,
            pulseAlpha: 0.34
          }
        : {
            accent: "185, 161, 255",
            pink: "244, 151, 201",
            star: "235, 228, 255",
            starMaxAlpha: 0.42,
            pulseAlpha: 0.55
          };
    }

    function createStar(randomY = true) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 4,
        r: 0.7 + Math.random() * 0.9,
        speed: 2.5 + Math.random() * 4.5,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.8 + Math.random() * 1.4
      };
    }

    function createPulse(randomProgress = false) {
      const horizontal = Math.random() < 0.5;
      const cols = Math.max(1, Math.floor(width / GRID_SIZE));
      const rows = Math.max(1, Math.floor(height / GRID_SIZE));
      const dir = Math.random() < 0.5 ? 1 : -1;
      const span = horizontal ? width : height;
      const tail = 54 + Math.random() * 44;

      return {
        horizontal,
        dir,
        line: horizontal
          ? Math.floor(Math.random() * (rows + 1)) * GRID_SIZE
          : Math.floor(Math.random() * (cols + 1)) * GRID_SIZE,
        pos: randomProgress
          ? Math.random() * span
          : (dir > 0 ? -tail : span + tail),
        speed: 45 + Math.random() * 50,
        tail,
        usePink: Math.random() < 0.32
      };
    }

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(44, Math.max(18, Math.floor((width * height) / 38000)));
      const pulseCount = Math.min(9, Math.max(4, Math.floor(width / 200)));
      stars = Array.from({ length: starCount }, () => createStar(true));
      pulses = Array.from({ length: pulseCount }, () => createPulse(true));
    }

    function drawFrame(now) {
      if (document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const palette = getPalette();
      const t = now * 0.001;

      // Subtle drifting stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= s.speed * dt;
        if (s.y < -4) {
          stars[i] = createStar(false);
          continue;
        }
        const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.twinkleSpeed + s.phase));
        ctx.fillStyle = `rgba(${palette.star}, ${(palette.starMaxAlpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle data-packet pulses along the 56px grid
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.pos += p.dir * p.speed * dt;

        const limit = p.horizontal ? width : height;
        if ((p.dir > 0 && p.pos - p.tail > limit) || (p.dir < 0 && p.pos + p.tail < 0)) {
          pulses[i] = createPulse(false);
          continue;
        }

        const rgb = p.usePink ? palette.pink : palette.accent;
        const x2 = p.horizontal ? p.pos : p.line;
        const y2 = p.horizontal ? p.line : p.pos;
        const x1 = p.horizontal ? p.pos - p.dir * p.tail : p.line;
        const y1 = p.horizontal ? p.line : p.pos - p.dir * p.tail;

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(1, `rgba(${rgb}, ${palette.pulseAlpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.85, palette.pulseAlpha + 0.22)})`;
        ctx.beginPath();
        ctx.arc(x2, y2, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    function startBgAnimation() {
      if (rafId === null && !document.hidden && !reducedMotionQuery.matches) {
        lastTime = 0;
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resizeCanvas();
    startBgAnimation();

    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startBgAnimation();
    });
    reducedMotionQuery.addEventListener("change", (e) => {
      if (e.matches && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        ctx.clearRect(0, 0, width, height);
      } else if (!e.matches) {
        startBgAnimation();
      }
    });
  }
})();
