"use client";

export type MinistryCitizenEnquiryDraft = {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  preferredLanguage: "en" | "tn";
};

type DraftMap = Record<string, MinistryCitizenEnquiryDraft>;

const DEVICE_DRAFTS_KEY = "ministry:citizen-enquiry-drafts:v1";
const ACCOUNT_DRAFTS_PREFIX = "ministry:citizen-enquiry-drafts:v2:";

function accountDraftKey(uid: string): string {
  return ACCOUNT_DRAFTS_PREFIX + encodeURIComponent(uid);
}

function readDraftMap(key: string): DraftMap {
  if (typeof window === "undefined") return {};
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(key) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: DraftMap = {};
    for (const [serviceId, value] of Object.entries(parsed)) {
      if (!value || typeof value !== "object") continue;
      const draft = value as Partial<MinistryCitizenEnquiryDraft>;
      result[serviceId] = {
        fullName: typeof draft.fullName === "string" ? draft.fullName : "",
        email: typeof draft.email === "string" ? draft.email : "",
        phone: typeof draft.phone === "string" ? draft.phone : "",
        message: typeof draft.message === "string" ? draft.message : "",
        preferredLanguage: draft.preferredLanguage === "tn" ? "tn" : "en",
      };
    }
    return result;
  } catch {
    return {};
  }
}

function writeDraftMap(key: string, drafts: DraftMap): void {
  if (typeof window === "undefined") return;
  try {
    if (Object.keys(drafts).length) window.localStorage.setItem(key, JSON.stringify(drafts));
    else window.localStorage.removeItem(key);
  } catch {
    // Keep the in-memory draft usable when browser storage is unavailable.
  }
}

/**
 * Signed-in drafts belong to one Firebase UID. The old device-local drafts are
 * retained for signed-out use; only drafts whose saved email matches the
 * authenticated account are migrated into that account's private local store.
 */
export function loadMinistryCitizenDrafts(uid: string | null, email?: string | null): DraftMap {
  if (!uid) return readDraftMap(DEVICE_DRAFTS_KEY);

  const key = accountDraftKey(uid);
  const accountDrafts = readDraftMap(key);
  if (!email) return accountDrafts;

  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return accountDrafts;

  const deviceDrafts = readDraftMap(DEVICE_DRAFTS_KEY);
  const remainingDeviceDrafts: DraftMap = { ...deviceDrafts };
  let migrated = false;

  for (const [serviceId, draft] of Object.entries(deviceDrafts)) {
    if (!draft.email.trim() || draft.email.trim().toLowerCase() !== normalizedEmail) continue;
    if (!accountDrafts[serviceId]) accountDrafts[serviceId] = draft;
    delete remainingDeviceDrafts[serviceId];
    migrated = true;
  }

  if (migrated) {
    writeDraftMap(key, accountDrafts);
    writeDraftMap(DEVICE_DRAFTS_KEY, remainingDeviceDrafts);
  }

  return accountDrafts;
}

export function saveMinistryCitizenDrafts(uid: string | null, drafts: DraftMap): void {
  writeDraftMap(uid ? accountDraftKey(uid) : DEVICE_DRAFTS_KEY, drafts);
}
