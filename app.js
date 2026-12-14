const STORAGE_KEY_PEOPLE = "settlr-people";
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
const personNameInput = document.querySelector("#person-name-input");
const personNameError = document.querySelector("#person-name-error");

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

let people = loadPeople();
let historyEntries = loadHistory();
let activeView = "home";
let searchQuery = "";
let activeTx = null;
const modalRegistry = [];

function loadPeople() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PEOPLE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        (item.balance === null || typeof item.balance === "number")
    );
  } catch {
    return [];
  }
}

function savePeople() {
  localStorage.setItem(STORAGE_KEY_PEOPLE, JSON.stringify(people));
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

function addHistoryEntry({ personName, type, amount, balanceAfter = null, note = "" }) {
  historyEntries.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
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

  const open = (trigger = null) => {
    lastTrigger = trigger || document.activeElement;
    setNavOpen(false);
    backdrop.hidden = false;
    focusOnOpen?.()?.focus();
  };

  const close = () => {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    const target = returnFocusTo?.() || lastTrigger;
    if (target && typeof target.focus === "function" && document.contains(target)) {
      target.focus();
    }
  };

  closeButtons.forEach((btn) => {
    btn?.addEventListener("click", close);
  });

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      close();
    }
  });

  modalRegistry.push({ backdrop, close });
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

settingsTrigger?.addEventListener("click", () => {
  settingsModal.open(settingsTrigger);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const openModal = modalRegistry.find((entry) => !entry.backdrop.hidden);
  if (openModal) {
    openModal.close();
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

function openAddPersonModal(trigger) {
  if (personNameInput) personNameInput.value = "";
  if (personNameError) {
    personNameError.textContent = "";
    personNameError.hidden = true;
  }
  addPersonModal.open(trigger);
}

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

  people.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: rawName,
    balance: null,
    settled: false,
  });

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

  const person = people.find((entry) => entry.id === activeTx.personId);
  if (!person) return;

  const current = person.balance ?? 0;
  person.balance = roundCurrency(
    activeTx.mode === "receive" ? current + amount : current - amount
  );
  person.settled = false;

  const note = txNoteInput?.value.trim() || "";

  addHistoryEntry({
    personName: person.name,
    type: activeTx.mode,
    amount: roundCurrency(amount),
    balanceAfter: person.balance,
    note,
  });

  savePeople();
  activeTx = null;
  txModal.close();
  renderCurrentView();
});

function settlePerson(personId) {
  const person = people.find((entry) => entry.id === personId);
  if (!person) return;

  addHistoryEntry({
    personName: person.name,
    type: "settled",
    amount: person.balance,
  });

  person.balance = null;
  person.settled = true;
  savePeople();
  renderCurrentView();
}

function removePerson(personId) {
  people = people.filter((entry) => entry.id !== personId);
  savePeople();
  renderPeople();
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

  const meta = document.createElement("div");
  meta.className = "person-meta";

  const nameEl = document.createElement("h3");
  nameEl.className = "person-name";
  nameEl.textContent = person.name;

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
  identity.append(accent, meta);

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
  removeBtn.addEventListener("click", () => removePerson(person.id));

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

  peopleGrid.innerHTML = "";
  filtered.forEach((person) => {
    peopleGrid.appendChild(createPersonCard(person));
  });

  searchEmpty.hidden = filtered.length > 0;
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

function createHistoryRow(entry) {
  const row = document.createElement("article");
  row.className = "history-item";

  const identity = document.createElement("div");
  identity.className = "person-identity";

  const accent = document.createElement("span");
  accent.className = "person-accent";
  accent.setAttribute("aria-hidden", "true");
  if (entry.type === "receive") accent.classList.add("person-accent--receive");
  else if (entry.type === "give") accent.classList.add("person-accent--give");

  const meta = document.createElement("div");
  meta.className = "person-meta";

  const nameEl = document.createElement("h3");
  nameEl.className = "person-name";
  nameEl.textContent = entry.personName;

  const statusEl = document.createElement("span");
  statusEl.className = "person-status";
  const timeText = formatTimestamp(entry.timestamp);
  if (entry.type === "receive") {
    const balText =
      typeof entry.balanceAfter === "number"
        ? ` · Bal: ${formatMoney(entry.balanceAfter)}`
        : "";
    statusEl.textContent = `+ Added · ${timeText}${balText}`;
    statusEl.classList.add("person-status--receive");
  } else if (entry.type === "give") {
    const balText =
      typeof entry.balanceAfter === "number"
        ? ` · Bal: ${formatMoney(entry.balanceAfter)}`
        : "";
    statusEl.textContent = `− Subtracted · ${timeText}${balText}`;
    statusEl.classList.add("person-status--give");
  } else {
    const cleared =
      typeof entry.amount === "number" ? ` · Cleared ${formatMoney(entry.amount)}` : "";
    statusEl.textContent = `Settled${cleared} · ${timeText}`;
  }

  meta.append(nameEl);

  const trimmedNote = typeof entry.note === "string" ? entry.note.trim() : "";
  if (trimmedNote) {
    const noteEl = document.createElement("p");
    noteEl.className = "history-note";
    noteEl.textContent = trimmedNote;
    meta.append(noteEl);
  }

  meta.append(statusEl);
  identity.append(accent, meta);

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

  row.append(identity, amountEl);
  return row;
}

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

clearHistoryBtn?.addEventListener("click", () => {
  historyEntries = [];
  saveHistory();
  renderHistory();
});

personSearchInput?.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderCurrentView();
});

renderCurrentView();
