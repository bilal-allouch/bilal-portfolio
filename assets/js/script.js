/* ================================================================
   SCRIPT.JS | Portfolio Bilal Allouch
   ----------------------------------------------------------------
     1. Helpers
     2. Thème (sombre / clair)
     3. Langue (français / anglais)
     4. Menu mobile (burger)
     5. Navigation : fond au défilement, section active, soulignement
     6. Onglets des projets
     7. Images manquantes (projets, rythme d'alternance)
     8. Animations d'apparition
     9. Pied de page
================================================================ */

const root = document.documentElement;

/* ================================================================
   1. HELPERS
================================================================ */
const getNavHeight = () => {
  const topbar = document.querySelector(".topbar");
  return topbar ? topbar.offsetHeight : 76;
};

/* Place un indicateur (trait de 1px de large) sous un élément,
   en n'utilisant que transform : translate + scaleX.
   gapY : distance sous l'élément (null = indicateur collé en bas du parent). */
const placeIndicator = (indicator, target, inset = 0, gapY = null) => {
  if (!indicator) return;
  if (!target || target.offsetWidth === 0) {
    indicator.style.transform = "translate(0, 0) scaleX(0)";
    return;
  }
  const x = target.offsetLeft + inset;
  const y = gapY === null ? 0 : target.offsetTop + target.offsetHeight + gapY;
  const w = Math.max(target.offsetWidth - inset * 2, 0);
  indicator.style.transform = `translate(${x}px, ${y}px) scaleX(${w})`;
};

/* ================================================================
   2. THÈME
================================================================ */
const themeButtons = [document.getElementById("theme-btn"), document.getElementById("theme-btn-m")].filter(Boolean);

const updateThemeIcon = () => {
  const isLight = root.getAttribute("data-theme") === "light";
  themeButtons.forEach((btn) => {
    const use = btn.querySelector("use");
    if (use) use.setAttribute("href", isLight ? "#i-moon" : "#i-sun");
  });
};

const toggleTheme = () => {
  const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("theme", nextTheme);
  updateThemeIcon();
};

root.setAttribute("data-theme", localStorage.getItem("theme") || "dark");
themeButtons.forEach((btn) => btn.addEventListener("click", toggleTheme));
updateThemeIcon();

/* ================================================================
   3. LANGUE
================================================================ */
const langButtons = [document.getElementById("lang-btn"), document.getElementById("lang-btn-m")].filter(Boolean);

let currentLang = localStorage.getItem("lang") || "fr";

const applyLang = (lang) => {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations?.[lang]?.[element.getAttribute("data-i18n")];
    if (value !== undefined) element.textContent = value;
  });
  root.lang = lang;
  localStorage.setItem("lang", lang);
  langButtons.forEach((btn) => { btn.textContent = lang === "fr" ? "EN" : "FR"; });
  /* Les largeurs de texte changent : les indicateurs se recalent */
  document.dispatchEvent(new CustomEvent("langchange"));
};

langButtons.forEach((btn) => btn.addEventListener("click", () => {
  currentLang = currentLang === "fr" ? "en" : "fr";
  applyLang(currentLang);
}));

applyLang(currentLang);

/* ================================================================
   4. MENU MOBILE
================================================================ */
const burger       = document.getElementById("burger");
const mobileMenu   = document.getElementById("mobile-menu");
const closeMenuBtn = document.getElementById("close-menu");

const setMenu = (open) => {
  if (!mobileMenu) return;
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
  if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
  document.body.style.overflow = open ? "hidden" : "";
  if (open && closeMenuBtn) closeMenuBtn.focus();
  if (!open && burger && mobileMenu.contains(document.activeElement)) burger.focus();
};

if (burger)       burger.addEventListener("click", () => setMenu(!mobileMenu.classList.contains("is-open")));
if (closeMenuBtn) closeMenuBtn.addEventListener("click", () => setMenu(false));

if (mobileMenu) {
  mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu?.classList.contains("is-open")) setMenu(false);
});

/* Le menu se ferme si on repasse en affichage bureau */
window.matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

/* ================================================================
   5. NAVIGATION
================================================================ */
const topbar       = document.querySelector(".topbar");
const desktopLinks = document.querySelectorAll(".link");
const mobileLinks  = document.querySelectorAll(".m-link");
const navIndicator = document.querySelector(".nav-indicator");

/* Fond opaque + ombre dès qu'on défile */
const updateTopbar = () => {
  if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 8);
};
window.addEventListener("scroll", updateTopbar, { passive: true });
updateTopbar();

let activeHash = "#home";

const setActiveNav = (hash) => {
  activeHash = hash || "#home";
  let activeLink = null;
  desktopLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === activeHash;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "true");
      activeLink = link;
    } else {
      link.removeAttribute("aria-current");
    }
  });
  mobileLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === activeHash);
  });
  const inset = activeLink ? parseFloat(getComputedStyle(activeLink).paddingLeft) || 0 : 0;
  placeIndicator(navIndicator, activeLink, inset);
};

const sections = ["home", "about", "experience", "skills", "projects", "alternance", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

/* Section active : la dernière dont le haut a passé le milieu de l'écran */
const updateActiveSection = () => {
  const line = getNavHeight() + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) current = section;
  });
  /* En bas de page, la dernière section est active */
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  if (current && `#${current.id}` !== activeHash) setActiveNav(`#${current.id}`);
};

let navTicking = false;
window.addEventListener("scroll", () => {
  if (navTicking) return;
  navTicking = true;
  requestAnimationFrame(() => {
    updateActiveSection();
    navTicking = false;
  });
}, { passive: true });

const refreshNav = () => setActiveNav(activeHash);
window.addEventListener("resize", refreshNav);
document.addEventListener("langchange", refreshNav);
if (document.fonts?.ready) document.fonts.ready.then(refreshNav);

setActiveNav(location.hash || "#home");
updateActiveSection();

/* ================================================================
   6. ONGLETS PROJETS
================================================================ */
(function initProjectTabs() {
  const tabs      = document.querySelectorAll("[data-project-tab]");
  const groups    = document.querySelectorAll("[data-project-group]");
  const indicator = document.querySelector(".tabs-indicator");
  if (!tabs.length || !groups.length) return;

  /* Nombre de projets par onglet, calculé depuis le contenu */
  tabs.forEach((tab) => {
    const group = document.querySelector(`[data-project-group="${tab.dataset.projectTab}"]`);
    const count = tab.querySelector(".tab-count");
    if (group && count) count.textContent = group.querySelectorAll(".project-card").length;
  });

  let activeTab = null;

  const setActiveTab = (target) => {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.projectTab === target;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive) activeTab = tab;
    });
    groups.forEach((group) => {
      group.classList.toggle("is-hidden", group.dataset.projectGroup !== target);
    });
    placeIndicator(indicator, activeTab, 0, 5);
  };

  setActiveTab("hackathon");

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActiveTab(tab.dataset.projectTab);
      /* Sur mobile, l'onglet choisi reste visible dans la barre défilante */
      tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });

    /* Navigation au clavier entre onglets (flèches, début, fin) */
    tab.addEventListener("keydown", (event) => {
      const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = tabs[(keys[event.key] + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });

  const refresh = () => placeIndicator(indicator, activeTab, 0, 5);
  window.addEventListener("resize", refresh);
  document.addEventListener("langchange", refresh);
  if (document.fonts?.ready) document.fonts.ready.then(refresh);
})();

/* ================================================================
   7. IMAGES MANQUANTES
================================================================ */
const onImageMissing = (img, callback) => {
  if (img.complete && img.naturalWidth === 0) {
    callback();
  } else {
    img.addEventListener("error", callback, { once: true });
  }
};

/* Projets : aplat neutre avec le nom du projet */
document.querySelectorAll(".project-media img").forEach((img) => {
  onImageMissing(img, () => {
    const media = img.closest(".project-media");
    if (!media) return;
    const label = document.createElement("span");
    label.className = "project-media-name";
    label.setAttribute("aria-hidden", "true");
    label.textContent = img.alt;
    media.classList.add("project-media--empty");
    img.replaceWith(label);
  });
});

/* Rythme d'alternance : bloc "Calendrier disponible sur demande" */
(function initRhythmFallback() {
  const media = document.querySelector(".alternance-rhythm-media");
  const img = media?.querySelector("img");
  const fallback = media?.querySelector(".alternance-rhythm-empty");
  if (!img || !fallback) return;
  onImageMissing(img, () => {
    img.remove();
    fallback.hidden = false;
  });
})();

/* ================================================================
   8. ANIMATIONS D'APPARITION
   La classe .js-anim (posée dans <head>) masque les .reveal.
   Sans JS ou avec prefers-reduced-motion, tout reste visible.
================================================================ */
(function initReveal() {
  window.__revealReady = true;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    root.classList.remove("js-anim");
    return;
  }
  if (!root.classList.contains("js-anim")) return;

  const items = document.querySelectorAll(".reveal");

  /* Cascade : 80 ms entre éléments frères */
  const counters = new Map();
  items.forEach((item) => {
    const parent = item.parentElement;
    const index = counters.get(parent) || 0;
    counters.set(parent, index + 1);
    item.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 80}ms`);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);   /* une seule fois */
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  items.forEach((item) => observer.observe(item));
})();

/* ================================================================
   9. PIED DE PAGE
================================================================ */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
