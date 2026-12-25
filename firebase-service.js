import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  updateEmail,
  verifyBeforeUpdateEmail,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  writeBatch,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAjuwKUJf_vml4txWAEGy3SVTSnHQg1kOI",
  authDomain: "settlr-26c82.firebaseapp.com",
  projectId: "settlr-26c82",
  storageBucket: "settlr-26c82.firebasestorage.app",
  messagingSenderId: "556594758392",
  appId: "1:556594758392:web:bd0aa1fc8f34712c49710d",
  measurementId: "G-N72BCDM0PR",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, "settlr-db");
export const FIREBASE_INFO = {
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain,
  databaseId: "settlr-db",
};
export const DEFAULT_APP_CONFIG = {
  bannerEnabled: false,
  bannerText: "",
  allowNewSignups: true,
  allowFriendLinking: true,
  insiderOverlay: false,
  maintenanceMode: false,
  maintenanceMessage: "",
};

export function normalizeUsername(raw) {
  return String(raw || "")
    .trim()
    .replace(/^@+/, "")
    .toLowerCase();
}

export function isValidUsername(username) {
  return /^[a-z0-9_.]{3,24}$/.test(username);
}

export function normalizePhone(raw) {
  const cleaned = String(raw || "")
    .trim()
    .replace(/[\s\-().]/g, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("+")) {
    const digits = cleaned.slice(1).replace(/\D/g, "");
    return digits ? `+${digits}` : "";
  }
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `+91${digits.slice(1)}`;
  }
  if (digits.length >= 7 && digits.length <= 15) {
    return `+${digits}`;
  }
  return "";
}

export function isValidPhone(phone) {
  return /^[+0-9]{7,20}$/.test(phone);
}

export function makeLinkId(uidA, uidB) {
  return uidA < uidB ? `${uidA}_${uidB}` : `${uidB}_${uidA}`;
}

export function getSortedPair(uidA, uidB) {
  return uidA < uidB ? [uidA, uidB] : [uidB, uidA];
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function checkPhoneAvailable(rawPhone) {
  const phone = normalizePhone(rawPhone);
  if (!isValidPhone(phone)) return { valid: false, available: false, phone };
  const snap = await getDoc(doc(db, "phones", phone));
  return { valid: true, available: !snap.exists(), phone };
}

export async function checkUsernameAvailable(rawUsername) {
  const username = normalizeUsername(rawUsername);
  if (!isValidUsername(username)) return { valid: false, available: false, username };
  const snap = await getDoc(doc(db, "usernames", username));
  return { valid: true, available: !snap.exists(), username };
}

export async function lookupUserByIdentifier(rawIdentifier) {
  const trimmed = String(rawIdentifier || "").trim();
  if (!trimmed) return null;

  const maybePhone = normalizePhone(trimmed);
  if (isValidPhone(maybePhone) && !trimmed.includes("@") && !/[a-zA-Z]/.test(trimmed)) {
    const snap = await getDoc(doc(db, "phones", maybePhone));
    return snap.exists() ? snap.data() : null;
  }

  const username = normalizeUsername(trimmed);
  if (isValidUsername(username)) {
    const snap = await getDoc(doc(db, "usernames", username));
    return snap.exists() ? snap.data() : null;
  }

  return null;
}

export async function signUpAccount({ name, phone, email, password, username, avatarColorIndex = 0 }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPhone = normalizePhone(phone);
  const cleanUsername = normalizeUsername(username);

  if (!cleanName) throw new Error("Please enter your name.");
  if (!isValidPhone(cleanPhone)) throw new Error("Please enter a valid mobile number.");
  if (!cleanEmail || !cleanEmail.includes("@")) throw new Error("Please enter a valid email.");
  if (!password || password.length < 6) throw new Error("Password must be at least 6 characters.");
  if (!isValidUsername(cleanUsername)) {
    throw new Error("Username must be 3–24 characters (letters, numbers, _ or .).");
  }

  const [phoneSnap, userSnap] = await Promise.all([
    getDoc(doc(db, "phones", cleanPhone)),
    getDoc(doc(db, "usernames", cleanUsername)),
  ]);

  if (phoneSnap.exists()) {
    throw new Error("This mobile number is already registered.");
  }
  if (userSnap.exists()) {
    throw new Error("This username is already taken.");
  }

  const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  const user = credential.user;
  const now = Date.now();

  const userProfile = {
    uid: user.uid,
    name: cleanName,
    username: cleanUsername,
    phone: cleanPhone,
    email: cleanEmail,
    avatar: null,
    avatarColorIndex,
    createdAt: now,
    updatedAt: now,
  };

  const lookupBase = {
    uid: user.uid,
    name: cleanName,
    username: cleanUsername,
    phone: cleanPhone,
    email: cleanEmail,
    avatar: null,
    avatarColorIndex,
  };

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, "users", user.uid), userProfile);
    batch.set(doc(db, "usernames", cleanUsername), lookupBase);
    batch.set(doc(db, "phones", cleanPhone), lookupBase);
    await batch.commit();
    return userProfile;
  } catch (err) {
    try {
      await deleteUser(user);
    } catch {
      // Ignore cleanup failure
    }
    throw err;
  }
}

export async function loginWithIdentifier({ identifier, password }) {
  const raw = String(identifier || "").trim();
  if (!raw || !password) {
    throw new Error("Please enter your login ID and password.");
  }

  let emailToUse = "";
  if (raw.includes("@") && !raw.startsWith("@")) {
    emailToUse = raw.toLowerCase();
  } else {
    const found = await lookupUserByIdentifier(raw);
    if (!found || !found.email) {
      throw new Error("No account found with that username or mobile number.");
    }
    emailToUse = found.email;
  }

  const credential = await signInWithEmailAndPassword(auth, emailToUse, password);
  return fetchUserProfile(credential.user.uid);
}

export async function logoutAccount() {
  await signOut(auth);
}

export async function fetchUserProfile(uid) {
  if (!uid) return null;
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

export function subscribeUserProfile(uid, onUpdate, onError) {
  return onSnapshot(
    doc(db, "users", uid),
    (snap) => {
      onUpdate(snap.exists() ? snap.data() : null);
    },
    onError
  );
}

export function subscribeAdminRecord(uid, onUpdate, onError) {
  return onSnapshot(
    doc(db, "admins", uid),
    (snap) => {
      onUpdate(snap.exists() ? snap.data() : null);
    },
    onError
  );
}

export function subscribeAppConfig(onUpdate, onError) {
  return onSnapshot(
    doc(db, "config", "app"),
    (snap) => {
      const data = snap.exists() ? snap.data() : {};
      onUpdate({ ...DEFAULT_APP_CONFIG, ...data });
    },
    onError
  );
}

export async function saveAppConfig(adminUid, patch) {
  const basePayload = {
    bannerEnabled: Boolean(patch.bannerEnabled),
    bannerText: String(patch.bannerText || "").trim().slice(0, 200),
    allowNewSignups: patch.allowNewSignups !== false,
    allowFriendLinking: patch.allowFriendLinking !== false,
    insiderOverlay: Boolean(patch.insiderOverlay),
    updatedAt: Date.now(),
    updatedBy: adminUid || null,
  };
  const maintMode = Boolean(patch.maintenanceMode);
  const maintMsg = String(patch.maintenanceMessage || "").trim().slice(0, 200);
  const fullPayload = {
    ...basePayload,
    maintenanceMode: maintMode,
    maintenanceMessage: maintMsg,
  };
  try {
    await setDoc(doc(db, "config", "app"), fullPayload, { merge: true });
    return fullPayload;
  } catch (err) {
    if (err?.code === "permission-denied" && !maintMode && !maintMsg) {
      await setDoc(doc(db, "config", "app"), basePayload, { merge: true });
      return { ...basePayload, maintenanceMode: false, maintenanceMessage: "" };
    }
    if (err?.code === "permission-denied") {
      throw new Error(
        "Firestore rules on Firebase need to be deployed before saving Maintenance Mode."
      );
    }
    throw err;
  }
}

export async function fetchAdminInsiderSnapshot() {
  const [usersSnap, linksSnap] = await Promise.all([
    getDocs(collection(db, "users")),
    getDocs(collection(db, "links")),
  ]);

  const users = [];
  usersSnap.forEach((docSnap) => users.push(docSnap.data()));
  users.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const userStorage = {};
  await Promise.all(
    users.map(async (u) => {
      try {
        const [fSnap, pSnap] = await Promise.all([
          getDocs(collection(db, "users", u.uid, "friends")),
          getDocs(collection(db, "users", u.uid, "privateEntries")),
        ]);
        const friends = [];
        fSnap.forEach((d) => friends.push(d.data()));
        const privateEntries = [];
        pSnap.forEach((d) => privateEntries.push(d.data()));
        userStorage[u.uid] = { friends, privateEntries };
      } catch {
        userStorage[u.uid] = { friends: [], privateEntries: [] };
      }
    })
  );

  const links = [];
  linksSnap.forEach((docSnap) => links.push({ id: docSnap.id, ...docSnap.data() }));

  const linksWithTxCounts = await Promise.all(
    links.map(async (link) => {
      try {
        const txSnap = await getDocs(collection(db, "links", link.id, "transactions"));
        return { ...link, txCount: txSnap.size };
      } catch {
        return { ...link, txCount: 0 };
      }
    })
  );

  const totalTransactions = linksWithTxCounts.reduce((acc, item) => acc + (item.txCount || 0), 0);
  const totalFriendDocs = Object.values(userStorage).reduce(
    (acc, item) => acc + item.friends.length,
    0
  );
  const totalPrivateEntries = Object.values(userStorage).reduce(
    (acc, item) => acc + item.privateEntries.length,
    0
  );

  return {
    users,
    userStorage,
    links: linksWithTxCounts,
    totalTransactions,
    totalFriendDocs,
    totalPrivateEntries,
    fetchedAt: Date.now(),
  };
}

export async function adminCleanupUserDocs(userObj) {
  if (!userObj?.uid) return;
  if (auth.currentUser?.uid && userObj.uid === auth.currentUser.uid) {
    throw new Error("You cannot delete your own active account.");
  }
  const batch = writeBatch(db);
  batch.delete(doc(db, "users", userObj.uid));
  if (userObj.username) batch.delete(doc(db, "usernames", userObj.username));
  if (userObj.phone) batch.delete(doc(db, "phones", userObj.phone));
  await batch.commit();
}

export async function adminDeleteUserFriend(targetUid, friendId) {
  if (!targetUid || !friendId) return;
  await deleteDoc(doc(db, "users", targetUid, "friends", friendId));
}

export async function adminDeleteUserPrivateEntry(targetUid, entryId) {
  if (!targetUid || !entryId) return;
  await deleteDoc(doc(db, "users", targetUid, "privateEntries", entryId));
}

export async function adminUpdateLinkStatus(linkId, status) {
  if (!linkId || (status !== "pending" && status !== "accepted")) return;
  await updateDoc(doc(db, "links", linkId), {
    status,
    updatedAt: Date.now(),
  });
}

export async function adminDeleteLinkAndTransactions(linkId) {
  if (!linkId) return;
  await clearLinkTransactions(linkId);
  await deleteDoc(doc(db, "links", linkId));
}

async function syncProfileInUserLinks(nextProfile, now = Date.now()) {
  if (!nextProfile?.uid) return;
  try {
    const snap = await getDocs(
      query(collection(db, "links"), where("users", "array-contains", nextProfile.uid))
    );
    if (snap.empty) return;
    const batch = writeBatch(db);
    snap.forEach((docSnap) => {
      batch.update(docSnap.ref, {
        [`profiles.${nextProfile.uid}`]: {
          uid: nextProfile.uid,
          name: nextProfile.name,
          username: nextProfile.username,
          avatar: nextProfile.avatar || null,
          avatarColorIndex: nextProfile.avatarColorIndex ?? 0,
        },
        updatedAt: now,
      });
    });
    await batch.commit();
  } catch {
    // Non-fatal: link profile sync can retry on next update
  }
}

export async function updateOwnProfile(profile, updates) {
  if (!profile?.uid) return null;
  const nextName = typeof updates.name === "string" ? updates.name.trim() : profile.name;
  const nextAvatar = updates.avatar !== undefined ? updates.avatar : profile.avatar || null;
  const nextColor =
    Number.isInteger(updates.avatarColorIndex)
      ? updates.avatarColorIndex
      : profile.avatarColorIndex ?? 0;
  const now = Date.now();

  const batch = writeBatch(db);
  batch.update(doc(db, "users", profile.uid), {
    name: nextName,
    avatar: nextAvatar,
    avatarColorIndex: nextColor,
    updatedAt: now,
  });
  batch.update(doc(db, "usernames", profile.username), {
    name: nextName,
    avatar: nextAvatar,
    avatarColorIndex: nextColor,
  });
  batch.update(doc(db, "phones", profile.phone), {
    name: nextName,
    avatar: nextAvatar,
    avatarColorIndex: nextColor,
  });
  await batch.commit();

  const nextProfile = {
    ...profile,
    name: nextName,
    avatar: nextAvatar,
    avatarColorIndex: nextColor,
    updatedAt: now,
  };
  await syncProfileInUserLinks(nextProfile, now);
  return nextProfile;
}

export async function updateOwnUsername(profile, rawNewUsername) {
  if (!profile?.uid) throw new Error("Not signed in.");
  const nextUsername = normalizeUsername(rawNewUsername);
  if (!isValidUsername(nextUsername)) {
    throw new Error("Username must be 3–24 characters (lowercase letters, numbers, _ or .).");
  }
  if (nextUsername === profile.username) {
    return profile;
  }

  const nextRef = doc(db, "usernames", nextUsername);
  const existingSnap = await getDoc(nextRef);
  if (existingSnap.exists()) {
    throw new Error("This username is already taken.");
  }

  const now = Date.now();
  const batch = writeBatch(db);
  batch.set(nextRef, {
    uid: profile.uid,
    username: nextUsername,
    email: profile.email,
    phone: profile.phone,
    name: profile.name,
    avatar: profile.avatar || null,
    avatarColorIndex: profile.avatarColorIndex ?? 0,
  });
  if (profile.username) {
    batch.delete(doc(db, "usernames", profile.username));
  }
  batch.update(doc(db, "users", profile.uid), {
    username: nextUsername,
    updatedAt: now,
  });
  if (profile.phone) {
    batch.update(doc(db, "phones", profile.phone), {
      username: nextUsername,
    });
  }
  await batch.commit();

  const nextProfile = {
    ...profile,
    username: nextUsername,
    updatedAt: now,
  };
  await syncProfileInUserLinks(nextProfile, now);
  return nextProfile;
}

export async function updateOwnPhone(profile, rawNewPhone) {
  if (!profile?.uid) throw new Error("Not signed in.");
  const nextPhone = normalizePhone(rawNewPhone);
  if (!isValidPhone(nextPhone)) {
    throw new Error("Please enter a valid mobile number.");
  }
  if (nextPhone === profile.phone) {
    return profile;
  }

  const nextRef = doc(db, "phones", nextPhone);
  const existingSnap = await getDoc(nextRef);
  if (existingSnap.exists()) {
    throw new Error("This mobile number is already registered.");
  }

  const now = Date.now();
  const batch = writeBatch(db);
  batch.set(nextRef, {
    uid: profile.uid,
    phone: nextPhone,
    email: profile.email,
    username: profile.username,
    name: profile.name,
    avatar: profile.avatar || null,
    avatarColorIndex: profile.avatarColorIndex ?? 0,
  });
  if (profile.phone) {
    batch.delete(doc(db, "phones", profile.phone));
  }
  batch.update(doc(db, "users", profile.uid), {
    phone: nextPhone,
    updatedAt: now,
  });
  if (profile.username) {
    batch.update(doc(db, "usernames", profile.username), {
      phone: nextPhone,
    });
  }
  await batch.commit();

  return {
    ...profile,
    phone: nextPhone,
    updatedAt: now,
  };
}

export async function syncUserEmailDocs(profile, rawEmail) {
  if (!profile?.uid) return profile;
  const cleanEmail = String(rawEmail || "").trim().toLowerCase();
  if (!cleanEmail || cleanEmail === profile.email) return profile;

  const now = Date.now();
  const batch = writeBatch(db);
  batch.update(doc(db, "users", profile.uid), {
    email: cleanEmail,
    updatedAt: now,
  });
  if (profile.username) {
    batch.update(doc(db, "usernames", profile.username), {
      email: cleanEmail,
    });
  }
  if (profile.phone) {
    batch.update(doc(db, "phones", profile.phone), {
      email: cleanEmail,
    });
  }
  await batch.commit();

  return {
    ...profile,
    email: cleanEmail,
    updatedAt: now,
  };
}

export async function changeAccountEmail(profile, rawNewEmail, currentPassword) {
  const user = auth.currentUser;
  if (!user || !profile?.uid) {
    throw new Error("No active signed-in account.");
  }
  const nextEmail = String(rawNewEmail || "").trim().toLowerCase();
  if (!nextEmail || !nextEmail.includes("@") || nextEmail.length > 120) {
    throw new Error("Please enter a valid email address.");
  }
  if (nextEmail === profile.email) {
    return { status: "unchanged", profile };
  }

  await verifyCurrentPassword(currentPassword);

  try {
    await updateEmail(user, nextEmail);
    const updatedProfile = await syncUserEmailDocs(profile, nextEmail);
    return { status: "updated", profile: updatedProfile };
  } catch (err) {
    if (err?.code === "auth/operation-not-allowed") {
      await verifyBeforeUpdateEmail(user, nextEmail);
      return { status: "verification-sent", email: nextEmail };
    }
    throw err;
  }
}

export async function verifyCurrentPassword(currentPassword) {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error("No active signed-in account.");
  }
  if (!currentPassword) {
    throw new Error("Enter your current password.");
  }
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  return true;
}

export async function changeAccountPassword(newPassword) {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No active signed-in account.");
  }
  if (!newPassword || newPassword.length < 6) {
    throw new Error("New password must be at least 6 characters.");
  }
  await updatePassword(user, newPassword);
}

export function subscribeUserFriends(uid, onUpdate, onError) {
  return onSnapshot(
    collection(db, "users", uid, "friends"),
    (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => items.push(docSnap.data()));
      onUpdate(items);
    },
    onError
  );
}

export function subscribePrivateEntries(uid, onUpdate, onError) {
  return onSnapshot(
    collection(db, "users", uid, "privateEntries"),
    (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => items.push(docSnap.data()));
      items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      onUpdate(items);
    },
    onError
  );
}

export function subscribeUserLinks(uid, onUpdate, onError) {
  const q = query(collection(db, "links"), where("users", "array-contains", uid));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => items.push({ id: docSnap.id, ...docSnap.data() }));
      onUpdate(items);
    },
    onError
  );
}

export function subscribeLinkTransactions(linkId, onUpdate, onError) {
  return onSnapshot(
    collection(db, "links", linkId, "transactions"),
    (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => items.push(docSnap.data()));
      items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      onUpdate(items);
    },
    onError
  );
}

export async function saveUserFriend(uid, friend) {
  await setDoc(doc(db, "users", uid, "friends", friend.id), friend);
}

export async function updateUserFriendFields(uid, friendId, patch) {
  await updateDoc(doc(db, "users", uid, "friends", friendId), {
    ...patch,
    updatedAt: Date.now(),
  });
}

export async function removeUserFriendDoc(uid, friendId) {
  await deleteDoc(doc(db, "users", uid, "friends", friendId));
}

export async function createOrEnsureLink(currentUser, targetProfile) {
  if (!currentUser?.uid || !targetProfile?.uid) return null;
  if (currentUser.uid === targetProfile.uid) {
    throw new Error("You cannot link with your own account.");
  }

  const linkId = makeLinkId(currentUser.uid, targetProfile.uid);
  const linkRef = doc(db, "links", linkId);
  const existingSnap = await getDoc(linkRef);

  if (existingSnap.exists()) {
    return { id: existingSnap.id, ...existingSnap.data() };
  }

  const now = Date.now();
  const users = getSortedPair(currentUser.uid, targetProfile.uid);
  const linkData = {
    users,
    profiles: {
      [currentUser.uid]: {
        uid: currentUser.uid,
        name: currentUser.name,
        username: currentUser.username,
        avatar: currentUser.avatar || null,
        avatarColorIndex: currentUser.avatarColorIndex ?? 0,
      },
      [targetProfile.uid]: {
        uid: targetProfile.uid,
        name: targetProfile.name,
        username: targetProfile.username,
        avatar: targetProfile.avatar || null,
        avatarColorIndex: targetProfile.avatarColorIndex ?? 0,
      },
    },
    requestedBy: currentUser.uid,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(linkRef, linkData);
  return { id: linkId, ...linkData };
}

export async function acceptLink(currentUser, linkId, friendToSync = null, privateEntriesToMigrate = []) {
  const linkRef = doc(db, "links", linkId);
  const snap = await getDoc(linkRef);
  if (!snap.exists()) throw new Error("Link request no longer exists.");

  const data = snap.data();
  const otherUid = data.users.find((u) => u !== currentUser.uid);
  const otherProfile = data.profiles?.[otherUid] || {};
  const now = Date.now();

  const batch = writeBatch(db);
  batch.update(linkRef, {
    status: "accepted",
    [`profiles.${currentUser.uid}`]: {
      uid: currentUser.uid,
      name: currentUser.name,
      username: currentUser.username,
      avatar: currentUser.avatar || null,
      avatarColorIndex: currentUser.avatarColorIndex ?? 0,
    },
    updatedAt: now,
  });

  if (friendToSync) {
    batch.update(doc(db, "users", currentUser.uid, "friends", friendToSync.id), {
      linkedUid: otherUid,
      linkId,
      linkStatus: "accepted",
      username: otherProfile.username || friendToSync.username || null,
      updatedAt: now,
    });
  } else {
    const newFriendId = otherUid;
    batch.set(doc(db, "users", currentUser.uid, "friends", newFriendId), {
      id: newFriendId,
      name: otherProfile.name || otherProfile.username || "Friend",
      username: otherProfile.username || null,
      phone: null,
      linkedUid: otherUid,
      linkId,
      linkStatus: "accepted",
      onHome: true,
      favorite: false,
      avatar: otherProfile.avatar || null,
      avatarColorIndex: otherProfile.avatarColorIndex ?? 0,
      createdAt: now,
      updatedAt: now,
    });
  }

  privateEntriesToMigrate.forEach((entry) => {
    const txRef = doc(db, "links", linkId, "transactions", entry.id);
    const isSettled = entry.type === "settled";
    batch.set(txRef, {
      id: entry.id,
      linkId,
      creditorId: isSettled ? null : entry.type === "receive" ? currentUser.uid : otherUid,
      debtorId: isSettled ? null : entry.type === "receive" ? otherUid : currentUser.uid,
      type: isSettled ? "settled" : "entry",
      amount: isSettled ? null : entry.amount,
      note: entry.note || "",
      createdBy: currentUser.uid,
      timestamp: entry.timestamp || now,
      updatedAt: now,
    });
    batch.delete(doc(db, "users", currentUser.uid, "privateEntries", entry.id));
  });

  await batch.commit();
}

export async function migratePrivateEntriesToLink(currentUser, friend, privateEntries) {
  if (!currentUser?.uid || !friend?.linkId || !friend?.linkedUid || privateEntries.length === 0) {
    return;
  }
  const now = Date.now();
  const batch = writeBatch(db);
  privateEntries.forEach((entry) => {
    const txRef = doc(db, "links", friend.linkId, "transactions", entry.id);
    const isSettled = entry.type === "settled";
    batch.set(txRef, {
      id: entry.id,
      linkId: friend.linkId,
      creditorId: isSettled ? null : entry.type === "receive" ? currentUser.uid : friend.linkedUid,
      debtorId: isSettled ? null : entry.type === "receive" ? friend.linkedUid : currentUser.uid,
      type: isSettled ? "settled" : "entry",
      amount: isSettled ? null : entry.amount,
      note: entry.note || "",
      createdBy: currentUser.uid,
      timestamp: entry.timestamp || now,
      updatedAt: now,
    });
    batch.delete(doc(db, "users", currentUser.uid, "privateEntries", entry.id));
  });
  await batch.commit();
}

export async function deleteLinkDoc(linkId) {
  if (!linkId) return;
  await deleteDoc(doc(db, "links", linkId));
}

export async function savePrivateEntry(uid, entry) {
  await setDoc(doc(db, "users", uid, "privateEntries", entry.id), entry);
}

export async function importLocalLedgerToCloud(
  uid,
  { friends = [], friendPatches = [], privateEntries = [], linkTransactions = [] } = {}
) {
  if (!uid) throw new Error("No active signed-in account.");

  const ops = [];
  friends.forEach((friend) => {
    ops.push((batch) => batch.set(doc(db, "users", uid, "friends", friend.id), friend));
  });
  friendPatches.forEach(({ friendId, patch }) => {
    ops.push((batch) =>
      batch.update(doc(db, "users", uid, "friends", friendId), {
        ...patch,
        updatedAt: Date.now(),
      })
    );
  });
  privateEntries.forEach((entry) => {
    ops.push((batch) => batch.set(doc(db, "users", uid, "privateEntries", entry.id), entry));
  });
  linkTransactions.forEach(({ linkId, tx }) => {
    ops.push((batch) => batch.set(doc(db, "links", linkId, "transactions", tx.id), tx));
  });

  if (ops.length === 0) return;

  const CHUNK_SIZE = 400;
  for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
    const batch = writeBatch(db);
    ops.slice(i, i + CHUNK_SIZE).forEach((applyOp) => applyOp(batch));
    await batch.commit();
  }
}

export async function updatePrivateEntryDoc(uid, entryId, patch) {
  await updateDoc(doc(db, "users", uid, "privateEntries", entryId), {
    ...patch,
    updatedAt: Date.now(),
  });
}

export async function deletePrivateEntryDoc(uid, entryId) {
  await deleteDoc(doc(db, "users", uid, "privateEntries", entryId));
}

export async function clearAllPrivateEntries(uid, entries) {
  if (!entries.length) return;
  const batch = writeBatch(db);
  entries.forEach((entry) => {
    batch.delete(doc(db, "users", uid, "privateEntries", entry.id));
  });
  await batch.commit();
}

export async function saveLinkTransaction(linkId, tx) {
  await setDoc(doc(db, "links", linkId, "transactions", tx.id), tx);
}

export async function updateLinkTransactionDoc(linkId, txId, patch) {
  await updateDoc(doc(db, "links", linkId, "transactions", txId), {
    ...patch,
    updatedAt: Date.now(),
  });
}

export async function deleteLinkTransactionDoc(linkId, txId) {
  await deleteDoc(doc(db, "links", linkId, "transactions", txId));
}

export async function clearLinkTransactions(linkId) {
  const snap = await getDocs(collection(db, "links", linkId, "transactions"));
  if (snap.empty) return;
  const batch = writeBatch(db);
  snap.forEach((docSnap) => batch.delete(docSnap.ref));
  await batch.commit();
}

export function subscribeUserNotifications(uid, onUpdate, onError) {
  return onSnapshot(
    collection(db, "users", uid, "notifications"),
    (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => items.push(docSnap.data()));
      items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      onUpdate(items);
    },
    onError
  );
}

export async function createUserNotification(recipientUid, payload) {
  if (!recipientUid || !payload?.id || !payload?.actorUid) return;
  if (recipientUid === payload.actorUid) return;
  const notifDoc = {
    id: String(payload.id).slice(0, 128),
    recipientUid,
    actorUid: String(payload.actorUid).slice(0, 128),
    actorName: String(payload.actorName || "Friend").trim().slice(0, 60) || "Friend",
    actorUsername: payload.actorUsername ? String(payload.actorUsername).slice(0, 30) : null,
    type: String(payload.type || "tx_added"),
    direction:
      payload.direction === "receive" || payload.direction === "give"
        ? payload.direction
        : null,
    amount:
      typeof payload.amount === "number" && Number.isFinite(payload.amount) && payload.amount > 0
        ? payload.amount
        : null,
    note: String(payload.note || "").trim().slice(0, 200),
    linkId: payload.linkId ? String(payload.linkId).slice(0, 260) : null,
    read: false,
    timestamp: Number.isInteger(payload.timestamp) ? payload.timestamp : Date.now(),
  };
  await setDoc(doc(db, "users", recipientUid, "notifications", notifDoc.id), notifDoc);
}

export async function markNotificationRead(uid, notifId) {
  if (!uid || !notifId) return;
  await updateDoc(doc(db, "users", uid, "notifications", notifId), { read: true });
}

export async function markAllNotificationsRead(uid, notifIds) {
  if (!uid || !notifIds?.length) return;
  const CHUNK_SIZE = 400;
  for (let i = 0; i < notifIds.length; i += CHUNK_SIZE) {
    const batch = writeBatch(db);
    notifIds.slice(i, i + CHUNK_SIZE).forEach((id) => {
      batch.update(doc(db, "users", uid, "notifications", id), { read: true });
    });
    await batch.commit();
  }
}

export async function clearUserNotifications(uid, notifIds) {
  if (!uid || !notifIds?.length) return;
  const CHUNK_SIZE = 400;
  for (let i = 0; i < notifIds.length; i += CHUNK_SIZE) {
    const batch = writeBatch(db);
    notifIds.slice(i, i + CHUNK_SIZE).forEach((id) => {
      batch.delete(doc(db, "users", uid, "notifications", id));
    });
    await batch.commit();
  }
}
