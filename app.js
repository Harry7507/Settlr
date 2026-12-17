const STORAGE_KEY_PEOPLE = "settlr-people";
const STORAGE_KEY_DIRECTORY = "settlr-directory";
const STORAGE_KEY_HISTORY = "settlr-history";
const STORAGE_KEY_THEME = "settlr-theme";

const brandLink = document.querySelector(".brand");
const navHome = document.querySelector("#nav-home");
const navHistory = document.querySelector("#nav-history");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navBackdrop = document.querySelector("#nav-backdrop");
const navClose = document.querySelector("#nav-close");

const settingsTrigger = document.querySelector("#settings-trigger");
const settingsBackdrop = document.querySelector("#settings-backdrop");
const settingsClose = document.querySelector("#settings-close");
const darkModeToggle = document.querySelector("#dark-mode-toggle");

const personSearchInput = document.querySelector("#person-search");
const emptyState = document.querySelector("#empty-state");
const peopleWorkspace = document.querySelector("#people-workspace");
const totalReceiveEl = document.querySelector("#total-receive");
const totalGiveEl = document.querySelector("#total-give");
const overallNetEl = document.querySelector("#overall-net");
const peopleCount = document.querySelector("#people-count");
const peopleGrid = document.querySelector("#people-grid");
const searchEmpty = document.querySelector("#search-empty");
const addPeopleEmptyBtn = document.querySelector("#add-people-empty-btn");
const addPeopleBtn = document.querySelector("#add-people-btn");

const historyView = document.querySelector("#history-view");
const historyCount = document.querySelector("#history-count");
const historyList = document.querySelector("#history-list");
const historyEmpty = document.querySelector("#history-empty");
const clearHistoryBtn = document.querySelector("#clear-history-btn");

const addPersonBackdrop = document.querySelector("#add-person-backdrop");
const addPersonClose = document.querySelector("#add-person-close");
const addPersonCancel = document.querySelector("#add-person-cancel");
const addPersonForm = document.querySelector("#add-person-form");
const addPersonAvatarPreview = document.querySelector("#add-person-avatar-preview");
const personAvatarInput = document.querySelector("#person-avatar-input");
const personAvatarTrigger = document.querySelector("#person-avatar-trigger");
const personAvatarRemove = document.querySelector("#person-avatar-remove");
const personAvatarHint = document.querySelector("#person-avatar-hint");
const personNameInput = document.querySelector("#person-name-input");
const personNameError = document.querySelector("#person-name-error");
const personSuggestions = document.querySelector("#person-suggestions");
const personSuggestionsList = document.querySelector("#person-suggestions-list");

const personHistoryBackdrop = document.querySelector("#person-history-backdrop");
const personHistoryClose = document.querySelector("#person-history-close");
const personHistoryFavorite = document.querySelector("#person-history-favorite");
const personHistoryAvatar = document.querySelector("#person-history-avatar");
const personHistoryTitle = document.querySelector("#person-history-title");
const personHistorySubtitle = document.querySelector("#person-history-subtitle");
const personHistoryAvatarInput = document.querySelector("#person-history-avatar-input");
const personHistoryPhotoBtn = document.querySelector("#person-history-photo-btn");
const personHistoryPhotoRemove = document.querySelector("#person-history-photo-remove");
const personHistoryList = document.querySelector("#person-history-list");
const personHistoryEmpty = document.querySelector("#person-history-empty");

const txBackdrop = document.querySelector("#tx-backdrop");
const txModalDialog = document.querySelector("#tx-modal");
const txClose = document.querySelector("#tx-close");
const txCancel = document.querySelector("#tx-cancel");
const txForm = document.querySelector("#tx-form");
const txModalTitle = document.querySelector("#tx-modal-title");
const txModalSubtitle = document.querySelector("#tx-modal-subtitle");
const txAmountInput = document.querySelector("#tx-amount-input");
const txAmountError = document.querySelector("#tx-amount-error");
const txNoteInput = document.querySelector("#tx-note-input");
const txSubmitBtn = document.querySelector("#tx-submit-btn");

const confirmBackdrop = document.querySelector("#confirm-backdrop");
const confirmClose = document.querySelector("#confirm-close");
const confirmTitle = document.querySelector("#confirm-title");
const confirmMessage = document.querySelector("#confirm-message");
const confirmCancel = document.querySelector("#confirm-cancel");
const confirmAccept = document.querySelector("#confirm-accept");

const rowActionBackdrop = document.querySelector("#row-action-backdrop");
const rowActionClose = document.querySelector("#row-action-close");
const rowActionTitle = document.querySelector("#row-action-title");
const rowActionSubtitle = document.querySelector("#row-action-subtitle");
const rowActionEdit = document.querySelector("#row-action-edit");
const rowActionDelete = document.querySelector("#row-action-delete");

let people = loadPeople();
let directory = loadDirectory();
let historyEntries = loadHistory();
let activeView = "home";
let searchQuery = "";
let activeTx = null;
let pendingAvatarDataUrl = null;
let pendingAvatarColorIndex = 0;
let activeHistoryPersonId = null;
let pendingConfirmAction = null;
let activeRowActionEntry = null;
let activeRowActionTrigger = null;
let activeSwipeState = null;
const modalRegistry = [];
const openModalStack = [];

const AVATAR_PALETTE = [
  { fg: "#6366f1", bg: "rgba(99, 102, 241, 0.16)" },
  { fg: "#f59e0b", bg: "rgba(245, 158, 11, 0.16)" },
  { fg: "#0ea5e9", bg: "rgba(14, 165, 233, 0.16)" },
  { fg: "#a855f7", bg: "rgba(168, 85, 247, 0.16)" },
  { fg: "#22c55e", bg: "rgba(34, 197, 94, 0.16)" },
  { fg: "#f97316", bg: "rgba(249, 115, 22, 0.16)" },
  { fg: "#d946ef", bg: "rgba(217, 70, 239, 0.16)" },
  { fg: "#3b82f6", bg: "rgba(59, 130, 246, 0.16)" },
  { fg: "#84cc16", bg: "rgba(132, 204, 22, 0.16)" },
  { fg: "#8b5cf6", bg: "rgba(139, 92, 246, 0.16)" },
  { fg: "#ca8a04", bg: "rgba(202, 138, 4, 0.16)" },
  { fg: "#0284c7", bg: "rgba(2, 132, 199, 0.16)" },
  { fg: "#ea580c", bg: "rgba(234, 88, 12, 0.16)" },
  { fg: "#65a30d", bg: "rgba(101, 163, 13, 0.16)" },
  { fg: "#4f46e5", bg: "rgba(79, 70, 229, 0.16)" },
  { fg: "#c026d3", bg: "rgba(192, 38, 211, 0.16)" },
  { fg: "#16a34a", bg: "rgba(22, 163, 74, 0.16)" },
  { fg: "#2563eb", bg: "rgba(37, 99, 235, 0.16)" },
  { fg: "#9333ea", bg: "rgba(147, 51, 234, 0.16)" },
  { fg: "#d97706", bg: "rgba(217, 119, 6, 0.16)" },
];

function getAvatarColorIndex(person) {
  if (
    Number.isInteger(person?.avatarColorIndex) &&
    person.avatarColorIndex >= 0 &&
    person.avatarColorIndex < AVATAR_PALETTE.length
  ) {
    return person.avatarColorIndex;
  }
  const seed = String(person?.id || person?.name || "");
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % AVATAR_PALETTE.length;
}

function getNextAvatarColorIndex() {
  const registered = [...people, ...directory];
  if (registered.length === 0) return 0;

  const counts = new Array(AVATAR_PALETTE.length).fill(0);
  const seenIds = new Set();
  registered.forEach((person) => {
    if (!person?.id || seenIds.has(person.id)) return;
    seenIds.add(person.id);
    counts[getAvatarColorIndex(person)] += 1;
  });

  const minCount = Math.min(...counts);
  const topColorIndex = people.length > 0 ? getAvatarColorIndex(people[0]) : -1;
  const start = topColorIndex >= 0 ? (topColorIndex + 1) % AVATAR_PALETTE.length : 0;

  for (let offset = 0; offset < AVATAR_PALETTE.length; offset += 1) {
    const candidate = (start + offset) % AVATAR_PALETTE.length;
    if (counts[candidate] === minCount && candidate !== topColorIndex) {
      return candidate;
    }
  }
  return start;
}

function getPersonInitials(name) {
  const words = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) {
    return (Array.from(words[0])[0] || "").toUpperCase();
  }
  const first = Array.from(words[0])[0] || "";
  const last = Array.from(words[words.length - 1])[0] || "";
  return `${first}${last}`.toUpperCase();
}

function renderAvatarContent(container, person) {
  if (!container) return;
  container.innerHTML = "";
  const avatarUrl = typeof person?.avatar === "string" && person.avatar ? person.avatar : null;

  if (avatarUrl) {
    container.style.removeProperty("--avatar-fg");
    container.style.removeProperty("--avatar-bg");
    const img = document.createElement("img");
    img.className = "person-avatar-img";
    img.src = avatarUrl;
    img.alt = "";
    container.appendChild(img);
    return;
  }

  const palette = AVATAR_PALETTE[getAvatarColorIndex(person)];
  container.style.setProperty("--avatar-fg", palette.fg);
  container.style.setProperty("--avatar-bg", palette.bg);

  const initials = getPersonInitials(person?.name);
  if (initials) {
    const initialsEl = document.createElement("span");
    initialsEl.className = "person-avatar-initials";
    initialsEl.setAttribute("aria-hidden", "true");
    initialsEl.textContent = initials;
    container.appendChild(initialsEl);
    return;
  }

  container.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" class="person-avatar-placeholder" aria-hidden="true">' +
    '<circle cx="12" cy="7.8" r="3.6" stroke="currentColor" stroke-width="1.9" />' +
    '<path d="M4.5 19.2C4.5 15.8 7.8 14 12 14C16.2 14 19.5 15.8 19.5 19.2C19.5 19.9 19 20.25 18.2 20.25H5.8C5 20.25 4.5 19.9 4.5 19.2Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />' +
    "</svg>";
}

function resizeAvatarFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Invalid image file."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not load image."));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        const webpUrl = canvas.toDataURL("image/webp", 0.82);
        resolve(
          webpUrl.startsWith("data:image/webp")
            ? webpUrl
            : canvas.toDataURL("image/jpeg", 0.85)
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function loadPeople() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PEOPLE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id === "string" && typeof item.name === "string")
      .map((item) => ({
        ...item,
        balance: typeof item.balance === "number" ? item.balance : null,
        settled: Boolean(item.settled),
      }));
  } catch {
    return [];
  }
}

function savePeople() {
  localStorage.setItem(STORAGE_KEY_PEOPLE, JSON.stringify(people));
}

function loadDirectory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DIRECTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item.id === "string" && typeof item.name === "string"
    );
  } catch {
    return [];
  }
}

function saveDirectory() {
  localStorage.setItem(STORAGE_KEY_DIRECTORY, JSON.stringify(directory));
}

function createPersonId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function upsertDirectoryPerson(person) {
  if (!person || !person.id || !person.name) return;
  const colorIndex = getAvatarColorIndex(person);
  const avatar = typeof person.avatar === "string" && person.avatar ? person.avatar : null;
  const favorite = Boolean(person.favorite);
  const existing = directory.find((entry) => entry.id === person.id);
  if (existing) {
    existing.name = person.name;
    existing.avatar = avatar;
    existing.avatarColorIndex = colorIndex;
    existing.favorite = favorite;
  } else {
    directory.unshift({
      id: person.id,
      name: person.name,
      avatar,
      avatarColorIndex: colorIndex,
      favorite,
    });
  }
  saveDirectory();
}

function syncDirectoryAndIds() {
  let peopleChanged = false;
  let directoryChanged = false;
  let historyChanged = false;

  people.forEach((person) => {
    const colorIndex = getAvatarColorIndex(person);
    if (!Number.isInteger(person.avatarColorIndex)) {
      person.avatarColorIndex = colorIndex;
      peopleChanged = true;
    }
    const favorite = Boolean(person.favorite);
    const existing = directory.find((entry) => entry.id === person.id);
    const avatar = typeof person.avatar === "string" && person.avatar ? person.avatar : null;
    if (!existing) {
      directory.push({
        id: person.id,
        name: person.name,
        avatar,
        avatarColorIndex: colorIndex,
        favorite,
      });
      directoryChanged = true;
    } else if (
      existing.name !== person.name ||
      existing.avatar !== avatar ||
      Boolean(existing.favorite) !== favorite
    ) {
      existing.name = person.name;
      existing.avatar = avatar;
      existing.avatarColorIndex = colorIndex;
      existing.favorite = favorite;
      directoryChanged = true;
    }
  });

  historyEntries.forEach((entry) => {
    const normalizedName = entry.personName.trim().toLowerCase();
    let dirPerson = entry.personId
      ? directory.find((p) => p.id === entry.personId)
      : directory.find((p) => p.name.trim().toLowerCase() === normalizedName);

    if (!dirPerson) {
      const id = entry.personId || createPersonId();
      dirPerson = {
        id,
        name: entry.personName.trim(),
        avatar: null,
        avatarColorIndex: getAvatarColorIndex({ id, name: entry.personName }),
      };
      directory.push(dirPerson);
      directoryChanged = true;
    }

    if (entry.personId !== dirPerson.id) {
      entry.personId = dirPerson.id;
      historyChanged = true;
    }
  });

  people.forEach((person) => {
    if (
      typeof person.balance === "number" &&
      person.balance !== 0 &&
      getPersonHistoryEntries(person).length === 0
    ) {
      historyEntries.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        personId: person.id,
        personName: person.name,
        type: person.balance > 0 ? "receive" : "give",
        amount: roundCurrency(Math.abs(person.balance)),
        balanceAfter: roundCurrency(person.balance),
        note: "",
        timestamp: Date.now(),
      });
      historyChanged = true;
    }
  });

  if (peopleChanged) savePeople();
  if (directoryChanged) saveDirectory();
  if (historyChanged) saveHistory();
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.personName === "string" &&
        typeof item.type === "string"
    );
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(historyEntries));
}

function addHistoryEntry({
  personId = null,
  personName,
  type,
  amount,
  balanceAfter = null,
  note = "",
}) {
  historyEntries.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    personId,
    personName,
    type,
    amount,
    balanceAfter,
    note: typeof note === "string" ? note.trim() : "",
    timestamp: Date.now(),
  });
  saveHistory();
}

function roundCurrency(value) {
  return Math.round(value * 100) / 100;
}

function formatMoney(value, { signed = true } = {}) {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  if (!signed) return `₹${formatted}`;
  if (value > 0) return `+₹${formatted}`;
  if (value < 0) return `-₹${formatted}`;
  return "₹0";
}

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

function registerModal({ backdrop, closeButtons, focusOnOpen, returnFocusTo }) {
  if (!backdrop) return { open: () => {}, close: () => {} };

  let lastTrigger = null;
  const entry = { backdrop, close: null };

  const open = (trigger = null) => {
    lastTrigger = trigger || document.activeElement;
    setNavOpen(false);
    const existingIdx = openModalStack.indexOf(entry);
    if (existingIdx !== -1) openModalStack.splice(existingIdx, 1);
    openModalStack.push(entry);
    backdrop.style.zIndex = String(300 + openModalStack.length);
    backdrop.hidden = false;
    focusOnOpen?.()?.focus();
  };

  const close = () => {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    backdrop.style.removeProperty("z-index");
    const idx = openModalStack.indexOf(entry);
    if (idx !== -1) openModalStack.splice(idx, 1);
    const target = returnFocusTo?.() || lastTrigger;
    if (target && typeof target.focus === "function" && document.contains(target)) {
      target.focus();
    }
  };

  entry.close = close;

  closeButtons.forEach((btn) => {
    btn?.addEventListener("click", close);
  });

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      close();
    }
  });

  modalRegistry.push(entry);
  return { open, close };
}

const settingsModal = registerModal({
  backdrop: settingsBackdrop,
  closeButtons: [settingsClose],
  focusOnOpen: () => darkModeToggle,
  returnFocusTo: () => settingsTrigger,
});

const addPersonModal = registerModal({
  backdrop: addPersonBackdrop,
  closeButtons: [addPersonClose, addPersonCancel],
  focusOnOpen: () => personNameInput,
});

const txModal = registerModal({
  backdrop: txBackdrop,
  closeButtons: [txClose, txCancel],
  focusOnOpen: () => txAmountInput,
});

const personHistoryModal = registerModal({
  backdrop: personHistoryBackdrop,
  closeButtons: [personHistoryClose],
  focusOnOpen: () => personHistoryClose,
});

const confirmModal = registerModal({
  backdrop: confirmBackdrop,
  closeButtons: [confirmClose, confirmCancel],
  focusOnOpen: () => confirmCancel,
});

const rowActionModal = registerModal({
  backdrop: rowActionBackdrop,
  closeButtons: [rowActionClose],
  focusOnOpen: () =>
    rowActionEdit && !rowActionEdit.hidden ? rowActionEdit : rowActionDelete,
});

function closeActiveSwipe() {
  activeSwipeState?.setOpen(false);
}

function openRowActionSheet(entry, trigger) {
  if (!rowActionBackdrop) return;
  closeActiveSwipe();
  activeRowActionEntry = entry;
  activeRowActionTrigger = trigger || null;

  const noteText = typeof entry.note === "string" ? entry.note.trim() : "";
  if (rowActionTitle) {
    rowActionTitle.textContent = noteText
      ? `${entry.personName} · ${noteText}`
      : entry.personName;
  }

  if (rowActionSubtitle) {
    const timeText = formatTimestamp(entry.timestamp);
    let amountText = "Settled";
    if (entry.type === "receive") amountText = formatMoney(entry.amount);
    else if (entry.type === "give") amountText = formatMoney(-entry.amount);
    rowActionSubtitle.textContent = timeText ? `${amountText} · ${timeText}` : amountText;
  }

  if (rowActionEdit) {
    rowActionEdit.hidden = entry.type !== "receive" && entry.type !== "give";
  }

  rowActionModal.open(trigger);
}

rowActionEdit?.addEventListener("click", () => {
  const entry = activeRowActionEntry;
  const trigger = activeRowActionTrigger;
  activeRowActionEntry = null;
  rowActionModal.close();
  if (entry) openEditHistoryModal(entry.id, trigger);
});

rowActionDelete?.addEventListener("click", () => {
  const entry = activeRowActionEntry;
  const trigger = activeRowActionTrigger;
  activeRowActionEntry = null;
  rowActionModal.close();
  if (entry) requestDeleteHistoryEntry(entry.id, trigger);
});

function openConfirmModal({ title, message, confirmLabel = "Confirm", onConfirm, trigger }) {
  if (!confirmBackdrop) return;
  if (confirmTitle) confirmTitle.textContent = title;
  if (confirmMessage) confirmMessage.textContent = message;
  if (confirmAccept) confirmAccept.textContent = confirmLabel;
  pendingConfirmAction = onConfirm;
  confirmModal.open(trigger);
}

confirmAccept?.addEventListener("click", () => {
  const action = pendingConfirmAction;
  pendingConfirmAction = null;
  confirmModal.close();
  action?.();
});

settingsTrigger?.addEventListener("click", () => {
  settingsModal.open(settingsTrigger);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const topModal =
    openModalStack[openModalStack.length - 1] ||
    modalRegistry.find((entry) => !entry.backdrop.hidden);
  if (topModal) {
    topModal.close();
  } else if (primaryNav?.classList.contains("is-open")) {
    setNavOpen(false);
    menuToggle?.focus();
  }
});

function applyTheme(isDark) {
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem(STORAGE_KEY_THEME, "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem(STORAGE_KEY_THEME, "light");
  }

  document
    .querySelector("#theme-color-meta")
    ?.setAttribute("content", isDark ? "#1e1e1e" : "#f0f0f0");
  darkModeToggle?.setAttribute("aria-checked", String(isDark));
}

if (darkModeToggle) {
  const initialDark = document.documentElement.getAttribute("data-theme") === "dark";
  darkModeToggle.setAttribute("aria-checked", String(initialDark));

  darkModeToggle.addEventListener("click", () => {
    const isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(!isCurrentlyDark);
  });
}

function updateAddPersonAvatarUI() {
  renderAvatarContent(addPersonAvatarPreview, {
    name: personNameInput?.value || "",
    avatar: pendingAvatarDataUrl,
    avatarColorIndex: pendingAvatarColorIndex,
  });
  const hasAvatar = Boolean(pendingAvatarDataUrl);
  if (personAvatarTrigger) {
    personAvatarTrigger.textContent = hasAvatar ? "Change photo" : "Add photo";
  }
  if (personAvatarRemove) personAvatarRemove.hidden = !hasAvatar;
  if (personAvatarHint) personAvatarHint.hidden = hasAvatar;
}

function openAddPersonModal(trigger) {
  if (personNameInput) personNameInput.value = "";
  if (personAvatarInput) personAvatarInput.value = "";
  pendingAvatarDataUrl = null;
  pendingAvatarColorIndex = getNextAvatarColorIndex();
  updateAddPersonAvatarUI();
  renderPersonSuggestions();
  if (personNameError) {
    personNameError.textContent = "";
    personNameError.hidden = true;
  }
  addPersonModal.open(trigger);
}

function restorePersonFromDirectory(dirPerson, overrideAvatar = null) {
  if (!dirPerson) return;
  const alreadyOnHome = people.some(
    (person) =>
      person.id === dirPerson.id ||
      person.name.trim().toLowerCase() === dirPerson.name.trim().toLowerCase()
  );
  if (alreadyOnHome) return;

  const finalAvatar = overrideAvatar || dirPerson.avatar || null;
  const colorIndex = getAvatarColorIndex(dirPerson);

  const restored = {
    id: dirPerson.id,
    name: dirPerson.name,
    balance: null,
    settled: false,
    avatar: finalAvatar,
    avatarColorIndex: colorIndex,
    favorite: Boolean(dirPerson.favorite),
  };

  if (overrideAvatar) {
    upsertDirectoryPerson(restored);
  }

  people.unshift(restored);
  recalculatePersonState(restored.id, restored.name);
  savePeople();
  addPersonModal.close();
  renderPeople();
}

function renderPersonSuggestions() {
  if (!personSuggestions || !personSuggestionsList) return;

  const activeIds = new Set(people.map((person) => person.id));
  const activeNames = new Set(people.map((person) => person.name.trim().toLowerCase()));
  const query = (personNameInput?.value || "").trim().toLowerCase();

  const available = directory.filter((dirPerson) => {
    if (activeIds.has(dirPerson.id)) return false;
    if (activeNames.has(dirPerson.name.trim().toLowerCase())) return false;
    if (query && !dirPerson.name.toLowerCase().includes(query)) return false;
    return true;
  });

  personSuggestionsList.innerHTML = "";
  if (available.length === 0) {
    personSuggestions.hidden = true;
    return;
  }

  available.sort((a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite)));

  available.forEach((dirPerson) => {
    const itemBtn = document.createElement("button");
    itemBtn.type = "button";
    itemBtn.className = "person-suggestion-item";
    itemBtn.title = `Add ${dirPerson.name}`;

    const avatarEl = document.createElement("div");
    avatarEl.className = "person-avatar person-avatar--md";
    renderAvatarContent(avatarEl, dirPerson);

    const nameEl = document.createElement("span");
    nameEl.className = "person-suggestion-name";
    nameEl.textContent = dirPerson.favorite ? `★ ${dirPerson.name}` : dirPerson.name;

    itemBtn.append(avatarEl, nameEl);
    itemBtn.addEventListener("click", () => {
      restorePersonFromDirectory(dirPerson, pendingAvatarDataUrl);
    });

    personSuggestionsList.appendChild(itemBtn);
  });

  personSuggestions.hidden = false;
}

personNameInput?.addEventListener("input", () => {
  if (!pendingAvatarDataUrl) {
    updateAddPersonAvatarUI();
  }
  renderPersonSuggestions();
});

personAvatarTrigger?.addEventListener("click", () => {
  personAvatarInput?.click();
});

personAvatarInput?.addEventListener("change", async () => {
  const file = personAvatarInput.files?.[0];
  if (!file) return;
  try {
    pendingAvatarDataUrl = await resizeAvatarFile(file);
    updateAddPersonAvatarUI();
  } catch {
    if (personNameError) {
      personNameError.textContent = "Please choose a valid image file.";
      personNameError.hidden = false;
    }
  }
});

personAvatarRemove?.addEventListener("click", () => {
  pendingAvatarDataUrl = null;
  if (personAvatarInput) personAvatarInput.value = "";
  updateAddPersonAvatarUI();
});

addPeopleEmptyBtn?.addEventListener("click", () => openAddPersonModal(addPeopleEmptyBtn));
addPeopleBtn?.addEventListener("click", () => openAddPersonModal(addPeopleBtn));

addPersonForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawName = personNameInput?.value.trim() || "";

  if (!rawName) {
    if (personNameError) {
      personNameError.textContent = "Please enter a name.";
      personNameError.hidden = false;
    }
    personNameInput?.focus();
    return;
  }

  const duplicate = people.some(
    (person) => person.name.toLowerCase() === rawName.toLowerCase()
  );
  if (duplicate) {
    if (personNameError) {
      personNameError.textContent = "This person is already in your list.";
      personNameError.hidden = false;
    }
    personNameInput?.focus();
    return;
  }

  const existingRegistered = directory.find(
    (entry) => entry.name.trim().toLowerCase() === rawName.toLowerCase()
  );
  if (existingRegistered) {
    restorePersonFromDirectory(existingRegistered, pendingAvatarDataUrl);
    return;
  }

  const newPerson = {
    id: createPersonId(),
    name: rawName,
    balance: null,
    settled: false,
    avatar: pendingAvatarDataUrl,
    avatarColorIndex: pendingAvatarColorIndex,
  };

  people.unshift(newPerson);
  upsertDirectoryPerson(newPerson);

  savePeople();
  addPersonModal.close();
  renderPeople();
});

function openTxModal(personId, mode, trigger) {
  const person = people.find((entry) => entry.id === personId);
  if (!person) return;

  activeTx = { personId, mode };

  const isReceive = mode === "receive";
  txModalDialog?.classList.toggle("modal-dialog--coral", !isReceive);
  if (txModalTitle) {
    txModalTitle.textContent = isReceive
      ? "Add money owed to me"
      : "Subtract money owed by me";
  }
  if (txModalSubtitle) {
    txModalSubtitle.textContent = `Person: ${person.name}`;
  }
  if (txSubmitBtn) {
    txSubmitBtn.textContent = isReceive ? "Add Amount" : "Subtract Amount";
    txSubmitBtn.classList.toggle("btn-primary--coral", !isReceive);
  }
  if (txAmountInput) txAmountInput.value = "";
  if (txNoteInput) txNoteInput.value = "";
  if (txAmountError) {
    txAmountError.textContent = "";
    txAmountError.hidden = true;
  }

  txModal.open(trigger);
}

document.querySelectorAll(".outlined-field").forEach((field) => {
  field.addEventListener("click", () => {
    field.querySelector("input")?.focus();
  });
});

function openEditHistoryModal(entryId, trigger) {
  const entry = historyEntries.find((item) => item.id === entryId);
  if (!entry || (entry.type !== "receive" && entry.type !== "give")) return;

  activeTx = {
    editEntryId: entry.id,
    mode: entry.type,
    personId: entry.personId || null,
    personName: entry.personName,
  };

  const isReceive = entry.type === "receive";
  txModalDialog?.classList.toggle("modal-dialog--coral", !isReceive);
  if (txModalTitle) {
    txModalTitle.textContent = isReceive
      ? "Edit added amount"
      : "Edit subtracted amount";
  }
  if (txModalSubtitle) {
    txModalSubtitle.textContent = `Person: ${entry.personName}`;
  }
  if (txSubmitBtn) {
    txSubmitBtn.textContent = "Save Changes";
    txSubmitBtn.classList.toggle("btn-primary--coral", !isReceive);
  }
  if (txAmountInput) txAmountInput.value = String(entry.amount);
  if (txNoteInput) txNoteInput.value = entry.note || "";
  if (txAmountError) {
    txAmountError.textContent = "";
    txAmountError.hidden = true;
  }

  txModal.open(trigger);
}

function recalculatePersonState(personId, personName = "") {
  const normalizedName = personName.trim().toLowerCase();
  const matchesPerson = (entry) =>
    personId && entry.personId
      ? entry.personId === personId
      : entry.personName.trim().toLowerCase() === normalizedName;

  const chronological = historyEntries.filter(matchesPerson).reverse();
  let runningBalance = null;
  let isSettled = false;

  chronological.forEach((entry) => {
    if (entry.type === "receive") {
      runningBalance = roundCurrency((runningBalance ?? 0) + entry.amount);
      entry.balanceAfter = runningBalance;
      isSettled = false;
    } else if (entry.type === "give") {
      runningBalance = roundCurrency((runningBalance ?? 0) - entry.amount);
      entry.balanceAfter = runningBalance;
      isSettled = false;
    } else if (entry.type === "settled") {
      entry.amount = runningBalance;
      entry.balanceAfter = null;
      runningBalance = null;
      isSettled = true;
    }
  });

  const activePerson = people.find((p) =>
    personId ? p.id === personId : p.name.trim().toLowerCase() === normalizedName
  );
  if (activePerson) {
    activePerson.balance = runningBalance;
    activePerson.settled = runningBalance === null ? isSettled : false;
  }
}

function syncAllPeopleFromHistory() {
  const seen = new Set();
  people.forEach((person) => {
    seen.add(person.id);
    recalculatePersonState(person.id, person.name);
  });
  historyEntries.forEach((entry) => {
    const key = entry.personId || entry.personName.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      recalculatePersonState(entry.personId, entry.personName);
    }
  });
  saveHistory();
  savePeople();
}

function refreshAfterHistoryChange() {
  saveHistory();
  savePeople();
  renderCurrentView();
  if (personHistoryBackdrop && !personHistoryBackdrop.hidden && activeHistoryPersonId) {
    const activePerson = people.find((entry) => entry.id === activeHistoryPersonId);
    if (activePerson) {
      renderPersonHistoryModal(activePerson);
    }
  }
}

function deleteHistoryEntry(entryId) {
  const target = historyEntries.find((item) => item.id === entryId);
  if (!target) return;

  historyEntries = historyEntries.filter((item) => item.id !== entryId);
  recalculatePersonState(target.personId, target.personName);
  refreshAfterHistoryChange();
}

function requestDeleteHistoryEntry(entryId, trigger) {
  const entry = historyEntries.find((item) => item.id === entryId);
  if (!entry) return;

  const noteSuffix =
    typeof entry.note === "string" && entry.note.trim() ? ` ("${entry.note.trim()}")` : "";
  let summary;
  if (entry.type === "receive") {
    summary = `${entry.personName}'s ${formatMoney(entry.amount)} entry${noteSuffix}`;
  } else if (entry.type === "give") {
    summary = `${entry.personName}'s ${formatMoney(-entry.amount)} entry${noteSuffix}`;
  } else {
    const cleared = typeof entry.amount === "number" ? ` (${formatMoney(entry.amount)})` : "";
    summary = `${entry.personName}'s Settled entry${cleared}`;
  }

  openConfirmModal({
    title: "Delete history entry?",
    message: `Are you sure you want to delete ${summary}? Their balance will be recalculated.`,
    confirmLabel: "Delete",
    onConfirm: () => deleteHistoryEntry(entryId),
    trigger,
  });
}

txForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!activeTx) return;

  const amount = Number.parseFloat(txAmountInput?.value || "");
  if (!Number.isFinite(amount) || amount <= 0) {
    if (txAmountError) {
      txAmountError.textContent = "Please enter an amount greater than 0.";
      txAmountError.hidden = false;
    }
    txAmountInput?.focus();
    return;
  }

  const note = txNoteInput?.value.trim() || "";

  if (activeTx.editEntryId) {
    const entry = historyEntries.find((item) => item.id === activeTx.editEntryId);
    if (!entry) return;
    entry.amount = roundCurrency(amount);
    entry.note = note;
    recalculatePersonState(entry.personId, entry.personName);
    activeTx = null;
    txModal.close();
    refreshAfterHistoryChange();
    return;
  }

  const person = people.find((entry) => entry.id === activeTx.personId);
  if (!person) return;

  addHistoryEntry({
    personId: person.id,
    personName: person.name,
    type: activeTx.mode,
    amount: roundCurrency(amount),
    note,
  });

  recalculatePersonState(person.id, person.name);
  activeTx = null;
  txModal.close();
  refreshAfterHistoryChange();
});

function settlePerson(personId) {
  const person = people.find((entry) => entry.id === personId);
  if (!person) return;

  addHistoryEntry({
    personId: person.id,
    personName: person.name,
    type: "settled",
    amount: null,
  });

  recalculatePersonState(person.id, person.name);
  refreshAfterHistoryChange();
}

function removePerson(personId) {
  people = people.filter((entry) => entry.id !== personId);
  savePeople();
  renderPeople();
}

function requestRemovePerson(personId, trigger) {
  const person = people.find((entry) => entry.id === personId);
  if (!person) return;

  if (typeof person.balance === "number") {
    const balanceNote =
      person.balance === 0
        ? `${person.name} has active unsettled entries (net ₹0)`
        : `${person.name} has an active balance of ${formatMoney(person.balance)}`;
    openConfirmModal({
      title: `Remove ${person.name}?`,
      message: `${balanceNote}. Are you sure you want to remove them from Home? Their transaction history will still be saved.`,
      confirmLabel: "Remove",
      onConfirm: () => removePerson(personId),
      trigger,
    });
    return;
  }

  removePerson(personId);
}

function createActionButton({ label, iconSvg, modifierClass, title, ariaLabel, onClick }) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `action-btn ${modifierClass}`;
  if (iconSvg) {
    btn.innerHTML = iconSvg;
  } else {
    btn.textContent = label;
  }
  if (title) btn.title = title;
  if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);
  btn.addEventListener("click", (event) => onClick(event.currentTarget));
  return btn;
}

function createPersonCard(person) {
  const card = document.createElement("article");
  card.className = "person-card";

  const top = document.createElement("div");
  top.className = "person-card-top";

  const identity = document.createElement("div");
  identity.className = "person-identity";

  const accent = document.createElement("span");
  accent.className = "person-accent";
  accent.setAttribute("aria-hidden", "true");
  if (person.balance !== null) {
    if (person.balance > 0) accent.classList.add("person-accent--receive");
    else if (person.balance < 0) accent.classList.add("person-accent--give");
  }

  const avatarEl = document.createElement("div");
  avatarEl.className = "person-avatar";
  renderAvatarContent(avatarEl, person);

  const meta = document.createElement("div");
  meta.className = "person-meta";

  const nameEl = document.createElement("h3");
  nameEl.className = "person-name";

  const nameBtn = document.createElement("button");
  nameBtn.type = "button";
  nameBtn.className = "person-name-btn";
  nameBtn.textContent = person.name;
  nameBtn.title = `View ${person.name}'s history`;
  nameBtn.addEventListener("click", (event) =>
    openPersonHistoryModal(person.id, event.currentTarget)
  );
  nameEl.appendChild(nameBtn);

  if (person.favorite) {
    const starBadge = document.createElement("span");
    starBadge.className = "person-favorite-badge";
    starBadge.title = "Favorite";
    starBadge.setAttribute("aria-label", "Favorite");
    starBadge.innerHTML =
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.5L14.65 8.87L20.58 9.73L16.29 13.91L17.3 19.82L12 17.03L6.7 19.82L7.71 13.91L3.42 9.73L9.35 8.87L12 3.5Z"/></svg>';
    nameEl.appendChild(starBadge);
  }

  const statusEl = document.createElement("span");
  statusEl.className = "person-status";

  if (person.balance === null) {
    statusEl.textContent = person.settled ? "Settled" : "No entries yet";
  } else if (person.balance > 0) {
    statusEl.textContent = "Owed to you";
    statusEl.classList.add("person-status--receive");
  } else if (person.balance < 0) {
    statusEl.textContent = "Owed by you";
    statusEl.classList.add("person-status--give");
  } else {
    statusEl.textContent = "Balanced";
  }

  meta.append(nameEl, statusEl);
  identity.append(accent, avatarEl, meta);

  const balanceEl = document.createElement("div");
  balanceEl.className = "person-balance";
  if (person.balance === null) {
    balanceEl.textContent = "—";
  } else {
    balanceEl.textContent = formatMoney(person.balance);
    if (person.balance > 0) {
      balanceEl.classList.add("person-balance--receive");
    } else if (person.balance < 0) {
      balanceEl.classList.add("person-balance--give");
    } else {
      balanceEl.classList.add("person-balance--zero");
    }
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "person-remove";
  removeBtn.setAttribute("aria-label", `Remove ${person.name}`);
  removeBtn.title = `Remove ${person.name}`;
  removeBtn.innerHTML =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  removeBtn.addEventListener("click", (event) =>
    requestRemovePerson(person.id, event.currentTarget)
  );

  const right = document.createElement("div");
  right.className = "person-right";
  right.append(balanceEl, removeBtn);

  top.append(identity, right);

  const actions = document.createElement("div");
  actions.className = "person-actions";

  const addBtn = createActionButton({
    iconSvg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
    modifierClass: "action-btn--receive",
    title: "Add money owed to me",
    ariaLabel: `Add money owed to me for ${person.name}`,
    onClick: (target) => openTxModal(person.id, "receive", target),
  });

  const subBtn = createActionButton({
    iconSvg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
    modifierClass: "action-btn--give",
    title: "Subtract money owed by me",
    ariaLabel: `Subtract money owed by me for ${person.name}`,
    onClick: (target) => openTxModal(person.id, "give", target),
  });

  if (person.balance !== null) {
    actions.classList.add("person-actions--with-settled");
    const settledBtn = createActionButton({
      label: "Settled",
      modifierClass: "action-btn--settled",
      title: "Mark all owing as settled",
      onClick: () => settlePerson(person.id),
    });
    actions.append(addBtn, settledBtn, subBtn);
  } else {
    actions.append(addBtn, subBtn);
  }

  card.append(top, actions);
  return card;
}

function renderSummary() {
  if (!totalReceiveEl || !totalGiveEl || !overallNetEl) return;

  let totalReceive = 0;
  let totalGive = 0;

  people.forEach((person) => {
    if (typeof person.balance !== "number") return;
    if (person.balance > 0) {
      totalReceive += person.balance;
    } else if (person.balance < 0) {
      totalGive += Math.abs(person.balance);
    }
  });

  totalReceive = roundCurrency(totalReceive);
  totalGive = roundCurrency(totalGive);
  const overallNet = roundCurrency(totalReceive - totalGive);

  totalReceiveEl.textContent = formatMoney(totalReceive, { signed: false });
  totalGiveEl.textContent = formatMoney(totalGive, { signed: false });
  overallNetEl.textContent = formatMoney(overallNet);

  overallNetEl.classList.remove("summary-value--receive", "summary-value--give");
  if (overallNet > 0) {
    overallNetEl.classList.add("summary-value--receive");
  } else if (overallNet < 0) {
    overallNetEl.classList.add("summary-value--give");
  }
}

function renderPeople() {
  if (!emptyState || !peopleWorkspace || !peopleGrid || !peopleCount || !searchEmpty) {
    return;
  }

  const hasPeople = people.length > 0;
  emptyState.hidden = hasPeople;
  peopleWorkspace.hidden = !hasPeople;

  if (!hasPeople) {
    peopleGrid.innerHTML = "";
    searchEmpty.hidden = true;
    return;
  }

  renderSummary();
  peopleCount.textContent = String(people.length);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = normalizedQuery
    ? people.filter((person) => person.name.toLowerCase().includes(normalizedQuery))
    : people;
  const ordered = [...filtered].sort(
    (a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite))
  );

  peopleGrid.innerHTML = "";
  ordered.forEach((person) => {
    peopleGrid.appendChild(createPersonCard(person));
  });

  searchEmpty.hidden = ordered.length > 0;
}

function formatTimestamp(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function findPersonForHistoryEntry(entry) {
  const normalizedName = String(entry?.personName || "")
    .trim()
    .toLowerCase();
  const matches = (person) =>
    entry?.personId && person?.id
      ? person.id === entry.personId
      : String(person?.name || "")
          .trim()
          .toLowerCase() === normalizedName;

  return people.find(matches) || directory.find(matches) || null;
}

function attachRowSwipe(row, contentEl, swipeActionsEl, maxReveal) {
  const buttons = Array.from(swipeActionsEl.querySelectorAll("button"));
  const state = {
    isOpen: false,
    setOpen(open) {
      state.isOpen = open;
      row.classList.toggle("is-open", open);
      row.classList.remove("is-swiping");
      contentEl.style.transform = open ? `translateX(-${maxReveal}px)` : "";
      swipeActionsEl.setAttribute("aria-hidden", String(!open));
      buttons.forEach((btn) => {
        btn.tabIndex = open ? 0 : -1;
      });
      if (open) {
        activeSwipeState = state;
      } else if (activeSwipeState === state) {
        activeSwipeState = null;
      }
    },
  };

  let startX = 0;
  let startY = 0;
  let baseOffset = 0;
  let currentX = 0;
  let tracking = false;
  let horizontalLocked = false;
  let suppressNextClick = false;

  contentEl.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button")) return;

    if (activeSwipeState && activeSwipeState !== state) {
      closeActiveSwipe();
    }

    startX = event.clientX;
    startY = event.clientY;
    baseOffset = state.isOpen ? -maxReveal : 0;
    currentX = baseOffset;
    tracking = true;
    horizontalLocked = false;
  });

  contentEl.addEventListener("pointermove", (event) => {
    if (!tracking) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;

    if (!horizontalLocked) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        tracking = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        horizontalLocked = true;
        row.classList.add("is-dragging", "is-swiping");
        try {
          contentEl.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      }
    }

    if (!horizontalLocked) return;
    currentX = Math.max(-maxReveal, Math.min(0, baseOffset + dx));
    contentEl.style.transform = `translateX(${currentX}px)`;
  });

  const endSwipe = (event) => {
    if (!tracking) return;
    tracking = false;
    if (!horizontalLocked) return;

    row.classList.remove("is-dragging");
    try {
      contentEl.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }

    const dx = event.clientX - startX;
    const shouldOpen = state.isOpen
      ? currentX < -maxReveal * 0.65
      : currentX < -maxReveal * 0.42 || dx < -35;
    suppressNextClick = true;
    window.setTimeout(() => {
      suppressNextClick = false;
    }, 100);
    state.setOpen(shouldOpen);
  };

  contentEl.addEventListener("pointerup", endSwipe);
  contentEl.addEventListener("pointercancel", endSwipe);

  contentEl.addEventListener("click", (event) => {
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    if (state.isOpen && !event.target.closest("button")) {
      state.setOpen(false);
    }
  });

  state.setOpen(false);
}

function createHistoryRow(entry, { showPersonName = true } = {}) {
  const row = document.createElement("article");
  row.className = "history-item";

  const swipeActions = document.createElement("div");
  swipeActions.className = "history-swipe-actions";
  swipeActions.setAttribute("aria-hidden", "true");

  const canEdit = entry.type === "receive" || entry.type === "give";
  if (canEdit) {
    const swipeEditBtn = document.createElement("button");
    swipeEditBtn.type = "button";
    swipeEditBtn.className = "swipe-action-btn swipe-action-btn--edit";
    swipeEditBtn.tabIndex = -1;
    swipeEditBtn.innerHTML =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20H21M16.5 3.5A2.12 2.12 0 0 1 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Edit</span>';
    swipeEditBtn.addEventListener("click", (event) => {
      closeActiveSwipe();
      openEditHistoryModal(entry.id, event.currentTarget);
    });
    swipeActions.appendChild(swipeEditBtn);
  }

  const swipeDeleteBtn = document.createElement("button");
  swipeDeleteBtn.type = "button";
  swipeDeleteBtn.className = "swipe-action-btn swipe-action-btn--delete";
  swipeDeleteBtn.tabIndex = -1;
  swipeDeleteBtn.innerHTML =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6H21M8 6V4C8 3.45 8.45 3 9 3H15C15.55 3 16 3.45 16 4V6M19 6L18.1 19.1C18.04 20.17 17.15 21 16.08 21H7.92C6.85 21 5.96 20.17 5.9 19.1L5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Delete</span>';
  swipeDeleteBtn.addEventListener("click", (event) => {
    closeActiveSwipe();
    requestDeleteHistoryEntry(entry.id, event.currentTarget);
  });
  swipeActions.appendChild(swipeDeleteBtn);

  const rowContent = document.createElement("div");
  rowContent.className = "history-row-content";

  const identity = document.createElement("div");
  identity.className = "person-identity";

  if (showPersonName) {
    const avatarEl = document.createElement("div");
    avatarEl.className = "person-avatar";
    const personRecord = findPersonForHistoryEntry(entry);
    renderAvatarContent(
      avatarEl,
      personRecord || { id: entry.personId, name: entry.personName }
    );
    identity.appendChild(avatarEl);
  }

  const meta = document.createElement("div");
  meta.className = "person-meta";

  if (showPersonName) {
    const titleEl = document.createElement("h3");
    titleEl.className = "person-name";
    titleEl.textContent = entry.personName;
    meta.append(titleEl);
  } else if (entry.type === "settled") {
    const titleEl = document.createElement("p");
    titleEl.className = "history-type-title";
    titleEl.textContent = "Settled";
    meta.append(titleEl);
  }

  const trimmedNote = typeof entry.note === "string" ? entry.note.trim() : "";
  if (trimmedNote) {
    const noteEl = document.createElement("p");
    noteEl.className = showPersonName ? "history-note" : "history-note history-note--primary";
    noteEl.textContent = trimmedNote;
    meta.append(noteEl);
  }

  const statusEl = document.createElement("div");
  statusEl.className = "person-status history-meta-row";
  const timeText = formatTimestamp(entry.timestamp);
  const metaParts = [];

  if (entry.type === "receive" || entry.type === "give") {
    if (timeText) metaParts.push(timeText);
    if (typeof entry.balanceAfter === "number") {
      metaParts.push(`Bal: ${formatMoney(entry.balanceAfter)}`);
    }
  } else {
    if (showPersonName) metaParts.push("Settled");
    if (typeof entry.amount === "number") {
      metaParts.push(`Cleared ${formatMoney(entry.amount)}`);
    }
    if (timeText) metaParts.push(timeText);
  }

  metaParts.forEach((part) => {
    const partEl = document.createElement("span");
    partEl.className = "history-meta-part";
    partEl.textContent = part;
    statusEl.appendChild(partEl);
  });

  meta.append(statusEl);
  identity.appendChild(meta);

  const amountEl = document.createElement("div");
  amountEl.className = "history-amount";
  if (entry.type === "receive") {
    amountEl.textContent = formatMoney(entry.amount);
    amountEl.classList.add("history-amount--receive");
  } else if (entry.type === "give") {
    amountEl.textContent = formatMoney(-entry.amount);
    amountEl.classList.add("history-amount--give");
  } else {
    amountEl.textContent = "Settled";
    amountEl.classList.add("history-amount--settled");
  }

  const right = document.createElement("div");
  right.className = "history-right";
  right.appendChild(amountEl);

  const moreBtn = document.createElement("button");
  moreBtn.type = "button";
  moreBtn.className = "history-more-btn";
  moreBtn.setAttribute("aria-label", `Options for ${entry.personName} entry`);
  moreBtn.title = "More options";
  moreBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5.5" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="12" cy="18.5" r="1.75"/></svg>';
  moreBtn.addEventListener("click", (event) =>
    openRowActionSheet(entry, event.currentTarget)
  );
  right.appendChild(moreBtn);

  rowContent.append(identity, right);
  row.append(swipeActions, rowContent);

  const maxReveal = canEdit ? 144 : 72;
  attachRowSwipe(row, rowContent, swipeActions, maxReveal);

  return row;
}

function getPersonHistoryEntries(person) {
  const normalizedName = person.name.trim().toLowerCase();
  return historyEntries.filter((entry) => {
    if (entry.personId) return entry.personId === person.id;
    return entry.personName.trim().toLowerCase() === normalizedName;
  });
}

function formatPersonSummarySubtitle(person) {
  if (person.balance === null) {
    return person.settled ? "Settled" : "No entries yet";
  }
  if (person.balance > 0) return `Owed to you · ${formatMoney(person.balance)}`;
  if (person.balance < 0) return `Owed by you · ${formatMoney(person.balance)}`;
  return "Balanced · ₹0";
}

function renderPersonHistoryModal(person) {
  if (!personHistoryTitle || !personHistoryList || !personHistoryEmpty) return;

  renderAvatarContent(personHistoryAvatar, person);
  personHistoryTitle.textContent = person.name;
  if (personHistorySubtitle) {
    personHistorySubtitle.textContent = formatPersonSummarySubtitle(person);
  }

  const isFavorite = Boolean(person.favorite);
  if (personHistoryFavorite) {
    personHistoryFavorite.classList.toggle("is-favorite", isFavorite);
    personHistoryFavorite.setAttribute("aria-pressed", String(isFavorite));
    const label = isFavorite
      ? `Remove ${person.name} from favorites`
      : `Mark ${person.name} as favorite`;
    personHistoryFavorite.setAttribute("aria-label", label);
    personHistoryFavorite.title = isFavorite ? "Remove from favorites" : "Mark as favorite";
  }

  const hasAvatar = Boolean(person.avatar);
  if (personHistoryPhotoBtn) {
    personHistoryPhotoBtn.textContent = hasAvatar ? "Change photo" : "Add photo";
  }
  if (personHistoryPhotoRemove) {
    personHistoryPhotoRemove.hidden = !hasAvatar;
  }

  const entries = getPersonHistoryEntries(person);
  personHistoryList.innerHTML = "";
  entries.forEach((entry) => {
    personHistoryList.appendChild(createHistoryRow(entry, { showPersonName: false }));
  });

  if (entries.length === 0) {
    personHistoryEmpty.textContent = `No transactions with ${person.name} yet.`;
    personHistoryEmpty.hidden = false;
  } else {
    personHistoryEmpty.hidden = true;
  }
}

function openPersonHistoryModal(personId, trigger) {
  const person = people.find((entry) => entry.id === personId);
  if (!person) return;
  activeHistoryPersonId = personId;
  if (personHistoryAvatarInput) personHistoryAvatarInput.value = "";
  renderPersonHistoryModal(person);
  personHistoryModal.open(trigger);
}

personHistoryPhotoBtn?.addEventListener("click", () => {
  personHistoryAvatarInput?.click();
});

personHistoryFavorite?.addEventListener("click", () => {
  const person = people.find((entry) => entry.id === activeHistoryPersonId);
  if (!person) return;
  person.favorite = !person.favorite;
  savePeople();
  upsertDirectoryPerson(person);
  renderPersonHistoryModal(person);
  renderPeople();
});

personHistoryAvatarInput?.addEventListener("change", async () => {
  const person = people.find((entry) => entry.id === activeHistoryPersonId);
  const file = personHistoryAvatarInput.files?.[0];
  if (!person || !file) return;
  try {
    person.avatar = await resizeAvatarFile(file);
    savePeople();
    upsertDirectoryPerson(person);
    renderPersonHistoryModal(person);
    renderPeople();
  } catch {
    // Ignore invalid image files cleanly
  }
});

personHistoryPhotoRemove?.addEventListener("click", () => {
  const person = people.find((entry) => entry.id === activeHistoryPersonId);
  if (!person) return;
  person.avatar = null;
  if (personHistoryAvatarInput) personHistoryAvatarInput.value = "";
  savePeople();
  upsertDirectoryPerson(person);
  renderPersonHistoryModal(person);
  renderPeople();
});

function renderHistory() {
  if (!historyView || !historyList || !historyCount || !historyEmpty || !clearHistoryBtn) {
    return;
  }

  historyCount.textContent = String(historyEntries.length);
  clearHistoryBtn.hidden = historyEntries.length === 0;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = normalizedQuery
    ? historyEntries.filter((entry) =>
        entry.personName.toLowerCase().includes(normalizedQuery)
      )
    : historyEntries;

  historyList.innerHTML = "";
  filtered.forEach((entry) => {
    historyList.appendChild(createHistoryRow(entry));
  });

  if (historyEntries.length === 0) {
    historyEmpty.textContent = "No transaction history yet.";
    historyEmpty.hidden = false;
  } else if (filtered.length === 0) {
    historyEmpty.textContent = "No matching history found.";
    historyEmpty.hidden = false;
  } else {
    historyEmpty.hidden = true;
  }
}

function renderCurrentView() {
  const isHistory = activeView === "history";
  if (historyView) historyView.hidden = !isHistory;

  if (isHistory) {
    if (emptyState) emptyState.hidden = true;
    if (peopleWorkspace) peopleWorkspace.hidden = true;
    renderHistory();
  } else {
    renderPeople();
  }
}

function setActiveView(view) {
  activeView = view;
  const isHistory = view === "history";

  navHome?.classList.toggle("is-active", !isHistory);
  navHistory?.classList.toggle("is-active", isHistory);

  if (isHistory) {
    navHome?.removeAttribute("aria-current");
    navHistory?.setAttribute("aria-current", "page");
  } else {
    navHistory?.removeAttribute("aria-current");
    navHome?.setAttribute("aria-current", "page");
  }

  renderCurrentView();
}

navHome?.addEventListener("click", (event) => {
  event.preventDefault();
  setActiveView("home");
});

navHistory?.addEventListener("click", (event) => {
  event.preventDefault();
  setActiveView("history");
});

brandLink?.addEventListener("click", (event) => {
  event.preventDefault();
  setActiveView("home");
});

clearHistoryBtn?.addEventListener("click", (event) => {
  if (historyEntries.length === 0) return;
  const count = historyEntries.length;
  openConfirmModal({
    title: "Clear all history?",
    message: `This will permanently delete all ${count} transaction ${count === 1 ? "entry" : "entries"} from History and reset all current Home balances.`,
    confirmLabel: "Clear History",
    onConfirm: () => {
      historyEntries = [];
      syncAllPeopleFromHistory();
      refreshAfterHistoryChange();
    },
    trigger: event.currentTarget,
  });
});

personSearchInput?.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderCurrentView();
});

syncDirectoryAndIds();
syncAllPeopleFromHistory();
renderCurrentView();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
