"use client";

import { useEffect, useState } from "react";
import { getIdToken, onAuthStateChanged } from "firebase/auth";
import { getToken, onMessage } from "firebase/messaging";
import { collection, getDocs, getDocsFromCache, limit, orderBy, query } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/client";
import { getMessagingInstance } from "@/lib/firebase/notifications";

const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY || "";
const PREFERENCE_KEY_PREFIX = "ministry:citizen-notification-preference:v1:";

type CitizenNotice = {
  id: string;
  title: string;
  body: string;
  createdAt?: { toDate?: () => Date } | string;
  read?: boolean;
};

function preferenceKey(uid: string) {
  return PREFERENCE_KEY_PREFIX + encodeURIComponent(uid);
}

function readCachedPreference(uid: string): boolean | null {
  try {
    const raw = window.localStorage.getItem(preferenceKey(uid));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" && typeof (parsed as { enabled?: unknown }).enabled === "boolean"
      ? (parsed as { enabled: boolean }).enabled
      : null;
  } catch {
    return null;
  }
}

function saveCachedPreference(uid: string, enabled: boolean) {
  try {
    window.localStorage.setItem(preferenceKey(uid), JSON.stringify({ enabled, savedAt: new Date().toISOString() }));
  } catch {
    // The server remains authoritative if local storage is unavailable.
  }
}

async function deviceToken() {
  if (!vapidKey) throw new Error("Notifications are not configured for this Ministry app yet.");
  const messaging = await getMessagingInstance();
  const registration = await navigator.serviceWorker.ready;
  return getToken(messaging, { vapidKey, serviceWorkerRegistration: registration });
}

export default function MinistryCitizenNotifications() {
  const [uid, setUid] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">("default");
  const [enabled, setEnabled] = useState(false);
  const [preferenceKnown, setPreferenceKnown] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [notices, setNotices] = useState<CitizenNotice[]>([]);

  useEffect(() => {
    let live = true;

    const refreshPreference = async (active: NonNullable<typeof auth.currentUser>) => {
      const cached = readCachedPreference(active.uid);
      if (cached !== null && live) {
        setEnabled(cached);
        setPreferenceKnown(true);
      }
      if (!navigator.onLine) return;

      try {
        const token = await getIdToken(active);
        const response = await fetch("/api/notifications/citizen/register", {
          headers: { Authorization: "Bearer " + token },
        });
        if (!response.ok) return;
        const data = await response.json() as { enabled?: unknown };
        if (typeof data.enabled !== "boolean" || auth.currentUser?.uid !== active.uid || !live) return;
        setEnabled(data.enabled);
        setPreferenceKnown(true);
        saveCachedPreference(active.uid, data.enabled);
        if (data.enabled && typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
          const current = auth.currentUser;
          if (current?.uid === active.uid) {
            const freshToken = await deviceToken();
            const freshIdToken = await getIdToken(current, true);
            await fetch("/api/notifications/citizen/register", {
              method: "POST",
              headers: { Authorization: "Bearer " + freshIdToken, "Content-Type": "application/json" },
              body: JSON.stringify({ token: freshToken, enabled: true }),
            });
          }
        }
      } catch {
        // Keep the last server-confirmed preference visible while offline.
      }
    };

    const unsubscribe = onAuthStateChanged(auth, current => {
      const active = current && !current.isAnonymous ? current : null;
      setUid(active?.uid || null);
      setMessage("");
      setNotices([]);
      if (!active) {
        setEnabled(false);
        setPreferenceKnown(false);
        setNotices([]);
        return;
      }

      const cached = readCachedPreference(active.uid);
      setPreferenceKnown(cached !== null);
      if (cached !== null) setEnabled(cached);
      void refreshPreference(active);

      const noticeQuery = query(
        collection(db, "citizenNotifications", active.uid, "items"),
        orderBy("createdAt", "desc"),
        limit(20),
      );
      void getDocs(noticeQuery)
        .catch(() => getDocsFromCache(noticeQuery))
        .then(snapshot => {
          if (live && auth.currentUser?.uid === active.uid) {
            setNotices(snapshot.docs.map(item => ({ id: item.id, ...item.data() } as CitizenNotice)));
          }
        })
        .catch(() => {
          if (live && auth.currentUser?.uid === active.uid) setNotices([]);
        });
    });

    const syncConnection = () => {
      setIsOnline(navigator.onLine);
      const active = auth.currentUser;
      if (navigator.onLine && active && !active.isAnonymous) {
        void refreshPreference(active);
        const noticeQuery = query(collection(db, "citizenNotifications", active.uid, "items"), orderBy("createdAt", "desc"), limit(20));
        void getDocs(noticeQuery).catch(() => getDocsFromCache(noticeQuery)).then(snapshot => {
          if (auth.currentUser?.uid === active.uid) setNotices(snapshot.docs.map(item => ({ id: item.id, ...item.data() } as CitizenNotice)));
        }).catch(() => {});
      }
    };
    const syncPermission = () => setPermission(
      typeof window !== "undefined" && "Notification" in window ? Notification.permission : "unsupported",
    );

    setIsOnline(navigator.onLine);
    syncPermission();
    window.addEventListener("online", syncConnection);
    window.addEventListener("offline", syncConnection);
    window.addEventListener("focus", syncPermission);

    return () => {
      live = false;
      unsubscribe();
      window.removeEventListener("online", syncConnection);
      window.removeEventListener("offline", syncConnection);
      window.removeEventListener("focus", syncPermission);
    };
  }, []);

  useEffect(() => {
    if (!uid || !enabled || permission !== "granted" || !isOnline) return;
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;

    void getMessagingInstance().then(messaging => {
      if (cancelled) return;
      unsubscribe = onMessage(messaging, payload => {
        const title = payload.notification?.title || payload.data?.title || "Ministry update";
        const body = payload.notification?.body || payload.data?.body || "Your Ministry enquiry has been updated.";
        void navigator.serviceWorker.ready.then(registration => registration.showNotification(title, {
          body,
          icon: "/ministry-icon.svg",
          badge: "/ministry-icon.svg",
          tag: payload.data?.eventId || payload.data?.requestId || "ministry-update",
          data: { link: payload.data?.link || "/account" },
        }));
        setMessage("A new Ministry update has arrived.");
        const noticeQuery = query(
          collection(db, "citizenNotifications", uid, "items"),
          orderBy("createdAt", "desc"),
          limit(20),
        );
        void getDocs(noticeQuery)
          .catch(() => getDocsFromCache(noticeQuery))
          .then(snapshot => setNotices(snapshot.docs.map(item => ({ id: item.id, ...item.data() } as CitizenNotice))))
          .catch(() => {});
      });
    }).catch(() => {});

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [uid, enabled, permission, isOnline]);

  async function update(next: boolean) {
    const user = auth.currentUser;
    if (!user || user.isAnonymous) {
      setMessage("Sign in to your Citizen Account to manage notifications.");
      return;
    }
    if (!navigator.onLine) {
      setMessage("Reconnect to change notification settings. Your last saved preference is shown here.");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      let token = "";
      if (next) {
        if (!("Notification" in window) || !("serviceWorker" in navigator)) {
          throw new Error("This browser does not support notifications.");
        }
        const result = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
        setPermission(result);
        if (result !== "granted") throw new Error("Allow notifications in your browser settings to continue.");
        token = await deviceToken();
        if (!token) throw new Error("This device could not be registered.");
      }

      const idToken = await getIdToken(user, true);
      const response = await fetch("/api/notifications/citizen/register", {
        method: "POST",
        headers: { Authorization: "Bearer " + idToken, "Content-Type": "application/json" },
        body: JSON.stringify(next ? { token, enabled: true } : { enabled: false }),
      });
      const data = await response.json() as { error?: string; enabled?: boolean };
      if (!response.ok) throw new Error(data.error || "Notification settings could not be saved.");
      const saved = data.enabled === true;
      setEnabled(saved);
      setPreferenceKnown(true);
      saveCachedPreference(user.uid, saved);
      setMessage(saved
        ? "This device is registered for Ministry enquiry updates."
        : "Ministry notifications are switched off for your account.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Notification settings could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  const date = (value: CitizenNotice["createdAt"]) => {
    try {
      if (value && typeof value === "object" && "toDate" in value && value.toDate) return value.toDate().toLocaleString();
      if (typeof value === "string") return new Date(value).toLocaleString();
    } catch {}
    return "Recently";
  };

  return (
    <section className="ca-panel" aria-labelledby="ca-notifications-title">
      <span className="ca-eyebrow">ACCOUNT UPDATES</span>
      <h2 id="ca-notifications-title">Notifications</h2>
      <p>Choose whether this device can show updates when Ministry staff respond to your enquiry or change its status. Your notification history is available below.</p>
      {uid ? <>
        <p className="ca-muted">Browser permission: {permission}</p>
        {!isOnline && <p className="ca-muted" role="status">Offline · showing your last saved notification preference and updates previously loaded on this device. Reconnect to check for new updates or change settings.</p>}
        {!preferenceKnown && !isOnline && <p className="ca-muted">Your notification preference has not been saved on this device yet.</p>}
        <button
          type="button"
          style={{ background: enabled ? "#fff" : "#2458e8", color: enabled ? "#202b3c" : "#fff", border: "1px solid #2458e8", borderRadius: 10, padding: "11px 15px", fontWeight: 700, cursor: isOnline ? "pointer" : "not-allowed" }}
          disabled={busy || !isOnline}
          onClick={() => void update(!enabled)}
        >
          {busy ? "Saving…" : enabled ? "Turn notifications off" : "Enable notifications on this device"}
        </button>
        <div style={{ marginTop: 18 }}>
          <h3>Recent Ministry updates</h3>
          {notices.length ? notices.map(item => <article key={item.id} style={{ padding: "12px 0", borderTop: "1px solid #d9e1eb" }}>
            <strong>{item.title || "Ministry update"}</strong>
            <p>{item.body}</p>
            <small>{date(item.createdAt)}</small>
          </article>) : <p className="ca-muted">{isOnline ? "No Ministry notifications yet. Updates from staff will appear here when available." : "No previously saved Ministry notifications are available on this device. Reconnect to check for updates."}</p>}
        </div>
      </> : <p className="ca-muted">Sign in to enable notifications and view account updates.</p>}
      {message && <p role="status" aria-live="polite">{message}</p>}
    </section>
  );
}
