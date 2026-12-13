const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navBackdrop = document.querySelector("#nav-backdrop");
const navClose = document.querySelector("#nav-close");
const settingsTrigger = document.querySelector("#settings-trigger");
const settingsBackdrop = document.querySelector("#settings-backdrop");
const settingsClose = document.querySelector("#settings-close");
const darkModeToggle = document.querySelector("#dark-mode-toggle");

function setNavOpen(open) {
  if (!primaryNav || !menuToggle) return;
  primaryNav.classList.toggle("is-open", open);
  navBackdrop?.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isCurrentlyOpen = primaryNav.classList.contains("is-open");
    setNavOpen(!isCurrentlyOpen);
    if (!isCurrentlyOpen) {
      navClose?.focus();
    }
  });

  navClose?.addEventListener("click", () => {
    setNavOpen(false);
    menuToggle.focus();
  });

  navBackdrop?.addEventListener("click", () => {
    setNavOpen(false);
    menuToggle.focus();
  });

  primaryNav.querySelectorAll("a.nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (primaryNav.classList.contains("is-open")) {
        setNavOpen(false);
      }
    });
  });

  window.matchMedia("(min-width: 641px)").addEventListener("change", (event) => {
    if (event.matches && primaryNav.classList.contains("is-open")) {
      setNavOpen(false);
    }
  });
}

function setSettingsOpen(open) {
  if (!settingsBackdrop) return;
  settingsBackdrop.hidden = !open;

  if (open) {
    setNavOpen(false);
    darkModeToggle?.focus();
  } else {
    settingsTrigger?.focus();
  }
}

if (settingsTrigger && settingsBackdrop) {
  settingsTrigger.addEventListener("click", () => {
    setSettingsOpen(true);
  });

  settingsClose?.addEventListener("click", () => {
    setSettingsOpen(false);
  });

  settingsBackdrop.addEventListener("click", (event) => {
    if (event.target === settingsBackdrop) {
      setSettingsOpen(false);
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (settingsBackdrop && !settingsBackdrop.hidden) {
    setSettingsOpen(false);
  } else if (primaryNav?.classList.contains("is-open")) {
    setNavOpen(false);
    menuToggle?.focus();
  }
});

function applyTheme(isDark) {
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("settlr-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("settlr-theme", "light");
  }

  if (darkModeToggle) {
    darkModeToggle.setAttribute("aria-checked", String(isDark));
  }
}

if (darkModeToggle) {
  const initialDark = document.documentElement.getAttribute("data-theme") === "dark";
  darkModeToggle.setAttribute("aria-checked", String(initialDark));

  darkModeToggle.addEventListener("click", () => {
    const isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(!isCurrentlyDark);
  });
}
