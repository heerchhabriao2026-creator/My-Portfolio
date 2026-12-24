const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const backToTop = document.querySelector(".back-to-top");
const revealItems = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("main section[id]");
const scrollProgress = document.querySelector(".scroll-progress");
const projectToggles = document.querySelectorAll(".project-toggle");
const heroVisual = document.querySelector(".hero-visual");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const cinematicIntro = document.getElementById("cinematic-intro");
const introSkip = document.querySelector(".intro-skip");
const replayIntro = document.querySelector(".replay-intro");
const magneticElements = document.querySelectorAll(".magnetic");
let introTimer;

const cursorRing = document.querySelector(".cursor-ring");
const skillTabs = document.querySelectorAll(".skill-tab");
const skillCards = document.querySelectorAll(".skills-card");
const certificateCard = document.querySelector(".certificate-card");
const certificateModal = document.querySelector(".certificate-modal");
const certificateModalClose = document.querySelector(".certificate-modal-close");
const copyEmailButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function getPreferredTheme() {
  const savedTheme = localStorage.getItem("heer-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeMeta.setAttribute("content", isDark ? "#171510" : "#f3ebdd");
}

applyTheme(getPreferredTheme());

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("heer-portfolio-theme", nextTheme);
});

function setExpandedDetails(button, details) {
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  details.classList.toggle("open", !isExpanded);
  const icon = button.querySelector("span");
  if (icon) icon.textContent = isExpanded ? "＋" : "−";
}

document.querySelectorAll(".story-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    setExpandedDetails(button, document.getElementById(button.getAttribute("aria-controls")));
  });
});

document.querySelectorAll(".timeline-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    setExpandedDetails(button, document.getElementById(button.getAttribute("aria-controls")));
  });
});

function closeCinematicIntro() {
  window.clearTimeout(introTimer);

  if (reducedMotion.matches) {
    cinematicIntro.classList.remove("active", "closing");
  } else {
    cinematicIntro.classList.add("closing");
  }

  cinematicIntro.setAttribute("aria-hidden", "true");
  document.body.classList.remove("intro-open");

  window.setTimeout(() => {
    cinematicIntro.classList.remove("active", "closing");
  }, reducedMotion.matches ? 0 : 620);

  sessionStorage.setItem("heer-portfolio-intro-seen", "true");
}

function openCinematicIntro() {
  if (reducedMotion.matches) {
    closeCinematicIntro();
    return;
  }

  window.clearTimeout(introTimer);
  cinematicIntro.classList.remove("closing");
  cinematicIntro.classList.add("active");
  cinematicIntro.setAttribute("aria-hidden", "false");
  document.body.classList.add("intro-open");

  introTimer = window.setTimeout(closeCinematicIntro, 4800);
  window.setTimeout(() => introSkip.focus(), 100);
}

introSkip.addEventListener("click", closeCinematicIntro);
replayIntro.addEventListener("click", openCinematicIntro);

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.skillCategory;

    skillTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });

    skillCards.forEach((card) => {
      card.classList.toggle("category-hidden", card.dataset.skillCategory !== category);
    });
  });
});

skillCards.forEach((card) => {
  card.classList.toggle("category-hidden", card.dataset.skillCategory !== "Programming");
});

if (!sessionStorage.getItem("heer-portfolio-intro-seen")) {
  openCinematicIntro();
}

document.querySelectorAll(".skills-grid, .projects-grid, .values-grid, .leadership-grid, .achievement-list").forEach((grid) => {
  const staggerItems = grid.querySelectorAll(":scope > .reveal");
  staggerItems.forEach((item, index) => {
    item.classList.add("stagger-item");
    item.style.setProperty("--stagger-index", index);
  });
});

projectToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    const details = document.getElementById(toggle.getAttribute("aria-controls"));
    const projectCard = toggle.closest(".project-card");

    toggle.setAttribute("aria-expanded", String(!isExpanded));
    details.classList.toggle("open", !isExpanded);
    projectCard.classList.toggle("expanded", !isExpanded);
  });
});

function closeMenu() {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
  if (!isOpen) {
    navLinks.querySelector("a")?.focus();
  }
});

navItems.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && navLinks.classList.contains("open")) {
    const focusable = [...navLinks.querySelectorAll("a, button"), navToggle];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (event.key === "Escape" && certificateModal.classList.contains("open")) {
    closeCertificateModal();
    return;
  }
  if (event.key === "Escape" && cinematicIntro.classList.contains("active")) {
    closeCinematicIntro();
    return;
  }
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  if (
    navLinks.classList.contains("open") &&
    !navLinks.contains(event.target) &&
    !navToggle.contains(event.target)
  ) {
    closeMenu();
  }
});

let lastFocusedElement = null;

function openCertificateModal() {
  lastFocusedElement = document.activeElement;
  certificateModal.classList.add("open");
  certificateModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("intro-open");
  certificateModalClose.focus();
}

function closeCertificateModal() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("intro-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

certificateCard.addEventListener("click", openCertificateModal);
certificateModalClose.addEventListener("click", closeCertificateModal);
certificateModal.addEventListener("click", (event) => {
  if (event.target === certificateModal) closeCertificateModal();
});

copyEmailButton.addEventListener("click", async () => {
  const email = copyEmailButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email address copied.";
  } catch (error) {
    copyStatus.textContent = "Copy unavailable. You can select the email address directly.";
  }
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));

function updateScrollUI() {
  const scrolled = window.scrollY > 24;
  header.classList.toggle("scrolled", scrolled);
  backToTop.classList.toggle("visible", window.scrollY > 600);

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const xRatio = (event.clientX - bounds.left) / bounds.width - 0.5;
    const yRatio = (event.clientY - bounds.top) / bounds.height - 0.5;

    heroVisual.classList.add("pointer-active");
    heroVisual.style.setProperty("--tilt-x", `${yRatio * -5}deg`);
    heroVisual.style.setProperty("--tilt-y", `${xRatio * 5}deg`);
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.classList.remove("pointer-active");
    heroVisual.style.removeProperty("--tilt-x");
    heroVisual.style.removeProperty("--tilt-y");
  });

  magneticElements.forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      element.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
    });

    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });

  document.addEventListener("pointermove", (event) => {
    cursorRing.classList.add("visible");
    cursorRing.style.left = `${event.clientX}px`;
    cursorRing.style.top = `${event.clientY}px`;
  });

  document.addEventListener("pointerleave", () => {
    cursorRing.classList.remove("visible");
  });

  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("pointerenter", () => cursorRing.classList.add("active"));
    element.addEventListener("pointerleave", () => cursorRing.classList.remove("active"));
  });
}

document.getElementById("current-year").textContent = new Date().getFullYear();
