/**
 * ============================================================================
 * CODE WITH VICKY — INTERACTIVE 3D PORTFOLIO ENGINE (script.js)
 * Pure Vanilla JavaScript (ES2020+) • Zero Dependencies • Accessible
 * ============================================================================
 */

(function () {
  "use strict";

  const CFG = window.PORTFOLIO_CONFIG;
  if (!CFG) {
    console.error("PORTFOLIO_CONFIG not found. Ensure config.js is loaded before script.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     HELPERS & ICON REGISTRY
     -------------------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ICONS = {
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z"/><path d="M12 22V12M12 12l8.5-5M12 12L3.5 7"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.58A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12c1.88.58 9.38.58 9.38.58s7.5 0 9.38-.58a3 3 0 0 0 2.12-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.49 2.49 0 1 0 0 4.98 2.49 2.49 0 0 0 0-4.98ZM2.75 9.75h4.46V21.5H2.75V9.75Zm7.24 0h4.27v1.61h.06c.6-1.13 2.05-2.32 4.22-2.32 4.51 0 5.34 2.97 5.34 6.83v5.63h-4.46v-4.99c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63v5.08H9.99V9.75Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.3l-7.22 8.26 8.5 11.24h-6.65l-5.21-6.81-5.96 6.81H1.7l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  };

  function showToast(message) {
    const region = $("#toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function isReducedMotion() {
    return document.documentElement.getAttribute("data-reduced-motion") === "true";
  }

  /* --------------------------------------------------------------------------
     1. POPULATE ALL SECTIONS FROM CONFIG.JS
     -------------------------------------------------------------------------- */
  function hydratePortfolio() {
    // Document meta & brand
    document.title = CFG.seo.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", CFG.seo.description);

    $$('[data-bind="brand.name"]').forEach((el) => {
      el.textContent = CFG.brand.name;
    });

    // Hero
    $("#hero-availability").textContent = CFG.personal.availabilityText;
    $("#hero-greeting").textContent = CFG.hero.greeting;
    $("#hero-name").textContent = CFG.personal.fullName;
    $("#hero-headline-start").textContent = CFG.hero.headlineStart;
    $("#hero-headline-accent").textContent = CFG.hero.headlineAccent;
    $("#hero-headline-end").textContent = CFG.hero.headlineEnd;
    $("#hero-description").textContent = CFG.hero.description;

    const primaryCta = $("#hero-primary-cta");
    primaryCta.setAttribute("href", CFG.hero.primaryCta.href);
    primaryCta.querySelector("span").textContent = CFG.hero.primaryCta.label;

    const secondaryCta = $("#hero-secondary-cta");
    secondaryCta.setAttribute("href", CFG.hero.secondaryCta.href);
    secondaryCta.querySelector("span").textContent = CFG.hero.secondaryCta.label;

    // Hero stats
    $("#hero-stats").innerHTML = CFG.hero.stats
      .map(
        (stat) => `
        <div class="stat-box">
          <span class="stat-box__num" data-counter="${Number(stat.value)}" data-suffix="${escapeHtml(stat.suffix)}">0${escapeHtml(stat.suffix)}</span>
          <span class="stat-box__label">${escapeHtml(stat.label)}</span>
        </div>`
      )
      .join("");

    // Hero 3D Terminal Card
    $("#terminal-filename").textContent = CFG.hero.terminalCard.filename;
    $("#terminal-status").textContent = CFG.hero.terminalCard.status;
    $("#terminal-code").innerHTML = CFG.hero.terminalCard.lines
      .map(
        (line) => `
        <div class="code-line">
          <span class="code-line__num">${escapeHtml(line.num)}</span>
          <span>${line.code}</span>
        </div>`
      )
      .join("");

    // About Me
    $("#about-eyebrow").textContent = CFG.about.eyebrow;
    $("#about-title").textContent = CFG.about.title;
    $("#about-avatar").setAttribute("src", CFG.personal.avatarUrl);
    $("#about-avatar").setAttribute("alt", `${CFG.personal.fullName} futuristic developer avatar`);
    $("#about-fullname").textContent = CFG.personal.fullName;
    $("#about-location").textContent = CFG.personal.location;
    $("#about-handle").textContent = CFG.personal.handle;

    $("#about-paragraphs").innerHTML = CFG.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("#about-pillars").innerHTML = CFG.about.pillars
      .map(
        (pillar) => `
        <article class="pillar-card">
          <div class="pillar-card__icon" aria-hidden="true">${ICONS[pillar.icon] || ICONS.cube}</div>
          <h3>${escapeHtml(pillar.title)}</h3>
          <p>${escapeHtml(pillar.text)}</p>
        </article>`
      )
      .join("");

    // Technical Skills
    $("#skills-eyebrow").textContent = CFG.skills.eyebrow;
    $("#skills-title").textContent = CFG.skills.title;
    $("#skills-subtitle").textContent = CFG.skills.subtitle;

    $("#skills-grid").innerHTML = CFG.skills.categories
      .map(
        (cat) => `
        <article class="skill-card tilt-card" data-tilt data-tilt-max="7" data-accent="${escapeHtml(cat.accent)}" data-reveal="up">
          <div class="tilt-card__glare" aria-hidden="true"></div>
          <div class="skill-card__header">
            <h3 class="skill-card__title">${escapeHtml(cat.name)}</h3>
            <span class="skill-card__dot" aria-hidden="true"></span>
          </div>
          <div class="skill-list">
            ${cat.items
              .map(
                (item) => `
              <div class="skill-item">
                <div class="skill-item__top">
                  <span>${escapeHtml(item.name)}</span>
                  <span class="skill-item__meta">
                    <span class="skill-item__tag">${escapeHtml(item.tag)}</span>
                    <span>${Number(item.level)}%</span>
                  </span>
                </div>
                <div class="skill-bar" role="progressbar" aria-label="${escapeHtml(item.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Number(item.level)}">
                  <div class="skill-bar__fill" data-level="${Number(item.level)}"></div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");

    $("#tech-badges").innerHTML = CFG.skills.techBadges
      .map((badge) => `<span class="tech-pill">${escapeHtml(badge)}</span>`)
      .join("");

    // Featured Projects
    $("#projects-eyebrow").textContent = CFG.projects.eyebrow;
    $("#projects-title").textContent = CFG.projects.title;
    $("#projects-subtitle").textContent = CFG.projects.subtitle;

    const categories = ["All", ...new Set(CFG.projects.items.map((p) => p.category))];
    $("#project-filters").innerHTML = categories
      .map(
        (cat, idx) => `
        <button
          type="button"
          class="filter-tab${idx === 0 ? " is-active" : ""}"
          role="tab"
          aria-selected="${idx === 0 ? "true" : "false"}"
          data-filter="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    renderProjects("All");

    // Experience Timeline
    $("#experience-eyebrow").textContent = CFG.experience.eyebrow;
    $("#experience-title").textContent = CFG.experience.title;
    $("#experience-subtitle").textContent = CFG.experience.subtitle;

    $("#timeline-items").innerHTML = CFG.experience.items
      .map(
        (item) => `
        <article class="timeline-item" data-reveal="up">
          <div class="timeline-item__card">
            <span class="timeline-item__period">${escapeHtml(item.period)}</span>
            <h3 class="timeline-item__role">${escapeHtml(item.role)}</h3>
            <p class="timeline-item__company">${escapeHtml(item.company)} • ${escapeHtml(item.location)}</p>
            <p class="timeline-item__desc">${escapeHtml(item.description)}</p>
            <ul class="timeline-item__list">
              ${item.achievements.map((ach) => `<li>${escapeHtml(ach)}</li>`).join("")}
            </ul>
            <div class="project-card__tags">
              ${item.tags.map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    // Resume
    $("#resume-eyebrow").textContent = CFG.resume.eyebrow;
    $("#resume-title").textContent = CFG.resume.title;
    $("#resume-subtitle").textContent = CFG.resume.subtitle;
    $("#resume-filename").textContent = CFG.resume.fileName;
    $("#resume-updated").textContent = `Updated ${CFG.resume.lastUpdated}`;

    const dlBtn = $("#resume-download-btn");
    dlBtn.setAttribute("href", CFG.resume.fileUrl);
    dlBtn.setAttribute("download", CFG.resume.fileName);

    $("#resume-education").innerHTML = `
      <h3>Education</h3>
      ${CFG.resume.education
        .map(
          (edu) => `
          <p><strong>${escapeHtml(edu.degree)}</strong></p>
          <p>${escapeHtml(edu.school)} (${escapeHtml(edu.period)})</p>
          <p>${escapeHtml(edu.detail)}</p>`
        )
        .join("")}`;

    $("#resume-certs").innerHTML = `
      <h3>Certifications &amp; Highlights</h3>
      <ul>
        ${CFG.resume.certifications.map((cert) => `<li>${escapeHtml(cert)}</li>`).join("")}
      </ul>`;

    // Contact
    $("#contact-eyebrow").textContent = CFG.contact.eyebrow;
    $("#contact-title").textContent = CFG.contact.title;
    $("#contact-subtitle").textContent = CFG.contact.subtitle;
    const emailLink = $("#contact-email-link");
    emailLink.textContent = CFG.personal.email;
    emailLink.setAttribute("href", `mailto:${CFG.personal.email}`);
    $("#mailto-fallback").setAttribute("href", `mailto:${CFG.personal.email}`);
    $("#contact-location").textContent = CFG.personal.location;
    $("#contact-response").textContent = CFG.contact.responseTime;
    $("#contact-availability-text").textContent = CFG.personal.availabilityText;

    // Social Media Hub & Footer
    $("#socials-grid").innerHTML = CFG.socials
      .map(
        (soc) => `
        <a
          href="${escapeHtml(soc.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="social-card tilt-card"
          data-tilt
          data-tilt-max="10"
          data-reveal="up"
        >
          <div class="tilt-card__glare" aria-hidden="true"></div>
          <div class="social-card__icon" aria-hidden="true">${ICONS[soc.icon] || ICONS.external}</div>
          <h3>${escapeHtml(soc.name)}</h3>
          <span class="social-card__handle">${escapeHtml(soc.handle)}</span>
          <p>${escapeHtml(soc.description)}</p>
        </a>`
      )
      .join("");

    $("#footer-tagline").textContent = CFG.brand.tagline;
    $("#footer-copyright").textContent = `© ${CFG.brand.year} ${CFG.brand.copyrightOwner}. Built with pure HTML5, CSS3 & Vanilla JS.`;
    $("#footer-socials").innerHTML = CFG.socials
      .map(
        (soc) => `
        <a
          href="${escapeHtml(soc.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="footer__social-btn"
          aria-label="${escapeHtml(soc.name)}"
          title="${escapeHtml(soc.name)}"
        >${ICONS[soc.icon] || ICONS.external}</a>`
      )
      .join("");
  }

  function renderProjects(category) {
    const grid = $("#projects-grid");
    const list =
      category === "All"
        ? CFG.projects.items
        : CFG.projects.items.filter((p) => p.category === category);

    grid.innerHTML = list
      .map(
        (project) => `
        <article class="project-card tilt-card" data-tilt data-tilt-max="10" data-reveal="up">
          <div class="tilt-card__glare" aria-hidden="true"></div>
          <div class="project-card__media">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy" />
            <span class="project-card__category">${escapeHtml(project.category)}</span>
            <span class="project-card__metric">${escapeHtml(project.metrics)}</span>
          </div>
          <div class="project-card__body">
            <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
            <p class="project-card__summary">${escapeHtml(project.summary)}</p>
            <div class="project-card__tags">
              ${project.tech.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-card__actions">
              <button type="button" class="btn btn--sm btn--primary" data-project-id="${escapeHtml(project.id)}">
                Case Study
              </button>
              <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--glass">
                <span>Live</span>
                ${ICONS.external}
              </a>
              <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--glass" aria-label="GitHub repository for ${escapeHtml(project.title)}">
                ${ICONS.github}
                <span>Code</span>
              </a>
            </div>
          </div>
        </article>`
      )
      .join("");

    attachTiltHandlers(grid);
    observeReveals(grid);
  }

  /* --------------------------------------------------------------------------
     2. THEME & REDUCED MOTION TOGGLES
     -------------------------------------------------------------------------- */
  function setupThemeAndMotion() {
    const themeBtn = $("#theme-toggle");
    const motionBtn = $("#motion-toggle");
    const metaTheme = $('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (metaTheme) {
        metaTheme.setAttribute("content", theme === "light" ? "#f4f7fc" : "#050814");
      }
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
      try {
        localStorage.setItem("cwv-theme", theme);
      } catch (e) {}
    }

    function applyMotion(reduced) {
      document.documentElement.setAttribute("data-reduced-motion", String(reduced));
      motionBtn.setAttribute("aria-pressed", String(reduced));
      motionBtn.querySelector(".icon-btn__label").textContent = reduced ? "Reduced" : "3D FX";
      try {
        localStorage.setItem("cwv-reduced-motion", String(reduced));
      } catch (e) {}

      if (reduced) {
        stopParticles();
        resetAllTilts();
      } else {
        startParticles();
      }
    }

    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("cwv-theme");
    } catch (e) {}
    const currentTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : CFG.preferences.defaultTheme || "dark";
    applyTheme(currentTheme);

    const currentReduced = isReducedMotion();
    applyMotion(currentReduced);

    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(`Switched to ${next} theme`);
    });

    motionBtn.addEventListener("click", () => {
      const next = !isReducedMotion();
      applyMotion(next);
      showToast(next ? "Reduced motion enabled" : "3D motion & particles enabled");
    });
  }

  /* --------------------------------------------------------------------------
     3. NAVIGATION, MOBILE MENU & SCROLL SPY
     -------------------------------------------------------------------------- */
  function setupNavigation() {
    const navbar = $("#navbar");
    const mobileBtn = $("#mobile-menu-btn");
    const mobileMenu = $("#mobile-menu");
    const progressBar = $("#scroll-progress-bar");
    const timelineBeam = $("#timeline-beam");
    const timelineEl = $("#experience-timeline");
    const sections = $$("main section[id]");
    const navLinks = $$(".nav-link");

    function setMobileOpen(open) {
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobileMenu.hidden = !open;
    }

    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileBtn.getAttribute("aria-expanded") === "true";
      setMobileOpen(!isOpen);
    });

    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setMobileOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) {
        setMobileOpen(false);
        mobileBtn.focus();
      }
    });

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      navbar.classList.toggle("navbar--scrolled", scrollY > 18);

      // Timeline laser beam progress
      if (timelineEl && timelineBeam) {
        const rect = timelineEl.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.65;
        const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / Math.max(1, rect.height)));
        timelineBeam.style.height = `${(progress * 100).toFixed(1)}%`;
      }

      // Active section scroll spy
      let activeId = "";
      for (const sec of sections) {
        const top = sec.offsetTop - 140;
        if (scrollY >= top) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("data-nav") === activeId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
     4. INTERACTIVE 3D HERO MOUSE PARALLAX & FLOATING ICONS
     -------------------------------------------------------------------------- */
  function setupHero3D() {
    const hero = $("#hero");
    const stage = $("#hero-3d-stage");
    const holoGlare = $(".holo-card");
    const floatIcons = $$(".float-icon");
    if (!hero || !stage) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    function updateStage() {
      rafId = 0;
      if (isReducedMotion()) return;

      const rx = 4 - targetY * 12;
      const ry = -8 + targetX * 16;
      stage.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      stage.style.setProperty("--ry", `${ry.toFixed(2)}deg`);

      if (holoGlare) {
        holoGlare.style.setProperty("--mx", `${((targetX + 0.5) * 100).toFixed(1)}%`);
        holoGlare.style.setProperty("--my", `${((targetY + 0.5) * 100).toFixed(1)}%`);
      }

      floatIcons.forEach((icon) => {
        const depth = Number(icon.dataset.depth || 20);
        icon.style.setProperty("--px", `${(targetX * depth).toFixed(1)}px`);
        icon.style.setProperty("--py", `${(targetY * depth).toFixed(1)}px`);
      });
    }

    hero.addEventListener("pointermove", (e) => {
      if (isReducedMotion() || e.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      if (!rafId) rafId = requestAnimationFrame(updateStage);
    });

    hero.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(updateStage);
    });
  }

  /* --------------------------------------------------------------------------
     5. 3D TILT ENGINE FOR CARDS
     -------------------------------------------------------------------------- */
  function attachTiltHandlers(root = document) {
    const cards = $$("[data-tilt]", root);
    cards.forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      const maxTilt = Number(card.dataset.tiltMax || 10);

      card.addEventListener("pointermove", (e) => {
        if (isReducedMotion() || e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;

        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--scale", "1.015");
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--scale", "1");
      });
    });
  }

  function resetAllTilts() {
    $$("[data-tilt]").forEach((card) => {
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
      card.style.removeProperty("--scale");
    });
  }

  /* --------------------------------------------------------------------------
     6. TYPEWRITER ROLE ANIMATION
     -------------------------------------------------------------------------- */
  function setupTypewriter() {
    const el = $("#typewriter-role");
    const roles = CFG.personal.roleTitles;
    if (!el || !roles.length) return;

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      if (isReducedMotion()) {
        el.textContent = roles[0];
        setTimeout(tick, 1000);
        return;
      }

      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 68);
      }
    }

    setTimeout(() => {
      deleting = true;
      tick();
    }, 1800);
  }

  /* --------------------------------------------------------------------------
     7. INTERSECTION OBSERVER: SCROLL REVEALS, SKILL BARS & COUNTERS
     -------------------------------------------------------------------------- */
  let revealObserver = null;

  function observeReveals(root = document) {
    const targets = $$("[data-reveal]", root);
    if (isReducedMotion() || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      $$(".skill-bar__fill", root).forEach((bar) => {
        bar.style.width = `${bar.dataset.level}%`;
      });
      $$("[data-counter]", root).forEach((el) => {
        el.textContent = `${el.dataset.counter}${el.dataset.suffix || ""}`;
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target;
            target.classList.add("is-visible");

            // Animate skill bars inside revealed card
            $$(".skill-bar__fill", target).forEach((bar) => {
              bar.style.width = `${bar.dataset.level}%`;
            });

            // Animate hero stat counters
            $$("[data-counter]", target).forEach(animateCounter);

            revealObserver.unobserve(target);
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );
    }

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  function animateCounter(el) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";
    const end = Number(el.dataset.counter || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(end * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* --------------------------------------------------------------------------
     8. ANIMATED PARTICLE NETWORK CANVAS
     -------------------------------------------------------------------------- */
  let particleState = { running: false, raf: 0 };

  function setupParticles() {
    const canvas = $("#particle-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 32 : 64;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.1,
        hue: Math.random() > 0.5 ? "34, 211, 238" : "168, 85, 247",
      }));
    }

    function drawFrame() {
      if (!particleState.running) return;
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const lineAlphaScale = isLight ? 0.14 : 0.22;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle pointer attraction
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 160 && dist > 1) {
          p.x += (dx / dist) * 0.35;
          p.y += (dy / dist) * 0.35;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${isLight ? 0.55 : 0.78})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - d / 135) * lineAlphaScale})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particleState.raf = requestAnimationFrame(drawFrame);
    }

    particleState.start = () => {
      if (particleState.running || isReducedMotion() || !CFG.preferences.enableParticlesByDefault) return;
      particleState.running = true;
      particleState.raf = requestAnimationFrame(drawFrame);
    };

    particleState.stop = () => {
      particleState.running = false;
      if (particleState.raf) cancelAnimationFrame(particleState.raf);
      ctx.clearRect(0, 0, width, height);
    };

    window.addEventListener("resize", resize);
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) particleState.stop();
      else if (!isReducedMotion()) particleState.start();
    });

    resize();
    if (!isReducedMotion()) particleState.start();
  }

  function startParticles() {
    if (particleState.start) particleState.start();
  }

  function stopParticles() {
    if (particleState.stop) particleState.stop();
  }

  /* --------------------------------------------------------------------------
     9. PROJECT FILTERS, CASE STUDY MODAL & RESUME PREVIEW MODAL
     -------------------------------------------------------------------------- */
  function setupProjectsAndModals() {
    const filterContainer = $("#project-filters");
    const projectModal = $("#project-modal");
    const resumeModal = $("#resume-modal");
    let lastFocusedEl = null;

    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$(".filter-tab", filterContainer).forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });

    function openModal(modal) {
      lastFocusedEl = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = $(".modal__close", modal);
      if (closeBtn) closeBtn.focus();
    }

    function closeAllModals() {
      [projectModal, resumeModal].forEach((m) => {
        if (m) m.hidden = true;
      });
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    $("#projects-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-id]");
      if (!btn) return;
      const project = CFG.projects.items.find((p) => p.id === btn.dataset.projectId);
      if (!project) return;

      $("#modal-project-body").innerHTML = `
        <img class="modal-project__img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />
        <span class="eyebrow">${escapeHtml(project.category)} • ${escapeHtml(project.metrics)}</span>
        <h2 id="modal-project-title" class="section-title" style="font-size:1.7rem;">${escapeHtml(project.title)}</h2>
        <p style="color:var(--text-secondary);">${escapeHtml(project.summary)}</p>
        <h3 style="margin:1.2rem 0 0.5rem;font-family:var(--font-display);">Engineering Highlights</h3>
        <ul style="margin:0 0 1.2rem;padding-left:18px;color:var(--text-secondary);">
          ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="project-card__tags">
          ${project.tech.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card__actions">
          <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
            <span>Open Live Demo</span>
            ${ICONS.external}
          </a>
          <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--glass btn--sm">
            ${ICONS.github}
            <span>View Source Code</span>
          </a>
        </div>`;

      openModal(projectModal);
    });

    // Interactive CV Preview generated straight from config.js
    $("#resume-preview-btn").addEventListener("click", () => {
      $("#modal-resume-body").innerHTML = `
        <h2>${escapeHtml(CFG.personal.fullName)} — ${escapeHtml(CFG.brand.name)}</h2>
        <div class="resume-sheet__meta">
          ${escapeHtml(CFG.personal.roleTitles[0])} • ${escapeHtml(CFG.personal.location)} •
          ${escapeHtml(CFG.personal.email)} • ${escapeHtml(CFG.personal.handle)}
        </div>
        <h4>Profile Summary</h4>
        <p>${escapeHtml(CFG.about.paragraphs[0])}</p>
        <h4>Technical Skills</h4>
        <p>${CFG.skills.categories.map((c) => `<strong>${escapeHtml(c.name)}:</strong> ${c.items.map((i) => escapeHtml(i.name)).join(", ")}`).join("<br/>")}</p>
        <h4>Experience</h4>
        ${CFG.experience.items
          .map(
            (exp) => `
            <p style="margin:10px 0 4px;"><strong>${escapeHtml(exp.role)}</strong> — ${escapeHtml(exp.company)} (${escapeHtml(exp.period)})</p>
            <ul>${exp.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>`
          )
          .join("")}
        <h4>Education &amp; Certifications</h4>
        ${CFG.resume.education.map((edu) => `<p><strong>${escapeHtml(edu.degree)}</strong> — ${escapeHtml(edu.school)} (${escapeHtml(edu.period)})</p>`).join("")}
        <ul>${CFG.resume.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
      `;
      openModal(resumeModal);
    });

    $("#print-resume-btn").addEventListener("click", () => {
      window.print();
    });

    document.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close-modal")) {
        closeAllModals();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && (!projectModal.hidden || !resumeModal.hidden)) {
        closeAllModals();
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION & CLIPBOARD COPY
     -------------------------------------------------------------------------- */
  function setupContact() {
    const copyBtn = $("#copy-email-btn");
    const form = $("#contact-form");
    const statusEl = $("#form-status");

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CFG.personal.email);
        copyBtn.textContent = "Copied!";
        showToast(`Copied ${CFG.personal.email} to clipboard`);
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch (e) {
        showToast(`Email: ${CFG.personal.email}`);
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.textContent = "";
      statusEl.className = "form-status";

      const nameInput = $("#contact-name");
      const emailInput = $("#contact-email");
      const subjectInput = $("#contact-subject");
      const messageInput = $("#contact-message");

      const fields = [
        { input: nameInput, err: $("#err-name"), valid: nameInput.value.trim().length >= 2, msg: "Please enter at least 2 characters." },
        {
          input: emailInput,
          err: $("#err-email"),
          valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()),
          msg: "Please enter a valid email address.",
        },
        { input: subjectInput, err: $("#err-subject"), valid: subjectInput.value.trim().length >= 3, msg: "Please enter a short subject." },
        { input: messageInput, err: $("#err-message"), valid: messageInput.value.trim().length >= 10, msg: "Message should be at least 10 characters." },
      ];

      let hasError = false;
      fields.forEach((f) => {
        f.err.textContent = f.valid ? "" : f.msg;
        f.input.setAttribute("aria-invalid", String(!f.valid));
        if (!f.valid) hasError = true;
      });

      if (hasError) {
        statusEl.textContent = "Please fix the highlighted fields before sending.";
        statusEl.classList.add("is-error");
        return;
      }

      const submitBtn = $("#contact-submit");
      submitBtn.disabled = true;

      // Optional Formspree integration if configured in config.js
      if (CFG.contact.formspreeEndpoint) {
        try {
          const res = await fetch(CFG.contact.formspreeEndpoint, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({
              name: nameInput.value.trim(),
              email: emailInput.value.trim(),
              subject: subjectInput.value.trim(),
              message: messageInput.value.trim(),
            }),
          });
          if (!res.ok) throw new Error("Network error");
          statusEl.textContent = "Message sent successfully! Thanks for reaching out.";
          statusEl.classList.add("is-success");
          showToast("Message delivered!");
          form.reset();
        } catch (err) {
          statusEl.textContent = "Could not reach endpoint. Please use the email link instead.";
          statusEl.classList.add("is-error");
        } finally {
          submitBtn.disabled = false;
        }
        return;
      }

      // 100% Static Demo Mode Feedback (zero backend required)
      setTimeout(() => {
        statusEl.textContent = `Thanks ${nameInput.value.trim()}! Demo message validated (static mode — configure formspreeEndpoint in config.js or use mailto).`;
        statusEl.classList.add("is-success");
        showToast("Message validated & ready!");
        form.reset();
        submitBtn.disabled = false;
      }, 350);
    });
  }

  /* --------------------------------------------------------------------------
     BOOT SEQUENCE
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydratePortfolio();
    setupParticles();
    setupThemeAndMotion();
    setupNavigation();
    setupHero3D();
    attachTiltHandlers(document);
    setupTypewriter();
    observeReveals(document);
    setupProjectsAndModals();
    setupContact();
  });
})();
