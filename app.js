const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const settingsTrigger = document.querySelector("#settings-trigger");
const settingsBackdrop = document.querySelector("#settings-backdrop");
const settingsClose = document.querySelector("#settings-close");
const darkModeToggle = document.querySelector("#dark-mode-toggle");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setSettingsOpen(open) {
  if (!settingsBackdrop) return;
  settingsBackdrop.hidden = !open;

  if (open) {
    if (primaryNav && menuToggle) {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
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

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !settingsBackdrop.hidden) {
      setSettingsOpen(false);
    }
  });
}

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
