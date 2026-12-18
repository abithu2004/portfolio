/* ==========================================================================
   PORTFOLIO INTERACTIVITY — VANILLA JAVASCRIPT (ES6+)
   Zero frameworks or external libraries.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. DYNAMIC COPYRIGHT YEAR
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. DARK / LIGHT THEME TOGGLE (WITH LOCALSTORAGE PERSISTENCE)
     ------------------------------------------------------------------------ */
  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const THEME_STORAGE_KEY = "portfolio-theme";

  const applyTheme = (theme) => {
    rootEl.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
      themeToggleBtn.setAttribute("title", nextLabel);
    }
  };

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = rootEl.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    });
  }

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav__link");

  const setMenuState = (isOpen) => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isExpanded);
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. SMOOTH SCROLLING FOR ANCHOR LINKS
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();
      setMenuState(false);

      targetSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. HEADER SHADOW, BACK-TO-TOP VISIBILITY & ACTIVE NAV HIGHLIGHTING
     ------------------------------------------------------------------------ */
  const header = document.getElementById("header");
  const scrollTopFab = document.getElementById("scroll-top-fab");
  const sections = document.querySelectorAll("main section[id]");

  const updateScrollState = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }

    if (scrollTopFab) {
      scrollTopFab.classList.toggle("is-visible", scrollY > 380);
    }

    // Active navigation link highlighting
    const probeLine = scrollY + 140;
    let activeId = "home";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (probeLine >= top && probeLine < top + height) {
        activeId = section.getAttribute("id") || activeId;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      // Map Education section scroll position cleanly to Projects or keep nav accurate
      const isMatch = href === `#${activeId}`;
      link.classList.toggle("active-link", isMatch);
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  /* ------------------------------------------------------------------------
     6. BACK-TO-TOP FUNCTIONALITY
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".js-back-to-top").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. ANIMATED TYPING TEXT EFFECT
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById("typed-text");
  const phrases = [
    "Python & MySQL Architect",
    "REST API Builder",
    "SQL Query Optimizer",
    "Clean Code Advocate",
  ];

  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      const tickTyping = () => {
        const currentPhrase = phrases[phraseIndex];

        if (!isDeleting) {
          charIndex += 1;
          typedEl.textContent = currentPhrase.slice(0, charIndex);

          if (charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(tickTyping, 1600);
            return;
          }
          setTimeout(tickTyping, 70);
        } else {
          charIndex -= 1;
          typedEl.textContent = currentPhrase.slice(0, charIndex);

          if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tickTyping, 350);
            return;
          }
          setTimeout(tickTyping, 40);
        }
      };

      setTimeout(tickTyping, 450);
    }
  }

  /* ------------------------------------------------------------------------
     8. SCROLL REVEAL ANIMATIONS & SKILL PROGRESS BARS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");

  const animateSkillBar = (el) => {
    const level = el.getAttribute("data-skill-level");
    if (!level) return;
    const fill = el.querySelector(".progress-bar__fill");
    if (fill) {
      fill.style.width = `${level}%`;
    }
  };

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          animateSkillBar(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => {
      el.classList.add("is-visible");
      animateSkillBar(el);
    });
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE PROJECT FILTERING & LIVE DEMO MODAL
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Project live preview details for modal
  const PROJECT_DEMOS = {
    taskflow: {
      title: "TaskFlow REST API & Auth Service",
      stack: "Python · MySQL · REST Architecture · Git",
      description:
        "Designed a stateless backend service supporting user registration, hashed credentials, token authentication, and paginated task filtering.",
      snippet: `GET /api/v1/tasks?status=active&limit=10
Authorization: Bearer <jwt_token>

HTTP/1.1 200 OK
{
  "count": 2,
  "results": [
    { "id": 101, "title": "Index MySQL orders table", "priority": "high" },
    { "id": 102, "title": "Write unit tests for auth", "priority": "medium" }
  ]
}`,
      features: [
        "Normalized 3NF MySQL schema with composite indexes on (user_id, status)",
        "Parameterized SQL queries preventing SQL injection",
        "Structured JSON error responses with consistent HTTP status codes",
      ],
      repo: "https://github.com/aaravverma/taskflow-rest-api",
    },
    inventory: {
      title: "Inventory & Sales Analytics Pipeline",
      stack: "Python · MySQL · Excel · Vanilla JavaScript",
      description:
        "Built an automated ETL workflow that extracts daily transaction logs, aggregates SKU turnover in MySQL, and exports formatted Excel reports.",
      snippet: `SELECT p.sku, p.name, SUM(o.quantity) AS units_sold,
       ROUND(SUM(o.quantity * o.unit_price), 2) AS revenue
FROM orders o
JOIN products p ON p.id = o.product_id
GROUP BY p.sku, p.name
ORDER BY revenue DESC
LIMIT 5;`,
      features: [
        "Automated CSV/Excel KPI workbook generation for inventory forecasting",
        "MySQL JOIN & window queries reducing manual reporting time by 80%",
        "Interactive frontend chart view built with Vanilla JavaScript",
      ],
      repo: "https://github.com/aaravverma/inventory-analytics-mysql",
    },
    shortlink: {
      title: "ShortLink URL Shortener & Tracker",
      stack: "Python · MySQL · HTML5 · CSS3",
      description:
        "Engineered a collision-safe URL shortening engine using Base62 encoding and indexed MySQL lookup tables with per-link click telemetry.",
      snippet: `def encode_base62(record_id: int) -> str:
    chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    code = []
    while record_id > 0:
        record_id, rem = divmod(record_id, 62)
        code.append(chars[rem])
    return "".join(reversed(code)) or "0"`,
      features: [
        "Sub-15ms redirect resolution backed by UNIQUE B-tree index",
        "Input URL validation and basic rate-limiting per client IP",
        "Click counter and timestamp analytics logged asynchronously",
      ],
      repo: "https://github.com/aaravverma/shortlink-engine",
    },
    expense: {
      title: "Developer Expense & CSV Tracker",
      stack: "HTML5 · CSS3 · Vanilla JavaScript · Excel CSV",
      description:
        "Created a fast, offline-ready expense dashboard using browser localStorage, category filtering, and RFC-4180 compliant Excel CSV export.",
      snippet: `const toCsvRow = (item) =>
  [item.date, item.category, item.note, item.amount.toFixed(2)]
    .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
    .join(",");`,
      features: [
        "Zero-dependency state management with instant DOM updates",
        "One-click export to Excel-compatible .csv spreadsheets",
        "Responsive glassmorphic layout accessible via keyboard navigation",
      ],
      repo: "https://github.com/aaravverma/dev-expense-tracker",
    },
  };

  const projectModal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");

  const buildDemoModalContent = (project) => {
    if (!modalBody) return;
    modalBody.replaceChildren();

    const title = document.createElement("h3");
    title.id = "modal-title";
    title.textContent = project.title;

    const subtitle = document.createElement("p");
    subtitle.className = "modal__subtitle";
    subtitle.textContent = project.stack;

    const desc = document.createElement("p");
    desc.className = "modal__desc";
    desc.textContent = project.description;

    const pre = document.createElement("pre");
    pre.className = "modal__code";
    const code = document.createElement("code");
    code.textContent = project.snippet;
    pre.appendChild(code);

    const list = document.createElement("ul");
    list.className = "modal__features";
    project.features.forEach((feat) => {
      const li = document.createElement("li");
      li.textContent = feat;
      list.appendChild(li);
    });

    const repoLink = document.createElement("a");
    repoLink.href = project.repo;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.className = "btn btn--primary btn--sm";
    repoLink.textContent = "View Source on GitHub";

    modalBody.append(title, subtitle, desc, pre, list, repoLink);
  };

  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".js-open-demo").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const project = key ? PROJECT_DEMOS[key] : null;
      if (!project) return;
      buildDemoModalContent(project);
      openModal(projectModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(projectModal));
  });

  /* ------------------------------------------------------------------------
     10. RESUME PREVIEW MODAL
     ------------------------------------------------------------------------ */
  const resumeModal = document.getElementById("resume-modal");
  const openResumeBtn = document.getElementById("open-resume-preview");

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener("click", () => openModal(resumeModal));
    document.querySelectorAll("[data-close-resume-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(resumeModal));
    });
  }

  // Close open menus or modals on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    setMenuState(false);
    closeModal(projectModal);
    closeModal(resumeModal);
  });

  /* ------------------------------------------------------------------------
     11. COPY EMAIL BUTTON
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "Select & Copy";
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. CONTACT FORM VALIDATION & SUBMISSION FEEDBACK
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById("contact-name"),
        error: document.getElementById("error-name"),
        validate: (val) =>
          val.trim().length >= 2 ? "" : "Please enter at least 2 characters.",
      },
      email: {
        input: document.getElementById("contact-email"),
        error: document.getElementById("error-email"),
        validate: (val) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
            ? ""
            : "Please enter a valid email address.",
      },
      subject: {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("error-subject"),
        validate: (val) =>
          val.trim().length >= 3 ? "" : "Please enter a brief subject.",
      },
      message: {
        input: document.getElementById("contact-message"),
        error: document.getElementById("error-message"),
        validate: (val) =>
          val.trim().length >= 10
            ? ""
            : "Message must be at least 10 characters long.",
      },
    };

    const validateField = (key) => {
      const field = fields[key];
      if (!field || !field.input || !field.error) return true;
      const msg = field.validate(field.input.value);
      field.error.textContent = msg;
      field.input.classList.toggle("is-invalid", Boolean(msg));
      field.input.setAttribute("aria-invalid", String(Boolean(msg)));
      return !msg;
    };

    Object.keys(fields).forEach((key) => {
      const input = fields[key].input;
      if (!input) return;
      input.addEventListener("blur", () => validateField(key));
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          validateField(key);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const allValid = Object.keys(fields)
        .map((key) => validateField(key))
        .every(Boolean);

      if (!allValid) {
        if (formStatus) {
          formStatus.className = "form-status is-error";
          formStatus.textContent = "Please fix the highlighted fields before sending.";
        }
        return;
      }

      const submitBtn = document.getElementById("submit-btn");
      if (submitBtn) submitBtn.disabled = true;

      if (formStatus) {
        formStatus.className = "form-status is-success";
        formStatus.textContent =
          "Thanks for reaching out! Your message has been validated and prepared successfully.";
      }

      contactForm.reset();
      Object.values(fields).forEach(({ input, error }) => {
        if (input) {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
        }
        if (error) error.textContent = "";
      });

      setTimeout(() => {
        if (submitBtn) submitBtn.disabled = false;
      }, 800);
    });
  }
});
