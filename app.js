import {
  watchAuth,
  normalizeUsername,
  isValidUsername,
  normalizePhone,
  isValidPhone,
  checkPhoneAvailable,
  checkUsernameAvailable,
  lookupUserByIdentifier,
  signUpAccount,
  loginWithIdentifier,
  logoutAccount,
  fetchUserProfile,
  updateOwnProfile,
  updateOwnUsername,
  updateOwnPhone,
  syncUserEmailDocs,
  changeAccountEmail,
  verifyCurrentPassword,
  changeAccountPassword,
  subscribeUserFriends,
  subscribePrivateEntries,
  subscribeUserLinks,
  subscribeLinkTransactions,
  saveUserFriend,
  updateUserFriendFields,
  removeUserFriendDoc,
  createOrEnsureLink,
  acceptLink,
  migratePrivateEntriesToLink,
  deleteLinkDoc,
  savePrivateEntry,
  importLocalLedgerToCloud,
  updatePrivateEntryDoc,
  deletePrivateEntryDoc,
  clearAllPrivateEntries,
  saveLinkTransaction,
  updateLinkTransactionDoc,
  deleteLinkTransactionDoc,
  clearLinkTransactions,
  subscribeUserNotifications,
  createUserNotification,
  markNotificationRead,
  markAllNotificationsRead,
  clearUserNotifications,
  FIREBASE_INFO,
  DEFAULT_APP_CONFIG,
  subscribeUserProfile,
  subscribeAdminRecord,
  subscribeAppConfig,
  saveAppConfig,
  fetchAdminInsiderSnapshot,
  adminCleanupUserDocs,
  adminDeleteUserFriend,
  adminDeleteUserPrivateEntry,
  adminUpdateLinkStatus,
  adminDeleteLinkAndTransactions,
} from "./firebase-service.js?v=1.34";

const APP_VERSION_CODE = 134;
const APK_VERSION_ENDPOINTS = [
  "https://getsettlr.web.app/apk-version.json",
  "https://raw.githubusercontent.com/Harry7507/Settlr/main/apk-version.json",
];
const DEFAULT_APK_DOWNLOAD_URL =
  "https://raw.githubusercontent.com/Harry7507/Settlr/main/downloads/settlr.apk";

const STORAGE_KEY_PEOPLE = "settlr-people";
const STORAGE_KEY_DIRECTORY = "settlr-directory";
const STORAGE_KEY_HISTORY = "settlr-history";
const STORAGE_KEY_THEME = "settlr-theme";
const STORAGE_KEY_THEME_MODE = "settlr-theme-mode";
const STORAGE_KEY_OLED = "settlr-oled";
const STORAGE_KEY_DENSITY = "settlr-density";
const STORAGE_KEY_PRIVACY = "settlr-privacy";
const STORAGE_KEY_OS_NOTIFS = "settlr-os-notifs";
const STORAGE_KEY_NOTIF_SEEN_PREFIX = "settlr-notif-seen-";
const STORAGE_KEY_NOTIF_READ_PREFIX = "settlr-notif-read-";
const STORAGE_KEY_QUICK_AMOUNTS = "settlr-quick-amounts";
const STORAGE_KEY_QUICK_NOTES = "settlr-quick-notes";
const STORAGE_KEY_IMPORT_DISMISSED = "settlr-import-dismissed-uid";
const STORAGE_KEY_AUTH_CACHE = "settlr-auth-cache";

const themeColorMeta = document.querySelector("#theme-color-meta");
const brandLink = document.querySelector(".brand");
const navHome = document.querySelector("#nav-home");
const navFriends = document.querySelector("#nav-friends");
const navFriendsBadge = document.querySelector("#nav-friends-badge");
const navHistory = document.querySelector("#nav-history");
const navProfile = document.querySelector("#nav-profile");
const navProfileLogo = document.querySelector("#nav-profile-logo");

const mobileBottomNav = document.querySelector("#mobile-bottom-nav");
const mobileNavPill = document.querySelector("#mobile-nav-pill");
const mobileNavHome = document.querySelector("#mobile-nav-home");
const mobileNavFriends = document.querySelector("#mobile-nav-friends");
const mobileFriendsBadge = document.querySelector("#mobile-friends-badge");
const mobileNavHistory = document.querySelector("#mobile-nav-history");
const mobileNavProfile = document.querySelector("#mobile-nav-profile");
const mobileProfileLogo = document.querySelector("#mobile-profile-logo");

const profileView = document.querySelector("#profile-view");
const profileViewAdminBadge = document.querySelector("#profile-view-admin-badge");
const profileGuestState = document.querySelector("#profile-guest-state");
const profileGuestLoginBtn = document.querySelector("#profile-guest-login-btn");
const profileGuestSignupBtn = document.querySelector("#profile-guest-signup-btn");
const profileSignedState = document.querySelector("#profile-signed-state");
const profilePageAvatar = document.querySelector("#profile-page-avatar");
const profilePageDisplayName = document.querySelector("#profile-page-display-name");
const profilePageHandle = document.querySelector("#profile-page-handle");
const profileDetailsForm = document.querySelector("#profile-details-form");
const profileNameInput = document.querySelector("#profile-name-input");
const profileUsernameInput = document.querySelector("#profile-username-input");
const profileUsernameHint = document.querySelector("#profile-username-hint");
const profilePhoneInput = document.querySelector("#profile-phone-input");
const profilePhoneHint = document.querySelector("#profile-phone-hint");
const profileDetailsError = document.querySelector("#profile-details-error");
const profileDetailsStatus = document.querySelector("#profile-details-status");
const profileDetailsSave = document.querySelector("#profile-details-save");
const profileEmailToggleBtn = document.querySelector("#profile-email-toggle-btn");
const profileEmailPanel = document.querySelector("#profile-email-panel");
const profileNewEmail = document.querySelector("#profile-new-email");
const profileEmailPassword = document.querySelector("#profile-email-password");
const profileEmailError = document.querySelector("#profile-email-error");
const profileEmailSaveBtn = document.querySelector("#profile-email-save-btn");
const profileEmailCancelBtn = document.querySelector("#profile-email-cancel-btn");
const profileEmailStatus = document.querySelector("#profile-email-status");
const profilePwToggleBtn = document.querySelector("#profile-pw-toggle-btn");
const profilePwPanel = document.querySelector("#profile-pw-panel");
const profilePwVerifyStep = document.querySelector("#profile-pw-verify-step");
const profileCurrentPassword = document.querySelector("#profile-current-password");
const profilePwVerifyError = document.querySelector("#profile-pw-verify-error");
const profilePwVerifyBtn = document.querySelector("#profile-pw-verify-btn");
const profilePwCancelBtn = document.querySelector("#profile-pw-cancel-btn");
const profilePwUpdateStep = document.querySelector("#profile-pw-update-step");
const profileNewPassword = document.querySelector("#profile-new-password");
const profileConfirmPassword = document.querySelector("#profile-confirm-password");
const profilePwError = document.querySelector("#profile-pw-error");
const profilePwSaveBtn = document.querySelector("#profile-pw-save-btn");
const profilePwCancel2Btn = document.querySelector("#profile-pw-cancel2-btn");
const profilePwStatus = document.querySelector("#profile-pw-status");
const profileSessionSection = document.querySelector("#profile-session-section");
const profileLogoutBtn = document.querySelector("#profile-logout-btn");
const pageThemeModeGroup = document.querySelector("#page-theme-mode-group");
const pageOledToggle = document.querySelector("#page-oled-toggle");
const pageDensityGroup = document.querySelector("#page-density-group");
const pagePrivacyToggle = document.querySelector("#page-privacy-toggle");
const pageNotificationsToggle = document.querySelector("#page-notifications-toggle");
const pageNotificationsStatus = document.querySelector("#page-notifications-status");
const pageGetApkSection = document.querySelector("#page-get-apk-section");
const profileGetApkBtn = document.querySelector("#profile-get-apk-btn");
const profileImportLocalSection = document.querySelector("#profile-import-local-section");
const profileImportLocalSummary = document.querySelector("#profile-import-local-summary");
const profileImportLocalBtn = document.querySelector("#profile-import-local-btn");
const pageSettingsAdminSection = document.querySelector("#page-settings-admin-section");

const notifTrigger = document.querySelector("#notif-trigger");
const notifBadge = document.querySelector("#notif-badge");
const accountTrigger = document.querySelector("#account-trigger");
const accountPillAvatar = document.querySelector("#account-pill-avatar");
const accountPillLabel = document.querySelector("#account-pill-label");
const accountAdminBadge = document.querySelector("#account-admin-badge");
const appConfigBanner = document.querySelector("#app-config-banner");
const appConfigBannerText = document.querySelector("#app-config-banner-text");
const maintenanceGate = document.querySelector("#maintenance-gate");
const maintenanceGateText = document.querySelector("#maintenance-gate-text");
const authBanner = document.querySelector("#auth-banner");
const authBannerBtn = document.querySelector("#auth-banner-btn");

const personSearchInput = document.querySelector("#person-search");
const mobileSearchBar = document.querySelector("#mobile-search-bar");
const mobileSearchInput = document.querySelector("#mobile-search-input");

const homeView = document.querySelector("#home-view");
const emptyState = document.querySelector("#empty-state");
const peopleWorkspace = document.querySelector("#people-workspace");
const homeSummaryEl = document.querySelector("#home-summary");
const totalReceiveEl = document.querySelector("#total-receive");
const totalGiveEl = document.querySelector("#total-give");
const overallNetEl = document.querySelector("#overall-net");
const peopleCount = document.querySelector("#people-count");
const peopleGrid = document.querySelector("#people-grid");
const searchEmpty = document.querySelector("#search-empty");
const addPeopleEmptyBtn = document.querySelector("#add-people-empty-btn");
const addPeopleBtn = document.querySelector("#add-people-btn");

const friendsView = document.querySelector("#friends-view");
const friendRequestsSection = document.querySelector("#friend-requests-section");
const friendRequestsCount = document.querySelector("#friend-requests-count");
const friendRequestsList = document.querySelector("#friend-requests-list");
const friendsCount = document.querySelector("#friends-count");
const friendsList = document.querySelector("#friends-list");
const friendsEmpty = document.querySelector("#friends-empty");
const addFriendBtn = document.querySelector("#add-friend-btn");

const historyView = document.querySelector("#history-view");
const historyCount = document.querySelector("#history-count");
const historyList = document.querySelector("#history-list");
const historyEmpty = document.querySelector("#history-empty");
const clearHistoryBtn = document.querySelector("#clear-history-btn");

// Pick Friend (Add People) Modal
const addPersonBackdrop = document.querySelector("#add-person-backdrop");
const addPersonClose = document.querySelector("#add-person-close");
const addPersonCancel = document.querySelector("#add-person-cancel");
const pickerFriendsList = document.querySelector("#picker-friends-list");
const pickerEmpty = document.querySelector("#picker-empty");
const pickerEmptyText = document.querySelector("#picker-empty-text");
const pickerAddNewFriendBtn = document.querySelector("#picker-add-new-friend");

// Add Friend Modal
const addFriendBackdrop = document.querySelector("#add-friend-backdrop");
const addFriendClose = document.querySelector("#add-friend-close");
const addFriendCancel = document.querySelector("#add-friend-cancel");
const addFriendForm = document.querySelector("#add-friend-form");
const addFriendSubmitBtn = document.querySelector("#add-friend-submit");
const addPersonAvatarPreview = document.querySelector("#add-person-avatar-preview");
const friendLookupGroup = document.querySelector("#friend-lookup-group");
const friendLookupInput = document.querySelector("#friend-lookup-input");
const friendLookupStatus = document.querySelector("#friend-lookup-status");
const personNameInput = document.querySelector("#person-name-input");
const personNameError = document.querySelector("#person-name-error");

// Friend Settings Modal
const friendSettingsBackdrop = document.querySelector("#friend-settings-backdrop");
const friendSettingsClose = document.querySelector("#friend-settings-close");
const friendSettingsForm = document.querySelector("#friend-settings-form");
const friendSettingsSubtitle = document.querySelector("#friend-settings-subtitle");
const fsAvatarPreview = document.querySelector("#fs-avatar-preview");
const fsNameInput = document.querySelector("#fs-name-input");
const fsNameError = document.querySelector("#fs-name-error");
const fsOnHomeToggle = document.querySelector("#fs-on-home-toggle");
const fsFavoriteToggle = document.querySelector("#fs-favorite-toggle");
const fsLinkBox = document.querySelector("#fs-link-box");
const fsLinkBadge = document.querySelector("#fs-link-badge");
const fsLinkForm = document.querySelector("#fs-link-form");
const fsLinkIdentifier = document.querySelector("#fs-link-identifier");
const fsSendLinkBtn = document.querySelector("#fs-send-link-btn");
const fsLinkError = document.querySelector("#fs-link-error");
const fsUnlinkBtn = document.querySelector("#fs-unlink-btn");
const fsRemoveBtn = document.querySelector("#fs-remove-btn");

// Auth / Account Modal
const authBackdrop = document.querySelector("#auth-backdrop");
const authClose = document.querySelector("#auth-close");
const authModalTitle = document.querySelector("#auth-modal-title");
const authGuestView = document.querySelector("#auth-guest-view");
const authTabLogin = document.querySelector("#auth-tab-login");
const authTabSignup = document.querySelector("#auth-tab-signup");
const loginForm = document.querySelector("#login-form");
const loginIdentifier = document.querySelector("#login-identifier");
const loginPassword = document.querySelector("#login-password");
const loginError = document.querySelector("#login-error");
const loginCancel = document.querySelector("#login-cancel");
const loginSubmit = document.querySelector("#login-submit");

const signupForm = document.querySelector("#signup-form");
const signupStep1 = document.querySelector("#signup-step-1");
const signupStep2 = document.querySelector("#signup-step-2");
const signupName = document.querySelector("#signup-name");
const signupPhone = document.querySelector("#signup-phone");
const signupEmail = document.querySelector("#signup-email");
const signupPassword = document.querySelector("#signup-password");
const signupStep1Error = document.querySelector("#signup-step1-error");
const signupBackBtn = document.querySelector("#signup-back-btn");
const signupSummaryChip = document.querySelector("#signup-summary-chip");
const signupUsername = document.querySelector("#signup-username");
const signupUsernameHint = document.querySelector("#signup-username-hint");
const signupStep2Error = document.querySelector("#signup-step2-error");
const signupCancel = document.querySelector("#signup-cancel");
const signupNextBtn = document.querySelector("#signup-next-btn");
const signupSubmitBtn = document.querySelector("#signup-submit-btn");

const profileAvatarInput = document.querySelector("#profile-avatar-input");
const profileAvatarTrigger = document.querySelector("#profile-avatar-trigger");
const profileAvatarRemove = document.querySelector("#profile-avatar-remove");
const profileEmailVal = document.querySelector("#profile-email-val");

// Avatar Crop & Rotate Intermediate Page
const avatarCropBackdrop = document.querySelector("#avatar-crop-backdrop");
const avatarCropClose = document.querySelector("#avatar-crop-close");
const avatarCropCancel = document.querySelector("#avatar-crop-cancel");
const avatarCropConfirm = document.querySelector("#avatar-crop-confirm");
const avatarCropCanvas = document.querySelector("#avatar-crop-canvas");
const avatarCropZoom = document.querySelector("#avatar-crop-zoom");
const avatarCropZoomValue = document.querySelector("#avatar-crop-zoom-value");
const avatarCropRotateLeft = document.querySelector("#avatar-crop-rotate-left");
const avatarCropRotateRight = document.querySelector("#avatar-crop-rotate-right");
const avatarCropReset = document.querySelector("#avatar-crop-reset");
const avatarCropError = document.querySelector("#avatar-crop-error");

// Admin Control Center Page
const adminTabsGroup = document.querySelector("#admin-tabs-group");
const adminTabOverview = document.querySelector("#admin-tab-overview");
const adminTabControls = document.querySelector("#admin-tab-controls");
const adminTabUsers = document.querySelector("#admin-tab-users");
const adminTabStorage = document.querySelector("#admin-tab-storage");
const adminPanelOverview = document.querySelector("#admin-panel-overview");
const adminPanelControls = document.querySelector("#admin-panel-controls");
const adminPanelUsers = document.querySelector("#admin-panel-users");
const adminPanelStorage = document.querySelector("#admin-panel-storage");
const adminStatUsers = document.querySelector("#admin-stat-users");
const adminStatLinks = document.querySelector("#admin-stat-links");
const adminStatTxs = document.querySelector("#admin-stat-txs");
const adminStatPrivate = document.querySelector("#admin-stat-private");
const adminStatFriends = document.querySelector("#admin-stat-friends");
const adminStatDb = document.querySelector("#admin-stat-db");
const adminRecordBadge = document.querySelector("#admin-record-badge");
const adminInfoName = document.querySelector("#admin-info-name");
const adminInfoUsername = document.querySelector("#admin-info-username");
const adminInfoUid = document.querySelector("#admin-info-uid");
const adminInfoPath = document.querySelector("#admin-info-path");
const adminRefreshBtn = document.querySelector("#admin-refresh-btn");
const adminExportBtn = document.querySelector("#admin-export-btn");
const adminDataSearch = document.querySelector("#admin-data-search");
const adminUsersCount = document.querySelector("#admin-users-count");
const adminUsersList = document.querySelector("#admin-users-list");
const adminLinksCount = document.querySelector("#admin-links-count");
const adminLinksList = document.querySelector("#admin-links-list");
const adminBannerToggle = document.querySelector("#admin-banner-toggle");
const adminBannerInput = document.querySelector("#admin-banner-input");
const adminMaintenanceToggle = document.querySelector("#admin-maintenance-toggle");
const adminMaintenanceInput = document.querySelector("#admin-maintenance-input");
const adminSignupsToggle = document.querySelector("#admin-signups-toggle");
const adminLinkingToggle = document.querySelector("#admin-linking-toggle");
const adminOverlayToggle = document.querySelector("#admin-overlay-toggle");
const adminControlsStatus = document.querySelector("#admin-controls-status");
const adminControlsSave = document.querySelector("#admin-controls-save");
const adminFetchStatus = document.querySelector("#admin-fetch-status");
const adminStorageQuota = document.querySelector("#admin-storage-quota");
const adminStorageRefreshBtn = document.querySelector("#admin-storage-refresh");
const adminClearLocalLedgerBtn = document.querySelector("#admin-clear-local-ledger");
const adminClearAllLocalBtn = document.querySelector("#admin-clear-all-local");
const adminLocalStorageList = document.querySelector("#admin-localstorage-list");
const adminSwStatus = document.querySelector("#admin-sw-status");
const adminClearCachesBtn = document.querySelector("#admin-clear-caches");
const adminUnregisterSwBtn = document.querySelector("#admin-unregister-sw");
const adminCacheList = document.querySelector("#admin-cache-list");

// Transaction Modal
const txBackdrop = document.querySelector("#tx-backdrop");
const txModalDialog = document.querySelector("#tx-modal");
const txClose = document.querySelector("#tx-close");
const txCancel = document.querySelector("#tx-cancel");
const txForm = document.querySelector("#tx-form");
const txModalTitle = document.querySelector("#tx-modal-title");
const txModalSubtitle = document.querySelector("#tx-modal-subtitle");
const txAmountInput = document.querySelector("#tx-amount-input");
const txNoteInput = document.querySelector("#tx-note-input");
const txAmountError = document.querySelector("#tx-amount-error");
const txAmountChips = document.querySelector("#tx-amount-chips");
const txCustomAmountsPanel = document.querySelector("#tx-custom-amounts-panel");
const txCustomAmountInput = document.querySelector("#tx-custom-amount-input");
const txCustomAmountAddBtn = document.querySelector("#tx-custom-amount-add");
const txCustomAmountError = document.querySelector("#tx-custom-amount-error");
const txCustomAmountHint = document.querySelector("#tx-custom-amount-hint");
const txCustomAmountsResetBtn = document.querySelector("#tx-custom-amounts-reset");
const txNoteChips = document.querySelector("#tx-note-chips");
const txCustomNotesPanel = document.querySelector("#tx-custom-notes-panel");
const txCustomNoteInput = document.querySelector("#tx-custom-note-input");
const txCustomNoteAddBtn = document.querySelector("#tx-custom-note-add");
const txCustomNoteError = document.querySelector("#tx-custom-note-error");
const txCustomNoteHint = document.querySelector("#tx-custom-note-hint");
const txCustomNotesResetBtn = document.querySelector("#tx-custom-notes-reset");
const txSubmitBtn = document.querySelector("#tx-submit-btn");

// Person History Modal
const personHistoryBackdrop = document.querySelector("#person-history-backdrop");
const personHistoryAvatar = document.querySelector("#person-history-avatar");
const personHistoryTitle = document.querySelector("#person-history-title");
const personHistorySubtitle = document.querySelector("#person-history-subtitle");
const personHistoryFavorite = document.querySelector("#person-history-favorite");
const personHistoryClose = document.querySelector("#person-history-close");
const personHistoryList = document.querySelector("#person-history-list");
const personHistoryEmpty = document.querySelector("#person-history-empty");

// Import Local Ledger Modal
const importLocalBackdrop = document.querySelector("#import-local-backdrop");
const importLocalClose = document.querySelector("#import-local-close");
const importLocalSubtitle = document.querySelector("#import-local-subtitle");
const importLocalPreview = document.querySelector("#import-local-preview");
const importLocalError = document.querySelector("#import-local-error");
const importLocalSkip = document.querySelector("#import-local-skip");
const importLocalConfirm = document.querySelector("#import-local-confirm");

// Confirm Modal
const confirmBackdrop = document.querySelector("#confirm-backdrop");
const confirmClose = document.querySelector("#confirm-close");
const confirmCancel = document.querySelector("#confirm-cancel");
const confirmAccept = document.querySelector("#confirm-accept");
const confirmTitle = document.querySelector("#confirm-title");
const confirmMessage = document.querySelector("#confirm-message");

// Row Action Sheet Modal
const rowActionBackdrop = document.querySelector("#row-action-backdrop");
const rowActionClose = document.querySelector("#row-action-close");
const rowActionTitle = document.querySelector("#row-action-title");
const rowActionSubtitle = document.querySelector("#row-action-subtitle");
const rowActionEdit = document.querySelector("#row-action-edit");
const rowActionDelete = document.querySelector("#row-action-delete");

// Notifications / Activity Modal & Live Toast
const notificationsBackdrop = document.querySelector("#notifications-backdrop");
const notificationsClose = document.querySelector("#notifications-close");
const notificationsTitle = document.querySelector("#notifications-title");
const notificationsSubtitle = document.querySelector("#notifications-subtitle");
const notifEnableBar = document.querySelector("#notif-enable-bar");
const notifEnableBtn = document.querySelector("#notif-enable-btn");
const notifSummaryChips = document.querySelector("#notif-summary-chips");
const notifList = document.querySelector("#notif-list");
const notificationsEmpty = document.querySelector("#notifications-empty");
const notificationsClearBtn = document.querySelector("#notifications-clear-btn");
const notificationsDoneBtn = document.querySelector("#notifications-done-btn");
const liveNotifToast = document.querySelector("#live-notif-toast");
const liveNotifToastBtn = document.querySelector("#live-notif-toast-btn");
const liveNotifDot = document.querySelector("#live-notif-dot");
const liveNotifTitle = document.querySelector("#live-notif-title");
const liveNotifSub = document.querySelector("#live-notif-sub");
const liveNotifClose = document.querySelector("#live-notif-close");

// Local Storage State (used when signed out)
let localPeople = loadLocalPeople();
let localDirectory = loadLocalDirectory();
let localHistoryEntries = loadLocalHistory();

// Cloud State (used when signed in)
let currentUserProfile = null;
let adminRecord = null;
let appConfig = { ...DEFAULT_APP_CONFIG };
let adminSnapshot = null;
let adminActiveTab = "overview";
let cloudFriends = [];
let cloudPrivateEntries = [];
let cloudLinks = [];
let cloudNotifications = [];
let authResolved = false;
let bootTimeoutId = null;
let cloudFriendsLoaded = false;
let cloudPrivateLoaded = false;
let cloudLinksLoaded = false;
let cloudNotificationsLoaded = false;
let cloudNotificationsFallbackMode = false;
let importPromptOfferedForUid = null;
let importPromptTimer = null;
let awaySummaryOfferedForUid = null;
let awaySummaryTimer = null;
let swRegistrationRef = null;
let liveToastTimer = null;
let activeToastNotif = null;
let lastAppHiddenAt = 0;
const isNativeCapacitorApp = Boolean(window.Capacitor?.isNativePlatform?.());
if (isNativeCapacitorApp) {
  document.documentElement.setAttribute("data-native-app", "true");
}
const nativeLocalNotifications = isNativeCapacitorApp
  ? window.Capacitor?.Plugins?.LocalNotifications || null
  : null;
let nativeNotifPermission = "prompt";
let nativeNotifPermissionChecked = false;
let nativeChannelReady = false;
let osNotifsEnabled = localStorage.getItem(STORAGE_KEY_OS_NOTIFS) === "true";
const knownNotifIds = new Set();
const announcedLiveNotifIds = new Set();
const baselineFallbackLinkKeys = new Set();
const baselineFallbackTxKeys = new Set();
let fallbackBaselinesReady = false;
const cloudLinkTxMap = new Map();
const cloudLinkUnsubs = new Map();
let cloudUnsubs = [];

// UI State
let activeView = "home";
let searchQuery = "";
let activeTx = null;
let pendingAvatarColorIndex = 0;
let pendingLookupUser = null;
let lookupDebounceTimer = null;
let fsFriendId = null;
let fsDraftOnHome = true;
let fsDraftFavorite = false;
let activeHistoryFriendId = null;
let pendingConfirmAction = null;
let activeRowActionEntry = null;
let activeRowActionTrigger = null;
let activeSwipeState = null;
let signupDraft = null;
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

function isCloudMode() {
  return Boolean(currentUserProfile?.uid);
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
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

function formatTimestamp(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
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

function getAvatarColorIndex(person) {
  if (
    Number.isInteger(person?.avatarColorIndex) &&
    person.avatarColorIndex >= 0 &&
    person.avatarColorIndex < AVATAR_PALETTE.length
  ) {
    return person.avatarColorIndex;
  }
  const seed = String(person?.id || person?.uid || person?.name || "");
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % AVATAR_PALETTE.length;
}

function getNextAvatarColorIndex() {
  const list = getAllFriends();
  if (list.length === 0) return 0;
  const counts = new Array(AVATAR_PALETTE.length).fill(0);
  list.forEach((p) => {
    counts[getAvatarColorIndex(p)] += 1;
  });
  const minCount = Math.min(...counts);
  const start = getAvatarColorIndex(list[0]);
  for (let offset = 0; offset < AVATAR_PALETTE.length; offset += 1) {
    const candidate = (start + offset) % AVATAR_PALETTE.length;
    if (counts[candidate] === minCount) return candidate;
  }
  return 0;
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

function loadEditableAvatarSource(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please select a valid image file."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not load image."));
      img.onload = () => {
        const rawW = img.naturalWidth || img.width;
        const rawH = img.naturalHeight || img.height;
        if (!rawW || !rawH) {
          reject(new Error("Image has invalid dimensions."));
          return;
        }
        const maxDim = 1024;
        const downscale = Math.min(1, maxDim / Math.max(rawW, rawH));
        const normW = Math.max(1, Math.round(rawW * downscale));
        const normH = Math.max(1, Math.round(rawH * downscale));
        const sourceCanvas = document.createElement("canvas");
        sourceCanvas.width = normW;
        sourceCanvas.height = normH;
        const ctx = sourceCanvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported on this device."));
          return;
        }
        ctx.drawImage(img, 0, 0, normW, normH);
        resolve({ sourceCanvas, width: normW, height: normH });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// ===============================================================
// Local Mode Storage & Migration
// ===============================================================

function loadLocalPeople() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PEOPLE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.id === "string" && typeof item.name === "string");
  } catch {
    return [];
  }
}

function saveLocalPeople() {
  localStorage.setItem(STORAGE_KEY_PEOPLE, JSON.stringify(localPeople));
  if (localPeople.length > 0) localStorage.removeItem(STORAGE_KEY_IMPORT_DISMISSED);
}

function loadLocalDirectory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DIRECTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.id === "string" && typeof item.name === "string");
  } catch {
    return [];
  }
}

function saveLocalDirectory() {
  localStorage.setItem(STORAGE_KEY_DIRECTORY, JSON.stringify(localDirectory));
  if (localDirectory.length > 0) localStorage.removeItem(STORAGE_KEY_IMPORT_DISMISSED);
}

function loadLocalHistory() {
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

function saveLocalHistory() {
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(localHistoryEntries));
  if (localHistoryEntries.length > 0) localStorage.removeItem(STORAGE_KEY_IMPORT_DISMISSED);
}

function syncLocalDirectory() {
  let dirChanged = false;
  let peopleChanged = false;
  let historyChanged = false;

  localPeople.forEach((person) => {
    const colorIndex = getAvatarColorIndex(person);
    if (!Number.isInteger(person.avatarColorIndex)) {
      person.avatarColorIndex = colorIndex;
      peopleChanged = true;
    }
    const existing = localDirectory.find((d) => d.id === person.id);
    if (!existing) {
      localDirectory.push({
        id: person.id,
        name: person.name,
        avatar: person.avatar || null,
        avatarColorIndex: colorIndex,
        favorite: Boolean(person.favorite),
        onHome: true,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      dirChanged = true;
    } else if (existing.onHome !== true) {
      existing.onHome = true;
      dirChanged = true;
    }
  });

  localDirectory.forEach((d) => {
    const onHome = localPeople.some((p) => p.id === d.id);
    if (d.onHome !== onHome) {
      d.onHome = onHome;
      dirChanged = true;
    }
  });

  localHistoryEntries.forEach((entry) => {
    const normalized = entry.personName.trim().toLowerCase();
    let dirPerson = entry.personId
      ? localDirectory.find((d) => d.id === entry.personId)
      : localDirectory.find((d) => d.name.trim().toLowerCase() === normalized);
    if (!dirPerson) {
      const id = entry.personId || createId();
      dirPerson = {
        id,
        name: entry.personName.trim(),
        avatar: null,
        avatarColorIndex: getAvatarColorIndex({ id, name: entry.personName }),
        favorite: false,
        onHome: localPeople.some((p) => p.id === id),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      localDirectory.push(dirPerson);
      dirChanged = true;
    }
    if (entry.personId !== dirPerson.id) {
      entry.personId = dirPerson.id;
      historyChanged = true;
    }
  });

  localPeople.forEach((person) => {
    if (
      typeof person.balance === "number" &&
      person.balance !== 0 &&
      !localHistoryEntries.some((e) => e.personId === person.id)
    ) {
      localHistoryEntries.push({
        id: createId(),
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

  if (peopleChanged) saveLocalPeople();
  if (dirChanged) saveLocalDirectory();
  if (historyChanged) saveLocalHistory();
}

// ===============================================================
// Single-Source-of-Truth Derived State (Shared & Local)
// ===============================================================

function computeChronologicalDerived(rawEntries) {
  const chronological = [...rawEntries].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
  let runningBalance = null;
  let isSettled = false;

  const annotated = chronological.map((entry) => {
    if (entry.type === "receive") {
      runningBalance = roundCurrency((runningBalance ?? 0) + entry.amount);
      isSettled = false;
      return { ...entry, balanceAfter: runningBalance };
    }
    if (entry.type === "give") {
      runningBalance = roundCurrency((runningBalance ?? 0) - entry.amount);
      isSettled = false;
      return { ...entry, balanceAfter: runningBalance };
    }
    const clearedAmount = runningBalance;
    runningBalance = null;
    isSettled = true;
    return { ...entry, amount: clearedAmount, balanceAfter: null };
  });

  return {
    balance: runningBalance,
    settled: runningBalance === null ? isSettled : false,
    entriesNewestFirst: annotated.reverse(),
  };
}

function getAllFriends() {
  if (isCloudMode()) {
    return cloudFriends.map((friend) => {
      const linked = friend.linkId
        ? cloudLinks.find((l) => l.id === friend.linkId)
        : null;
      const otherUid = friend.linkedUid;
      const remoteProfile = linked?.profiles?.[otherUid] || null;
      const linkStatus = linked ? linked.status : friend.linkStatus || "unlinked";
      const displayAvatar = friend.linkedUid ? remoteProfile?.avatar || null : null;
      return {
        ...friend,
        linkStatus,
        avatar: displayAvatar,
        username: friend.username || remoteProfile?.username || null,
      };
    });
  }

  return localDirectory.map((d) => ({
    id: d.id,
    name: d.name,
    username: null,
    phone: null,
    linkedUid: null,
    linkId: null,
    linkStatus: "unlinked",
    onHome: localPeople.some((p) => p.id === d.id),
    favorite: Boolean(d.favorite),
    avatar: null,
    avatarColorIndex: getAvatarColorIndex(d),
  }));
}

function getRawEntriesForFriend(friend) {
  if (!friend) return [];
  if (isCloudMode()) {
    if (friend.linkStatus === "accepted" && friend.linkId) {
      const txs = cloudLinkTxMap.get(friend.linkId) || [];
      return txs.map((tx) => {
        if (tx.type === "settled") {
          return {
            id: tx.id,
            friendId: friend.id,
            personId: friend.id,
            personName: friend.name,
            type: "settled",
            amount: null,
            note: tx.note || "",
            timestamp: tx.timestamp,
            source: "link",
            linkId: friend.linkId,
            createdBy: tx.createdBy,
          };
        }
        const isReceive = tx.creditorId === currentUserProfile.uid;
        return {
          id: tx.id,
          friendId: friend.id,
          personId: friend.id,
          personName: friend.name,
          type: isReceive ? "receive" : "give",
          amount: tx.amount,
          note: tx.note || "",
          timestamp: tx.timestamp,
          source: "link",
          linkId: friend.linkId,
          createdBy: tx.createdBy,
        };
      });
    }

    return cloudPrivateEntries
      .filter((e) => e.friendId === friend.id)
      .map((e) => ({
        ...e,
        personId: friend.id,
        personName: friend.name,
        source: "private",
      }));
  }

  const normalizedName = friend.name.trim().toLowerCase();
  return localHistoryEntries
    .filter((entry) =>
      entry.personId
        ? entry.personId === friend.id
        : entry.personName.trim().toLowerCase() === normalizedName
    )
    .map((entry) => ({ ...entry, source: "local" }));
}

function getDerivedFriendState(friend) {
  return computeChronologicalDerived(getRawEntriesForFriend(friend));
}

function getHomePeopleWithState() {
  const all = getAllFriends();
  return all
    .filter((friend) => friend.onHome)
    .map((friend) => {
      const derived = getDerivedFriendState(friend);
      return {
        ...friend,
        balance: derived.balance,
        settled: derived.settled,
      };
    });
}

function getGlobalHistoryEntries() {
  const allFriends = getAllFriends();
  const seenKeys = new Set();
  const combined = [];

  allFriends.forEach((friend) => {
    const derived = getDerivedFriendState(friend);
    derived.entriesNewestFirst.forEach((entry) => {
      const key = `${entry.source}:${entry.linkId || friend.id}:${entry.id}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        combined.push(entry);
      }
    });
  });

  if (!isCloudMode()) {
    const friendIds = new Set(allFriends.map((f) => f.id));
    const orphanRaw = localHistoryEntries.filter((e) => !e.personId || !friendIds.has(e.personId));
    if (orphanRaw.length > 0) {
      const grouped = new Map();
      orphanRaw.forEach((e) => {
        const key = e.personId || e.personName.trim().toLowerCase();
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push({ ...e, source: "local" });
      });
      grouped.forEach((list) => {
        const derived = computeChronologicalDerived(list);
        combined.push(...derived.entriesNewestFirst);
      });
    }
  }

  return combined.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
}

function getIncomingLinkRequests() {
  if (!isCloudMode()) return [];
  return cloudLinks.filter(
    (link) => link.status === "pending" && link.requestedBy !== currentUserProfile.uid
  );
}

// ===============================================================
// Modals & Navigation
// ===============================================================

function registerModal({ backdrop, closeButtons, focusOnOpen, returnFocusTo }) {
  if (!backdrop) return { open: () => {}, close: () => {} };

  let lastTrigger = null;
  let closeTimer = null;
  let isOpen = false;
  const dialog = backdrop.querySelector(".modal-dialog");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const entry = { backdrop, close: null };

  const finalizeClose = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    if (isOpen) return;
    backdrop.hidden = true;
    backdrop.style.removeProperty("z-index");
    const target = returnFocusTo?.() || lastTrigger;
    if (target && typeof target.focus === "function" && document.contains(target)) {
      target.focus();
    }
  };

  const open = (trigger = null) => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    isOpen = true;
    lastTrigger = trigger || document.activeElement;
    const existingIdx = openModalStack.indexOf(entry);
    if (existingIdx !== -1) openModalStack.splice(existingIdx, 1);
    openModalStack.push(entry);
    backdrop.style.zIndex = String(300 + openModalStack.length);
    backdrop.classList.remove("is-open");
    backdrop.hidden = false;
    void backdrop.offsetWidth;
    backdrop.classList.add("is-open");
    focusOnOpen?.()?.focus();
  };

  const close = () => {
    if (!isOpen && backdrop.hidden) return;
    if (!isOpen) return;
    isOpen = false;
    const idx = openModalStack.indexOf(entry);
    if (idx !== -1) openModalStack.splice(idx, 1);
    backdrop.style.zIndex = "299";
    backdrop.classList.remove("is-open");

    if (reducedMotionQuery.matches || !dialog) {
      finalizeClose();
      return;
    }

    const onTransitionEnd = (event) => {
      if (event.target !== dialog || event.propertyName !== "transform") return;
      dialog.removeEventListener("transitionend", onTransitionEnd);
      finalizeClose();
    };
    dialog.addEventListener("transitionend", onTransitionEnd);
    closeTimer = setTimeout(() => {
      dialog.removeEventListener("transitionend", onTransitionEnd);
      finalizeClose();
    }, 360);
  };

  entry.close = close;
  closeButtons.forEach((btn) => btn?.addEventListener("click", close));
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) close();
  });

  modalRegistry.push(entry);
  return { open, close };
}

const authModal = registerModal({
  backdrop: authBackdrop,
  closeButtons: [authClose, loginCancel, signupCancel],
  focusOnOpen: () => (!signupForm.hidden ? signupName : loginIdentifier),
});

const addPersonPickerModal = registerModal({
  backdrop: addPersonBackdrop,
  closeButtons: [addPersonClose, addPersonCancel],
  focusOnOpen: () => pickerAddNewFriendBtn,
});

const addFriendModal = registerModal({
  backdrop: addFriendBackdrop,
  closeButtons: [addFriendClose, addFriendCancel],
  focusOnOpen: () =>
    friendLookupGroup && !friendLookupGroup.hidden ? friendLookupInput : personNameInput,
});

const friendSettingsModal = registerModal({
  backdrop: friendSettingsBackdrop,
  closeButtons: [friendSettingsClose],
  focusOnOpen: () =>
    fsNameInput && !fsNameInput.value.trim() ? fsNameInput : friendSettingsClose,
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

const importLocalModal = registerModal({
  backdrop: importLocalBackdrop,
  closeButtons: [importLocalClose],
  focusOnOpen: () => importLocalConfirm,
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

const notificationsModal = registerModal({
  backdrop: notificationsBackdrop,
  closeButtons: [notificationsClose],
  focusOnOpen: () => notificationsDoneBtn || notificationsClose,
});

const avatarCropModal = registerModal({
  backdrop: avatarCropBackdrop,
  closeButtons: [avatarCropClose, avatarCropCancel],
  focusOnOpen: () => avatarCropClose,
  returnFocusTo: () => profileAvatarTrigger,
});

function closeActiveSwipe() {
  activeSwipeState?.setOpen(false);
}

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

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const topModal =
    openModalStack[openModalStack.length - 1] ||
    modalRegistry.find((entry) => !entry.backdrop.hidden);
  if (topModal) topModal.close();
});

// ===============================================================
// Appearance (Theme Mode, OLED, Density, Privacy Mask)
// ===============================================================

const systemColorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getInitialThemeMode() {
  const saved = localStorage.getItem(STORAGE_KEY_THEME_MODE);
  if (saved === "system" || saved === "light" || saved === "dark") return saved;
  const legacy = localStorage.getItem(STORAGE_KEY_THEME);
  if (legacy === "dark" || legacy === "light") return legacy;
  return "system";
}

let themeMode = getInitialThemeMode();
let oledMode = localStorage.getItem(STORAGE_KEY_OLED) === "true";
let densityMode =
  localStorage.getItem(STORAGE_KEY_DENSITY) === "compact" ? "compact" : "comfortable";
let privacyMode = localStorage.getItem(STORAGE_KEY_PRIVACY) === "true";
let summaryRevealed = false;
const revealedPersonIds = new Set();

function resetPrivacyReveals() {
  summaryRevealed = false;
  revealedPersonIds.clear();
}

function getEffectiveDarkMode() {
  return themeMode === "dark" || (themeMode === "system" && systemColorSchemeQuery.matches);
}

function syncSegmentedPill(groupEl, animate = true) {
  if (!groupEl || groupEl.clientWidth === 0) return;
  const pill = groupEl.querySelector(".segmented-pill");
  const activeBtn = groupEl.querySelector(".segmented-btn.is-active");
  if (!pill || !activeBtn) return;

  if (!animate) {
    pill.style.transition = "none";
  }
  pill.style.width = `${activeBtn.offsetWidth}px`;
  pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
  if (!animate) {
    void pill.offsetWidth;
    pill.style.removeProperty("transition");
  }
}

function syncAllSegmentedPills(animate = false) {
  syncSegmentedPill(pageThemeModeGroup, animate);
  syncSegmentedPill(pageDensityGroup, animate);
  syncSegmentedPill(adminTabsGroup, animate);
}

function applyAppearance({ animatePills = false } = {}) {
  const isDark = getEffectiveDarkMode();

  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
    if (oledMode) document.documentElement.setAttribute("data-oled", "true");
    else document.documentElement.removeAttribute("data-oled");
  } else {
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-oled");
  }

  if (densityMode === "compact") {
    document.documentElement.setAttribute("data-density", "compact");
  } else {
    document.documentElement.removeAttribute("data-density");
  }

  const barHex = isDark ? (oledMode ? "#000000" : "#1e1e1e") : "#f0f0f0";
  themeColorMeta?.setAttribute("content", barHex);
  if (isNativeCapacitorApp) {
    try {
      window.SettlrSystemBars?.setAppearance?.(barHex, isDark);
    } catch {
      // ignore system bar sync error
    }
  }

  pageThemeModeGroup?.querySelectorAll("[data-theme-mode]").forEach((btn) => {
    const active = btn.dataset.themeMode === themeMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  pageOledToggle?.setAttribute("aria-checked", String(oledMode));

  pageDensityGroup?.querySelectorAll("[data-density]").forEach((btn) => {
    const active = btn.dataset.density === densityMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });

  pagePrivacyToggle?.setAttribute("aria-checked", String(privacyMode));
  syncNotificationsToggleUI();
  syncAllSegmentedPills(animatePills);
}

function getEffectiveNotificationPermission() {
  if (isNativeCapacitorApp && nativeLocalNotifications) {
    return nativeNotifPermission;
  }
  if (typeof window !== "undefined" && "Notification" in window) {
    return Notification.permission;
  }
  return "unsupported";
}

function syncNotificationsToggleUI() {
  const permission = getEffectiveNotificationPermission();
  const supported = permission !== "unsupported";
  const isPromptState =
    permission === "default" || permission === "prompt" || permission === "prompt-with-rationale";
  const isEffectiveOn = supported && osNotifsEnabled && permission === "granted";

  pageNotificationsToggle?.setAttribute("aria-checked", String(isEffectiveOn));

  if (notifEnableBar) {
    notifEnableBar.hidden = !isCloudMode() || !supported || !isPromptState || osNotifsEnabled;
  }

  if (pageNotificationsStatus) {
    if (!supported) {
      pageNotificationsStatus.className = "field-hint";
      pageNotificationsStatus.textContent = "Not supported in this browser";
      pageNotificationsStatus.hidden = false;
    } else if (permission === "denied") {
      pageNotificationsStatus.className = "field-hint";
      pageNotificationsStatus.textContent = isNativeCapacitorApp
        ? "Blocked in Android app settings"
        : "Blocked in browser settings";
      pageNotificationsStatus.hidden = false;
    } else {
      pageNotificationsStatus.hidden = true;
    }
  }
}

async function ensureNativeNotificationChannel() {
  if (!isNativeCapacitorApp || !nativeLocalNotifications || nativeChannelReady) return;
  try {
    if (typeof nativeLocalNotifications.createChannel === "function") {
      await nativeLocalNotifications.createChannel({
        id: "settlr_activity",
        name: "Settlr Activity",
        description: "Friend requests, transactions, and settlements",
        importance: 4,
        visibility: 1,
        vibration: true,
      });
    }
    nativeChannelReady = true;
  } catch {
    // ignore channel error on older Android versions
  }
}

async function requestNotificationPermissionUnified() {
  if (isNativeCapacitorApp && nativeLocalNotifications) {
    try {
      const res = await nativeLocalNotifications.requestPermissions();
      nativeNotifPermission = res?.display || "denied";
      osNotifsEnabled = nativeNotifPermission === "granted";
      localStorage.setItem(STORAGE_KEY_OS_NOTIFS, String(osNotifsEnabled));
      if (osNotifsEnabled) await ensureNativeNotificationChannel();
    } catch {
      osNotifsEnabled = false;
    }
    syncNotificationsToggleUI();
    return osNotifsEnabled;
  }
  if (!("Notification" in window)) {
    syncNotificationsToggleUI();
    return false;
  }
  try {
    const result = await Notification.requestPermission();
    osNotifsEnabled = result === "granted";
    localStorage.setItem(STORAGE_KEY_OS_NOTIFS, String(osNotifsEnabled));
  } catch {
    osNotifsEnabled = false;
  }
  syncNotificationsToggleUI();
  return osNotifsEnabled;
}

async function enableOsNotificationsFromTap() {
  const permission = getEffectiveNotificationPermission();
  if (permission === "unsupported") {
    syncNotificationsToggleUI();
    return;
  }
  if (permission === "granted") {
    osNotifsEnabled = !osNotifsEnabled;
    localStorage.setItem(STORAGE_KEY_OS_NOTIFS, String(osNotifsEnabled));
    if (osNotifsEnabled) await ensureNativeNotificationChannel();
    syncNotificationsToggleUI();
    return;
  }
  if (permission === "denied") {
    osNotifsEnabled = false;
    localStorage.setItem(STORAGE_KEY_OS_NOTIFS, "false");
    syncNotificationsToggleUI();
    return;
  }
  await requestNotificationPermissionUnified();
}

pageNotificationsToggle?.addEventListener("click", enableOsNotificationsFromTap);
notifEnableBtn?.addEventListener("click", () => {
  requestNotificationPermissionUnified();
});

pageThemeModeGroup?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-theme-mode]");
  if (!btn) return;
  const next = btn.dataset.themeMode;
  if (next !== "system" && next !== "light" && next !== "dark") return;
  themeMode = next;
  localStorage.setItem(STORAGE_KEY_THEME_MODE, themeMode);
  if (next === "system") localStorage.removeItem(STORAGE_KEY_THEME);
  else localStorage.setItem(STORAGE_KEY_THEME, next);
  applyAppearance({ animatePills: true });
});

pageOledToggle?.addEventListener("click", () => {
  oledMode = !oledMode;
  localStorage.setItem(STORAGE_KEY_OLED, String(oledMode));
  applyAppearance({ animatePills: false });
});

pageDensityGroup?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-density]");
  if (!btn) return;
  const next = btn.dataset.density === "compact" ? "compact" : "comfortable";
  densityMode = next;
  localStorage.setItem(STORAGE_KEY_DENSITY, densityMode);
  applyAppearance({ animatePills: true });
  updateMobileNavPill(false);
});

pagePrivacyToggle?.addEventListener("click", () => {
  privacyMode = !privacyMode;
  localStorage.setItem(STORAGE_KEY_PRIVACY, String(privacyMode));
  resetPrivacyReveals();
  applyAppearance({ animatePills: false });
  renderCurrentView();
});

const handleSystemThemeChange = () => {
  if (themeMode === "system") applyAppearance({ animatePills: false });
};
if (typeof systemColorSchemeQuery.addEventListener === "function") {
  systemColorSchemeQuery.addEventListener("change", handleSystemThemeChange);
} else if (typeof systemColorSchemeQuery.addListener === "function") {
  systemColorSchemeQuery.addListener(handleSystemThemeChange);
}

if (typeof ResizeObserver === "function") {
  const appearanceResizeObserver = new ResizeObserver(() => syncAllSegmentedPills(false));
  if (pageThemeModeGroup) appearanceResizeObserver.observe(pageThemeModeGroup);
  if (pageDensityGroup) appearanceResizeObserver.observe(pageDensityGroup);
  if (adminTabsGroup) appearanceResizeObserver.observe(adminTabsGroup);
}
window.addEventListener("resize", () => syncAllSegmentedPills(false));

homeSummaryEl?.addEventListener("click", () => {
  if (!privacyMode) return;
  summaryRevealed = !summaryRevealed;
  renderSummary(getHomePeopleWithState());
});

homeSummaryEl?.addEventListener("keydown", (event) => {
  if (!privacyMode) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    summaryRevealed = !summaryRevealed;
    renderSummary(getHomePeopleWithState());
  }
});

applyAppearance();

// ===============================================================
// Auth UI (Login + 2-Step Signup + Profile)
// ===============================================================

function loadAuthCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_AUTH_CACHE);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.uid !== "string" || typeof parsed.username !== "string") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveAuthCache(profile) {
  if (!profile || !profile.uid || !profile.username) return;
  const payload = {
    uid: profile.uid,
    name: profile.name || "",
    username: profile.username,
    email: profile.email || "",
    phone: profile.phone || "",
    avatar: typeof profile.avatar === "string" ? profile.avatar : null,
    avatarColorIndex: Number.isInteger(profile.avatarColorIndex) ? profile.avatarColorIndex : 0,
    isBootAdmin: Boolean(isAdminUser()),
    badge: isAdminUser() ? getEffectiveUserProfile()?.badge || "Admin" : null,
  };
  try {
    localStorage.setItem(STORAGE_KEY_AUTH_CACHE, JSON.stringify(payload));
  } catch {
    try {
      localStorage.setItem(
        STORAGE_KEY_AUTH_CACHE,
        JSON.stringify({ ...payload, avatar: null })
      );
    } catch {
      // Ignore storage quota issues
    }
  }
}

function clearAuthCache() {
  try {
    localStorage.removeItem(STORAGE_KEY_AUTH_CACHE);
  } catch {
    // Ignore
  }
}

let cachedBootProfile = loadAuthCache();

function finishBootLoading() {
  if (bootTimeoutId) {
    clearTimeout(bootTimeoutId);
    bootTimeoutId = null;
  }
  if (window.__settlrBootSafetyTimer) {
    clearTimeout(window.__settlrBootSafetyTimer);
    window.__settlrBootSafetyTimer = null;
  }
  const hadBoot = document.documentElement.hasAttribute("data-auth-boot");
  if (hadBoot) {
    document.documentElement.removeAttribute("data-auth-boot");
    renderCurrentView();
    updateMobileNavPill(false);
  }
}

function syncBootLoadingState() {
  if (!authResolved) return;
  if (currentUserProfile && (!cloudFriendsLoaded || !cloudLinksLoaded || !cloudPrivateLoaded)) {
    return;
  }
  finishBootLoading();
}

function hydrateBootHeaderUI() {
  if (!cachedBootProfile) {
    document.documentElement.setAttribute("data-auth-boot", "pending");
    return;
  }
  document.documentElement.setAttribute("data-auth-boot", "hydrating");
  if (authBanner) authBanner.hidden = true;
  if (accountPillLabel) accountPillLabel.textContent = `@${cachedBootProfile.username}`;
  if (accountPillAvatar) {
    accountPillAvatar.hidden = false;
    renderAvatarContent(accountPillAvatar, cachedBootProfile);
  }
  if (accountAdminBadge) {
    accountAdminBadge.hidden = !cachedBootProfile.isBootAdmin;
    if (cachedBootProfile.isBootAdmin) {
      accountAdminBadge.textContent = cachedBootProfile.badge || "Admin";
    }
  }
  [navProfileLogo, mobileProfileLogo].forEach((logoEl) => {
    if (logoEl) renderAvatarContent(logoEl, cachedBootProfile);
  });
  if (notifTrigger) notifTrigger.hidden = false;
}

function isAdminUser() {
  return Boolean(isCloudMode() && adminRecord && adminRecord.enabled === true);
}

function getEffectiveUserProfile() {
  if (!currentUserProfile) return null;
  if (!isAdminUser()) return currentUserProfile;
  return {
    ...currentUserProfile,
    badge:
      typeof adminRecord.badge === "string" && adminRecord.badge.trim()
        ? adminRecord.badge.trim()
        : "Admin",
  };
}

const DEFAULT_PROFILE_LOGO_SVG =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" stroke="currentColor" stroke-width="2"/><path d="M5 19.5C5.6 16.2 8.4 14.5 12 14.5C15.6 14.5 18.4 16.2 19 19.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function renderProfileNavLogos() {
  const displayProfile = getEffectiveUserProfile() || (!authResolved ? cachedBootProfile : null);
  const signedIn = Boolean(displayProfile);
  const effective = displayProfile;

  [navProfileLogo, mobileProfileLogo].forEach((logoEl) => {
    if (!logoEl) return;
    if (signedIn && effective) {
      renderAvatarContent(logoEl, effective);
    } else {
      logoEl.style.removeProperty("--avatar-bg");
      logoEl.style.removeProperty("--avatar-fg");
      logoEl.innerHTML = DEFAULT_PROFILE_LOGO_SVG;
    }
  });
}

function populateProfileView() {
  const signedIn = isCloudMode();
  const effective = getEffectiveUserProfile();
  const isAdmin = isAdminUser();

  if (profileGuestState) profileGuestState.hidden = signedIn;
  if (profileSignedState) profileSignedState.hidden = !signedIn;
  if (profileSessionSection) profileSessionSection.hidden = !signedIn;
  if (profileViewAdminBadge) {
    profileViewAdminBadge.hidden = !isAdmin;
    if (isAdmin) profileViewAdminBadge.textContent = effective?.badge || "Admin";
  }
  if (pageSettingsAdminSection) pageSettingsAdminSection.hidden = !isAdmin;

  if (profileImportLocalSection) {
    const showImport = signedIn && hasLocalLedgerData();
    profileImportLocalSection.hidden = !showImport;
    if (showImport && profileImportLocalSummary) {
      const { friendsCount, entriesCount } = getLocalImportSummary();
      const friendWord = friendsCount === 1 ? "friend" : "friends";
      const entryWord = entriesCount === 1 ? "entry" : "entries";
      profileImportLocalSummary.textContent = `${friendsCount} local ${friendWord} · ${entriesCount} ${entryWord}`;
    }
  }

  if (!signedIn || !effective) return;

  renderAvatarContent(profilePageAvatar, effective);
  if (profileAvatarRemove) profileAvatarRemove.hidden = !effective.avatar;
  if (profilePageDisplayName) profilePageDisplayName.textContent = effective.name;
  if (profilePageHandle) profilePageHandle.textContent = `@${effective.username}`;
  if (profileEmailVal) profileEmailVal.textContent = effective.email || "—";

  if (profileNameInput && document.activeElement !== profileNameInput) {
    profileNameInput.value = effective.name || "";
  }
  if (profileUsernameInput && document.activeElement !== profileUsernameInput) {
    profileUsernameInput.value = effective.username || "";
    if (profileUsernameHint) profileUsernameHint.hidden = true;
  }
  if (profilePhoneInput && document.activeElement !== profilePhoneInput) {
    profilePhoneInput.value = effective.phone || "";
    if (profilePhoneHint) profilePhoneHint.hidden = true;
  }

  if (isAdmin && activeView === "profile") {
    syncSegmentedPill(adminTabsGroup, false);
  }
}

function updateAuthUI() {
  const signedIn = isCloudMode();
  const effectiveProfile = getEffectiveUserProfile();
  const headerProfile = effectiveProfile || (!authResolved ? cachedBootProfile : null);
  const headerSignedIn = Boolean(headerProfile);
  const isAdmin = isAdminUser();
  const headerIsAdmin = signedIn ? isAdmin : Boolean(headerProfile?.isBootAdmin);

  if (appConfigBanner && appConfigBannerText) {
    const showGlobalBanner = Boolean(appConfig.bannerEnabled && appConfig.bannerText);
    appConfigBanner.hidden = !showGlobalBanner;
    appConfigBannerText.textContent = showGlobalBanner ? appConfig.bannerText : "";
  }

  if (authBanner) {
    authBanner.hidden = headerSignedIn || !authResolved || activeView === "profile";
  }

  if (accountPillLabel) {
    accountPillLabel.textContent = headerSignedIn
      ? `@${headerProfile.username}`
      : "Log in";
  }

  if (accountAdminBadge) {
    accountAdminBadge.hidden = !headerIsAdmin;
    if (headerIsAdmin) {
      accountAdminBadge.textContent = headerProfile?.badge || "Admin";
    }
  }

  updateMobileNavPill(false);

  if (accountPillAvatar) {
    if (headerSignedIn) {
      accountPillAvatar.hidden = false;
      renderAvatarContent(accountPillAvatar, headerProfile);
    } else {
      accountPillAvatar.hidden = true;
      accountPillAvatar.innerHTML = "";
    }
  }

  renderProfileNavLogos();
  populateProfileView();

  const incomingCount = getIncomingLinkRequests().length;
  if (navFriendsBadge) {
    navFriendsBadge.hidden = incomingCount === 0;
    navFriendsBadge.textContent = String(incomingCount);
  }
  if (mobileFriendsBadge) {
    mobileFriendsBadge.hidden = incomingCount === 0;
  }

  if (notifTrigger) {
    notifTrigger.hidden = !headerSignedIn;
  }
  updateNotificationsUI();
}

function setAuthMode(mode) {
  const isSignup = mode === "signup";
  authTabLogin?.classList.toggle("is-active", !isSignup);
  authTabSignup?.classList.toggle("is-active", isSignup);
  authTabLogin?.setAttribute("aria-selected", String(!isSignup));
  authTabSignup?.setAttribute("aria-selected", String(isSignup));

  if (loginForm) loginForm.hidden = isSignup;
  if (signupForm) signupForm.hidden = !isSignup;

  if (authModalTitle) {
    authModalTitle.textContent = isSignup ? "Create Settlr Account" : "Log in to Settlr";
  }
}

function setSignupStep(step) {
  const isStep2 = step === 2;
  if (signupStep1) signupStep1.hidden = isStep2;
  if (signupStep2) signupStep2.hidden = !isStep2;
  if (signupNextBtn) signupNextBtn.hidden = isStep2;
  if (signupSubmitBtn) signupSubmitBtn.hidden = !isStep2;

  if (isStep2) {
    signupUsername?.focus();
  } else {
    signupName?.focus();
  }
}

function openAuthModal(mode = "login", trigger = null) {
  if (isCloudMode()) {
    setActiveView("profile");
    return;
  }
  if (authGuestView) authGuestView.hidden = false;
  if (loginError) loginError.hidden = true;
  if (signupStep1Error) signupStep1Error.hidden = true;
  if (signupStep2Error) signupStep2Error.hidden = true;
  signupDraft = null;
  resetPasswordVisibility(authBackdrop);
  setSignupStep(1);
  setAuthMode(mode);
  authModal.open(trigger);
}

accountTrigger?.addEventListener("click", () => {
  if (isCloudMode()) {
    setActiveView("profile");
  } else {
    openAuthModal("login", accountTrigger);
  }
});
authBannerBtn?.addEventListener("click", () => openAuthModal("login", authBannerBtn));
profileGuestLoginBtn?.addEventListener("click", () => openAuthModal("login", profileGuestLoginBtn));
profileGuestSignupBtn?.addEventListener("click", () =>
  openAuthModal("signup", profileGuestSignupBtn)
);

authTabLogin?.addEventListener("click", () => setAuthMode("login"));
authTabSignup?.addEventListener("click", () => setAuthMode("signup"));

loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (loginError) loginError.hidden = true;

  const identifier = loginIdentifier?.value.trim() || "";
  const password = loginPassword?.value || "";

  if (!identifier || !password) {
    if (loginError) {
      loginError.textContent = "Enter your username, mobile number, or email and password.";
      loginError.hidden = false;
    }
    return;
  }

  if (loginSubmit) {
    loginSubmit.disabled = true;
    loginSubmit.textContent = "Logging in...";
  }

  try {
    await loginWithIdentifier({ identifier, password });
    localStorage.removeItem(STORAGE_KEY_IMPORT_DISMISSED);
    if (loginPassword) loginPassword.value = "";
    authModal.close();
  } catch (err) {
    if (loginError) {
      loginError.textContent = friendlyAuthError(err);
      loginError.hidden = false;
    }
  } finally {
    if (loginSubmit) {
      loginSubmit.disabled = false;
      loginSubmit.textContent = "Log In";
    }
  }
});

signupNextBtn?.addEventListener("click", async () => {
  if (signupStep1Error) signupStep1Error.hidden = true;

  const name = signupName?.value.trim() || "";
  const rawPhone = signupPhone?.value.trim() || "";
  const email = signupEmail?.value.trim().toLowerCase() || "";
  const password = signupPassword?.value || "";

  if (!name) {
    showError(signupStep1Error, "Please enter your full name.", signupName);
    return;
  }
  if (appConfig.allowNewSignups === false) {
    showError(signupStep1Error, "New signups are currently paused by the admin.");
    return;
  }
  const normalizedPhone = normalizePhone(rawPhone);
  if (!isValidPhone(normalizedPhone)) {
    showError(signupStep1Error, "Please enter a valid mobile number.", signupPhone);
    return;
  }
  if (!email || !email.includes("@")) {
    showError(signupStep1Error, "Please enter a valid email address.", signupEmail);
    return;
  }
  if (password.length < 6) {
    showError(signupStep1Error, "Password must be at least 6 characters.", signupPassword);
    return;
  }

  signupNextBtn.disabled = true;
  signupNextBtn.textContent = "Checking...";

  try {
    const phoneCheck = await checkPhoneAvailable(normalizedPhone);
    if (!phoneCheck.available) {
      showError(signupStep1Error, "This mobile number is already registered.", signupPhone);
      return;
    }

    signupDraft = { name, phone: phoneCheck.phone, email, password };
    if (signupSummaryChip) {
      signupSummaryChip.textContent = `${name} · ${phoneCheck.phone}`;
    }
    if (signupUsername) signupUsername.value = "";
    if (signupUsernameHint) signupUsernameHint.hidden = true;
    if (signupStep2Error) signupStep2Error.hidden = true;
    setSignupStep(2);
  } catch (err) {
    showError(signupStep1Error, friendlyAuthError(err));
  } finally {
    signupNextBtn.disabled = false;
    signupNextBtn.textContent = "Continue";
  }
});

signupBackBtn?.addEventListener("click", () => {
  setSignupStep(1);
});

signupForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!signupDraft) {
    setSignupStep(1);
    return;
  }
  if (signupStep2Error) signupStep2Error.hidden = true;

  const username = normalizeUsername(signupUsername?.value || "");
  if (!isValidUsername(username)) {
    showError(
      signupStep2Error,
      "Username must be 3–24 characters using letters, numbers, _ or .",
      signupUsername
    );
    return;
  }

  if (signupSubmitBtn) {
    signupSubmitBtn.disabled = true;
    signupSubmitBtn.textContent = "Creating...";
  }

  try {
    const usernameCheck = await checkUsernameAvailable(username);
    if (!usernameCheck.available) {
      showError(signupStep2Error, "This username is already taken.", signupUsername);
      return;
    }

    await signUpAccount({
      ...signupDraft,
      username,
      avatarColorIndex: getNextAvatarColorIndex(),
    });
    localStorage.removeItem(STORAGE_KEY_IMPORT_DISMISSED);
    signupDraft = null;
    if (signupPassword) signupPassword.value = "";
    authModal.close();
  } catch (err) {
    showError(signupStep2Error, friendlyAuthError(err));
  } finally {
    if (signupSubmitBtn) {
      signupSubmitBtn.disabled = false;
      signupSubmitBtn.textContent = "Create Account";
    }
  }
});

const EYE_ANIMATED_SVG =
  '<svg class="eye-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path class="eye-lower-lid" d="M2.5 12C5 16 8.3 17.8 12 17.8C15.7 17.8 19 16 21.5 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path class="eye-upper-lid" d="M2.5 12C5 8 8.3 6.2 12 6.2C15.7 6.2 19 8 21.5 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle class="eye-pupil" cx="12" cy="12" r="2.9" stroke="currentColor" stroke-width="1.9"/><g class="eye-lashes" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6.8 15.8L5.2 18.2"/><path d="M12 17.8V20.4"/><path d="M17.2 15.8L18.8 18.2"/></g></svg>';

function setPasswordButtonState(btn, input, isVisible) {
  if (!btn || !input) return;
  input.type = isVisible ? "text" : "password";
  btn.classList.toggle("is-visible", isVisible);
  btn.setAttribute("aria-pressed", String(isVisible));
  btn.setAttribute("aria-label", isVisible ? "Hide password" : "Show password");
}

function resetPasswordVisibility(scope = document) {
  scope?.querySelectorAll(".password-eye-btn[data-password-target]")?.forEach((btn) => {
    const input = document.getElementById(btn.dataset.passwordTarget);
    setPasswordButtonState(btn, input, false);
  });
}

document.querySelectorAll(".password-eye-btn[data-password-target]").forEach((btn) => {
  const input = document.getElementById(btn.dataset.passwordTarget);
  if (!btn.querySelector(".eye-icon")) {
    btn.innerHTML = EYE_ANIMATED_SVG;
  }
  setPasswordButtonState(btn, input, false);
  btn.addEventListener("click", () => {
    if (!input) return;
    const nextVisible = input.type === "password";
    setPasswordButtonState(btn, input, nextVisible);
    input.focus({ preventScroll: true });
  });
});

function resetProfileEmailUI({ clearStatus = true } = {}) {
  if (profileEmailPanel) profileEmailPanel.hidden = true;
  if (profileNewEmail) profileNewEmail.value = "";
  if (profileEmailPassword) profileEmailPassword.value = "";
  if (profileEmailError) profileEmailError.hidden = true;
  if (clearStatus && profileEmailStatus) profileEmailStatus.hidden = true;
  resetPasswordVisibility(profileEmailPanel);
}

function resetProfilePasswordUI({ clearStatus = true } = {}) {
  if (profilePwPanel) profilePwPanel.hidden = true;
  if (profilePwVerifyStep) profilePwVerifyStep.hidden = false;
  if (profilePwUpdateStep) profilePwUpdateStep.hidden = true;
  if (profileCurrentPassword) profileCurrentPassword.value = "";
  if (profileNewPassword) profileNewPassword.value = "";
  if (profileConfirmPassword) profileConfirmPassword.value = "";
  if (profilePwVerifyError) profilePwVerifyError.hidden = true;
  if (profilePwError) profilePwError.hidden = true;
  if (clearStatus && profilePwStatus) profilePwStatus.hidden = true;
  resetPasswordVisibility(profilePwPanel);
}

profileLogoutBtn?.addEventListener("click", async () => {
  resetProfileEmailUI();
  resetProfilePasswordUI();
  await logoutAccount();
});

const avatarCropState = {
  sourceCanvas: null,
  width: 0,
  height: 0,
  rotationDeg: 0,
  zoom: 1,
  panX: 0,
  panY: 0,
  stageSize: 280,
  cropBoxSize: 240,
  pointers: new Map(),
  lastPinchDist: null,
  isInteracting: false,
};

function getAvatarCropMetrics() {
  const { width, height, rotationDeg, zoom, cropBoxSize } = avatarCropState;
  const swapped = ((rotationDeg % 180) + 180) % 180 !== 0;
  const rotW = swapped ? height : width;
  const rotH = swapped ? width : height;
  const minScale = rotW && rotH ? Math.max(cropBoxSize / rotW, cropBoxSize / rotH) : 1;
  const scale = minScale * zoom;
  const maxPanX = Math.max(0, (rotW * scale - cropBoxSize) / 2);
  const maxPanY = Math.max(0, (rotH * scale - cropBoxSize) / 2);
  return { scale, maxPanX, maxPanY };
}

function clampAvatarCropPan() {
  const { maxPanX, maxPanY } = getAvatarCropMetrics();
  avatarCropState.panX = Math.max(-maxPanX, Math.min(maxPanX, avatarCropState.panX));
  avatarCropState.panY = Math.max(-maxPanY, Math.min(maxPanY, avatarCropState.panY));
}

function syncAvatarCropStageDimensions() {
  if (!avatarCropCanvas) return;
  const measured = avatarCropCanvas.clientWidth || 280;
  const stageSize = Math.max(200, Math.round(measured));
  const cropBoxSize = Math.round(stageSize * 0.86);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  avatarCropState.stageSize = stageSize;
  avatarCropState.cropBoxSize = cropBoxSize;
  avatarCropCanvas.width = Math.round(stageSize * dpr);
  avatarCropCanvas.height = Math.round(stageSize * dpr);
  clampAvatarCropPan();
}

function drawAvatarCropStage() {
  if (!avatarCropCanvas || !avatarCropState.sourceCanvas) return;
  const ctx = avatarCropCanvas.getContext("2d");
  if (!ctx) return;

  const { sourceCanvas, width, height, rotationDeg, panX, panY, stageSize, cropBoxSize, isInteracting } =
    avatarCropState;
  const { scale } = getAvatarCropMetrics();
  const dpr = avatarCropCanvas.width / stageSize || 1;
  const half = stageSize / 2;
  const radius = cropBoxSize / 2;

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#101014";
  ctx.fillRect(0, 0, stageSize, stageSize);

  ctx.save();
  ctx.translate(half + panX, half + panY);
  ctx.rotate((rotationDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.drawImage(sourceCanvas, -width / 2, -height / 2, width, height);
  ctx.restore();

  // Dim outside circular avatar crop area
  ctx.save();
  ctx.fillStyle = "rgba(8, 8, 12, 0.62)";
  ctx.beginPath();
  ctx.rect(0, 0, stageSize, stageSize);
  ctx.arc(half, half, radius, 0, Math.PI * 2, true);
  ctx.fill("evenodd");
  ctx.restore();

  // Subtle rule-of-thirds guides while dragging/pinching
  if (isInteracting) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
    ctx.lineWidth = 1;
    const left = half - radius;
    const top = half - radius;
    for (let i = 1; i <= 2; i += 1) {
      const x = left + (cropBoxSize * i) / 3;
      const y = top + (cropBoxSize * i) / 3;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, top + cropBoxSize);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(left + cropBoxSize, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Crisp crop ring
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.arc(half, half, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function setAvatarCropZoom(nextZoom) {
  const clamped = Math.max(1, Math.min(3.5, nextZoom));
  avatarCropState.zoom = clamped;
  if (avatarCropZoom) avatarCropZoom.value = clamped.toFixed(2);
  if (avatarCropZoomValue) avatarCropZoomValue.textContent = `${clamped.toFixed(1)}×`;
  clampAvatarCropPan();
  drawAvatarCropStage();
}

function rotateAvatarCrop(deltaDeg) {
  const prevX = avatarCropState.panX;
  const prevY = avatarCropState.panY;
  avatarCropState.rotationDeg = (((avatarCropState.rotationDeg + deltaDeg) % 360) + 360) % 360;
  if (deltaDeg > 0) {
    avatarCropState.panX = -prevY;
    avatarCropState.panY = prevX;
  } else if (deltaDeg < 0) {
    avatarCropState.panX = prevY;
    avatarCropState.panY = -prevX;
  }
  clampAvatarCropPan();
  drawAvatarCropStage();
}

function resetAvatarCropTransform() {
  avatarCropState.rotationDeg = 0;
  avatarCropState.panX = 0;
  avatarCropState.panY = 0;
  setAvatarCropZoom(1);
}

function exportCroppedAvatarDataUrl() {
  const { sourceCanvas, width, height, rotationDeg, panX, panY, cropBoxSize } = avatarCropState;
  const { scale } = getAvatarCropMetrics();
  const outSize = 192;
  const outRatio = outSize / cropBoxSize;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = outSize;
  outCanvas.height = outSize;
  const octx = outCanvas.getContext("2d");
  if (!octx) {
    throw new Error("Could not process cropped photo.");
  }

  octx.fillStyle = "#101014";
  octx.fillRect(0, 0, outSize, outSize);
  octx.translate(outSize / 2 + panX * outRatio, outSize / 2 + panY * outRatio);
  octx.rotate((rotationDeg * Math.PI) / 180);
  octx.scale(scale * outRatio, scale * outRatio);
  octx.drawImage(sourceCanvas, -width / 2, -height / 2, width, height);

  const webpTest = outCanvas.toDataURL("image/webp", 0.85);
  const mime = webpTest.startsWith("data:image/webp") ? "image/webp" : "image/jpeg";
  for (const quality of [0.85, 0.72, 0.58]) {
    const encoded = outCanvas.toDataURL(mime, quality);
    if (encoded.length <= 140000) return encoded;
  }
  return outCanvas.toDataURL("image/jpeg", 0.5);
}

function openAvatarCropPage(editableSource, trigger) {
  avatarCropState.sourceCanvas = editableSource.sourceCanvas;
  avatarCropState.width = editableSource.width;
  avatarCropState.height = editableSource.height;
  avatarCropState.pointers.clear();
  avatarCropState.lastPinchDist = null;
  avatarCropState.isInteracting = false;
  if (avatarCropError) avatarCropError.hidden = true;
  if (avatarCropConfirm) {
    avatarCropConfirm.disabled = false;
    avatarCropConfirm.textContent = "Save Photo";
  }
  avatarCropModal.open(trigger);
  syncAvatarCropStageDimensions();
  resetAvatarCropTransform();
  requestAnimationFrame(() => {
    if (!avatarCropBackdrop?.hidden) {
      syncAvatarCropStageDimensions();
      drawAvatarCropStage();
    }
  });
}

avatarCropZoom?.addEventListener("input", () => {
  setAvatarCropZoom(Number.parseFloat(avatarCropZoom.value) || 1);
});

avatarCropRotateLeft?.addEventListener("click", () => rotateAvatarCrop(-90));
avatarCropRotateRight?.addEventListener("click", () => rotateAvatarCrop(90));
avatarCropReset?.addEventListener("click", resetAvatarCropTransform);

avatarCropCanvas?.addEventListener("pointerdown", (event) => {
  if (!avatarCropState.sourceCanvas) return;
  event.preventDefault();
  avatarCropCanvas.setPointerCapture?.(event.pointerId);
  avatarCropState.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  avatarCropState.isInteracting = true;
  avatarCropCanvas.classList.add("is-dragging");
  if (avatarCropState.pointers.size === 2) {
    const pts = [...avatarCropState.pointers.values()];
    avatarCropState.lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }
  drawAvatarCropStage();
});

avatarCropCanvas?.addEventListener("pointermove", (event) => {
  if (!avatarCropState.pointers.has(event.pointerId)) return;
  event.preventDefault();
  const prev = avatarCropState.pointers.get(event.pointerId);
  const next = { x: event.clientX, y: event.clientY };
  avatarCropState.pointers.set(event.pointerId, next);

  if (avatarCropState.pointers.size === 1) {
    avatarCropState.panX += next.x - prev.x;
    avatarCropState.panY += next.y - prev.y;
    clampAvatarCropPan();
    drawAvatarCropStage();
  } else if (avatarCropState.pointers.size === 2) {
    const pts = [...avatarCropState.pointers.values()];
    const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    if (avatarCropState.lastPinchDist && avatarCropState.lastPinchDist > 0) {
      const ratio = dist / avatarCropState.lastPinchDist;
      setAvatarCropZoom(avatarCropState.zoom * ratio);
    }
    avatarCropState.lastPinchDist = dist;
  }
});

const endAvatarCropPointer = (event) => {
  avatarCropState.pointers.delete(event.pointerId);
  if (avatarCropState.pointers.size < 2) {
    avatarCropState.lastPinchDist = null;
  }
  if (avatarCropState.pointers.size === 0) {
    avatarCropState.isInteracting = false;
    avatarCropCanvas?.classList.remove("is-dragging");
    drawAvatarCropStage();
  }
};

avatarCropCanvas?.addEventListener("pointerup", endAvatarCropPointer);
avatarCropCanvas?.addEventListener("pointercancel", endAvatarCropPointer);
avatarCropCanvas?.addEventListener(
  "wheel",
  (event) => {
    if (!avatarCropState.sourceCanvas) return;
    event.preventDefault();
    const step = event.deltaY < 0 ? 0.12 : -0.12;
    setAvatarCropZoom(avatarCropState.zoom + step);
  },
  { passive: false }
);

window.addEventListener("resize", () => {
  if (avatarCropBackdrop && !avatarCropBackdrop.hidden) {
    syncAvatarCropStageDimensions();
    drawAvatarCropStage();
  }
});

avatarCropConfirm?.addEventListener("click", async () => {
  if (!currentUserProfile || !avatarCropState.sourceCanvas) return;
  if (avatarCropError) avatarCropError.hidden = true;
  avatarCropConfirm.disabled = true;
  avatarCropConfirm.textContent = "Saving...";
  try {
    const dataUrl = exportCroppedAvatarDataUrl();
    currentUserProfile = await updateOwnProfile(currentUserProfile, { avatar: dataUrl });
    updateAuthUI();
    avatarCropModal.close();
  } catch (err) {
    if (avatarCropError) {
      avatarCropError.textContent = err?.message || "Could not save profile photo.";
      avatarCropError.hidden = false;
    }
  } finally {
    avatarCropConfirm.disabled = false;
    avatarCropConfirm.textContent = "Save Photo";
  }
});

profileAvatarTrigger?.addEventListener("click", () => profileAvatarInput?.click());
profileAvatarInput?.addEventListener("change", async () => {
  const file = profileAvatarInput.files?.[0];
  profileAvatarInput.value = "";
  if (!file || !currentUserProfile) return;
  try {
    const editable = await loadEditableAvatarSource(file);
    openAvatarCropPage(editable, profileAvatarTrigger);
  } catch {
    // Ignore invalid file
  }
});

profileAvatarRemove?.addEventListener("click", async () => {
  if (!currentUserProfile) return;
  currentUserProfile = await updateOwnProfile(currentUserProfile, { avatar: null });
  if (profileAvatarInput) profileAvatarInput.value = "";
  updateAuthUI();
});

let signupUsernameCheckTimer = null;
function syncSignupUsernameHint() {
  if (signupStep2Error) signupStep2Error.hidden = true;
  if (!signupUsernameHint || !signupUsername) return;

  const normalized = normalizeUsername(signupUsername.value);
  if (signupUsernameCheckTimer) clearTimeout(signupUsernameCheckTimer);

  if (document.activeElement !== signupUsername) {
    signupUsernameHint.hidden = true;
    return;
  }

  if (!normalized) {
    signupUsernameHint.className = "field-hint";
    signupUsernameHint.textContent = "3–24 characters: lowercase letters, numbers, _ or .";
    signupUsernameHint.hidden = false;
    return;
  }
  if (!isValidUsername(normalized)) {
    signupUsernameHint.className = "field-hint";
    signupUsernameHint.textContent = "Use 3–24 lowercase letters, numbers, _ or .";
    signupUsernameHint.hidden = false;
    return;
  }

  signupUsernameHint.className = "field-hint";
  signupUsernameHint.textContent = "Checking availability...";
  signupUsernameHint.hidden = false;
  signupUsernameCheckTimer = setTimeout(async () => {
    try {
      const check = await checkUsernameAvailable(normalized);
      if (
        !check.valid ||
        document.activeElement !== signupUsername ||
        normalizeUsername(signupUsername.value) !== check.username
      ) {
        return;
      }
      signupUsernameHint.className = check.available ? "field-hint field-hint--ok" : "field-hint";
      signupUsernameHint.textContent = check.available
        ? `@${check.username} is available`
        : `@${check.username} is already taken`;
      signupUsernameHint.hidden = false;
    } catch {
      // ignore
    }
  }, 280);
}

signupUsername?.addEventListener("focus", syncSignupUsernameHint);
signupUsername?.addEventListener("input", syncSignupUsernameHint);
signupUsername?.addEventListener("blur", () => {
  if (signupUsernameCheckTimer) clearTimeout(signupUsernameCheckTimer);
  if (signupUsernameHint) signupUsernameHint.hidden = true;
});

let profileUsernameCheckTimer = null;
function syncProfileUsernameHint() {
  if (profileDetailsError) profileDetailsError.hidden = true;
  if (profileDetailsStatus) profileDetailsStatus.hidden = true;
  if (!profileUsernameHint || !profileUsernameInput) return;

  const normalized = normalizeUsername(profileUsernameInput.value);
  if (profileUsernameCheckTimer) clearTimeout(profileUsernameCheckTimer);

  if (document.activeElement !== profileUsernameInput) {
    profileUsernameHint.hidden = true;
    return;
  }

  if (!normalized) {
    profileUsernameHint.className = "field-hint";
    profileUsernameHint.textContent = "3–24 characters: lowercase letters, numbers, _ or .";
    profileUsernameHint.hidden = false;
    return;
  }
  if (!isValidUsername(normalized)) {
    profileUsernameHint.className = "field-hint";
    profileUsernameHint.textContent = "Use 3–24 lowercase letters, numbers, _ or .";
    profileUsernameHint.hidden = false;
    return;
  }
  if (currentUserProfile && normalized === currentUserProfile.username) {
    profileUsernameHint.className = "field-hint";
    profileUsernameHint.textContent = "3–24 characters: lowercase letters, numbers, _ or .";
    profileUsernameHint.hidden = false;
    return;
  }

  profileUsernameHint.className = "field-hint";
  profileUsernameHint.textContent = "Checking availability...";
  profileUsernameHint.hidden = false;
  profileUsernameCheckTimer = setTimeout(async () => {
    try {
      const check = await checkUsernameAvailable(normalized);
      if (!check.valid || document.activeElement !== profileUsernameInput) return;
      if (!currentUserProfile || check.username === currentUserProfile.username) {
        profileUsernameHint.className = "field-hint";
        profileUsernameHint.textContent = "3–24 characters: lowercase letters, numbers, _ or .";
        profileUsernameHint.hidden = false;
        return;
      }
      if (normalizeUsername(profileUsernameInput.value) !== check.username) return;
      profileUsernameHint.className = check.available ? "field-hint field-hint--ok" : "field-hint";
      profileUsernameHint.textContent = check.available
        ? `@${check.username} is available`
        : `@${check.username} is already taken`;
      profileUsernameHint.hidden = false;
    } catch {
      // ignore
    }
  }, 280);
}

profileUsernameInput?.addEventListener("focus", syncProfileUsernameHint);
profileUsernameInput?.addEventListener("input", syncProfileUsernameHint);
profileUsernameInput?.addEventListener("blur", () => {
  if (profileUsernameCheckTimer) clearTimeout(profileUsernameCheckTimer);
  if (profileUsernameHint) profileUsernameHint.hidden = true;
});

let profilePhoneCheckTimer = null;
function syncProfilePhoneHint() {
  if (profileDetailsError) profileDetailsError.hidden = true;
  if (profileDetailsStatus) profileDetailsStatus.hidden = true;
  if (!profilePhoneHint || !profilePhoneInput) return;

  const raw = profilePhoneInput.value.trim();
  if (profilePhoneCheckTimer) clearTimeout(profilePhoneCheckTimer);

  if (document.activeElement !== profilePhoneInput) {
    profilePhoneHint.hidden = true;
    return;
  }

  if (!raw) {
    profilePhoneHint.className = "field-hint";
    profilePhoneHint.textContent = "10-digit Indian mobile or +country code";
    profilePhoneHint.hidden = false;
    return;
  }

  const normalized = normalizePhone(raw);
  if (!isValidPhone(normalized)) {
    profilePhoneHint.className = "field-hint";
    profilePhoneHint.textContent = "Enter a valid mobile number (7–15 digits)";
    profilePhoneHint.hidden = false;
    return;
  }
  if (currentUserProfile && normalized === currentUserProfile.phone) {
    profilePhoneHint.className = "field-hint";
    profilePhoneHint.textContent = "10-digit Indian mobile or +country code";
    profilePhoneHint.hidden = false;
    return;
  }

  profilePhoneHint.className = "field-hint";
  profilePhoneHint.textContent = "Checking availability...";
  profilePhoneHint.hidden = false;
  profilePhoneCheckTimer = setTimeout(async () => {
    try {
      const check = await checkPhoneAvailable(normalized);
      if (!check.valid || document.activeElement !== profilePhoneInput) return;
      if (!currentUserProfile || check.phone === currentUserProfile.phone) {
        profilePhoneHint.className = "field-hint";
        profilePhoneHint.textContent = "10-digit Indian mobile or +country code";
        profilePhoneHint.hidden = false;
        return;
      }
      if (normalizePhone(profilePhoneInput.value) !== check.phone) return;
      profilePhoneHint.className = check.available ? "field-hint field-hint--ok" : "field-hint";
      profilePhoneHint.textContent = check.available
        ? `${check.phone} is available`
        : `${check.phone} is already registered`;
      profilePhoneHint.hidden = false;
    } catch {
      // ignore
    }
  }, 280);
}

profilePhoneInput?.addEventListener("focus", syncProfilePhoneHint);
profilePhoneInput?.addEventListener("input", syncProfilePhoneHint);
profilePhoneInput?.addEventListener("blur", () => {
  if (profilePhoneCheckTimer) clearTimeout(profilePhoneCheckTimer);
  if (profilePhoneHint) profilePhoneHint.hidden = true;
});

txCustomAmountInput?.addEventListener("focus", () => {
  if (txCustomAmountHint) txCustomAmountHint.hidden = false;
});
txCustomAmountInput?.addEventListener("blur", () => {
  if (txCustomAmountHint) txCustomAmountHint.hidden = true;
});

txCustomNoteInput?.addEventListener("focus", () => {
  if (txCustomNoteHint) txCustomNoteHint.hidden = false;
});
txCustomNoteInput?.addEventListener("blur", () => {
  if (txCustomNoteHint) txCustomNoteHint.hidden = true;
});

profileDetailsForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!currentUserProfile) return;
  if (profileUsernameCheckTimer) clearTimeout(profileUsernameCheckTimer);
  if (profilePhoneCheckTimer) clearTimeout(profilePhoneCheckTimer);
  if (profileDetailsError) profileDetailsError.hidden = true;
  if (profileDetailsStatus) profileDetailsStatus.hidden = true;

  const nextName = profileNameInput?.value.trim() || "";
  const nextUsername = normalizeUsername(profileUsernameInput?.value || "");
  const nextPhone = normalizePhone(profilePhoneInput?.value || "");

  if (!nextName) {
    showError(profileDetailsError, "Display name cannot be empty.", profileNameInput);
    return;
  }
  if (!isValidUsername(nextUsername)) {
    showError(
      profileDetailsError,
      "Username must be 3–24 characters using letters, numbers, _ or .",
      profileUsernameInput
    );
    return;
  }
  if (!isValidPhone(nextPhone)) {
    showError(profileDetailsError, "Please enter a valid mobile number.", profilePhoneInput);
    return;
  }

  if (profileDetailsSave) {
    profileDetailsSave.disabled = true;
    profileDetailsSave.textContent = "Saving...";
  }

  try {
    let updated = currentUserProfile;
    if (nextName !== updated.name) {
      updated = await updateOwnProfile(updated, { name: nextName });
    }
    if (nextUsername !== updated.username) {
      updated = await updateOwnUsername(updated, nextUsername);
    }
    if (nextPhone !== updated.phone) {
      updated = await updateOwnPhone(updated, nextPhone);
    }
    currentUserProfile = updated;
    updateAuthUI();
    renderAdminOverview();
    if (profileUsernameHint) profileUsernameHint.hidden = true;
    if (profilePhoneHint) profilePhoneHint.hidden = true;
    if (profileDetailsStatus) {
      profileDetailsStatus.textContent = "Profile updated.";
      profileDetailsStatus.hidden = false;
    }
  } catch (err) {
    showError(profileDetailsError, err?.message || "Could not update profile.");
  } finally {
    if (profileDetailsSave) {
      profileDetailsSave.disabled = false;
      profileDetailsSave.textContent = "Save Changes";
    }
  }
});

profileEmailToggleBtn?.addEventListener("click", () => {
  if (!profileEmailPanel) return;
  const opening = profileEmailPanel.hidden;
  if (opening) {
    resetProfileEmailUI();
    profileEmailPanel.hidden = false;
    if (profileNewEmail && currentUserProfile?.email) {
      profileNewEmail.value = currentUserProfile.email;
    }
    profileNewEmail?.focus();
  } else {
    resetProfileEmailUI();
  }
});

profileEmailCancelBtn?.addEventListener("click", () => resetProfileEmailUI());

profileEmailPanel?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!currentUserProfile) return;
  if (profileEmailError) profileEmailError.hidden = true;
  if (profileEmailStatus) profileEmailStatus.hidden = true;

  const nextEmail = profileNewEmail?.value.trim().toLowerCase() || "";
  const currentPw = profileEmailPassword?.value || "";

  if (!nextEmail || !nextEmail.includes("@") || nextEmail.length > 120) {
    showError(profileEmailError, "Please enter a valid email address.", profileNewEmail);
    return;
  }
  if (nextEmail === currentUserProfile.email) {
    showError(profileEmailError, "Enter a new email different from your current one.", profileNewEmail);
    return;
  }
  if (!currentPw) {
    showError(
      profileEmailError,
      "Enter your current password to verify email change.",
      profileEmailPassword
    );
    return;
  }

  if (profileEmailSaveBtn) {
    profileEmailSaveBtn.disabled = true;
    profileEmailSaveBtn.textContent = "Updating...";
  }

  try {
    const result = await changeAccountEmail(currentUserProfile, nextEmail, currentPw);
    if (result.status === "updated" && result.profile) {
      currentUserProfile = result.profile;
      updateAuthUI();
      renderAdminOverview();
      resetProfileEmailUI({ clearStatus: false });
      if (profileEmailStatus) {
        profileEmailStatus.textContent = `Email updated to ${result.profile.email}.`;
        profileEmailStatus.hidden = false;
      }
    } else if (result.status === "verification-sent") {
      resetProfileEmailUI({ clearStatus: false });
      if (profileEmailStatus) {
        profileEmailStatus.textContent = `Verification link sent to ${result.email}. Confirm it in your inbox, then log in again with your new email.`;
        profileEmailStatus.hidden = false;
      }
    }
  } catch (err) {
    const msg =
      err?.code === "auth/wrong-password" || err?.code === "auth/invalid-credential"
        ? "Incorrect current password."
        : friendlyAuthError(err);
    showError(profileEmailError, msg);
  } finally {
    if (profileEmailSaveBtn) {
      profileEmailSaveBtn.disabled = false;
      profileEmailSaveBtn.textContent = "Update Email";
    }
  }
});

profilePwToggleBtn?.addEventListener("click", () => {
  if (!profilePwPanel) return;
  const opening = profilePwPanel.hidden;
  if (opening) {
    resetProfilePasswordUI();
    profilePwPanel.hidden = false;
    profileCurrentPassword?.focus();
  } else {
    resetProfilePasswordUI();
  }
});

[profilePwCancelBtn, profilePwCancel2Btn].forEach((btn) => {
  btn?.addEventListener("click", () => resetProfilePasswordUI());
});

profilePwVerifyBtn?.addEventListener("click", async () => {
  if (profilePwVerifyError) profilePwVerifyError.hidden = true;
  const currentPw = profileCurrentPassword?.value || "";
  if (!currentPw) {
    showError(profilePwVerifyError, "Enter your current password.", profileCurrentPassword);
    return;
  }

  profilePwVerifyBtn.disabled = true;
  profilePwVerifyBtn.textContent = "Verifying...";

  try {
    await verifyCurrentPassword(currentPw);
    if (profilePwVerifyStep) profilePwVerifyStep.hidden = true;
    if (profilePwUpdateStep) profilePwUpdateStep.hidden = false;
    if (profileCurrentPassword) profileCurrentPassword.value = "";
    profileNewPassword?.focus();
  } catch (err) {
    const msg =
      err?.code === "auth/wrong-password" || err?.code === "auth/invalid-credential"
        ? "Incorrect current password."
        : friendlyAuthError(err);
    showError(profilePwVerifyError, msg, profileCurrentPassword);
  } finally {
    profilePwVerifyBtn.disabled = false;
    profilePwVerifyBtn.textContent = "Verify Password";
  }
});

profilePwUpdateStep?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (profilePwError) profilePwError.hidden = true;
  if (profilePwStatus) profilePwStatus.hidden = true;

  const newPw = profileNewPassword?.value || "";
  const confirmPw = profileConfirmPassword?.value || "";

  if (newPw.length < 6) {
    showError(profilePwError, "New password must be at least 6 characters.", profileNewPassword);
    return;
  }
  if (newPw !== confirmPw) {
    showError(profilePwError, "Passwords do not match.", profileConfirmPassword);
    return;
  }

  if (profilePwSaveBtn) {
    profilePwSaveBtn.disabled = true;
    profilePwSaveBtn.textContent = "Updating...";
  }

  try {
    await changeAccountPassword(newPw);
    resetProfilePasswordUI({ clearStatus: false });
    if (profilePwStatus) {
      profilePwStatus.textContent = "Password updated.";
      profilePwStatus.hidden = false;
    }
  } catch (err) {
    if (err?.code === "auth/requires-recent-login") {
      if (profilePwVerifyStep) profilePwVerifyStep.hidden = false;
      if (profilePwUpdateStep) profilePwUpdateStep.hidden = true;
      showError(
        profilePwVerifyError,
        "Verification expired. Verify your current password again.",
        profileCurrentPassword
      );
      return;
    }
    showError(profilePwError, friendlyAuthError(err), profileNewPassword);
  } finally {
    if (profilePwSaveBtn) {
      profilePwSaveBtn.disabled = false;
      profilePwSaveBtn.textContent = "Update Password";
    }
  }
});

function showError(el, message, focusTarget = null) {
  if (el) {
    el.textContent = message;
    el.hidden = false;
  }
  focusTarget?.focus();
}

function friendlyAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
    return "Incorrect login ID or password.";
  }
  if (code === "auth/user-not-found") {
    return "No account found with those details.";
  }
  if (code === "auth/email-already-in-use") {
    return "An account with this email already exists.";
  }
  if (code === "auth/weak-password") {
    return "Password must be at least 6 characters.";
  }
  return err?.message || "Something went wrong. Please try again.";
}

// ===============================================================
// Cloud Subscriptions & Link Auto-Migration
// ===============================================================

function teardownCloudSubscriptions() {
  cloudUnsubs.forEach((unsub) => {
    try {
      unsub();
    } catch {
      // ignore
    }
  });
  cloudUnsubs = [];
  cloudLinkUnsubs.forEach((unsub) => {
    try {
      unsub();
    } catch {
      // ignore
    }
  });
  cloudLinkUnsubs.clear();
  cloudLinkTxMap.clear();
  cloudFriends = [];
  cloudPrivateEntries = [];
  cloudLinks = [];
  cloudNotifications = [];
  cloudFriendsLoaded = false;
  cloudPrivateLoaded = false;
  cloudLinksLoaded = false;
  cloudNotificationsLoaded = false;
  cloudNotificationsFallbackMode = false;
  knownNotifIds.clear();
  announcedLiveNotifIds.clear();
  baselineFallbackLinkKeys.clear();
  baselineFallbackTxKeys.clear();
  fallbackBaselinesReady = false;
  importPromptOfferedForUid = null;
  awaySummaryOfferedForUid = null;
  if (importPromptTimer) {
    clearTimeout(importPromptTimer);
    importPromptTimer = null;
  }
  if (awaySummaryTimer) {
    clearTimeout(awaySummaryTimer);
    awaySummaryTimer = null;
  }
  hideLiveNotifToast();
  adminRecord = null;
  adminSnapshot = null;
}

// ===============================================================
// Live Alerts & While-You-Were-Away Catch-Up Summary
// ===============================================================

function getNotifSeenAt(uid) {
  if (!uid) return 0;
  const raw = localStorage.getItem(`${STORAGE_KEY_NOTIF_SEEN_PREFIX}${uid}`);
  const parsed = Number.parseInt(raw || "", 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function setNotifSeenAt(uid, ts = Date.now()) {
  if (!uid) return;
  localStorage.setItem(`${STORAGE_KEY_NOTIF_SEEN_PREFIX}${uid}`, String(ts));
}

function getLocalReadNotifIds(uid) {
  if (!uid) return new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(`${STORAGE_KEY_NOTIF_READ_PREFIX}${uid}`) || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function addLocalReadNotifIds(uid, ids) {
  if (!uid || !ids?.length) return;
  const existing = getLocalReadNotifIds(uid);
  ids.forEach((id) => existing.add(id));
  const trimmed = [...existing].slice(-250);
  localStorage.setItem(`${STORAGE_KEY_NOTIF_READ_PREFIX}${uid}`, JSON.stringify(trimmed));
}

function buildFallbackNotifications() {
  if (!isCloudMode() || !currentUserProfile?.uid) return [];
  const uid = currentUserProfile.uid;
  const seenAt = getNotifSeenAt(uid);
  const readSet = getLocalReadNotifIds(uid);
  const items = [];

  cloudLinks.forEach((link) => {
    const otherUid = link.users?.find((u) => u !== uid);
    const otherProfile = otherUid ? link.profiles?.[otherUid] || {} : {};
    if (link.status === "pending" && link.requestedBy !== uid) {
      const id = `link-req-${link.id}-${link.createdAt || 0}`;
      items.push({
        id,
        recipientUid: uid,
        actorUid: otherUid || "",
        actorName: otherProfile.name || otherProfile.username || "Friend",
        actorUsername: otherProfile.username || null,
        type: "request_received",
        direction: null,
        amount: null,
        note: "",
        linkId: link.id,
        read: readSet.has(id),
        timestamp: link.createdAt || link.updatedAt || Date.now(),
        synthetic: true,
      });
    } else if (link.status === "accepted" && link.requestedBy === uid) {
      const ts = link.updatedAt || link.createdAt || 0;
      if (seenAt && ts <= seenAt && !readSet.has(`link-acc-${link.id}-${ts}`)) {
        // Still allow unread if unseen before
      }
      if (!seenAt || ts > seenAt || readSet.has(`link-acc-${link.id}-${ts}`)) {
        const id = `link-acc-${link.id}-${ts}`;
        items.push({
          id,
          recipientUid: uid,
          actorUid: otherUid || "",
          actorName: otherProfile.name || otherProfile.username || "Friend",
          actorUsername: otherProfile.username || null,
          type: "request_accepted",
          direction: null,
          amount: null,
          note: "",
          linkId: link.id,
          read: readSet.has(id) || (seenAt > 0 && ts <= seenAt),
          timestamp: ts,
          synthetic: true,
        });
      }
    }
  });

  cloudLinks
    .filter((l) => l.status === "accepted")
    .forEach((link) => {
      const otherUid = link.users?.find((u) => u !== uid);
      const otherProfile = otherUid ? link.profiles?.[otherUid] || {} : {};
      const txs = cloudLinkTxMap.get(link.id) || [];
      txs.forEach((tx) => {
        if (!tx.createdBy || tx.createdBy === uid) return;
        const ts = tx.timestamp || tx.updatedAt || 0;
        const id = `tx-${link.id}-${tx.id}`;
        const isSettled = tx.type === "settled";
        items.push({
          id,
          recipientUid: uid,
          actorUid: tx.createdBy,
          actorName: otherProfile.name || otherProfile.username || "Friend",
          actorUsername: otherProfile.username || null,
          type: isSettled ? "settled" : "tx_added",
          direction: isSettled ? null : tx.creditorId === uid ? "give" : "receive",
          amount: isSettled ? null : tx.amount,
          note: tx.note || "",
          linkId: link.id,
          read: readSet.has(id) || (seenAt > 0 && ts <= seenAt),
          timestamp: ts,
          synthetic: true,
        });
      });
    });

  return items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)).slice(0, 60);
}

function getActiveNotifications() {
  if (!isCloudMode() || !currentUserProfile?.uid) return [];
  if (cloudNotificationsFallbackMode) {
    return buildFallbackNotifications();
  }

  const uid = currentUserProfile.uid;
  const readSet = getLocalReadNotifIds(uid);
  const items = cloudNotifications.map((n) => ({
    ...n,
    read: Boolean(n.read) || readSet.has(n.id),
  }));

  const existingReqLinks = new Set(
    items.filter((n) => n.type === "request_received" && n.linkId).map((n) => n.linkId)
  );
  getIncomingLinkRequests().forEach((link) => {
    if (existingReqLinks.has(link.id)) return;
    const otherUid = link.users?.find((u) => u !== uid);
    const otherProfile = otherUid ? link.profiles?.[otherUid] || {} : {};
    const id = `link-req-${link.id}`;
    items.push({
      id,
      recipientUid: uid,
      actorUid: otherUid || "",
      actorName: otherProfile.name || otherProfile.username || "Friend",
      actorUsername: otherProfile.username || null,
      type: "request_received",
      direction: null,
      amount: null,
      note: "",
      linkId: link.id,
      read: readSet.has(id),
      timestamp: link.createdAt || link.updatedAt || Date.now(),
      synthetic: true,
    });
  });

  return items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
}

function describeNotification(notif) {
  const actor = notif.actorName || (notif.actorUsername ? `@${notif.actorUsername}` : "Someone");
  const amt =
    typeof notif.amount === "number" && notif.amount > 0
      ? formatMoney(notif.amount, { signed: false })
      : "";
  const timeText = notif.timestamp ? formatTimestamp(notif.timestamp) : "";
  const notePart = notif.note ? notif.note.trim() : "";
  const subtitle = [notePart, timeText].filter(Boolean).join(" · ") || "Just now";

  switch (notif.type) {
    case "request_received":
      return { title: `${actor} sent a link request`, subtitle, amountText: "Request", tone: "accent" };
    case "request_accepted":
      return { title: `${actor} accepted your request`, subtitle, amountText: "Linked", tone: "teal" };
    case "request_declined":
      return { title: `${actor} declined your request`, subtitle, amountText: "Declined", tone: "coral" };
    case "unlinked":
      return { title: `${actor} unlinked ledgers`, subtitle, amountText: "Unlinked", tone: "coral" };
    case "tx_added":
      if (notif.direction === "give") {
        return {
          title: `${actor} added ${amt ? `−${amt}` : "an entry"}`,
          subtitle,
          amountText: amt ? formatMoney(-notif.amount) : "",
          tone: "coral",
        };
      }
      return {
        title: `${actor} added ${amt ? `+${amt}` : "an entry"}`,
        subtitle,
        amountText: amt ? formatMoney(notif.amount) : "",
        tone: "teal",
      };
    case "tx_updated":
      return {
        title: `${actor} updated an entry`,
        subtitle,
        amountText: amt
          ? formatMoney(notif.direction === "give" ? -notif.amount : notif.amount)
          : "",
        tone: "accent",
      };
    case "tx_deleted":
      return {
        title: `${actor} deleted an entry`,
        subtitle,
        amountText: amt
          ? formatMoney(notif.direction === "give" ? -notif.amount : notif.amount)
          : "",
        tone: "coral",
      };
    case "settled":
      return { title: `${actor} marked as Settled`, subtitle, amountText: "Settled", tone: "teal" };
    default:
      return { title: `${actor} updated your ledger`, subtitle, amountText: "", tone: "accent" };
  }
}

function notifIdToAndroidInt(rawId) {
  const str = String(rawId || "");
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return (Math.abs(hash) % 2147483000) + 1;
}

async function showBrowserNotification(notif) {
  const permission = getEffectiveNotificationPermission();
  if (!osNotifsEnabled || permission !== "granted") {
    return;
  }
  const { title, subtitle } = describeNotification(notif);

  if (isNativeCapacitorApp && nativeLocalNotifications) {
    try {
      await ensureNativeNotificationChannel();
      await nativeLocalNotifications.schedule({
        notifications: [
          {
            id: notifIdToAndroidInt(notif.id),
            title,
            body: subtitle,
            channelId: "settlr_activity",
            smallIcon: "ic_stat_settlr",
            extra: notif,
          },
        ],
      });
    } catch {
      // ignore native schedule failure
    }
    return;
  }

  const options = {
    body: subtitle,
    icon: "assets/icon-192.png",
    badge: "assets/icon-192.png",
    tag: `settlr-${notif.id}`,
    renotify: true,
  };
  if (swRegistrationRef && typeof swRegistrationRef.showNotification === "function") {
    swRegistrationRef.showNotification(title, options).catch(() => {});
  } else {
    try {
      const n = new Notification(title, options);
      n.onclick = () => {
        window.focus();
        n.close();
      };
    } catch {
      // ignore
    }
  }
}

function hideLiveNotifToast() {
  if (liveToastTimer) {
    clearTimeout(liveToastTimer);
    liveToastTimer = null;
  }
  activeToastNotif = null;
  if (!liveNotifToast) return;
  liveNotifToast.classList.remove("is-visible");
  window.setTimeout(() => {
    if (!liveNotifToast.classList.contains("is-visible")) {
      liveNotifToast.hidden = true;
    }
  }, 290);
}

function showLiveNotifToast(notif) {
  if (!liveNotifToast || !liveNotifTitle || !liveNotifSub) return;
  const { title, subtitle, tone } = describeNotification(notif);
  activeToastNotif = notif;
  liveNotifTitle.textContent = title;
  liveNotifSub.textContent = subtitle;
  liveNotifDot?.classList.remove("live-notif-dot--teal", "live-notif-dot--coral");
  if (tone === "teal") liveNotifDot?.classList.add("live-notif-dot--teal");
  else if (tone === "coral") liveNotifDot?.classList.add("live-notif-dot--coral");

  liveNotifToast.hidden = false;
  void liveNotifToast.offsetWidth;
  liveNotifToast.classList.add("is-visible");

  if (liveToastTimer) clearTimeout(liveToastTimer);
  liveToastTimer = setTimeout(hideLiveNotifToast, 4600);
}

function announceLiveNotification(notif) {
  if (!notif || announcedLiveNotifIds.has(notif.id)) return;
  announcedLiveNotifIds.add(notif.id);
  showLiveNotifToast(notif);
  showBrowserNotification(notif);
}

async function markSingleNotificationRead(notif) {
  if (!isCloudMode() || !currentUserProfile?.uid || !notif) return;
  const uid = currentUserProfile.uid;
  addLocalReadNotifIds(uid, [notif.id]);
  setNotifSeenAt(uid, Date.now());
  if (!notif.synthetic && !cloudNotificationsFallbackMode) {
    await markNotificationRead(uid, notif.id).catch(() => {});
  }
  updateNotificationsUI();
}

async function markDisplayedNotificationsRead(items) {
  if (!isCloudMode() || !currentUserProfile?.uid) return;
  const uid = currentUserProfile.uid;
  const unread = (items || getActiveNotifications()).filter((n) => !n.read);
  if (unread.length === 0) {
    setNotifSeenAt(uid, Date.now());
    return;
  }
  addLocalReadNotifIds(uid, unread.map((n) => n.id));
  setNotifSeenAt(uid, Date.now());
  const cloudIds = unread.filter((n) => !n.synthetic).map((n) => n.id);
  if (cloudIds.length > 0 && !cloudNotificationsFallbackMode) {
    await markAllNotificationsRead(uid, cloudIds).catch(() => {});
  }
  updateNotificationsUI();
}

function handleNotificationNavigation(notif) {
  if (!notif) return;
  markSingleNotificationRead(notif);
  notificationsModal.close();

  if (notif.type === "request_received" || notif.type === "request_declined" || notif.type === "unlinked") {
    setActiveView("friends");
    return;
  }
  if (notif.type === "tx_deleted") {
    setActiveView("history");
    return;
  }
  const friend =
    getAllFriends().find(
      (f) => (notif.linkId && f.linkId === notif.linkId) || (notif.actorUid && f.linkedUid === notif.actorUid)
    ) || null;
  if (friend) {
    setActiveView("home");
    openPersonHistoryModal(friend.id);
  } else {
    setActiveView("history");
  }
}

function renderNotificationsList({ awaySummary = false } = {}) {
  if (!notifList || !notificationsEmpty) return;
  const all = getActiveNotifications();
  const unread = all.filter((n) => !n.read);
  const displayItems = awaySummary && unread.length > 0 ? unread : all;

  if (notificationsTitle) {
    notificationsTitle.textContent = awaySummary && unread.length > 0 ? "While you were away" : "Activity";
  }
  if (notificationsSubtitle) {
    if (unread.length > 0) {
      notificationsSubtitle.textContent = `${unread.length} unread ${unread.length === 1 ? "update" : "updates"}`;
      notificationsSubtitle.hidden = false;
    } else {
      notificationsSubtitle.hidden = true;
    }
  }
  if (notificationsDoneBtn) {
    notificationsDoneBtn.textContent = unread.length > 0 ? "Got it" : "Done";
  }
  if (notificationsClearBtn) {
    notificationsClearBtn.hidden = all.length === 0 || cloudNotificationsFallbackMode || awaySummary;
  }

  if (notifSummaryChips) {
    const counts = {
      requests: unread.filter((n) => n.type === "request_received").length,
      accepted: unread.filter((n) => n.type === "request_accepted").length,
      declined: unread.filter((n) => n.type === "request_declined" || n.type === "unlinked").length,
      entries: unread.filter((n) => n.type === "tx_added" || n.type === "tx_updated" || n.type === "tx_deleted").length,
      settled: unread.filter((n) => n.type === "settled").length,
    };
    const chips = [];
    if (counts.requests) chips.push({ text: `${counts.requests} request${counts.requests > 1 ? "s" : ""}`, cls: "" });
    if (counts.accepted) chips.push({ text: `${counts.accepted} accepted`, cls: "notif-summary-chip--teal" });
    if (counts.declined) chips.push({ text: `${counts.declined} declined`, cls: "notif-summary-chip--coral" });
    if (counts.entries) chips.push({ text: `${counts.entries} ${counts.entries > 1 ? "entries" : "entry"}`, cls: "notif-summary-chip--teal" });
    if (counts.settled) chips.push({ text: `${counts.settled} settled`, cls: "notif-summary-chip--teal" });

    notifSummaryChips.innerHTML = "";
    chips.forEach((c) => {
      const span = document.createElement("span");
      span.className = `notif-summary-chip ${c.cls}`.trim();
      span.textContent = c.text;
      notifSummaryChips.appendChild(span);
    });
    notifSummaryChips.hidden = chips.length === 0;
  }

  notifList.innerHTML = "";
  displayItems.forEach((notif) => {
    const { title, subtitle, amountText, tone } = describeNotification(notif);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `notif-row${notif.read ? "" : " notif-row--unread"}`;

    const left = document.createElement("div");
    left.className = "notif-row-left";
    const dot = document.createElement("span");
    dot.className = `notif-row-dot${notif.read ? " notif-row-dot--read" : ""}`;
    dot.setAttribute("aria-hidden", "true");
    const meta = document.createElement("div");
    meta.className = "notif-row-meta";
    const titleEl = document.createElement("span");
    titleEl.className = "notif-row-title";
    titleEl.textContent = title;
    const subEl = document.createElement("span");
    subEl.className = "notif-row-sub";
    subEl.textContent = subtitle;
    meta.append(titleEl, subEl);
    left.append(dot, meta);

    btn.appendChild(left);

    if (amountText) {
      const amtEl = document.createElement("span");
      amtEl.className = "notif-row-amount";
      if (tone === "teal") amtEl.classList.add("notif-row-amount--receive");
      else if (tone === "coral") amtEl.classList.add("notif-row-amount--give");
      amtEl.textContent = amountText;
      btn.appendChild(amtEl);
    }

    btn.addEventListener("click", () => handleNotificationNavigation(notif));
    notifList.appendChild(btn);
  });

  notificationsEmpty.hidden = displayItems.length > 0;
}

function updateNotificationsUI() {
  const all = getActiveNotifications();
  const unreadCount = all.filter((n) => !n.read).length;
  if (notifBadge) {
    notifBadge.hidden = !isCloudMode() || unreadCount === 0;
    notifBadge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  }
  syncNotificationsToggleUI();
  if (notificationsBackdrop && !notificationsBackdrop.hidden) {
    renderNotificationsList();
  }
}

function openNotificationsModal({ awaySummary = false, trigger = null } = {}) {
  if (!isCloudMode() || !notificationsBackdrop) return;
  hideLiveNotifToast();
  renderNotificationsList({ awaySummary });
  notificationsModal.open(trigger);
}

function maybeOpenAwaySummary() {
  if (!isCloudMode() || !currentUserProfile?.uid) return;
  if (!cloudNotificationsLoaded || !cloudFriendsLoaded || !cloudLinksLoaded) return;
  const uid = currentUserProfile.uid;
  if (awaySummaryOfferedForUid === uid) return;
  if (importLocalBackdrop?.classList.contains("is-open") || importPromptTimer) return;
  if (notificationsBackdrop && !notificationsBackdrop.hidden) return;

  if (awaySummaryTimer) clearTimeout(awaySummaryTimer);
  awaySummaryTimer = setTimeout(() => {
    awaySummaryTimer = null;
    if (!isCloudMode() || currentUserProfile?.uid !== uid) return;
    if (awaySummaryOfferedForUid === uid) return;
    if (importLocalBackdrop?.classList.contains("is-open") || importPromptTimer) return;
    awaySummaryOfferedForUid = uid;

    const unread = getActiveNotifications().filter((n) => !n.read);
    if (unread.length > 0) {
      openNotificationsModal({ awaySummary: true });
    } else {
      setNotifSeenAt(uid, Date.now());
    }
  }, 600);
}

function notifyUserAction(recipientUid, payload) {
  if (!isCloudMode() || !currentUserProfile?.uid || !recipientUid) return;
  if (recipientUid === currentUserProfile.uid) return;
  createUserNotification(recipientUid, {
    id: createId(),
    actorUid: currentUserProfile.uid,
    actorName: currentUserProfile.name || "Friend",
    actorUsername: currentUserProfile.username || null,
    timestamp: Date.now(),
    ...payload,
  }).catch(() => {});
}

notifTrigger?.addEventListener("click", () => {
  openNotificationsModal({ awaySummary: false, trigger: notifTrigger });
});

notificationsDoneBtn?.addEventListener("click", async () => {
  await markDisplayedNotificationsRead();
  notificationsModal.close();
});

notificationsClearBtn?.addEventListener("click", async () => {
  if (!isCloudMode() || !currentUserProfile?.uid) return;
  const uid = currentUserProfile.uid;
  const cloudIds = cloudNotifications.map((n) => n.id);
  addLocalReadNotifIds(uid, getActiveNotifications().map((n) => n.id));
  setNotifSeenAt(uid, Date.now());
  if (cloudIds.length > 0 && !cloudNotificationsFallbackMode) {
    await clearUserNotifications(uid, cloudIds).catch(() => {});
  }
  updateNotificationsUI();
});

liveNotifClose?.addEventListener("click", hideLiveNotifToast);
liveNotifToastBtn?.addEventListener("click", () => {
  const notif = activeToastNotif;
  hideLiveNotifToast();
  if (notif) handleNotificationNavigation(notif);
});

document.addEventListener("visibilitychange", () => {
  if (!isCloudMode() || !currentUserProfile?.uid) return;
  if (document.visibilityState === "hidden") {
    lastAppHiddenAt = Date.now();
    const unread = getActiveNotifications().filter((n) => !n.read);
    if (unread.length === 0) {
      setNotifSeenAt(currentUserProfile.uid, Date.now());
    }
  } else if (document.visibilityState === "visible") {
    const awayDuration = lastAppHiddenAt ? Date.now() - lastAppHiddenAt : 0;
    if (awayDuration > 15000 && notificationsBackdrop?.hidden) {
      const unread = getActiveNotifications().filter((n) => !n.read);
      if (unread.length > 0) {
        openNotificationsModal({ awaySummary: true });
      }
    }
  }
});

function hasLocalLedgerData() {
  return localDirectory.length > 0 || localPeople.length > 0 || localHistoryEntries.length > 0;
}

function getLocalImportSummary() {
  syncLocalDirectory();
  const items = localDirectory.map((d) => {
    const entries = localHistoryEntries.filter((e) =>
      e.personId
        ? e.personId === d.id
        : e.personName.trim().toLowerCase() === d.name.trim().toLowerCase()
    );
    const derived = computeChronologicalDerived(entries);
    return {
      friend: d,
      entryCount: entries.length,
      balance: derived.balance,
      settled: derived.settled,
    };
  });
  return {
    friendsCount: items.length,
    entriesCount: localHistoryEntries.length,
    items,
  };
}

function openImportLocalModal(trigger = null) {
  if (!isCloudMode() || !hasLocalLedgerData() || !importLocalBackdrop) return;
  const { friendsCount, entriesCount, items } = getLocalImportSummary();
  const friendWord = friendsCount === 1 ? "friend" : "friends";
  const entryWord = entriesCount === 1 ? "entry" : "entries";

  if (importLocalSubtitle) {
    importLocalSubtitle.textContent = `${friendsCount} ${friendWord} · ${entriesCount} ${entryWord}`;
  }
  if (importLocalError) importLocalError.hidden = true;
  if (importLocalPreview) {
    importLocalPreview.innerHTML = "";
    const previewItems = items.slice(0, 5);
    importLocalPreview.hidden = previewItems.length === 0;
    previewItems.forEach(({ friend, entryCount, balance, settled }) => {
      const row = document.createElement("div");
      row.className = "import-preview-row";

      const left = document.createElement("div");
      left.className = "import-preview-left";
      const avatarEl = document.createElement("div");
      avatarEl.className = "person-avatar";
      renderAvatarContent(avatarEl, { ...friend, avatar: null });

      const meta = document.createElement("div");
      meta.className = "import-preview-meta";
      const nameEl = document.createElement("span");
      nameEl.className = "import-preview-name";
      nameEl.textContent = friend.name;
      const subEl = document.createElement("span");
      subEl.className = "import-preview-sub";
      const eWord = entryCount === 1 ? "entry" : "entries";
      subEl.textContent = `${entryCount} ${eWord}`;
      meta.append(nameEl, subEl);
      left.append(avatarEl, meta);

      const balEl = document.createElement("span");
      balEl.className = "import-preview-balance";
      if (typeof balance === "number") {
        if (privacyMode) {
          balEl.textContent = "₹••••";
        } else {
          balEl.textContent = formatMoney(balance);
          if (balance > 0) balEl.classList.add("import-preview-balance--receive");
          else if (balance < 0) balEl.classList.add("import-preview-balance--give");
        }
      } else {
        balEl.textContent = settled ? "Settled" : "—";
      }

      row.append(left, balEl);
      importLocalPreview.appendChild(row);
    });

    if (items.length > 5) {
      const moreEl = document.createElement("div");
      moreEl.className = "import-preview-more";
      moreEl.textContent = `+ ${items.length - 5} more`;
      importLocalPreview.appendChild(moreEl);
    }
  }

  importLocalModal.open(trigger);
}

function dismissImportLocalModal() {
  if (currentUserProfile?.uid) {
    localStorage.setItem(STORAGE_KEY_IMPORT_DISMISSED, currentUserProfile.uid);
  }
  importLocalModal.close();
  maybeOpenAwaySummary();
}

function maybePromptLocalImport() {
  if (!isCloudMode() || !currentUserProfile?.uid) return;
  if (!cloudFriendsLoaded || !cloudPrivateLoaded || !cloudLinksLoaded) return;
  if (!hasLocalLedgerData()) return;
  if (importPromptOfferedForUid === currentUserProfile.uid) return;
  if (localStorage.getItem(STORAGE_KEY_IMPORT_DISMISSED) === currentUserProfile.uid) return;
  if (importLocalBackdrop && !importLocalBackdrop.hidden) return;

  importPromptOfferedForUid = currentUserProfile.uid;
  const openDelayed = () => {
    importPromptTimer = null;
    if (!isCloudMode() || !hasLocalLedgerData()) return;
    if (importLocalBackdrop && !importLocalBackdrop.hidden) return;
    openImportLocalModal();
  };

  if (authBackdrop && !authBackdrop.hidden) {
    importPromptTimer = setTimeout(openDelayed, 380);
  } else {
    openDelayed();
  }
}

async function performLocalLedgerImport() {
  if (!isCloudMode() || !currentUserProfile?.uid || !hasLocalLedgerData()) return;
  if (importLocalError) importLocalError.hidden = true;
  if (importLocalConfirm) {
    importLocalConfirm.disabled = true;
    importLocalConfirm.textContent = "Importing...";
  }
  if (importLocalSkip) importLocalSkip.disabled = true;

  try {
    syncLocalDirectory();
    const uid = currentUserProfile.uid;
    const now = Date.now();
    const friendsToCreate = [];
    const friendPatches = [];
    const patchMap = new Map();
    const localIdToCloudFriend = new Map();
    const cloudById = new Set(cloudFriends.map((f) => f.id));

    localDirectory.forEach((lf) => {
      const cleanName = String(lf.name || "Friend").trim().slice(0, 60) || "Friend";
      const normalized = cleanName.toLowerCase();
      const existingCloud = cloudFriends.find(
        (cf) => cf.name.trim().toLowerCase() === normalized
      );

      if (existingCloud) {
        localIdToCloudFriend.set(lf.id, existingCloud);
        const wantHome = Boolean(lf.onHome || localPeople.some((p) => p.id === lf.id));
        const wantFav = Boolean(lf.favorite);
        const patch = {};
        if (wantHome && !existingCloud.onHome) patch.onHome = true;
        if (wantFav && !existingCloud.favorite) patch.favorite = true;
        if (Object.keys(patch).length > 0) {
          patchMap.set(existingCloud.id, { ...(patchMap.get(existingCloud.id) || {}), ...patch });
        }
      } else {
        const friendId = !cloudById.has(lf.id) ? lf.id : createId();
        cloudById.add(friendId);
        const colorIndex =
          Number.isInteger(lf.avatarColorIndex) &&
          lf.avatarColorIndex >= 0 &&
          lf.avatarColorIndex <= 19
            ? lf.avatarColorIndex
            : getAvatarColorIndex({ id: friendId, name: cleanName });
        const createdAt = Number.isInteger(lf.createdAt) ? Math.trunc(lf.createdAt) : now;
        const friendDoc = {
          id: friendId,
          name: cleanName,
          username: null,
          phone: null,
          linkedUid: null,
          linkId: null,
          linkStatus: "unlinked",
          onHome: Boolean(lf.onHome || localPeople.some((p) => p.id === lf.id)),
          favorite: Boolean(lf.favorite),
          avatar: null,
          avatarColorIndex: colorIndex,
          createdAt,
          updatedAt: now,
        };
        friendsToCreate.push(friendDoc);
        localIdToCloudFriend.set(lf.id, friendDoc);
      }
    });

    patchMap.forEach((patch, friendId) => {
      friendPatches.push({ friendId, patch });
    });

    const existingPrivateIds = new Set(cloudPrivateEntries.map((e) => e.id));
    const existingLinkTxIds = new Set();
    cloudLinkTxMap.forEach((txs) => txs.forEach((tx) => existingLinkTxIds.add(tx.id)));

    const privateEntriesToCreate = [];
    const linkTransactionsToCreate = [];

    localHistoryEntries.forEach((entry) => {
      const targetFriend = entry.personId
        ? localIdToCloudFriend.get(entry.personId)
        : Array.from(localIdToCloudFriend.values()).find(
            (f) => f.name.trim().toLowerCase() === String(entry.personName || "").trim().toLowerCase()
          );
      if (!targetFriend) return;

      const entryType =
        entry.type === "receive" || entry.type === "give" || entry.type === "settled"
          ? entry.type
          : null;
      if (!entryType) return;

      const rawAmount = typeof entry.amount === "number" ? roundCurrency(entry.amount) : null;
      if (entryType !== "settled" && (!Number.isFinite(rawAmount) || rawAmount <= 0)) return;

      const note = String(entry.note || "").trim().slice(0, 200);
      const timestamp = Number.isFinite(entry.timestamp) ? Math.trunc(entry.timestamp) : now;

      if (
        targetFriend.linkStatus === "accepted" &&
        targetFriend.linkId &&
        targetFriend.linkedUid
      ) {
        const txId = !existingLinkTxIds.has(entry.id) ? entry.id : createId();
        existingLinkTxIds.add(txId);
        const isSettled = entryType === "settled";
        linkTransactionsToCreate.push({
          linkId: targetFriend.linkId,
          tx: {
            id: txId,
            linkId: targetFriend.linkId,
            creditorId: isSettled
              ? null
              : entryType === "receive"
              ? uid
              : targetFriend.linkedUid,
            debtorId: isSettled
              ? null
              : entryType === "receive"
              ? targetFriend.linkedUid
              : uid,
            type: isSettled ? "settled" : "entry",
            amount: isSettled ? null : Number.isFinite(rawAmount) ? rawAmount : null,
            note,
            createdBy: uid,
            timestamp,
            updatedAt: now,
          },
        });
      } else {
        const entryId = !existingPrivateIds.has(entry.id) ? entry.id : createId();
        existingPrivateIds.add(entryId);
        privateEntriesToCreate.push({
          id: entryId,
          friendId: targetFriend.id,
          type: entryType,
          amount: entryType === "settled" ? (Number.isFinite(rawAmount) ? rawAmount : null) : rawAmount,
          note,
          timestamp,
          updatedAt: now,
        });
      }
    });

    await importLocalLedgerToCloud(uid, {
      friends: friendsToCreate,
      friendPatches,
      privateEntries: privateEntriesToCreate,
      linkTransactions: linkTransactionsToCreate,
    });

    localPeople = [];
    localDirectory = [];
    localHistoryEntries = [];
    saveLocalPeople();
    saveLocalDirectory();
    saveLocalHistory();
    localStorage.removeItem(STORAGE_KEY_IMPORT_DISMISSED);

    importLocalModal.close();
    updateAuthUI();
    renderCurrentView();
    maybeOpenAwaySummary();
  } catch (err) {
    showError(
      importLocalError,
      err?.message || "Could not import local ledger. Your local data is still safe."
    );
  } finally {
    if (importLocalConfirm) {
      importLocalConfirm.disabled = false;
      importLocalConfirm.textContent = "Import to Account";
    }
    if (importLocalSkip) importLocalSkip.disabled = false;
  }
}

importLocalSkip?.addEventListener("click", dismissImportLocalModal);
importLocalClose?.addEventListener("click", dismissImportLocalModal);
importLocalConfirm?.addEventListener("click", performLocalLedgerImport);
profileImportLocalBtn?.addEventListener("click", () =>
  openImportLocalModal(profileImportLocalBtn)
);

function syncCloudLinkListeners() {
  if (!isCloudMode()) return;

  const acceptedLinks = cloudLinks.filter((l) => l.status === "accepted");
  const activeIds = new Set(acceptedLinks.map((l) => l.id));

  for (const [linkId, unsub] of cloudLinkUnsubs.entries()) {
    if (!activeIds.has(linkId)) {
      unsub();
      cloudLinkUnsubs.delete(linkId);
      cloudLinkTxMap.delete(linkId);
    }
  }

  acceptedLinks.forEach((link) => {
    if (!cloudLinkUnsubs.has(link.id)) {
      let initializedLinkTx = false;
      const unsub = subscribeLinkTransactions(
        link.id,
        (txs) => {
          cloudLinkTxMap.set(link.id, txs);
          if (!initializedLinkTx) {
            txs.forEach((tx) => baselineFallbackTxKeys.add(`${link.id}:${tx.id}`));
            initializedLinkTx = true;
          } else if (cloudNotificationsFallbackMode) {
            const uid = currentUserProfile?.uid;
            const otherUid = link.users?.find((u) => u !== uid);
            const otherProfile = otherUid ? link.profiles?.[otherUid] || {} : {};
            txs.forEach((tx) => {
              const key = `${link.id}:${tx.id}`;
              if (!baselineFallbackTxKeys.has(key)) {
                baselineFallbackTxKeys.add(key);
                if (tx.createdBy && tx.createdBy !== uid) {
                  const isSettled = tx.type === "settled";
                  announceLiveNotification({
                    id: `tx-${link.id}-${tx.id}`,
                    actorUid: tx.createdBy,
                    actorName: otherProfile.name || otherProfile.username || "Friend",
                    actorUsername: otherProfile.username || null,
                    type: isSettled ? "settled" : "tx_added",
                    direction: isSettled ? null : tx.creditorId === uid ? "give" : "receive",
                    amount: isSettled ? null : tx.amount,
                    note: tx.note || "",
                    linkId: link.id,
                    timestamp: tx.timestamp || Date.now(),
                    synthetic: true,
                  });
                }
              }
            });
          }
          renderCurrentView();
          refreshOpenFriendModals();
          updateNotificationsUI();
        },
        () => {}
      );
      cloudLinkUnsubs.set(link.id, unsub);
    }

    const matchingFriend = cloudFriends.find((f) => f.linkId === link.id);
    if (matchingFriend && matchingFriend.linkStatus !== "accepted") {
      const pendingPrivate = cloudPrivateEntries.filter((e) => e.friendId === matchingFriend.id);
      updateUserFriendFields(currentUserProfile.uid, matchingFriend.id, {
        linkStatus: "accepted",
      }).catch(() => {});
      if (pendingPrivate.length > 0) {
        migratePrivateEntriesToLink(currentUserProfile, matchingFriend, pendingPrivate).catch(
          () => {}
        );
      }
    }
  });
}

function startCloudSubscriptions(profile) {
  teardownCloudSubscriptions();

  if (
    isNativeCapacitorApp &&
    nativeLocalNotifications &&
    nativeNotifPermissionChecked &&
    (nativeNotifPermission === "prompt" || nativeNotifPermission === "prompt-with-rationale") &&
    !localStorage.getItem("settlr-native-notif-prompted")
  ) {
    localStorage.setItem("settlr-native-notif-prompted", "true");
    requestNotificationPermissionUnified();
  }

  cloudUnsubs.push(
    subscribeUserProfile(
      profile.uid,
      (updated) => {
        if (!updated) return;
        currentUserProfile = updated;
        saveAuthCache(updated);
        updateAuthUI();
        renderAdminOverview();
      },
      () => {}
    )
  );

  cloudUnsubs.push(
    subscribeAdminRecord(
      profile.uid,
      (record) => {
        adminRecord = record;
        if (currentUserProfile) saveAuthCache(currentUserProfile);
        updateAuthUI();
        renderCurrentView();
        if (isAdminUser()) {
          renderAdminOverview();
          if (activeView === "profile" && isAdminUser()) {
            renderAdminOverview();
            syncAdminControlsForm();
            renderAdminStorage();
            syncSegmentedPill(adminTabsGroup, false);
            if (!adminSnapshot) loadAdminSnapshot();
          }
        }
      },
      () => {
        adminRecord = null;
        if (currentUserProfile) saveAuthCache(currentUserProfile);
        updateAuthUI();
      }
    )
  );

  cloudUnsubs.push(
    subscribeUserFriends(
      profile.uid,
      (items) => {
        cloudFriends = items;
        cloudFriendsLoaded = true;
        syncCloudLinkListeners();
        updateAuthUI();
        renderCurrentView();
        syncBootLoadingState();
        refreshOpenFriendModals();
        maybePromptLocalImport();
        maybeOpenAwaySummary();
      },
      () => {
        cloudFriendsLoaded = true;
        syncBootLoadingState();
      }
    )
  );

  cloudUnsubs.push(
    subscribePrivateEntries(
      profile.uid,
      (items) => {
        cloudPrivateEntries = items;
        cloudPrivateLoaded = true;
        syncCloudLinkListeners();
        renderCurrentView();
        syncBootLoadingState();
        refreshOpenFriendModals();
        maybePromptLocalImport();
      },
      () => {
        cloudPrivateLoaded = true;
        syncBootLoadingState();
      }
    )
  );

  cloudUnsubs.push(
    subscribeUserLinks(
      profile.uid,
      (links) => {
        const wasLoaded = cloudLinksLoaded;
        cloudLinks = links;
        cloudLinksLoaded = true;
        if (!wasLoaded) {
          links.forEach((l) => baselineFallbackLinkKeys.add(`${l.id}:${l.status}`));
        } else if (cloudNotificationsFallbackMode) {
          const uid = profile.uid;
          links.forEach((l) => {
            const key = `${l.id}:${l.status}`;
            if (!baselineFallbackLinkKeys.has(key)) {
              baselineFallbackLinkKeys.add(key);
              const otherUid = l.users?.find((u) => u !== uid);
              const otherProfile = otherUid ? l.profiles?.[otherUid] || {} : {};
              if (l.status === "pending" && l.requestedBy !== uid) {
                announceLiveNotification({
                  id: `link-req-${l.id}-${l.createdAt || 0}`,
                  actorUid: otherUid || "",
                  actorName: otherProfile.name || otherProfile.username || "Friend",
                  actorUsername: otherProfile.username || null,
                  type: "request_received",
                  linkId: l.id,
                  timestamp: l.createdAt || Date.now(),
                  synthetic: true,
                });
              } else if (l.status === "accepted" && l.requestedBy === uid) {
                announceLiveNotification({
                  id: `link-acc-${l.id}-${l.updatedAt || 0}`,
                  actorUid: otherUid || "",
                  actorName: otherProfile.name || otherProfile.username || "Friend",
                  actorUsername: otherProfile.username || null,
                  type: "request_accepted",
                  linkId: l.id,
                  timestamp: l.updatedAt || Date.now(),
                  synthetic: true,
                });
              }
            }
          });
        }
        syncCloudLinkListeners();
        updateAuthUI();
        renderCurrentView();
        syncBootLoadingState();
        refreshOpenFriendModals();
        maybePromptLocalImport();
        maybeOpenAwaySummary();
      },
      () => {
        cloudLinksLoaded = true;
        syncBootLoadingState();
      }
    )
  );

  cloudUnsubs.push(
    subscribeUserNotifications(
      profile.uid,
      (items) => {
        const wasLoaded = cloudNotificationsLoaded;
        cloudNotifications = items;
        cloudNotificationsLoaded = true;
        cloudNotificationsFallbackMode = false;
        if (!wasLoaded) {
          items.forEach((n) => knownNotifIds.add(n.id));
        } else {
          items.forEach((n) => {
            if (!knownNotifIds.has(n.id)) {
              knownNotifIds.add(n.id);
              if (!n.read && n.actorUid !== profile.uid) {
                announceLiveNotification(n);
              }
            }
          });
        }
        updateNotificationsUI();
        maybeOpenAwaySummary();
      },
      () => {
        cloudNotificationsFallbackMode = true;
        cloudNotificationsLoaded = true;
        updateNotificationsUI();
        maybeOpenAwaySummary();
      }
    )
  );
}

watchAuth(async (firebaseUser) => {
  if (!firebaseUser) {
    authResolved = true;
    cachedBootProfile = null;
    clearAuthCache();
    currentUserProfile = null;
    resetPrivacyReveals();
    teardownCloudSubscriptions();
    finishBootLoading();
    updateAuthUI();
    renderCurrentView();
    return;
  }

  const matchedCache =
    cachedBootProfile && cachedBootProfile.uid === firebaseUser.uid
      ? cachedBootProfile
      : null;
  if (matchedCache) {
    currentUserProfile = matchedCache;
    updateAuthUI();
    startCloudSubscriptions(matchedCache);
  }

  try {
    let profile = await fetchUserProfile(firebaseUser.uid);
    if (profile) {
      if (firebaseUser.email && firebaseUser.email.toLowerCase() !== profile.email) {
        try {
          profile = await syncUserEmailDocs(profile, firebaseUser.email);
        } catch {
          // Ignore non-fatal email sync issue
        }
      }
      authResolved = true;
      currentUserProfile = profile;
      saveAuthCache(profile);
      updateAuthUI();
      if (!matchedCache) {
        startCloudSubscriptions(profile);
      }
      renderCurrentView();
      syncBootLoadingState();
    } else {
      authResolved = true;
      cachedBootProfile = null;
      clearAuthCache();
      currentUserProfile = null;
      teardownCloudSubscriptions();
      finishBootLoading();
      updateAuthUI();
      renderCurrentView();
    }
  } catch {
    if (matchedCache) {
      authResolved = true;
      syncBootLoadingState();
    } else {
      authResolved = true;
      clearAuthCache();
      currentUserProfile = null;
      finishBootLoading();
      updateAuthUI();
      renderCurrentView();
    }
  }
});

// ===============================================================
// Add People Picker (List of Friends with Images)
// ===============================================================

function renderFriendsPicker() {
  if (!pickerFriendsList || !pickerEmpty) return;

  const friends = getAllFriends().sort(
    (a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite))
  );
  pickerFriendsList.innerHTML = "";

  if (friends.length === 0) {
    pickerEmpty.hidden = false;
    if (pickerEmptyText) {
      pickerEmptyText.textContent = "No friends yet.";
    }
    return;
  }

  pickerEmpty.hidden = true;

  friends.forEach((friend) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "picker-friend-item";

    const left = document.createElement("div");
    left.className = "picker-friend-left";

    const avatarEl = document.createElement("div");
    avatarEl.className = "person-avatar person-avatar--md";
    renderAvatarContent(avatarEl, friend);

    const meta = document.createElement("div");
    meta.className = "picker-friend-meta";

    const nameEl = document.createElement("span");
    nameEl.className = "picker-friend-name";
    nameEl.textContent = friend.name;
    if (friend.favorite) {
      nameEl.appendChild(createStarBadgeElement());
    }

    const subEl = document.createElement("span");
    subEl.className = "picker-friend-sub";
    if (friend.linkStatus === "accepted") {
      subEl.textContent = friend.username ? `Linked · @${friend.username}` : "Linked";
    } else if (friend.linkStatus === "pending") {
      subEl.textContent = friend.username ? `Pending · @${friend.username}` : "Pending link";
    } else {
      subEl.textContent = friend.phone || "Local only";
    }

    meta.append(nameEl, subEl);
    left.append(avatarEl, meta);

    const tag = document.createElement("span");
    tag.className = "picker-friend-tag";
    if (friend.onHome) {
      tag.textContent = "On Home";
      btn.disabled = true;
    } else {
      tag.textContent = "Add";
    }

    btn.append(left, tag);
    btn.addEventListener("click", async () => {
      await setFriendOnHome(friend, true);
      addPersonPickerModal.close();
      renderCurrentView();
    });

    pickerFriendsList.appendChild(btn);
  });
}

function openAddPeoplePicker(trigger) {
  renderFriendsPicker();
  addPersonPickerModal.open(trigger);
}

addPeopleEmptyBtn?.addEventListener("click", () => openAddPeoplePicker(addPeopleEmptyBtn));
addPeopleBtn?.addEventListener("click", () => openAddPeoplePicker(addPeopleBtn));

pickerAddNewFriendBtn?.addEventListener("click", () => {
  addPersonPickerModal.close();
  openAddFriendModal(addFriendBtn || addPeopleBtn);
});

async function setFriendOnHome(friend, onHome) {
  if (isCloudMode()) {
    await updateUserFriendFields(currentUserProfile.uid, friend.id, { onHome });
    return;
  }

  const dirItem = localDirectory.find((d) => d.id === friend.id);
  if (dirItem) {
    dirItem.onHome = onHome;
    dirItem.updatedAt = Date.now();
    saveLocalDirectory();
  }

  if (onHome) {
    if (!localPeople.some((p) => p.id === friend.id)) {
      localPeople.unshift({
        id: friend.id,
        name: friend.name,
        avatar: friend.avatar || null,
        avatarColorIndex: getAvatarColorIndex(friend),
        favorite: Boolean(friend.favorite),
      });
      saveLocalPeople();
    }
  } else {
    localPeople = localPeople.filter((p) => p.id !== friend.id);
    saveLocalPeople();
  }
}

// ===============================================================
// Add Friend Modal (Link by Username/Mobile or Unlinked Local)
// ===============================================================

function updateAddFriendAvatarUI() {
  renderAvatarContent(addPersonAvatarPreview, {
    name: personNameInput?.value || pendingLookupUser?.name || "",
    avatar: pendingLookupUser?.avatar || null,
    avatarColorIndex: pendingLookupUser?.avatarColorIndex ?? pendingAvatarColorIndex,
  });
}

function openAddFriendModal(trigger) {
  if (personNameInput) personNameInput.value = "";
  if (friendLookupInput) friendLookupInput.value = "";
  if (personNameError) personNameError.hidden = true;
  if (friendLookupStatus) friendLookupStatus.hidden = true;
  if (friendLookupGroup) friendLookupGroup.hidden = !isCloudMode();
  pendingLookupUser = null;
  pendingAvatarColorIndex = getNextAvatarColorIndex();
  updateAddFriendAvatarUI();
  addFriendModal.open(trigger);
}

addFriendBtn?.addEventListener("click", () => openAddFriendModal(addFriendBtn));

personNameInput?.addEventListener("input", () => {
  updateAddFriendAvatarUI();
});

friendLookupInput?.addEventListener("input", () => {
  const val = friendLookupInput.value.trim();
  pendingLookupUser = null;
  updateAddFriendAvatarUI();
  clearTimeout(lookupDebounceTimer);

  if (!val || !isCloudMode()) {
    if (friendLookupStatus) friendLookupStatus.hidden = true;
    return;
  }

  lookupDebounceTimer = window.setTimeout(async () => {
    try {
      const found = await lookupUserByIdentifier(val);
      if (friendLookupInput.value.trim() !== val) return;
      if (found) {
        if (found.uid === currentUserProfile.uid) {
          pendingLookupUser = null;
          if (friendLookupStatus) {
            friendLookupStatus.textContent = "That's your own account.";
            friendLookupStatus.className = "field-hint";
            friendLookupStatus.hidden = false;
          }
          return;
        }
        pendingLookupUser = found;
        if (friendLookupStatus) {
          friendLookupStatus.textContent = `${found.name} (@${found.username})`;
          friendLookupStatus.className = "field-hint field-hint--ok";
          friendLookupStatus.hidden = false;
        }
        if (personNameInput && !personNameInput.value.trim()) {
          personNameInput.value = found.name;
        }
        updateAddFriendAvatarUI();
      } else {
        pendingLookupUser = null;
        updateAddFriendAvatarUI();
        if (friendLookupStatus) {
          friendLookupStatus.textContent = "Not found — adding locally";
          friendLookupStatus.className = "field-hint";
          friendLookupStatus.hidden = false;
        }
      }
    } catch {
      pendingLookupUser = null;
    }
  }, 320);
});

addFriendForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (personNameError) personNameError.hidden = true;

  const lookupRaw = friendLookupInput?.value.trim() || "";
  let resolvedUser = pendingLookupUser;

  if (isCloudMode() && lookupRaw && !resolvedUser) {
    try {
      const check = await lookupUserByIdentifier(lookupRaw);
      if (check && check.uid !== currentUserProfile.uid) {
        resolvedUser = check;
      }
    } catch {
      // Fall back to local/unlinked friend
    }
  }

  const rawName = (personNameInput?.value.trim() || resolvedUser?.name || "").trim();
  if (!rawName) {
    showError(personNameError, "Please enter your friend's name.", personNameInput);
    return;
  }

  const all = getAllFriends();
  if (
    resolvedUser &&
    all.some((f) => f.linkedUid === resolvedUser.uid)
  ) {
    showError(personNameError, "This user is already in your friends list.");
    return;
  }

  if (
    !resolvedUser &&
    all.some((f) => f.name.trim().toLowerCase() === rawName.toLowerCase())
  ) {
    showError(personNameError, "A friend with this name already exists.", personNameInput);
    return;
  }

  if (addFriendSubmitBtn) {
    addFriendSubmitBtn.disabled = true;
    addFriendSubmitBtn.textContent = "Adding...";
  }

  try {
    const now = Date.now();
    if (isCloudMode()) {
      let linkObj = null;
      if (resolvedUser) {
        if (appConfig.allowFriendLinking === false && !isAdminUser()) {
          throw new Error("Friend linking is currently paused by the admin.");
        }
        linkObj = await createOrEnsureLink(currentUserProfile, resolvedUser);
        if (
          linkObj &&
          linkObj.status === "pending" &&
          linkObj.requestedBy === currentUserProfile.uid &&
          (linkObj.createdAt || now) >= now - 8000
        ) {
          notifyUserAction(resolvedUser.uid, {
            type: "request_received",
            linkId: linkObj.id,
          });
        }
      }

      const friendId = resolvedUser ? resolvedUser.uid : createId();
      const maybePhone =
        resolvedUser?.phone || (isValidPhone(normalizePhone(lookupRaw)) ? normalizePhone(lookupRaw) : null);
      const maybeUsername =
        resolvedUser?.username ||
        (!maybePhone && isValidUsername(normalizeUsername(lookupRaw))
          ? normalizeUsername(lookupRaw)
          : null);

      await saveUserFriend(currentUserProfile.uid, {
        id: friendId,
        name: rawName,
        username: maybeUsername,
        phone: maybePhone,
        linkedUid: resolvedUser ? resolvedUser.uid : null,
        linkId: linkObj ? linkObj.id : null,
        linkStatus: linkObj ? linkObj.status : "unlinked",
        onHome: true,
        favorite: false,
        avatar: resolvedUser?.avatar || null,
        avatarColorIndex: resolvedUser?.avatarColorIndex ?? pendingAvatarColorIndex,
        createdAt: now,
        updatedAt: now,
      });
    } else {
      const id = createId();
      const newLocalFriend = {
        id,
        name: rawName,
        avatar: null,
        avatarColorIndex: pendingAvatarColorIndex,
        favorite: false,
        onHome: true,
        createdAt: now,
        updatedAt: now,
      };
      localDirectory.unshift(newLocalFriend);
      localPeople.unshift({
        id,
        name: rawName,
        avatar: null,
        avatarColorIndex: pendingAvatarColorIndex,
        favorite: false,
      });
      saveLocalDirectory();
      saveLocalPeople();
    }

    addFriendModal.close();
    renderCurrentView();
  } catch (err) {
    showError(personNameError, err?.message || "Could not add friend.");
  } finally {
    if (addFriendSubmitBtn) {
      addFriendSubmitBtn.disabled = false;
      addFriendSubmitBtn.textContent = "Add Friend";
    }
  }
});

// ===============================================================
// Friends Tab & Friend Settings Modal
// ===============================================================

function renderFriendsView() {
  if (!friendsView || !friendsList || !friendsCount || !friendsEmpty) return;

  const incoming = getIncomingLinkRequests();
  if (friendRequestsSection && friendRequestsList && friendRequestsCount) {
    friendRequestsSection.hidden = incoming.length === 0;
    friendRequestsCount.textContent = String(incoming.length);
    friendRequestsList.innerHTML = "";

    incoming.forEach((link) => {
      const otherUid = link.users.find((u) => u !== currentUserProfile.uid);
      const profile = link.profiles?.[otherUid] || { name: "Settlr User", username: "" };
      const row = document.createElement("article");
      row.className = "friend-row";

      const identity = document.createElement("div");
      identity.className = "person-identity";

      const avatarEl = document.createElement("div");
      avatarEl.className = "person-avatar";
      renderAvatarContent(avatarEl, profile);

      const meta = document.createElement("div");
      meta.className = "person-meta";
      const nameEl = document.createElement("h3");
      nameEl.className = "person-name";
      nameEl.textContent = profile.name;
      const subEl = document.createElement("span");
      subEl.className = "person-status";
      subEl.textContent = profile.username
        ? `@${profile.username} wants to link ledgers`
        : "Wants to link ledgers";

      meta.append(nameEl, subEl);
      identity.append(avatarEl, meta);

      const right = document.createElement("div");
      right.className = "friend-row-right";

      const acceptBtn = document.createElement("button");
      acceptBtn.type = "button";
      acceptBtn.className = "btn-teal-sm";
      acceptBtn.textContent = "Accept";
      acceptBtn.addEventListener("click", async () => {
        const existingFriend = cloudFriends.find(
          (f) => f.linkedUid === otherUid || f.linkId === link.id
        );
        const privateToMigrate = existingFriend
          ? cloudPrivateEntries.filter((e) => e.friendId === existingFriend.id)
          : [];
        await acceptLink(currentUserProfile, link.id, existingFriend || null, privateToMigrate);
        notifyUserAction(otherUid, {
          type: "request_accepted",
          linkId: link.id,
        });
      });

      const declineBtn = document.createElement("button");
      declineBtn.type = "button";
      declineBtn.className = "btn-coral-sm";
      declineBtn.textContent = "Decline";
      declineBtn.addEventListener("click", async () => {
        notifyUserAction(otherUid, {
          type: "request_declined",
          linkId: link.id,
        });
        await deleteLinkDoc(link.id);
      });

      right.append(acceptBtn, declineBtn);
      row.append(identity, right);
      friendRequestsList.appendChild(row);
    });
  }

  const allFriends = getAllFriends();
  friendsCount.textContent = String(allFriends.length);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = normalizedQuery
    ? allFriends.filter(
        (f) =>
          f.name.toLowerCase().includes(normalizedQuery) ||
          (f.username && f.username.toLowerCase().includes(normalizedQuery)) ||
          (f.phone && f.phone.includes(normalizedQuery))
      )
    : allFriends;

  const ordered = [...filtered].sort(
    (a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite))
  );

  friendsList.innerHTML = "";
  ordered.forEach((friend) => {
    const derived = getDerivedFriendState(friend);
    const row = document.createElement("article");
    row.className = "friend-row friend-row--interactive";
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    row.setAttribute("aria-label", `Open options for ${friend.name}`);
    row.title = `Options for ${friend.name}`;

    const identity = document.createElement("div");
    identity.className = "person-identity";

    const avatarEl = document.createElement("div");
    avatarEl.className = "person-avatar";
    renderAvatarContent(avatarEl, friend);

    const meta = document.createElement("div");
    meta.className = "person-meta";

    const nameEl = document.createElement("h3");
    nameEl.className = "person-name";
    nameEl.textContent = friend.name;

    const subline = document.createElement("div");
    subline.className = "friend-subline";

    const badge = document.createElement("span");
    badge.className = "friend-status-pill";
    if (friend.linkStatus === "accepted") {
      badge.classList.add("friend-status-pill--linked");
      badge.textContent = friend.username ? `Linked · @${friend.username}` : "Linked";
    } else if (friend.linkStatus === "pending") {
      badge.classList.add("friend-status-pill--pending");
      badge.textContent = friend.username ? `Pending · @${friend.username}` : "Pending link";
    } else {
      badge.textContent = "Local only";
    }
    subline.appendChild(badge);

    if (derived.balance === 0) {
      const balSpan = document.createElement("span");
      balSpan.className = "person-status";
      balSpan.textContent = "Balanced";
      subline.appendChild(balSpan);
    } else if (typeof derived.balance === "number") {
      const isMasked = privacyMode && !revealedPersonIds.has(friend.id);
      const balSpan = document.createElement(privacyMode ? "button" : "span");
      if (balSpan.tagName === "BUTTON") balSpan.type = "button";
      balSpan.className = "person-status";
      if (privacyMode) balSpan.classList.add("friend-balance-pill");
      if (isMasked) {
        balSpan.classList.add("person-status--masked");
        balSpan.textContent = "₹••••";
        balSpan.title = "Tap to reveal balance";
        balSpan.setAttribute("aria-label", `Reveal balance for ${friend.name}`);
      } else {
        if (derived.balance > 0) balSpan.classList.add("person-status--receive");
        else balSpan.classList.add("person-status--give");
        balSpan.textContent = formatMoney(derived.balance);
        if (privacyMode) {
          balSpan.title = "Tap to hide balance";
          balSpan.setAttribute("aria-label", `Hide balance for ${friend.name}`);
        }
      }
      if (privacyMode) {
        balSpan.addEventListener("click", (event) => {
          event.stopPropagation();
          if (revealedPersonIds.has(friend.id)) revealedPersonIds.delete(friend.id);
          else revealedPersonIds.add(friend.id);
          renderFriendsView();
        });
      }
      subline.appendChild(balSpan);
    }

    if (isAdminUser() && appConfig.insiderOverlay) {
      const idChip = document.createElement("span");
      idChip.className = "insider-id-chip";
      idChip.textContent = friend.linkId ? `link:${friend.linkId}` : `id:${friend.id}`;
      subline.appendChild(idChip);
    }

    meta.append(nameEl, subline);
    identity.append(avatarEl, meta);

    row.appendChild(identity);
    row.addEventListener("click", (event) => {
      if (event.target.closest(".friend-balance-pill")) return;
      openFriendSettingsModal(friend.id, row);
    });
    row.addEventListener("keydown", (event) => {
      if (event.target !== row) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFriendSettingsModal(friend.id, row);
      }
    });
    friendsList.appendChild(row);
  });

  if (allFriends.length === 0) {
    friendsEmpty.textContent = "No friends yet.";
    friendsEmpty.hidden = false;
  } else if (ordered.length === 0) {
    friendsEmpty.textContent = "No results.";
    friendsEmpty.hidden = false;
  } else {
    friendsEmpty.hidden = true;
  }
}

function updateFsModalState(friend) {
  if (!friend) return;
  renderAvatarContent(fsAvatarPreview, { ...friend, name: fsNameInput?.value || friend.name });

  fsOnHomeToggle?.setAttribute("aria-checked", String(fsDraftOnHome));
  syncFsFavoriteButton();

  if (fsLinkBox) {
    fsLinkBox.hidden = !isCloudMode();
  }

  if (isCloudMode() && fsLinkBadge && fsLinkForm && fsUnlinkBtn) {
    fsLinkBadge.classList.remove("friend-status-pill--linked", "friend-status-pill--pending");
    if (friend.linkStatus === "accepted") {
      fsLinkBadge.classList.add("friend-status-pill--linked");
      fsLinkBadge.textContent = "Linked";
      fsLinkForm.hidden = true;
      fsUnlinkBtn.hidden = false;
      fsUnlinkBtn.textContent = "Unlink account";
    } else if (friend.linkStatus === "pending") {
      fsLinkBadge.classList.add("friend-status-pill--pending");
      fsLinkBadge.textContent = "Pending";
      fsLinkForm.hidden = true;
      fsUnlinkBtn.hidden = false;
      fsUnlinkBtn.textContent = "Cancel request";
    } else {
      fsLinkBadge.textContent = "Local only";
      fsLinkForm.hidden = false;
      if (fsLinkIdentifier) {
        fsLinkIdentifier.value = friend.username || friend.phone || "";
      }
      fsUnlinkBtn.hidden = true;
    }
  }
}

function openFriendSettingsModal(friendId, trigger) {
  const friend = getAllFriends().find((f) => f.id === friendId);
  if (!friend) return;

  fsFriendId = friend.id;
  fsDraftOnHome = Boolean(friend.onHome);
  fsDraftFavorite = Boolean(friend.favorite);

  if (fsNameInput) fsNameInput.value = friend.name;
  if (fsNameError) fsNameError.hidden = true;
  if (fsLinkError) fsLinkError.hidden = true;
  if (friendSettingsSubtitle) {
    const handle = friend.username ? `@${friend.username}` : friend.phone || "";
    friendSettingsSubtitle.textContent = handle;
    friendSettingsSubtitle.hidden = !handle;
  }

  updateFsModalState(friend);
  friendSettingsModal.open(trigger);
}

function syncFsFavoriteButton() {
  if (!fsFavoriteToggle) return;
  fsFavoriteToggle.classList.toggle("is-favorite", fsDraftFavorite);
  fsFavoriteToggle.setAttribute("aria-pressed", String(fsDraftFavorite));
  fsFavoriteToggle.title = fsDraftFavorite ? "Remove from favorites" : "Pin as favorite";
}

fsOnHomeToggle?.addEventListener("click", () => {
  fsDraftOnHome = !fsDraftOnHome;
  fsOnHomeToggle.setAttribute("aria-checked", String(fsDraftOnHome));
});

fsFavoriteToggle?.addEventListener("click", () => {
  fsDraftFavorite = !fsDraftFavorite;
  syncFsFavoriteButton();
});

fsSendLinkBtn?.addEventListener("click", async () => {
  if (!isCloudMode() || !fsFriendId) return;
  if (fsLinkError) fsLinkError.hidden = true;

  const friend = getAllFriends().find((f) => f.id === fsFriendId);
  if (!friend) return;

  const identifier = fsLinkIdentifier?.value.trim() || "";
  if (!identifier) {
    showError(fsLinkError, "Enter a username or mobile number.", fsLinkIdentifier);
    return;
  }

  fsSendLinkBtn.disabled = true;
  fsSendLinkBtn.textContent = "Checking...";

  try {
    const found = await lookupUserByIdentifier(identifier);
    if (!found) {
      showError(fsLinkError, "No registered Settlr account found for that username or number.");
      return;
    }
    if (found.uid === currentUserProfile.uid) {
      showError(fsLinkError, "You cannot link with your own account.");
      return;
    }
    if (appConfig.allowFriendLinking === false && !isAdminUser()) {
      showError(fsLinkError, "Friend linking is currently paused by the admin.");
      return;
    }

    const link = await createOrEnsureLink(currentUserProfile, found);
    if (
      link &&
      link.status === "pending" &&
      link.requestedBy === currentUserProfile.uid &&
      (link.createdAt || Date.now()) >= Date.now() - 8000
    ) {
      notifyUserAction(found.uid, {
        type: "request_received",
        linkId: link.id,
      });
    }
    await updateUserFriendFields(currentUserProfile.uid, friend.id, {
      linkedUid: found.uid,
      linkId: link.id,
      linkStatus: link.status,
      username: found.username,
      phone: found.phone || friend.phone || null,
      avatar: found.avatar || null,
    });
  } catch (err) {
    showError(fsLinkError, err?.message || "Could not send link request.");
  } finally {
    fsSendLinkBtn.disabled = false;
    fsSendLinkBtn.textContent = "Link Account";
  }
});

fsUnlinkBtn?.addEventListener("click", async () => {
  if (!isCloudMode() || !fsFriendId) return;
  const friend = getAllFriends().find((f) => f.id === fsFriendId);
  if (!friend || !friend.linkId) return;

  try {
    const wasAccepted = friend.linkStatus === "accepted";
    const targetUid = friend.linkedUid;
    const linkId = friend.linkId;
    await deleteLinkDoc(linkId);
    if (wasAccepted && targetUid) {
      notifyUserAction(targetUid, {
        type: "unlinked",
        linkId,
      });
    }
    await updateUserFriendFields(currentUserProfile.uid, friend.id, {
      linkedUid: null,
      linkId: null,
      linkStatus: "unlinked",
      avatar: null,
    });
  } catch (err) {
    showError(fsLinkError, err?.message || "Could not unlink account.");
  }
});

fsRemoveBtn?.addEventListener("click", (event) => {
  const friend = getAllFriends().find((f) => f.id === fsFriendId);
  if (!friend) return;
  const derived = getDerivedFriendState(friend);

  const performRemove = async () => {
    if (isCloudMode()) {
      if (friend.linkId && friend.linkStatus === "pending") {
        await deleteLinkDoc(friend.linkId).catch(() => {});
      }
      await removeUserFriendDoc(currentUserProfile.uid, friend.id);
    } else {
      localDirectory = localDirectory.filter((d) => d.id !== friend.id);
      localPeople = localPeople.filter((p) => p.id !== friend.id);
      saveLocalDirectory();
      saveLocalPeople();
    }
    friendSettingsModal.close();
    renderCurrentView();
  };

  if (typeof derived.balance === "number") {
    openConfirmModal({
      title: `Remove ${friend.name}?`,
      message: `${friend.name} has an active balance of ${formatMoney(derived.balance)}. Remove them from your Friends list?`,
      confirmLabel: "Remove",
      onConfirm: performRemove,
      trigger: event.currentTarget,
    });
  } else {
    performRemove();
  }
});

friendSettingsForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!fsFriendId) return;
  if (fsNameError) fsNameError.hidden = true;

  const newName = fsNameInput?.value.trim() || "";
  if (!newName) {
    showError(fsNameError, "Please enter a name.", fsNameInput);
    return;
  }

  const friend = getAllFriends().find((f) => f.id === fsFriendId);
  if (!friend) return;

  if (isCloudMode()) {
    await updateUserFriendFields(currentUserProfile.uid, friend.id, {
      name: newName,
      onHome: fsDraftOnHome,
      favorite: fsDraftFavorite,
    });
  } else {
    const dirItem = localDirectory.find((d) => d.id === friend.id);
    if (dirItem) {
      dirItem.name = newName;
      dirItem.avatar = null;
      dirItem.favorite = fsDraftFavorite;
      dirItem.onHome = fsDraftOnHome;
      dirItem.updatedAt = Date.now();
      saveLocalDirectory();
    }
    await setFriendOnHome({ ...friend, name: newName, avatar: null, favorite: fsDraftFavorite }, fsDraftOnHome);
    const homePerson = localPeople.find((p) => p.id === friend.id);
    if (homePerson) {
      homePerson.name = newName;
      homePerson.avatar = null;
      homePerson.favorite = fsDraftFavorite;
      saveLocalPeople();
    }
  }

  friendSettingsModal.close();
  renderCurrentView();
});

// ===============================================================
// Transactions (`+`, `−`, `Settled`, Edit, Delete)
// ===============================================================

const DEFAULT_QUICK_AMOUNTS = [50, 100, 500];
const MAX_QUICK_AMOUNTS = 8;
const DEFAULT_QUICK_NOTES = ["Chai", "Lunch", "Cab", "Groceries", "Coffee"];
const MAX_QUICK_NOTES = 10;
const mobileNotesViewportQuery = window.matchMedia("(max-width: 768px)");
let txCustomizingAmounts = false;
let txCustomizingNotes = false;

function isMobileOrApkNotesView() {
  return isNativeCapacitorApp || mobileNotesViewportQuery.matches;
}

function loadQuickAmounts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_QUICK_AMOUNTS);
    if (!raw) return [...DEFAULT_QUICK_AMOUNTS];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...DEFAULT_QUICK_AMOUNTS];
    const cleaned = [];
    parsed.forEach((n) => {
      const val = roundCurrency(Number(n));
      if (Number.isFinite(val) && val > 0 && val <= 10000000 && !cleaned.includes(val)) {
        cleaned.push(val);
      }
    });
    return cleaned.slice(0, MAX_QUICK_AMOUNTS);
  } catch {
    return [...DEFAULT_QUICK_AMOUNTS];
  }
}

function loadQuickNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_QUICK_NOTES);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const seen = new Set();
    const cleaned = [];
    parsed.forEach((item) => {
      const trimmed = typeof item === "string" ? item.trim() : "";
      if (!trimmed || trimmed.length > 24) return;
      const key = trimmed.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      cleaned.push(trimmed);
    });
    return cleaned.slice(0, MAX_QUICK_NOTES);
  } catch {
    return null;
  }
}

let quickAmounts = loadQuickAmounts();
let quickNotes = loadQuickNotes();

function getDisplayedQuickNotes() {
  if (Array.isArray(quickNotes)) return quickNotes;
  return isMobileOrApkNotesView() ? [] : [...DEFAULT_QUICK_NOTES];
}

function saveQuickAmounts() {
  localStorage.setItem(STORAGE_KEY_QUICK_AMOUNTS, JSON.stringify(quickAmounts));
}

function saveQuickNotes() {
  if (Array.isArray(quickNotes)) {
    localStorage.setItem(STORAGE_KEY_QUICK_NOTES, JSON.stringify(quickNotes));
  } else {
    localStorage.removeItem(STORAGE_KEY_QUICK_NOTES);
  }
}

function formatQuickAmountChipLabel(amount) {
  return formatMoney(roundCurrency(amount));
}

mobileNotesViewportQuery.addEventListener("change", () => {
  if (txBackdrop && !txBackdrop.hidden) {
    renderTxNoteChips();
  }
});

function syncTxNoteChipsActive() {
  if (!txNoteChips) return;
  const current = (txNoteInput?.value || "").trim().toLowerCase();
  txNoteChips.querySelectorAll(".tx-chip--note").forEach((chip) => {
    const noteVal = (chip.dataset.note || "").trim().toLowerCase();
    const isMatch = Boolean(current) && noteVal === current;
    chip.classList.toggle("is-active", isMatch);
    chip.setAttribute("aria-pressed", String(isMatch));
  });
}

function renderTxAmountChips() {
  if (!txAmountChips) return;
  txAmountChips.innerHTML = "";

  if (txCustomAmountsPanel) {
    txCustomAmountsPanel.hidden = !txCustomizingAmounts;
  }

  quickAmounts.forEach((amount) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = txCustomizingAmounts
      ? "tx-chip tx-chip--amount tx-chip--removable"
      : "tx-chip tx-chip--amount";
    chip.dataset.amount = String(amount);
    const labelText = formatQuickAmountChipLabel(amount);
    if (txCustomizingAmounts) {
      chip.innerHTML = `<span>${labelText}</span><span class="tx-chip-remove" aria-hidden="true">×</span>`;
      chip.setAttribute("aria-label", `Remove ${labelText} preset`);
      chip.title = `Remove ${labelText}`;
      chip.addEventListener("click", () => {
        quickAmounts = quickAmounts.filter((item) => item !== amount);
        saveQuickAmounts();
        if (txCustomAmountError) txCustomAmountError.hidden = true;
        renderTxAmountChips();
      });
    } else {
      chip.textContent = labelText;
      chip.addEventListener("click", () => {
        if (!txAmountInput) return;
        const currentVal = Number.parseFloat(txAmountInput.value || "");
        const base = Number.isFinite(currentVal) && currentVal > 0 ? currentVal : 0;
        const next = roundCurrency(base + amount);
        txAmountInput.value = String(next);
        if (txAmountError) txAmountError.hidden = true;
        renderTxAmountChips();
      });
    }
    txAmountChips.appendChild(chip);
  });

  if (!txCustomizingAmounts) {
    const currentVal = Number.parseFloat(txAmountInput?.value || "");
    if (Number.isFinite(currentVal) && currentVal > 0) {
      const clearChip = document.createElement("button");
      clearChip.type = "button";
      clearChip.className = "tx-chip tx-chip--clear";
      clearChip.textContent = "Clear";
      clearChip.addEventListener("click", () => {
        if (!txAmountInput) return;
        txAmountInput.value = "";
        renderTxAmountChips();
        txAmountInput.focus();
      });
      txAmountChips.appendChild(clearChip);
    }
  }

  const customizeChip = document.createElement("button");
  customizeChip.type = "button";
  customizeChip.id = "tx-amounts-edit-btn";
  customizeChip.className = txCustomizingAmounts
    ? "tx-chip tx-chip--customize is-active"
    : "tx-chip tx-chip--customize";
  customizeChip.textContent = txCustomizingAmounts ? "Done" : "Customize";
  customizeChip.setAttribute("aria-expanded", String(txCustomizingAmounts));
  customizeChip.addEventListener("click", () => {
    txCustomizingAmounts = !txCustomizingAmounts;
    if (txCustomAmountError) txCustomAmountError.hidden = true;
    renderTxAmountChips();
    if (txCustomizingAmounts) txCustomAmountInput?.focus();
  });
  txAmountChips.appendChild(customizeChip);
}

function addCustomQuickAmount() {
  if (!txCustomAmountInput) return;
  if (txCustomAmountError) txCustomAmountError.hidden = true;

  if (quickAmounts.length >= MAX_QUICK_AMOUNTS) {
    showError(
      txCustomAmountError,
      `You can keep up to ${MAX_QUICK_AMOUNTS} quick amount chips.`,
      txCustomAmountInput
    );
    return;
  }

  const raw = Number.parseFloat(txCustomAmountInput.value || "");
  if (!Number.isFinite(raw) || raw <= 0) {
    showError(txCustomAmountError, "Enter a custom amount greater than 0.", txCustomAmountInput);
    return;
  }
  if (raw > 10000000) {
    showError(txCustomAmountError, "Amount is too large for a quick chip.", txCustomAmountInput);
    return;
  }

  const rounded = roundCurrency(raw);
  if (quickAmounts.includes(rounded)) {
    showError(txCustomAmountError, "That amount is already in your chips.", txCustomAmountInput);
    return;
  }

  quickAmounts = [...quickAmounts, rounded].sort((a, b) => a - b);
  saveQuickAmounts();
  txCustomAmountInput.value = "";
  renderTxAmountChips();
  txCustomAmountInput.focus();
}

txCustomAmountAddBtn?.addEventListener("click", addCustomQuickAmount);
txCustomAmountInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addCustomQuickAmount();
  }
});
txCustomAmountsResetBtn?.addEventListener("click", () => {
  quickAmounts = [...DEFAULT_QUICK_AMOUNTS];
  saveQuickAmounts();
  if (txCustomAmountError) txCustomAmountError.hidden = true;
  if (txCustomAmountInput) txCustomAmountInput.value = "";
  renderTxAmountChips();
});

function renderTxNoteChips() {
  if (!txNoteChips) return;
  txNoteChips.innerHTML = "";

  const notes = getDisplayedQuickNotes();
  const isCompactView = isMobileOrApkNotesView();

  if (txCustomNotesPanel) {
    txCustomNotesPanel.hidden = !txCustomizingNotes;
  }
  if (txCustomNotesResetBtn) {
    if (isCompactView) {
      txCustomNotesResetBtn.textContent = "Clear notes";
      txCustomNotesResetBtn.hidden = !Array.isArray(quickNotes) || quickNotes.length === 0;
    } else {
      txCustomNotesResetBtn.textContent = "Reset defaults";
      txCustomNotesResetBtn.hidden = false;
    }
  }

  if (txCustomizingNotes) {
    notes.forEach((note) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tx-chip tx-chip--note tx-chip--removable";
      const labelSpan = document.createElement("span");
      labelSpan.textContent = note;
      const removeSpan = document.createElement("span");
      removeSpan.className = "tx-chip-remove";
      removeSpan.setAttribute("aria-hidden", "true");
      removeSpan.textContent = "×";
      chip.append(labelSpan, removeSpan);
      chip.setAttribute("aria-label", `Remove ${note} note preset`);
      chip.title = `Remove ${note}`;
      chip.addEventListener("click", () => {
        quickNotes = getDisplayedQuickNotes().filter(
          (n) => n.toLowerCase() !== note.toLowerCase()
        );
        saveQuickNotes();
        if (txCustomNoteError) txCustomNoteError.hidden = true;
        renderTxNoteChips();
      });
      txNoteChips.appendChild(chip);
    });
  } else {
    notes.forEach((note) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tx-chip tx-chip--note";
      chip.dataset.note = note;
      chip.textContent = note;
      chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", () => {
        if (!txNoteInput) return;
        const current = txNoteInput.value.trim().toLowerCase();
        txNoteInput.value = current === note.toLowerCase() ? "" : note;
        syncTxNoteChipsActive();
      });
      txNoteChips.appendChild(chip);
    });
    syncTxNoteChipsActive();
  }

  const customizeChip = document.createElement("button");
  customizeChip.type = "button";
  customizeChip.id = "tx-notes-edit-btn";
  customizeChip.className = txCustomizingNotes
    ? "tx-chip tx-chip--customize is-active"
    : "tx-chip tx-chip--customize";
  customizeChip.textContent = txCustomizingNotes ? "Done" : "Customize";
  customizeChip.setAttribute("aria-expanded", String(txCustomizingNotes));
  customizeChip.addEventListener("click", () => {
    txCustomizingNotes = !txCustomizingNotes;
    if (txCustomNoteError) txCustomNoteError.hidden = true;
    renderTxNoteChips();
    if (txCustomizingNotes) txCustomNoteInput?.focus();
  });
  txNoteChips.appendChild(customizeChip);
}

function addCustomQuickNote() {
  if (!txCustomNoteInput) return;
  if (txCustomNoteError) txCustomNoteError.hidden = true;

  const currentNotes = getDisplayedQuickNotes();
  if (currentNotes.length >= MAX_QUICK_NOTES) {
    showError(
      txCustomNoteError,
      `You can keep up to ${MAX_QUICK_NOTES} quick note chips.`,
      txCustomNoteInput
    );
    return;
  }

  const trimmed = txCustomNoteInput.value.trim();
  if (!trimmed) {
    showError(txCustomNoteError, "Enter a note label first.", txCustomNoteInput);
    return;
  }
  if (trimmed.length > 24) {
    showError(txCustomNoteError, "Keep custom notes under 24 characters.", txCustomNoteInput);
    return;
  }
  if (currentNotes.some((n) => n.toLowerCase() === trimmed.toLowerCase())) {
    showError(txCustomNoteError, "That note is already in your chips.", txCustomNoteInput);
    return;
  }

  quickNotes = [...currentNotes, trimmed];
  saveQuickNotes();
  txCustomNoteInput.value = "";
  renderTxNoteChips();
  txCustomNoteInput.focus();
}

txCustomNoteAddBtn?.addEventListener("click", addCustomQuickNote);
txCustomNoteInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addCustomQuickNote();
  }
});
txCustomNotesResetBtn?.addEventListener("click", () => {
  quickNotes = null;
  saveQuickNotes();
  if (txCustomNoteError) txCustomNoteError.hidden = true;
  if (txCustomNoteInput) txCustomNoteInput.value = "";
  renderTxNoteChips();
});

txAmountInput?.addEventListener("input", () => {
  if (txAmountError && !txAmountError.hidden) txAmountError.hidden = true;
  renderTxAmountChips();
});

txNoteInput?.addEventListener("input", syncTxNoteChipsActive);

function openTxModal(friendId, mode, trigger) {
  const friend = getAllFriends().find((f) => f.id === friendId);
  if (!friend) return;

  activeTx = { friendId, mode };
  const isReceive = mode === "receive";
  txModalDialog?.classList.toggle("modal-dialog--coral", !isReceive);

  if (txModalTitle) {
    txModalTitle.textContent = isReceive
      ? "Add money owed to me"
      : "Subtract money owed by me";
  }
  if (txModalSubtitle) txModalSubtitle.textContent = friend.name;
  if (txSubmitBtn) {
    txSubmitBtn.textContent = isReceive ? "Add Amount" : "Subtract Amount";
    txSubmitBtn.classList.toggle("btn-primary--coral", !isReceive);
  }
  if (txAmountInput) txAmountInput.value = "";
  if (txNoteInput) txNoteInput.value = "";
  if (txAmountError) txAmountError.hidden = true;
  if (txCustomAmountError) txCustomAmountError.hidden = true;
  if (txCustomAmountHint) txCustomAmountHint.hidden = true;
  if (txCustomNoteError) txCustomNoteError.hidden = true;
  if (txCustomNoteHint) txCustomNoteHint.hidden = true;
  if (txCustomAmountInput) txCustomAmountInput.value = "";
  if (txCustomNoteInput) txCustomNoteInput.value = "";
  txCustomizingAmounts = false;
  txCustomizingNotes = false;
  renderTxAmountChips();
  renderTxNoteChips();

  txModal.open(trigger);
}

document.querySelectorAll(".outlined-field").forEach((field) => {
  field.addEventListener("click", () => field.querySelector("input")?.focus());
});

function openEditHistoryModal(entry, trigger) {
  if (!entry || (entry.type !== "receive" && entry.type !== "give")) return;

  activeTx = {
    editEntry: entry,
    mode: entry.type,
  };

  const isReceive = entry.type === "receive";
  txModalDialog?.classList.toggle("modal-dialog--coral", !isReceive);
  if (txModalTitle) {
    txModalTitle.textContent = isReceive ? "Edit added amount" : "Edit subtracted amount";
  }
  if (txModalSubtitle) txModalSubtitle.textContent = entry.personName;
  if (txSubmitBtn) {
    txSubmitBtn.textContent = "Save Changes";
    txSubmitBtn.classList.toggle("btn-primary--coral", !isReceive);
  }
  if (txAmountInput) txAmountInput.value = String(entry.amount);
  if (txNoteInput) txNoteInput.value = entry.note || "";
  if (txAmountError) txAmountError.hidden = true;
  if (txCustomAmountError) txCustomAmountError.hidden = true;
  if (txCustomAmountHint) txCustomAmountHint.hidden = true;
  if (txCustomNoteError) txCustomNoteError.hidden = true;
  if (txCustomNoteHint) txCustomNoteHint.hidden = true;
  if (txCustomAmountInput) txCustomAmountInput.value = "";
  if (txCustomNoteInput) txCustomNoteInput.value = "";
  txCustomizingAmounts = false;
  txCustomizingNotes = false;
  renderTxAmountChips();
  renderTxNoteChips();

  txModal.open(trigger);
}

txForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (
    document.activeElement === txCustomAmountInput ||
    document.activeElement === txCustomNoteInput
  ) {
    return;
  }
  if (!activeTx) return;

  const amount = Number.parseFloat(txAmountInput?.value || "");
  if (!Number.isFinite(amount) || amount <= 0) {
    showError(txAmountError, "Please enter an amount greater than 0.", txAmountInput);
    return;
  }

  const roundedAmount = roundCurrency(amount);
  const note = txNoteInput?.value.trim() || "";

  if (activeTx.editEntry) {
    const entry = activeTx.editEntry;
    if (entry.source === "link" && entry.linkId) {
      await updateLinkTransactionDoc(entry.linkId, entry.id, {
        amount: roundedAmount,
        note,
      });
      const targetUid =
        getAllFriends().find((f) => f.linkId === entry.linkId)?.linkedUid ||
        cloudLinks.find((l) => l.id === entry.linkId)?.users?.find(
          (u) => u !== currentUserProfile?.uid
        );
      if (targetUid) {
        notifyUserAction(targetUid, {
          type: "tx_updated",
          direction: entry.type === "receive" ? "give" : "receive",
          amount: roundedAmount,
          note,
          linkId: entry.linkId,
        });
      }
    } else if (entry.source === "private" && isCloudMode()) {
      await updatePrivateEntryDoc(currentUserProfile.uid, entry.id, {
        amount: roundedAmount,
        note,
      });
    } else {
      const localItem = localHistoryEntries.find((i) => i.id === entry.id);
      if (localItem) {
        localItem.amount = roundedAmount;
        localItem.note = note;
        saveLocalHistory();
      }
    }

    activeTx = null;
    txModal.close();
    renderCurrentView();
    refreshOpenFriendModals();
    return;
  }

  const friend = getAllFriends().find((f) => f.id === activeTx.friendId);
  if (!friend) return;
  const now = Date.now();
  const txId = createId();

  if (isCloudMode()) {
    if (friend.linkStatus === "accepted" && friend.linkId && friend.linkedUid) {
      await saveLinkTransaction(friend.linkId, {
        id: txId,
        linkId: friend.linkId,
        creditorId:
          activeTx.mode === "receive" ? currentUserProfile.uid : friend.linkedUid,
        debtorId:
          activeTx.mode === "receive" ? friend.linkedUid : currentUserProfile.uid,
        type: "entry",
        amount: roundedAmount,
        note,
        createdBy: currentUserProfile.uid,
        timestamp: now,
        updatedAt: now,
      });
      notifyUserAction(friend.linkedUid, {
        type: "tx_added",
        direction: activeTx.mode === "receive" ? "give" : "receive",
        amount: roundedAmount,
        note,
        linkId: friend.linkId,
      });
    } else {
      await savePrivateEntry(currentUserProfile.uid, {
        id: txId,
        friendId: friend.id,
        type: activeTx.mode,
        amount: roundedAmount,
        note,
        timestamp: now,
        updatedAt: now,
      });
    }
  } else {
    localHistoryEntries.unshift({
      id: txId,
      personId: friend.id,
      personName: friend.name,
      type: activeTx.mode,
      amount: roundedAmount,
      note,
      timestamp: now,
    });
    saveLocalHistory();
  }

  activeTx = null;
  txModal.close();
  renderCurrentView();
  refreshOpenFriendModals();
});

async function settlePerson(friendId) {
  const friend = getAllFriends().find((f) => f.id === friendId);
  if (!friend) return;
  const now = Date.now();
  const txId = createId();

  if (isCloudMode()) {
    if (friend.linkStatus === "accepted" && friend.linkId) {
      await saveLinkTransaction(friend.linkId, {
        id: txId,
        linkId: friend.linkId,
        creditorId: null,
        debtorId: null,
        type: "settled",
        amount: null,
        note: "",
        createdBy: currentUserProfile.uid,
        timestamp: now,
        updatedAt: now,
      });
      const targetUid =
        friend.linkedUid ||
        cloudLinks.find((l) => l.id === friend.linkId)?.users?.find(
          (u) => u !== currentUserProfile?.uid
        );
      if (targetUid) {
        notifyUserAction(targetUid, {
          type: "settled",
          linkId: friend.linkId,
        });
      }
    } else {
      await savePrivateEntry(currentUserProfile.uid, {
        id: txId,
        friendId: friend.id,
        type: "settled",
        amount: null,
        note: "",
        timestamp: now,
        updatedAt: now,
      });
    }
  } else {
    localHistoryEntries.unshift({
      id: txId,
      personId: friend.id,
      personName: friend.name,
      type: "settled",
      amount: null,
      note: "",
      timestamp: now,
    });
    saveLocalHistory();
  }

  renderCurrentView();
  refreshOpenFriendModals();
}

async function deleteHistoryEntry(entry) {
  if (!entry) return;

  if (entry.source === "link" && entry.linkId) {
    await deleteLinkTransactionDoc(entry.linkId, entry.id);
    if (isCloudMode()) {
      const targetUid =
        getAllFriends().find((f) => f.linkId === entry.linkId)?.linkedUid ||
        cloudLinks.find((l) => l.id === entry.linkId)?.users?.find(
          (u) => u !== currentUserProfile?.uid
        );
      if (targetUid) {
        notifyUserAction(targetUid, {
          type: "tx_deleted",
          direction:
            entry.type === "receive" ? "give" : entry.type === "give" ? "receive" : null,
          amount: typeof entry.amount === "number" ? entry.amount : null,
          note: entry.note || "",
          linkId: entry.linkId,
        });
      }
    }
  } else if (entry.source === "private" && isCloudMode()) {
    await deletePrivateEntryDoc(currentUserProfile.uid, entry.id);
  } else {
    localHistoryEntries = localHistoryEntries.filter((i) => i.id !== entry.id);
    saveLocalHistory();
  }

  renderCurrentView();
  refreshOpenFriendModals();
}

function requestDeleteHistoryEntry(entry, trigger) {
  if (!entry) return;
  const noteSuffix =
    typeof entry.note === "string" && entry.note.trim() ? ` ("${entry.note.trim()}")` : "";
  let summary = `${entry.personName}'s Settled entry`;
  if (entry.type === "receive") summary = `${entry.personName}'s ${formatMoney(entry.amount)} entry${noteSuffix}`;
  else if (entry.type === "give") summary = `${entry.personName}'s ${formatMoney(-entry.amount)} entry${noteSuffix}`;

  openConfirmModal({
    title: "Delete history entry?",
    message: `Are you sure you want to delete ${summary}? Balance will be recalculated automatically.`,
    confirmLabel: "Delete",
    onConfirm: () => deleteHistoryEntry(entry),
    trigger,
  });
}

function requestRemoveFromHome(friend, trigger) {
  if (!friend) return;
  if (typeof friend.balance === "number" && friend.balance !== 0) {
    openConfirmModal({
      title: `Hide ${friend.name} from Home?`,
      message: `${friend.name} has an active balance of ${formatMoney(friend.balance)}. They will stay in your Friends tab and their history will stay saved.`,
      confirmLabel: "Remove from Home",
      onConfirm: async () => {
        await setFriendOnHome(friend, false);
        renderCurrentView();
      },
      trigger,
    });
    return;
  }

  setFriendOnHome(friend, false).then(() => renderCurrentView());
}

// ===============================================================
// Home Cards & Summary Rendering
// ===============================================================

function createActionButton({ label, iconSvg, modifierClass, title, ariaLabel, onClick }) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `action-btn ${modifierClass}`;
  if (iconSvg) btn.innerHTML = iconSvg;
  else btn.textContent = label;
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
    nameEl.appendChild(createStarBadgeElement());
  }

  const statusEl = document.createElement("span");
  statusEl.className = "person-status";
  const linkHint =
    person.linkStatus === "accepted"
      ? " · Linked"
      : person.linkStatus === "pending"
      ? " · Pending"
      : "";

  if (person.balance === null) {
    statusEl.textContent = (person.settled ? "Settled" : "No entries yet") + linkHint;
  } else if (person.balance > 0) {
    statusEl.textContent = `Owed to you${linkHint}`;
    statusEl.classList.add("person-status--receive");
  } else if (person.balance < 0) {
    statusEl.textContent = `Owed by you${linkHint}`;
    statusEl.classList.add("person-status--give");
  } else {
    statusEl.textContent = `Balanced${linkHint}`;
  }

  meta.append(nameEl, statusEl);
  if (isAdminUser() && appConfig.insiderOverlay) {
    const insiderChip = document.createElement("span");
    insiderChip.className = "insider-id-chip";
    insiderChip.textContent = person.linkId ? `link:${person.linkId}` : `id:${person.id}`;
    meta.appendChild(insiderChip);
  }
  identity.append(accent, avatarEl, meta);

  const isBalanceMasked = person.balance !== null && privacyMode && !revealedPersonIds.has(person.id);
  const balanceEl = document.createElement(person.balance !== null && privacyMode ? "button" : "div");
  if (balanceEl.tagName === "BUTTON") balanceEl.type = "button";
  balanceEl.className = "person-balance";
  if (person.balance === null) {
    balanceEl.textContent = "—";
  } else if (isBalanceMasked) {
    balanceEl.textContent = "₹••••";
    balanceEl.classList.add("person-balance--masked");
    balanceEl.title = "Tap to reveal balance";
    balanceEl.setAttribute("aria-label", `Reveal balance for ${person.name}`);
  } else {
    balanceEl.textContent = formatMoney(person.balance);
    if (person.balance > 0) balanceEl.classList.add("person-balance--receive");
    else if (person.balance < 0) balanceEl.classList.add("person-balance--give");
    else balanceEl.classList.add("person-balance--zero");
    if (privacyMode) {
      balanceEl.classList.add("person-balance--revealable");
      balanceEl.title = "Tap to hide balance";
      balanceEl.setAttribute("aria-label", `Hide balance for ${person.name}`);
    }
  }
  if (person.balance !== null && privacyMode) {
    balanceEl.addEventListener("click", () => {
      if (revealedPersonIds.has(person.id)) revealedPersonIds.delete(person.id);
      else revealedPersonIds.add(person.id);
      renderPeople();
    });
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "person-remove";
  removeBtn.setAttribute("aria-label", `Remove ${person.name} from Home`);
  removeBtn.title = `Remove ${person.name} from Home`;
  removeBtn.innerHTML =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  removeBtn.addEventListener("click", (event) =>
    requestRemoveFromHome(person, event.currentTarget)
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

  if (typeof person.balance === "number" && person.balance !== 0) {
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

function renderSummary(homePeople) {
  if (!totalReceiveEl || !totalGiveEl || !overallNetEl) return;

  let totalReceive = 0;
  let totalGive = 0;

  homePeople.forEach((person) => {
    if (typeof person.balance !== "number") return;
    if (person.balance > 0) totalReceive += person.balance;
    else if (person.balance < 0) totalGive += Math.abs(person.balance);
  });

  totalReceive = roundCurrency(totalReceive);
  totalGive = roundCurrency(totalGive);
  const overallNet = roundCurrency(totalReceive - totalGive);

  const maskSummary = privacyMode && !summaryRevealed;

  if (homeSummaryEl) {
    homeSummaryEl.classList.toggle("home-summary--interactive", privacyMode);
    if (privacyMode) {
      homeSummaryEl.setAttribute("role", "button");
      homeSummaryEl.tabIndex = 0;
      homeSummaryEl.setAttribute("aria-pressed", String(summaryRevealed));
      homeSummaryEl.setAttribute(
        "aria-label",
        summaryRevealed ? "Hide summary balances" : "Reveal summary balances"
      );
      homeSummaryEl.title = summaryRevealed ? "Tap to hide balances" : "Tap to reveal balances";
    } else {
      homeSummaryEl.removeAttribute("role");
      homeSummaryEl.removeAttribute("tabindex");
      homeSummaryEl.removeAttribute("aria-pressed");
      homeSummaryEl.setAttribute("aria-label", "Balance summary");
      homeSummaryEl.removeAttribute("title");
    }
  }

  totalReceiveEl.classList.toggle("summary-value--masked", maskSummary);
  totalGiveEl.classList.toggle("summary-value--masked", maskSummary);
  overallNetEl.classList.toggle("summary-value--masked", maskSummary);
  overallNetEl.classList.remove("summary-value--receive", "summary-value--give");

  if (maskSummary) {
    totalReceiveEl.textContent = "₹••••";
    totalGiveEl.textContent = "₹••••";
    overallNetEl.textContent = "₹••••";
  } else {
    totalReceiveEl.textContent = formatMoney(totalReceive, { signed: false });
    totalGiveEl.textContent = formatMoney(totalGive, { signed: false });
    overallNetEl.textContent = formatMoney(overallNet);
    if (overallNet > 0) overallNetEl.classList.add("summary-value--receive");
    else if (overallNet < 0) overallNetEl.classList.add("summary-value--give");
  }
}

function renderPeople() {
  if (!emptyState || !peopleWorkspace || !peopleGrid || !peopleCount || !searchEmpty) return;

  const homePeople = getHomePeopleWithState();
  const hasPeople = homePeople.length > 0;
  emptyState.hidden = hasPeople;
  peopleWorkspace.hidden = !hasPeople;

  if (!hasPeople) {
    peopleGrid.innerHTML = "";
    searchEmpty.hidden = true;
    return;
  }

  renderSummary(homePeople);
  peopleCount.textContent = String(homePeople.length);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = normalizedQuery
    ? homePeople.filter((p) => p.name.toLowerCase().includes(normalizedQuery))
    : homePeople;

  const ordered = [...filtered].sort(
    (a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite))
  );

  peopleGrid.innerHTML = "";
  ordered.forEach((person) => peopleGrid.appendChild(createPersonCard(person)));
  searchEmpty.hidden = ordered.length > 0;
}

// ===============================================================
// History Rows & Person History Modal
// ===============================================================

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
      if (open) activeSwipeState = state;
      else if (activeSwipeState === state) activeSwipeState = null;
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
    if (activeSwipeState && activeSwipeState !== state) closeActiveSwipe();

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
          // ignore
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
      // ignore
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
    if (state.isOpen && !event.target.closest("button")) state.setOpen(false);
  });

  state.setOpen(false);
}

function openRowActionSheet(entry, trigger) {
  if (!rowActionBackdrop) return;
  closeActiveSwipe();
  activeRowActionEntry = entry;
  activeRowActionTrigger = trigger || null;

  const noteText = typeof entry.note === "string" ? entry.note.trim() : "";
  if (rowActionTitle) {
    rowActionTitle.textContent = noteText ? `${entry.personName} · ${noteText}` : entry.personName;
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
  if (entry) openEditHistoryModal(entry, trigger);
});

rowActionDelete?.addEventListener("click", () => {
  const entry = activeRowActionEntry;
  const trigger = activeRowActionTrigger;
  activeRowActionEntry = null;
  rowActionModal.close();
  if (entry) requestDeleteHistoryEntry(entry, trigger);
});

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
      openEditHistoryModal(entry, event.currentTarget);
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
    requestDeleteHistoryEntry(entry, event.currentTarget);
  });
  swipeActions.appendChild(swipeDeleteBtn);

  const rowContent = document.createElement("div");
  rowContent.className = "history-row-content";

  const identity = document.createElement("div");
  identity.className = "person-identity";

  if (showPersonName) {
    const avatarEl = document.createElement("div");
    avatarEl.className = "person-avatar";
    const friendRecord = getAllFriends().find(
      (f) => f.id === entry.personId || f.name.toLowerCase() === entry.personName.toLowerCase()
    );
    renderAvatarContent(avatarEl, friendRecord || { id: entry.personId, name: entry.personName });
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
  moreBtn.addEventListener("click", (event) => openRowActionSheet(entry, event.currentTarget));
  right.appendChild(moreBtn);

  rowContent.append(identity, right);
  row.append(swipeActions, rowContent);

  const maxReveal = canEdit ? 144 : 72;
  attachRowSwipe(row, rowContent, swipeActions, maxReveal);
  return row;
}

function renderPersonHistoryModal(friend) {
  if (!friend || !personHistoryTitle || !personHistoryList || !personHistoryEmpty) return;

  const derived = getDerivedFriendState(friend);
  renderAvatarContent(personHistoryAvatar, friend);
  personHistoryTitle.textContent = friend.name;

  if (personHistorySubtitle) {
    if (derived.balance === null) {
      personHistorySubtitle.textContent = derived.settled ? "Settled" : "No entries yet";
    } else if (derived.balance > 0) {
      personHistorySubtitle.textContent = `Owed to you · ${formatMoney(derived.balance)}`;
    } else if (derived.balance < 0) {
      personHistorySubtitle.textContent = `Owed by you · ${formatMoney(derived.balance)}`;
    } else {
      personHistorySubtitle.textContent = "Balanced · ₹0";
    }
  }

  const isFavorite = Boolean(friend.favorite);
  if (personHistoryFavorite) {
    personHistoryFavorite.classList.toggle("is-favorite", isFavorite);
    personHistoryFavorite.setAttribute("aria-pressed", String(isFavorite));
    personHistoryFavorite.title = isFavorite ? "Remove from favorites" : "Mark as favorite";
  }

  personHistoryList.innerHTML = "";
  derived.entriesNewestFirst.forEach((entry) => {
    personHistoryList.appendChild(createHistoryRow(entry, { showPersonName: false }));
  });

  if (derived.entriesNewestFirst.length === 0) {
    personHistoryEmpty.textContent = "No entries yet.";
    personHistoryEmpty.hidden = false;
  } else {
    personHistoryEmpty.hidden = true;
  }
}

function openPersonHistoryModal(friendId, trigger) {
  const friend = getAllFriends().find((f) => f.id === friendId);
  if (!friend) return;
  activeHistoryFriendId = friendId;
  renderPersonHistoryModal(friend);
  personHistoryModal.open(trigger);
}

function refreshOpenFriendModals() {
  if (personHistoryBackdrop && !personHistoryBackdrop.hidden && activeHistoryFriendId) {
    const friend = getAllFriends().find((f) => f.id === activeHistoryFriendId);
    if (friend) renderPersonHistoryModal(friend);
  }
  if (addPersonBackdrop && !addPersonBackdrop.hidden) {
    renderFriendsPicker();
  }
  if (friendSettingsBackdrop && !friendSettingsBackdrop.hidden && fsFriendId) {
    const friend = getAllFriends().find((f) => f.id === fsFriendId);
    if (friend) updateFsModalState(friend);
  }
}

function createStarSvg(size = 18, filled = false) {
  const fillAttr = filled ? "currentColor" : "none";
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fillAttr}" aria-hidden="true"><path d="M12 3.5L14.65 8.87L20.58 9.73L16.29 13.91L17.3 19.82L12 17.03L6.7 19.82L7.71 13.91L3.42 9.73L9.35 8.87L12 3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function createStarBadgeElement() {
  const starBadge = document.createElement("span");
  starBadge.className = "person-favorite-badge";
  starBadge.title = "Favorite";
  starBadge.setAttribute("aria-label", "Favorite");
  starBadge.innerHTML = createStarSvg(13, true);
  return starBadge;
}

async function toggleFriendFavorite(friendId) {
  const friend = getAllFriends().find((f) => f.id === friendId);
  if (!friend) return;
  const nextFav = !friend.favorite;

  if (isCloudMode()) {
    await updateUserFriendFields(currentUserProfile.uid, friend.id, { favorite: nextFav });
  } else {
    const dirItem = localDirectory.find((d) => d.id === friend.id);
    if (dirItem) {
      dirItem.favorite = nextFav;
      saveLocalDirectory();
    }
    const homePerson = localPeople.find((p) => p.id === friend.id);
    if (homePerson) {
      homePerson.favorite = nextFav;
      saveLocalPeople();
    }
    renderCurrentView();
    refreshOpenFriendModals();
  }
}

personHistoryFavorite?.addEventListener("click", () => {
  if (activeHistoryFriendId) toggleFriendFavorite(activeHistoryFriendId);
});

function renderHistory() {
  if (!historyView || !historyList || !historyCount || !historyEmpty || !clearHistoryBtn) return;

  const entries = getGlobalHistoryEntries();
  historyCount.textContent = String(entries.length);
  clearHistoryBtn.hidden = entries.length === 0;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = normalizedQuery
    ? entries.filter((e) => e.personName.toLowerCase().includes(normalizedQuery))
    : entries;

  historyList.innerHTML = "";
  filtered.forEach((entry) => historyList.appendChild(createHistoryRow(entry)));

  if (entries.length === 0) {
    historyEmpty.textContent = "No history yet.";
    historyEmpty.hidden = false;
  } else if (filtered.length === 0) {
    historyEmpty.textContent = "No results.";
    historyEmpty.hidden = false;
  } else {
    historyEmpty.hidden = true;
  }
}

clearHistoryBtn?.addEventListener("click", (event) => {
  const entries = getGlobalHistoryEntries();
  if (entries.length === 0) return;

  openConfirmModal({
    title: "Clear all history?",
    message: `This will permanently delete all ${entries.length} transaction ${
      entries.length === 1 ? "entry" : "entries"
    } from History and reset current balances.`,
    confirmLabel: "Clear History",
    onConfirm: async () => {
      if (isCloudMode()) {
        await clearAllPrivateEntries(currentUserProfile.uid, cloudPrivateEntries);
        const acceptedLinks = cloudLinks.filter((l) => l.status === "accepted");
        await Promise.all(acceptedLinks.map((l) => clearLinkTransactions(l.id)));
      } else {
        localHistoryEntries = [];
        saveLocalHistory();
      }
      renderCurrentView();
    },
    trigger: event.currentTarget,
  });
});

// ===============================================================
// View Switching & Search
// ===============================================================

function getActiveViewOrder() {
  return ["home", "friends", "history", "profile"];
}

function getViewContainers() {
  return {
    home: homeView,
    friends: friendsView,
    history: historyView,
    profile: profileView,
  };
}

function updateMobileNavPill(animate = true) {
  if (!mobileBottomNav || !mobileNavPill || mobileBottomNav.clientWidth === 0) return;

  mobileNavPill.style.opacity = "1";

  const cs = getComputedStyle(mobileBottomNav);
  const padLeft = parseFloat(cs.paddingLeft) || 0;
  const padRight = parseFloat(cs.paddingRight) || 0;
  const gap = parseFloat(cs.columnGap || cs.gap) || 0;
  const sampleBtn = mobileNavHome || mobileNavFriends || mobileNavHistory || mobileNavProfile;
  const btnCs = sampleBtn ? getComputedStyle(sampleBtn) : null;
  const btnBase = btnCs ? (parseFloat(btnCs.paddingLeft) || 0) + (parseFloat(btnCs.paddingRight) || 0) : 0;

  const regularViews = ["home", "friends", "history", "profile"];
  const regularIdx = Math.max(0, regularViews.indexOf(activeView));

  const trackWidth = mobileBottomNav.clientWidth - padLeft - padRight - gap * 3;
  const ACTIVE_WEIGHT = 2.45;
  const TOTAL_WEIGHT = 3 + ACTIVE_WEIGHT;
  const freeSpace = Math.max(0, trackWidth - btnBase * 4);
  const unit = freeSpace / TOTAL_WEIGHT;
  const inactiveWidth = btnBase + unit;
  const targetWidth = btnBase + ACTIVE_WEIGHT * unit;
  const targetLeft = regularIdx * (inactiveWidth + gap);

  if (!animate) {
    mobileNavPill.style.transition = "none";
  }
  mobileNavPill.style.width = `${targetWidth}px`;
  mobileNavPill.style.transform = `translate3d(${targetLeft}px, 0, 0)`;
  if (!animate) {
    void mobileNavPill.offsetWidth;
    mobileNavPill.style.removeProperty("transition");
  }
}

function animateViewTransition(prevView, nextView) {
  if (prevView === nextView) return;
  const order = getActiveViewOrder();
  const prevIdx = order.indexOf(prevView);
  const nextIdx = order.indexOf(nextView);
  const containers = getViewContainers();
  const targetEl = containers[nextView];
  if (!targetEl || prevIdx === -1 || nextIdx === -1) return;

  Object.values(containers).forEach((el) => {
    el?.classList.remove("is-entering-right", "is-entering-left");
  });
  void targetEl.offsetWidth;
  targetEl.classList.add(nextIdx > prevIdx ? "is-entering-right" : "is-entering-left");
}

Object.values(getViewContainers()).forEach((el) => {
  el?.addEventListener("animationend", () => {
    el.classList.remove("is-entering-right", "is-entering-left");
  });
});

if (mobileBottomNav && typeof ResizeObserver !== "undefined") {
  const navResizeObserver = new ResizeObserver(() => updateMobileNavPill(false));
  navResizeObserver.observe(mobileBottomNav);
}

function renderCurrentView() {
  const isAdmin = isAdminUser();
  const lockedByMaintenance = Boolean(appConfig.maintenanceMode) && !isAdmin;

  if (maintenanceGate) {
    maintenanceGate.hidden = !lockedByMaintenance;
    if (lockedByMaintenance && maintenanceGateText) {
      maintenanceGateText.textContent =
        appConfig.maintenanceMessage ||
        "We'll be back shortly. Only the site administrator has access right now.";
    }
  }

  if (lockedByMaintenance) {
    if (homeView) homeView.hidden = true;
    if (friendsView) friendsView.hidden = true;
    if (historyView) historyView.hidden = true;
    if (profileView) profileView.hidden = true;
    if (mobileSearchBar) mobileSearchBar.hidden = true;
    if (authBanner) authBanner.hidden = true;
    return;
  }

  const isProfile = activeView === "profile";
  if (homeView) homeView.hidden = activeView !== "home";
  if (friendsView) friendsView.hidden = activeView !== "friends";
  if (historyView) historyView.hidden = activeView !== "history";
  if (profileView) profileView.hidden = !isProfile;
  if (mobileSearchBar) mobileSearchBar.hidden = isProfile;
  if (authBanner) authBanner.hidden = isCloudMode() || !authResolved || isProfile;

  if (activeView === "friends") {
    if (emptyState) emptyState.hidden = true;
    if (peopleWorkspace) peopleWorkspace.hidden = true;
    renderFriendsView();
  } else if (activeView === "history") {
    if (emptyState) emptyState.hidden = true;
    if (peopleWorkspace) peopleWorkspace.hidden = true;
    renderHistory();
  } else if (isProfile) {
    if (emptyState) emptyState.hidden = true;
    if (peopleWorkspace) peopleWorkspace.hidden = true;
    populateProfileView();
    if (isAdmin) {
      renderAdminOverview();
      syncAdminControlsForm();
      renderAdminStorage();
      syncSegmentedPill(adminTabsGroup, false);
      if (!adminSnapshot) loadAdminSnapshot();
    }
    syncAllSegmentedPills(false);
  } else {
    renderPeople();
  }
}

function setActiveView(view) {
  const prevView = activeView;
  activeView = view;
  if (prevView !== view) {
    resetPrivacyReveals();
  }

  const isHome = view === "home";
  const isFriends = view === "friends";
  const isHistory = view === "history";
  const isProfile = view === "profile";

  navHome?.classList.toggle("is-active", isHome);
  navFriends?.classList.toggle("is-active", isFriends);
  navHistory?.classList.toggle("is-active", isHistory);
  navProfile?.classList.toggle("is-active", isProfile);

  mobileNavHome?.classList.toggle("is-active", isHome);
  mobileNavFriends?.classList.toggle("is-active", isFriends);
  mobileNavHistory?.classList.toggle("is-active", isHistory);
  mobileNavProfile?.classList.toggle("is-active", isProfile);

  [
    navHome,
    navFriends,
    navHistory,
    navProfile,
    mobileNavHome,
    mobileNavFriends,
    mobileNavHistory,
    mobileNavProfile,
  ].forEach((el) => el?.removeAttribute("aria-current"));
  if (isHome) {
    navHome?.setAttribute("aria-current", "page");
    mobileNavHome?.setAttribute("aria-current", "page");
  } else if (isFriends) {
    navFriends?.setAttribute("aria-current", "page");
    mobileNavFriends?.setAttribute("aria-current", "page");
  } else if (isHistory) {
    navHistory?.setAttribute("aria-current", "page");
    mobileNavHistory?.setAttribute("aria-current", "page");
  } else if (isProfile) {
    navProfile?.setAttribute("aria-current", "page");
    mobileNavProfile?.setAttribute("aria-current", "page");
  }

  renderCurrentView();
  animateViewTransition(prevView, view);
  updateMobileNavPill(true);
}

navHome?.addEventListener("click", (e) => {
  e.preventDefault();
  setActiveView("home");
});
navFriends?.addEventListener("click", (e) => {
  e.preventDefault();
  setActiveView("friends");
});
navHistory?.addEventListener("click", (e) => {
  e.preventDefault();
  setActiveView("history");
});
navProfile?.addEventListener("click", (e) => {
  e.preventDefault();
  setActiveView("profile");
});
brandLink?.addEventListener("click", (e) => {
  e.preventDefault();
  setActiveView("home");
});

mobileNavHome?.addEventListener("click", () => setActiveView("home"));
mobileNavFriends?.addEventListener("click", () => setActiveView("friends"));
mobileNavHistory?.addEventListener("click", () => setActiveView("history"));
mobileNavProfile?.addEventListener("click", () => setActiveView("profile"));

function syncSearchInputs(value, source) {
  searchQuery = value;
  if (personSearchInput && source !== personSearchInput) personSearchInput.value = value;
  if (mobileSearchInput && source !== mobileSearchInput) mobileSearchInput.value = value;
  renderCurrentView();
}

personSearchInput?.addEventListener("input", (e) => syncSearchInputs(e.target.value, e.target));
mobileSearchInput?.addEventListener("input", (e) => syncSearchInputs(e.target.value, e.target));

// ===============================================================
// Admin Control Center (Harry Only)
// ===============================================================

const expandedAdminUserUids = new Set();

function setAdminTab(tab, animate = true) {
  adminActiveTab = tab;
  const map = {
    overview: [adminTabOverview, adminPanelOverview],
    controls: [adminTabControls, adminPanelControls],
    users: [adminTabUsers, adminPanelUsers],
    storage: [adminTabStorage, adminPanelStorage],
  };

  Object.entries(map).forEach(([key, [tabBtn, panel]]) => {
    const active = key === tab;
    tabBtn?.classList.toggle("is-active", active);
    tabBtn?.setAttribute("aria-selected", String(active));
    if (panel) panel.hidden = !active;
  });

  syncSegmentedPill(adminTabsGroup, animate);
  if (tab === "controls") syncAdminControlsForm();
  if (tab === "storage") renderAdminStorage();
}

function renderAdminOverview() {
  if (!isAdminUser()) return;
  const effective = getEffectiveUserProfile();

  if (adminRecordBadge) adminRecordBadge.textContent = effective.badge || "Admin";
  if (adminInfoName) adminInfoName.textContent = effective.name || "—";
  if (adminInfoUsername) adminInfoUsername.textContent = `@${effective.username}`;
  if (adminInfoUid) adminInfoUid.textContent = effective.uid;
  if (adminInfoPath) adminInfoPath.textContent = `admins/${effective.uid}`;
  if (adminStatDb) adminStatDb.textContent = FIREBASE_INFO.databaseId;

  if (adminSnapshot) {
    if (adminStatUsers) adminStatUsers.textContent = String(adminSnapshot.users.length);
    if (adminStatLinks) adminStatLinks.textContent = String(adminSnapshot.links.length);
    if (adminStatTxs) adminStatTxs.textContent = String(adminSnapshot.totalTransactions);
    if (adminStatPrivate) adminStatPrivate.textContent = String(adminSnapshot.totalPrivateEntries ?? 0);
    if (adminStatFriends) adminStatFriends.textContent = String(adminSnapshot.totalFriendDocs ?? 0);
  }
}

function syncAdminControlsForm() {
  const toggleStates = [
    [adminBannerToggle, Boolean(appConfig.bannerEnabled)],
    [adminMaintenanceToggle, Boolean(appConfig.maintenanceMode)],
    [adminSignupsToggle, appConfig.allowNewSignups !== false],
    [adminLinkingToggle, appConfig.allowFriendLinking !== false],
    [adminOverlayToggle, Boolean(appConfig.insiderOverlay)],
  ];
  toggleStates.forEach(([btn, checked]) => {
    btn?.setAttribute("aria-checked", String(checked));
  });
  if (adminBannerInput) adminBannerInput.value = appConfig.bannerText || "";
  if (adminMaintenanceInput) adminMaintenanceInput.value = appConfig.maintenanceMessage || "";
}

function formatByteSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${Math.max(0, Math.round(bytes))} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function renderAdminStorage() {
  if (!isAdminUser()) return;

  let totalLocalBytes = 0;
  const keys = Object.keys(localStorage).sort();
  if (adminLocalStorageList) {
    adminLocalStorageList.innerHTML = "";
    if (keys.length === 0) {
      const empty = document.createElement("p");
      empty.className = "field-hint";
      empty.textContent = "localStorage is currently empty.";
      adminLocalStorageList.appendChild(empty);
    } else {
      keys.forEach((key) => {
        const val = localStorage.getItem(key) || "";
        const bytes = new Blob([val]).size;
        totalLocalBytes += bytes;

        const row = document.createElement("div");
        row.className = "admin-list-row";
        row.style.flexDirection = "column";
        row.style.alignItems = "stretch";

        const top = document.createElement("div");
        top.style.display = "flex";
        top.style.alignItems = "center";
        top.style.justifyContent = "space-between";
        top.style.gap = "10px";

        const info = document.createElement("div");
        info.className = "admin-list-info";
        const title = document.createElement("p");
        title.className = "admin-list-title";
        title.textContent = key;
        const sub = document.createElement("p");
        sub.className = "admin-list-sub";
        sub.textContent = formatByteSize(bytes);
        info.append(title, sub);

        const actions = document.createElement("div");
        actions.className = "admin-list-actions";

        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "btn-secondary btn-compact";
        viewBtn.textContent = "Inspect";

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-coral-sm";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", (event) => {
          openConfirmModal({
            title: `Delete ${key}?`,
            message: `Remove "${key}" (${formatByteSize(bytes)}) from browser localStorage?`,
            confirmLabel: "Delete Key",
            onConfirm: () => {
              localStorage.removeItem(key);
              if (key === STORAGE_KEY_PEOPLE) localPeople = [];
              if (key === STORAGE_KEY_DIRECTORY) localDirectory = [];
              if (key === STORAGE_KEY_HISTORY) localHistoryEntries = [];
              if (key === STORAGE_KEY_QUICK_AMOUNTS) quickAmounts = [...DEFAULT_QUICK_AMOUNTS];
              if (key === STORAGE_KEY_QUICK_NOTES) quickNotes = null;
              renderAdminStorage();
              updateAuthUI();
            },
            trigger: event.currentTarget,
          });
        });

        actions.append(viewBtn, delBtn);
        top.append(info, actions);

        const preview = document.createElement("pre");
        preview.className = "admin-json-preview";
        preview.hidden = true;
        preview.textContent = val;

        viewBtn.addEventListener("click", () => {
          preview.hidden = !preview.hidden;
          viewBtn.textContent = preview.hidden ? "Inspect" : "Hide";
        });

        row.append(top, preview);
        adminLocalStorageList.appendChild(row);
      });
    }
  }

  if (adminStorageQuota) {
    let quotaText = `localStorage: ${keys.length} keys (${formatByteSize(totalLocalBytes)})`;
    if (navigator.storage?.estimate) {
      try {
        const est = await navigator.storage.estimate();
        if (typeof est.usage === "number" && typeof est.quota === "number") {
          quotaText += ` · Origin: ${formatByteSize(est.usage)} / ${formatByteSize(est.quota)}`;
        }
      } catch {
        // ignore unsupported quota API
      }
    }
    adminStorageQuota.textContent = quotaText;
  }

  if (adminSwStatus) {
    if ("serviceWorker" in navigator) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        adminSwStatus.textContent =
          regs.length > 0 ? `${regs.length} active worker(s)` : "No active worker";
      } catch {
        adminSwStatus.textContent = "Unavailable";
      }
    } else {
      adminSwStatus.textContent = "Not supported";
    }
  }

  if (adminCacheList) {
    adminCacheList.innerHTML = "";
    if (!("caches" in window)) {
      const msg = document.createElement("p");
      msg.className = "field-hint";
      msg.textContent = "Cache Storage API not available.";
      adminCacheList.appendChild(msg);
      return;
    }

    try {
      const cacheNames = await caches.keys();
      if (cacheNames.length === 0) {
        const empty = document.createElement("p");
        empty.className = "field-hint";
        empty.textContent = "No Cache Storage buckets present.";
        adminCacheList.appendChild(empty);
      } else {
        for (const name of cacheNames) {
          const cache = await caches.open(name);
          const reqs = await cache.keys();

          const row = document.createElement("div");
          row.className = "admin-list-row";
          const info = document.createElement("div");
          info.className = "admin-list-info";
          const title = document.createElement("p");
          title.className = "admin-list-title";
          title.textContent = name;
          const sub = document.createElement("p");
          sub.className = "admin-list-sub";
          sub.textContent = `${reqs.length} cached ${reqs.length === 1 ? "asset" : "assets"}`;
          info.append(title, sub);

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "btn-coral-sm";
          delBtn.textContent = "Delete";
          delBtn.addEventListener("click", async () => {
            await caches.delete(name);
            renderAdminStorage();
          });

          row.append(info, delBtn);
          adminCacheList.appendChild(row);
        }
      }
    } catch {
      const errMsg = document.createElement("p");
      errMsg.className = "field-hint";
      errMsg.textContent = "Could not enumerate caches.";
      adminCacheList.appendChild(errMsg);
    }
  }
}

function renderAdminUsersAndLinks() {
  if (!adminUsersList || !adminLinksList) return;
  const query = (adminDataSearch?.value || "").trim().toLowerCase();
  const allUsers = adminSnapshot?.users || [];
  const allLinks = adminSnapshot?.links || [];
  const storageMap = adminSnapshot?.userStorage || {};

  const users = query
    ? allUsers.filter(
        (u) =>
          (u.name || "").toLowerCase().includes(query) ||
          (u.username || "").toLowerCase().includes(query) ||
          (u.email || "").toLowerCase().includes(query) ||
          (u.phone || "").toLowerCase().includes(query) ||
          (u.uid || "").toLowerCase().includes(query)
      )
    : allUsers;

  const links = query
    ? allLinks.filter((l) => {
        const names = Object.values(l.profiles || {})
          .map((p) => `${p.name || ""} ${p.username || ""}`)
          .join(" ")
          .toLowerCase();
        return l.id.toLowerCase().includes(query) || names.includes(query);
      })
    : allLinks;

  if (adminUsersCount) adminUsersCount.textContent = String(users.length);
  if (adminLinksCount) adminLinksCount.textContent = String(links.length);

  adminUsersList.innerHTML = "";
  if (users.length === 0) {
    const empty = document.createElement("p");
    empty.className = "field-hint";
    empty.textContent = "No registered users match.";
    adminUsersList.appendChild(empty);
  } else {
    users.forEach((userObj) => {
      const userData = storageMap[userObj.uid] || { friends: [], privateEntries: [] };
      const row = document.createElement("div");
      row.className = "admin-list-row";
      row.style.flexDirection = "column";
      row.style.alignItems = "stretch";

      const top = document.createElement("div");
      top.style.display = "flex";
      top.style.alignItems = "center";
      top.style.justifyContent = "space-between";
      top.style.flexWrap = "wrap";
      top.style.gap = "10px";

      const info = document.createElement("div");
      info.className = "admin-list-info";

      const title = document.createElement("p");
      title.className = "admin-list-title";
      const isSelf = userObj.uid === currentUserProfile?.uid;
      title.textContent = `${userObj.name} (@${userObj.username})${isSelf ? " · You" : ""}`;

      const sub = document.createElement("p");
      sub.className = "admin-list-sub";
      sub.textContent = `${userObj.phone || "—"} · ${userObj.email || "—"} · ${userData.friends.length} friends · ${userData.privateEntries.length} private entries · uid:${userObj.uid}`;

      info.append(title, sub);

      const actions = document.createElement("div");
      actions.className = "admin-list-actions";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "btn-secondary btn-compact";
      const isExpanded = expandedAdminUserUids.has(userObj.uid);
      inspectBtn.textContent = isExpanded ? "Hide Data" : "Inspect";
      inspectBtn.addEventListener("click", () => {
        if (expandedAdminUserUids.has(userObj.uid)) expandedAdminUserUids.delete(userObj.uid);
        else expandedAdminUserUids.add(userObj.uid);
        renderAdminUsersAndLinks();
      });
      actions.appendChild(inspectBtn);

      if (!isSelf) {
        const alreadyFriend = cloudFriends.some((f) => f.linkedUid === userObj.uid);
        if (!alreadyFriend) {
          const linkBtn = document.createElement("button");
          linkBtn.type = "button";
          linkBtn.className = "btn-secondary btn-compact";
          linkBtn.textContent = "Add Friend";
          linkBtn.addEventListener("click", async () => {
            linkBtn.disabled = true;
            linkBtn.textContent = "Adding...";
            try {
              const now = Date.now();
              const linkObj = await createOrEnsureLink(currentUserProfile, userObj);
              if (
                linkObj &&
                linkObj.status === "pending" &&
                linkObj.requestedBy === currentUserProfile.uid &&
                (linkObj.createdAt || now) >= now - 8000
              ) {
                notifyUserAction(userObj.uid, {
                  type: "request_received",
                  linkId: linkObj.id,
                });
              }
              await saveUserFriend(currentUserProfile.uid, {
                id: userObj.uid,
                name: userObj.name,
                username: userObj.username || null,
                phone: userObj.phone || null,
                linkedUid: userObj.uid,
                linkId: linkObj.id,
                linkStatus: linkObj.status,
                onHome: true,
                favorite: false,
                avatar: userObj.avatar || null,
                avatarColorIndex: userObj.avatarColorIndex ?? 0,
                createdAt: now,
                updatedAt: now,
              });
              await loadAdminSnapshot();
            } catch (err) {
              if (adminFetchStatus) adminFetchStatus.textContent = err?.message || "Failed to add.";
              linkBtn.disabled = false;
              linkBtn.textContent = "Add Friend";
            }
          });
          actions.appendChild(linkBtn);
        }

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-coral-sm";
        delBtn.textContent = "Clean Docs";
        delBtn.addEventListener("click", (event) => {
          openConfirmModal({
            title: `Remove @${userObj.username} directory docs?`,
            message:
              "Deletes their Firestore profile, username, and phone index documents from settlr-db.",
            confirmLabel: "Clean Docs",
            onConfirm: async () => {
              await adminCleanupUserDocs(userObj);
              await loadAdminSnapshot();
            },
            trigger: event.currentTarget,
          });
        });
        actions.appendChild(delBtn);
      }

      top.append(info, actions);
      row.appendChild(top);

      if (isExpanded) {
        const details = document.createElement("div");
        details.className = "admin-user-details";
        if (userData.friends.length === 0 && userData.privateEntries.length === 0) {
          const none = document.createElement("span");
          none.className = "field-hint";
          none.textContent = "No friend or private entry docs stored for this account.";
          details.appendChild(none);
        } else {
          userData.friends.forEach((fDoc) => {
            const subRow = document.createElement("div");
            subRow.className = "admin-sub-row";
            const label = document.createElement("span");
            label.textContent = `Friend: ${fDoc.name} (${fDoc.linkStatus})`;
            const rmBtn = document.createElement("button");
            rmBtn.type = "button";
            rmBtn.className = "btn-link-coral";
            rmBtn.textContent = "Delete";
            rmBtn.addEventListener("click", async () => {
              await adminDeleteUserFriend(userObj.uid, fDoc.id);
              await loadAdminSnapshot();
            });
            subRow.append(label, rmBtn);
            details.appendChild(subRow);
          });
          userData.privateEntries.slice(0, 10).forEach((pDoc) => {
            const subRow = document.createElement("div");
            subRow.className = "admin-sub-row";
            const label = document.createElement("span");
            const amt = typeof pDoc.amount === "number" ? formatMoney(pDoc.type === "give" ? -pDoc.amount : pDoc.amount) : "Settled";
            label.textContent = `Entry: ${amt}${pDoc.note ? ` · ${pDoc.note}` : ""}`;
            const rmBtn = document.createElement("button");
            rmBtn.type = "button";
            rmBtn.className = "btn-link-coral";
            rmBtn.textContent = "Delete";
            rmBtn.addEventListener("click", async () => {
              await adminDeleteUserPrivateEntry(userObj.uid, pDoc.id);
              await loadAdminSnapshot();
            });
            subRow.append(label, rmBtn);
            details.appendChild(subRow);
          });
        }
        row.appendChild(details);
      }

      adminUsersList.appendChild(row);
    });
  }

  adminLinksList.innerHTML = "";
  if (links.length === 0) {
    const empty = document.createElement("p");
    empty.className = "field-hint";
    empty.textContent = "No friend links match.";
    adminLinksList.appendChild(empty);
  } else {
    links.forEach((link) => {
      const row = document.createElement("div");
      row.className = "admin-list-row";
      row.style.flexWrap = "wrap";

      const info = document.createElement("div");
      info.className = "admin-list-info";

      const profilesList = Object.values(link.profiles || {});
      const pairNames =
        profilesList.length === 2
          ? `${profilesList[0].name} ↔ ${profilesList[1].name}`
          : (link.users || []).join(" ↔ ");

      const title = document.createElement("p");
      title.className = "admin-list-title";
      title.textContent = `${pairNames} · ${link.status} (${link.txCount ?? 0} entries)`;

      const sub = document.createElement("p");
      sub.className = "admin-list-sub";
      sub.textContent = link.id;

      info.append(title, sub);

      const actions = document.createElement("div");
      actions.className = "admin-list-actions";

      const toggleStatusBtn = document.createElement("button");
      toggleStatusBtn.type = "button";
      toggleStatusBtn.className = "btn-secondary btn-compact";
      toggleStatusBtn.textContent = link.status === "accepted" ? "Set Pending" : "Accept";
      toggleStatusBtn.addEventListener("click", async () => {
        try {
          await adminUpdateLinkStatus(
            link.id,
            link.status === "accepted" ? "pending" : "accepted"
          );
          await loadAdminSnapshot();
        } catch (err) {
          if (adminFetchStatus) {
            adminFetchStatus.textContent = err?.message || "Could not update link status.";
          }
        }
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-coral-sm";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", (event) => {
        openConfirmModal({
          title: "Delete link and shared transactions?",
          message: `Permanently remove link ${link.id} and its ${link.txCount ?? 0} shared transactions.`,
          confirmLabel: "Delete Link",
          onConfirm: async () => {
            await adminDeleteLinkAndTransactions(link.id);
            await loadAdminSnapshot();
          },
          trigger: event.currentTarget,
        });
      });

      actions.append(toggleStatusBtn, delBtn);
      row.append(info, actions);
      adminLinksList.appendChild(row);
    });
  }
}

async function loadAdminSnapshot() {
  if (!isAdminUser()) return;
  if (adminFetchStatus) adminFetchStatus.textContent = "Syncing cloud data...";
  try {
    adminSnapshot = await fetchAdminInsiderSnapshot();
    renderAdminOverview();
    renderAdminUsersAndLinks();
    if (adminFetchStatus) {
      adminFetchStatus.textContent = `Updated ${formatTimestamp(adminSnapshot.fetchedAt)}`;
    }
  } catch (err) {
    if (adminFetchStatus) {
      adminFetchStatus.textContent = err?.message || "Could not load cloud snapshot.";
    }
  }
}


adminTabOverview?.addEventListener("click", () => setAdminTab("overview"));
adminTabControls?.addEventListener("click", () => setAdminTab("controls"));
adminTabUsers?.addEventListener("click", () => setAdminTab("users"));
adminTabStorage?.addEventListener("click", () => setAdminTab("storage"));
adminRefreshBtn?.addEventListener("click", () => loadAdminSnapshot());
adminDataSearch?.addEventListener("input", () => renderAdminUsersAndLinks());
adminStorageRefreshBtn?.addEventListener("click", () => renderAdminStorage());

adminClearLocalLedgerBtn?.addEventListener("click", (event) => {
  openConfirmModal({
    title: "Clear local device ledger?",
    message: "Removes local friends, local directory, and local history from this browser.",
    confirmLabel: "Clear Local",
    onConfirm: () => {
      localPeople = [];
      localDirectory = [];
      localHistoryEntries = [];
      saveLocalPeople();
      saveLocalDirectory();
      saveLocalHistory();
      renderAdminStorage();
      updateAuthUI();
    },
    trigger: event.currentTarget,
  });
});

adminClearAllLocalBtn?.addEventListener("click", (event) => {
  openConfirmModal({
    title: "Wipe all site localStorage?",
    message: "Clears all saved preferences, quick chips, and local ledger entries in this browser.",
    confirmLabel: "Wipe All",
    onConfirm: () => {
      localStorage.clear();
      localPeople = [];
      localDirectory = [];
      localHistoryEntries = [];
      quickAmounts = [...DEFAULT_QUICK_AMOUNTS];
      quickNotes = null;
      renderAdminStorage();
      updateAuthUI();
    },
    trigger: event.currentTarget,
  });
});

adminClearCachesBtn?.addEventListener("click", async () => {
  if (!("caches" in window)) return;
  const names = await caches.keys();
  await Promise.all(names.map((n) => caches.delete(n)));
  renderAdminStorage();
});

adminUnregisterSwBtn?.addEventListener("click", async () => {
  if (!("serviceWorker" in navigator)) return;
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.all(regs.map((r) => r.unregister()));
  renderAdminStorage();
});

[
  adminBannerToggle,
  adminMaintenanceToggle,
  adminSignupsToggle,
  adminLinkingToggle,
  adminOverlayToggle,
].forEach((btn) => {
  btn?.addEventListener("click", () => {
    const next = btn.getAttribute("aria-checked") !== "true";
    btn.setAttribute("aria-checked", String(next));
  });
});

adminControlsSave?.addEventListener("click", async () => {
  if (!isAdminUser()) return;
  adminControlsSave.disabled = true;
  adminControlsSave.textContent = "Saving...";
  if (adminControlsStatus) adminControlsStatus.hidden = true;
  try {
    await saveAppConfig(currentUserProfile.uid, {
      bannerEnabled: adminBannerToggle?.getAttribute("aria-checked") === "true",
      bannerText: adminBannerInput?.value || "",
      maintenanceMode: adminMaintenanceToggle?.getAttribute("aria-checked") === "true",
      maintenanceMessage: adminMaintenanceInput?.value || "",
      allowNewSignups: adminSignupsToggle?.getAttribute("aria-checked") !== "false",
      allowFriendLinking: adminLinkingToggle?.getAttribute("aria-checked") !== "false",
      insiderOverlay: adminOverlayToggle?.getAttribute("aria-checked") === "true",
    });
    if (adminControlsStatus) {
      adminControlsStatus.textContent = "Saved to Firestore config/app (live for all users).";
      adminControlsStatus.hidden = false;
    }
  } catch (err) {
    if (adminControlsStatus) {
      adminControlsStatus.textContent = err?.message || "Failed to save controls.";
      adminControlsStatus.hidden = false;
    }
  } finally {
    adminControlsSave.disabled = false;
    adminControlsSave.textContent = "Save Site Controls";
  }
});

adminExportBtn?.addEventListener("click", () => {
  if (!isAdminUser()) return;
  const localDump = {};
  Object.keys(localStorage).forEach((k) => {
    localDump[k] = localStorage.getItem(k);
  });
  const data = {
    exportedAt: new Date().toISOString(),
    firebase: FIREBASE_INFO,
    admin: adminRecord,
    appConfig,
    snapshot: adminSnapshot,
    localStorage: localDump,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `settlr-admin-snapshot-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

// ===============================================================
// Initialization
// ===============================================================

subscribeAppConfig(
  (nextConfig) => {
    appConfig = nextConfig;
    updateAuthUI();
    renderCurrentView();
    if (activeView === "profile" && isAdminUser()) {
      syncAdminControlsForm();
    }
  },
  () => {}
);

if (window.__settlrBootSafetyTimer) {
  clearTimeout(window.__settlrBootSafetyTimer);
  window.__settlrBootSafetyTimer = null;
}
bootTimeoutId = window.setTimeout(finishBootLoading, 2500);
hydrateBootHeaderUI();
syncLocalDirectory();
updateAuthUI();
renderCurrentView();
updateMobileNavPill(false);

async function getInstalledApkVersionCode() {
  try {
    const info = await window.Capacitor?.Plugins?.App?.getInfo?.();
    const parsed = Number.parseInt(info?.build, 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  } catch {
    // fall back to bundled version code
  }
  return APP_VERSION_CODE;
}

async function fetchRemoteApkVersion() {
  const cacheBust = `?t=${Date.now()}`;
  for (const baseUrl of APK_VERSION_ENDPOINTS) {
    try {
      const res = await fetch(`${baseUrl}${cacheBust}`, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      const remoteCode = Number(data?.versionCode);
      if (Number.isFinite(remoteCode) && remoteCode > 0) {
        return {
          versionCode: remoteCode,
          versionName: typeof data?.versionName === "string" ? data.versionName : "",
          apkUrl:
            typeof data?.apkUrl === "string" && data.apkUrl.startsWith("https://")
              ? data.apkUrl
              : DEFAULT_APK_DOWNLOAD_URL,
        };
      }
    } catch {
      // try next endpoint
    }
  }
  return null;
}

let lastApkCheckAt = 0;
let lastApkCheckSucceeded = false;
let apkUpdateCheckPromise = null;

function checkNativeApkUpdate({ force = false } = {}) {
  if (!isNativeCapacitorApp || !pageGetApkSection || !profileGetApkBtn) return;
  const now = Date.now();
  if (!force && lastApkCheckSucceeded && now - lastApkCheckAt < 300000) return;
  if (apkUpdateCheckPromise) return apkUpdateCheckPromise;
  apkUpdateCheckPromise = (async () => {
    try {
      const [installedCode, remote] = await Promise.all([
        getInstalledApkVersionCode(),
        fetchRemoteApkVersion(),
      ]);
      lastApkCheckAt = Date.now();
      lastApkCheckSucceeded = Boolean(remote);
      if (remote && remote.versionCode > installedCode) {
        profileGetApkBtn.textContent = "Get Latest Version";
        profileGetApkBtn.setAttribute("href", remote.apkUrl);
        profileGetApkBtn.setAttribute("target", "_blank");
        profileGetApkBtn.setAttribute("rel", "noopener noreferrer");
        profileGetApkBtn.removeAttribute("download");
        pageGetApkSection.hidden = false;
      } else {
        pageGetApkSection.hidden = true;
      }
    } catch {
      pageGetApkSection.hidden = true;
    } finally {
      apkUpdateCheckPromise = null;
    }
  })();
  return apkUpdateCheckPromise;
}

if (pageGetApkSection) {
  pageGetApkSection.hidden = isNativeCapacitorApp;
}
if (isNativeCapacitorApp) {
  checkNativeApkUpdate();
  navProfile?.addEventListener("click", () => {
    checkNativeApkUpdate();
  });
} else if (
  profileGetApkBtn &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
) {
  profileGetApkBtn.setAttribute("href", "downloads/settlr.apk");
}

if (isNativeCapacitorApp && nativeLocalNotifications) {
  (async () => {
    try {
      const status = await nativeLocalNotifications.checkPermissions();
      nativeNotifPermission = status?.display || "prompt";
      nativeNotifPermissionChecked = true;
      if (
        nativeNotifPermission === "granted" &&
        localStorage.getItem(STORAGE_KEY_OS_NOTIFS) === null
      ) {
        osNotifsEnabled = true;
        localStorage.setItem(STORAGE_KEY_OS_NOTIFS, "true");
      } else if (
        isCloudMode() &&
        (nativeNotifPermission === "prompt" || nativeNotifPermission === "prompt-with-rationale") &&
        !localStorage.getItem("settlr-native-notif-prompted")
      ) {
        localStorage.setItem("settlr-native-notif-prompted", "true");
        await requestNotificationPermissionUnified();
      }
      if (osNotifsEnabled && nativeNotifPermission === "granted") {
        await ensureNativeNotificationChannel();
      }
      syncNotificationsToggleUI();
      if (typeof nativeLocalNotifications.addListener === "function") {
        nativeLocalNotifications.addListener("localNotificationActionPerformed", (action) => {
          const notif = action?.notification?.extra;
          if (notif) handleNotificationNavigation(notif);
        });
      }
    } catch {
      // ignore native notification init failure
    }
  })();
}

if (isNativeCapacitorApp && window.Capacitor?.Plugins?.App?.addListener) {
  window.Capacitor.Plugins.App.addListener("appStateChange", (state) => {
    if (state?.isActive) {
      checkNativeApkUpdate();
    }
  });
  window.Capacitor.Plugins.App.addListener("backButton", () => {
    const topModal =
      openModalStack[openModalStack.length - 1] ||
      modalRegistry.find((entry) => !entry.backdrop.hidden);
    if (topModal) {
      topModal.close();
      return;
    }
    if (activeView !== "home") {
      setActiveView("home");
      return;
    }
    window.Capacitor.Plugins.App.exitApp?.();
  });
}

if ("serviceWorker" in navigator && !isNativeCapacitorApp) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        swRegistrationRef = reg;
      })
      .catch(() => {});
  });
}
