"use client";

import { GoogleAuthProvider, linkWithPopup, signInWithPopup, type User } from "firebase/auth";
import { collection, doc, getDoc, getDocs, getDocsFromCache, query, runTransaction, setDoc, where } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/client";

export type MinistryRequestInput = {
  id: string;
  serviceId: string;
  serviceName: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  preferredLanguage: "en" | "tn";
  createdAt: string;
};

export type MinistryCloudRequest = Omit<MinistryRequestInput, "id"> & {
  citizenId: string;
  status: "submitted";
  updatedAt: string;
  channel: "web";
};

const LEGACY_OUTBOX_KEY = "ministry:citizen-request-outbox:v1";
const OUTBOX_DB_NAME = "ministry-citizen-outbox-v1";
const OUTBOX_DB_VERSION = 1;
const OUTBOX_STORE = "requests";
const MAX_OUTBOX_REQUESTS = 100;
const LOCAL_OUTBOX_UID = "__ministry_local_unassigned__";
type StoredMinistryRequest = {
  key: string;
  uid: string;
  kind: "citizen-enquiry";
  request: MinistryRequestInput;
  queuedAt: string;
  updatedAt: string;
  attempts: number;
  lastError?: string;
};
const outboxSyncPromises = new Map<string, Promise<{ synced: number; remaining: number; error?: string }>>();

function describeFirestoreFailure(action: string, error: unknown): Error {
  const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
  if (code.includes("permission-denied")) return new Error("Your Citizen Account does not have permission to complete this request. Please sign in again.");
  if (code.includes("unauthenticated")) return new Error("Your session has expired. Sign in again to continue.");
  if (code.includes("unavailable") || code.includes("deadline-exceeded")) return new Error("The Ministry service is temporarily unreachable. Your enquiry remains saved on this device.");
  if (code.includes("already-exists")) return new Error("This enquiry reference has already been used. Refresh your enquiries and try again.");
  return new Error(`The ${action} could not be completed. Your saved enquiry has been retained; please try again.`);
}

function openMinistryOutboxDb(): Promise<IDBDatabase> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return Promise.reject(new Error("This device cannot save an enquiry for later."));
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(OUTBOX_DB_NAME, OUTBOX_DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(OUTBOX_STORE)) database.createObjectStore(OUTBOX_STORE, { keyPath: "key" });
    };
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
    request.onerror = () => reject(request.error ?? new Error("Your saved enquiries could not be opened on this device."));
  });
}

async function outboxTransaction<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openMinistryOutboxDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(OUTBOX_STORE, mode);
      const request = operation(transaction.objectStore(OUTBOX_STORE));
      let result!: T;
      let settled = false;
      const fail = (error: unknown) => {
        if (settled) return;
        settled = true;
        reject(error instanceof Error ? error : new Error("Your saved enquiries could not be updated."));
      };
      request.onsuccess = () => { result = request.result; };
      request.onerror = () => fail(request.error ?? new Error("Your saved enquiries could not be updated."));
      transaction.oncomplete = () => {
        if (settled) return;
        settled = true;
        resolve(result);
      };
      transaction.onerror = () => fail(transaction.error ?? new Error("Your saved enquiries could not be updated."));
      transaction.onabort = () => fail(transaction.error ?? new Error("Your saved enquiries could not be updated."));
    });
  } finally {
    database.close();
  }
}

function outboxRecordKey(uid: string, id: string) {
  return `${uid}:${id}`;
}

async function getOutboxRecords(uid: string): Promise<StoredMinistryRequest[]> {
  const records = await outboxTransaction<StoredMinistryRequest[]>("readonly", store => store.getAll());
  return records.filter(record => record?.uid === uid && record.kind === "citizen-enquiry").sort((a, b) => a.queuedAt.localeCompare(b.queuedAt));
}

async function getOutboxRecord(uid: string, id: string) {
  return outboxTransaction<StoredMinistryRequest | undefined>("readonly", store => store.get(outboxRecordKey(uid, id)));
}

async function putOutboxRecord(record: StoredMinistryRequest) {
  await outboxTransaction<IDBValidKey>("readwrite", store => store.put(record));
}

async function addOutboxRecord(record: StoredMinistryRequest) {
  await outboxTransaction<IDBValidKey>("readwrite", store => store.add(record));
}

async function deleteOutboxRecord(uid: string, id: string) {
  await outboxTransaction<undefined>("readwrite", store => store.delete(outboxRecordKey(uid, id)));
}

function isMinistryRequestInput(value: unknown): value is MinistryRequestInput {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<MinistryRequestInput>;
  return typeof item.id === "string" && typeof item.serviceId === "string" &&
    typeof item.serviceName === "string" && typeof item.fullName === "string" &&
    typeof item.email === "string" && typeof item.phone === "string" &&
    typeof item.message === "string" && (item.preferredLanguage === "en" || item.preferredLanguage === "tn") &&
    typeof item.createdAt === "string";
}

async function migrateUnassignedOutbox(uid:string,email:string|null){
  if(!email)return;
  const records=await getOutboxRecords(LOCAL_OUTBOX_UID);
  for(const record of records){
    if(record.request.email.trim().toLowerCase()!==email.trim().toLowerCase())continue;
    const existing=await getOutboxRecord(uid,record.request.id);
    if(existing){
      if(JSON.stringify(existing.request)===JSON.stringify(record.request))await deleteOutboxRecord(LOCAL_OUTBOX_UID,record.request.id);
      continue;
    }
    await addOutboxRecord({...record,key:outboxRecordKey(uid,record.request.id),uid});
    await deleteOutboxRecord(LOCAL_OUTBOX_UID,record.request.id);
  }
}

export async function discardUnassignedMinistryCitizenRequest(id:string):Promise<void>{
  await deleteOutboxRecord(LOCAL_OUTBOX_UID,id);
}

async function migrateLegacyOutbox(uid: string, email: string | null) {
  if (!email || typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(LEGACY_OUTBOX_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    const matching = parsed.filter((item): item is MinistryRequestInput =>
      isMinistryRequestInput(item) && item.email.trim().toLowerCase() === email.trim().toLowerCase());
    if (!matching.length) return;
    const movedIds = new Set<string>();
    for (const request of matching) {
      const existing = await getOutboxRecord(uid, request.id);
      if (existing) {
        if (JSON.stringify(existing.request) === JSON.stringify(request)) movedIds.add(request.id);
        continue;
      }
      const now = new Date().toISOString();
      await addOutboxRecord({ key: outboxRecordKey(uid, request.id), uid, kind: "citizen-enquiry", request, queuedAt: request.createdAt || now, updatedAt: now, attempts: 0 });
      movedIds.add(request.id);
    }
    const remaining = parsed.filter(item => !isMinistryRequestInput(item) || !movedIds.has(item.id) || item.email.trim().toLowerCase() !== email.trim().toLowerCase());
    if (remaining.length) window.localStorage.setItem(LEGACY_OUTBOX_KEY, JSON.stringify(remaining));
    else window.localStorage.removeItem(LEGACY_OUTBOX_KEY);
  } catch {
    // Keep legacy data untouched if migration cannot be completed safely.
  }
}

async function requestPersistentStorageBestEffort() {
  if (typeof navigator === "undefined" || !navigator.storage?.persist) return;
  try {
    if (!(await navigator.storage.persisted?.())) await navigator.storage.persist();
  } catch {
    // IndexedDB remains usable even when the browser declines persistent storage.
  }
}

export async function signInCitizenWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const current = auth.currentUser;
  if (current && !current.isAnonymous) return current;
  if (current?.isAnonymous) {
    try {
      return (await linkWithPopup(current, provider)).user;
    } catch (error) {
      const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
      if (code !== "auth/credential-already-in-use") throw error;
      return (await signInWithPopup(auth, provider)).user;
    }
  }
  return (await signInWithPopup(auth, provider)).user;
}

export async function saveMinistryCitizenRequest(input: MinistryRequestInput, expectedUid?: string): Promise<{ uid: string }> {
  const user = auth.currentUser;
  if (!user || user.isAnonymous) throw new Error("Sign in with Google before submitting your Ministry enquiry.");
  if (expectedUid && user.uid !== expectedUid) throw new Error("Sign in to the Citizen Account that saved this enquiry.");
  const now = new Date().toISOString();
  const profileRef = doc(db, "citizens", user.uid);
  let existingProfile;
  try { existingProfile = await getDoc(profileRef); }
  catch (error) { throw describeFirestoreFailure("citizen profile read", error); }
  if (auth.currentUser?.uid !== user.uid) throw new Error("The signed-in Citizen Account changed before this enquiry could be saved.");
  const existingProfileData = existingProfile.data();
  const existingCreatedAt = typeof existingProfileData?.createdAt === "string"
    ? existingProfileData.createdAt as string
    : now;

  try {
    await setDoc(profileRef, {
      uid: user.uid,
      displayName: input.fullName.slice(0, 100),
      email: input.email.slice(0, 254),
      phone: input.phone.slice(0, 40),
      preferredLanguage: input.preferredLanguage,
      createdAt: existingCreatedAt,
      updatedAt: now,
    }, { merge: true });
  } catch (error) { throw describeFirestoreFailure("citizen profile write", error); }

  const requestRef = doc(db, "serviceRequests", input.id);
  const request: MinistryCloudRequest = {
    citizenId: user.uid,
    serviceId: input.serviceId.slice(0, 120),
    serviceName: input.serviceName.slice(0, 160),
    fullName: input.fullName.slice(0, 100),
    email: input.email.slice(0, 254),
    phone: input.phone.slice(0, 40),
    message: input.message.slice(0, 4000),
    preferredLanguage: input.preferredLanguage,
    status: "submitted",
    createdAt: input.createdAt,
    updatedAt: now,
    channel: "web",
  };
  try {
    await runTransaction(db, async transaction => {
      if (auth.currentUser?.uid !== user.uid) throw new Error("The signed-in Citizen Account changed before this enquiry could be sent.");
      const existingRequest = await transaction.get(requestRef);
      if (existingRequest.exists()) {
        const existingData = existingRequest.data();
        if (existingData?.citizenId !== user.uid) throw new Error("This enquiry reference is already linked to another Citizen Account.");
        const sameRequest = existingData.serviceId === request.serviceId && existingData.serviceName === request.serviceName && existingData.fullName === request.fullName && existingData.email === request.email && existingData.phone === request.phone && existingData.message === request.message && existingData.preferredLanguage === request.preferredLanguage && existingData.createdAt === request.createdAt;
        if (sameRequest) return;
        throw new Error("This enquiry reference is already used for different details.");
      }
      transaction.set(requestRef, request);
    });
  } catch (error) {
    if (error instanceof Error && (error.message.includes("Citizen Account") || error.message.includes("enquiry reference"))) throw error;
    throw describeFirestoreFailure("service request write", error);
  }
  return { uid: user.uid };
}

export async function queueMinistryCitizenRequest(input: MinistryRequestInput, expectedUid?: string): Promise<void> {
  const currentUser = auth.currentUser;
  const uid = expectedUid ?? (currentUser && !currentUser.isAnonymous ? currentUser.uid : LOCAL_OUTBOX_UID);
  if (uid !== LOCAL_OUTBOX_UID && (!currentUser || currentUser.isAnonymous || currentUser.uid !== uid)) {
    throw new Error("Sign in to the Citizen Account that will send this enquiry.");
  }
  const existing = await getOutboxRecord(uid, input.id);
  if (existing) {
    if (JSON.stringify(existing.request) !== JSON.stringify(input)) throw new Error("This enquiry reference is already used for different details.");
    return;
  }
  const queue = await getOutboxRecords(uid);
  if (queue.length >= MAX_OUTBOX_REQUESTS) throw new Error("Your saved enquiry list is full. Send or remove a saved enquiry before adding another.");
  const now = new Date().toISOString();
  try {
    await addOutboxRecord({
      key: outboxRecordKey(uid, input.id),
      uid,
      kind: "citizen-enquiry",
      request: input,
      queuedAt: input.createdAt || now,
      updatedAt: now,
      attempts: 0,
    });
  } catch (error) {
    const concurrent = await getOutboxRecord(uid, input.id).catch(() => undefined);
    if (concurrent && JSON.stringify(concurrent.request) === JSON.stringify(input)) return;
    if (concurrent) throw new Error("This enquiry reference is already used for different details.");
    throw error;
  }
  await requestPersistentStorageBestEffort();
}

export async function loadPendingMinistryCitizenRequests(expectedUid?: string): Promise<MinistryRequestInput[]> {
  const currentUser = auth.currentUser;
  const uid = expectedUid ?? (currentUser && !currentUser.isAnonymous ? currentUser.uid : undefined);
  if (!uid || uid === LOCAL_OUTBOX_UID || !currentUser || currentUser.isAnonymous || currentUser.uid !== uid) {
    return (await getOutboxRecords(LOCAL_OUTBOX_UID)).map(record=>record.request);
  }
  await migrateUnassignedOutbox(uid,currentUser.email);
  await migrateLegacyOutbox(uid, currentUser.email);
  return (await getOutboxRecords(uid)).map(record => record.request);
}

export async function discardPendingMinistryCitizenRequest(id: string, expectedUid?: string): Promise<void> {
  const currentUser = auth.currentUser;
  const uid = expectedUid ?? currentUser?.uid;
  if (!expectedUid && (!currentUser || currentUser.isAnonymous)) {
    await deleteOutboxRecord(LOCAL_OUTBOX_UID,id);
    return;
  }
  if (!uid || !currentUser || currentUser.isAnonymous || currentUser.uid !== uid) return;
  const accountRecord=await getOutboxRecord(uid,id);
  if(accountRecord)await deleteOutboxRecord(uid,id);
  else await deleteOutboxRecord(LOCAL_OUTBOX_UID,id);
}

export function syncMinistryCitizenOutbox(expectedUid?: string): Promise<{ synced: number; remaining: number; error?: string }> {
  const currentUser = auth.currentUser;
  if (expectedUid && (!currentUser || currentUser.isAnonymous || currentUser.uid !== expectedUid)) return Promise.resolve({ synced: 0, remaining: 0, error: "identity-changed" });
  if (!currentUser || currentUser.isAnonymous) {
    return getOutboxRecords(LOCAL_OUTBOX_UID).then(records => ({ synced: 0, remaining: records.length, error: "sign-in-required" }));
  }
  const uid = currentUser.uid;
  const existing = outboxSyncPromises.get(uid);
  if (existing) return existing;
  const sync = (async () => {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      const [accountRecords,unassignedRecords]=await Promise.all([getOutboxRecords(uid),getOutboxRecords(LOCAL_OUTBOX_UID)]);
      return { synced: 0, remaining: accountRecords.length+unassignedRecords.length, error: "offline" };
    }
    await migrateUnassignedOutbox(uid,currentUser.email);
    await migrateLegacyOutbox(uid, currentUser.email);
    const queue = await getOutboxRecords(uid);
    let synced = 0;
    let syncError: string | undefined;
    for (const record of queue) {
      if (auth.currentUser?.uid !== uid) {
        syncError = "identity-changed";
        break;
      }
      try {
        await saveMinistryCitizenRequest(record.request, uid);
        await deleteOutboxRecord(uid, record.request.id);
        synced += 1;
      } catch (error) {
        syncError = error instanceof Error ? error.message : String(error);
        await putOutboxRecord({ ...record, attempts: record.attempts + 1, updatedAt: new Date().toISOString(), lastError: syncError.slice(0, 240) }).catch(() => undefined);
        break;
      }
    }
    const [accountRemaining,unassignedRemaining]=await Promise.all([getOutboxRecords(uid),getOutboxRecords(LOCAL_OUTBOX_UID)]);\n    return { synced, remaining: accountRemaining.length+unassignedRemaining.length, ...(syncError ? { error: syncError } : {}) };
  })();
  const tracked = sync.finally(() => {
    if (outboxSyncPromises.get(uid) === tracked) outboxSyncPromises.delete(uid);
  });
  outboxSyncPromises.set(uid, tracked);
  return tracked;
}

export async function loadMyMinistryRequests(expectedUid?: string): Promise<Array<MinistryCloudRequest & { id: string }>> {
  const user = auth.currentUser;
  if (!user || user.isAnonymous || (expectedUid && user.uid !== expectedUid)) return [];
  const citizenQuery = query(collection(db, "serviceRequests"), where("citizenId", "==", user.uid));
  let snapshot;
  try { snapshot = await getDocs(citizenQuery); }
  catch (error) {
    if (typeof navigator !== "undefined" && !navigator.onLine) snapshot = await getDocsFromCache(citizenQuery);
    else throw error;
  }
  return snapshot.docs.map(item => ({ ...(item.data() as MinistryCloudRequest), id: item.id }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
