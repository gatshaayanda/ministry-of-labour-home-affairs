"use client";

import { useEffect, useRef, useState } from "react";
import MinistryLanguageToggle from "@/components/MinistryLanguageToggle";
import MinistryTranslationBoundary from "@/components/MinistryTranslationBoundary";
import { useMinistryLanguage } from "@/lib/useMinistryLanguage";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};
type InstallState = "hidden" | "embedded";

function environment() {
  if (typeof window === "undefined") return { standalone: true, ios: false, android: false, embedded: false };
  const ua = navigator.userAgent || "";
  const standalone = window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
  const ios = /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const embedded = /WhatsApp|Instagram|FBAN|FBAV|Messenger|Line\/|Twitter|TikTok|Snapchat/i.test(ua) ||
    (android && /; wv\)/i.test(ua));
  const chrome = /Chrome\/|CriOS\//i.test(ua) && !/Edg\/|OPR\//i.test(ua);
  return { standalone, ios, android, embedded, chrome };
}

function isIosSafari() {
  if (typeof window === "undefined") return false;
  const nav = window.navigator;
  const ios = /iPad|iPhone|iPod/i.test(nav.userAgent) ||
    (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  return ios && /Safari/i.test(nav.userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(nav.userAgent);
}

function installInstructions() {
  if (isIosSafari()) {
    return {
      heading: "Add Ministry services to your Home Screen.",
      kicker: "IPHONE & IPAD · SAFARI",
      body: <>In Safari, tap <b>Share</b>, choose <b>Add to Home Screen</b>, then tap <b>Add</b>. Open the new icon to launch Ministry services.</>,
    };
  }
  return {
    heading: "Add Ministry services to your Home Screen.",
    kicker: "IPHONE & IPAD · SAFARI",
    body: <>In Safari, tap <b>Share</b>, choose <b>Add to Home Screen</b>, then tap <b>Add</b>. Open the new icon to launch Ministry services.</>,
  };
}

export default function PwaRegister({ initialEmbedded = false, initialAndroid = false }: { initialEmbedded?: boolean; initialAndroid?: boolean }) {
  const [language] = useMinistryLanguage();
  const promptRef = useRef<InstallPromptEvent | null>(null);
  const embeddedActionRef = useRef<HTMLButtonElement | null>(null);
  const reloadForUpdate = useRef(false);
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const [shellRefreshing, setShellRefreshing] = useState(false);
  const [shellMessage, setShellMessage] = useState("");
  const [installState, setInstallState] = useState<InstallState>(initialEmbedded ? "embedded" : "hidden");
  const [updateReady, setUpdateReady] = useState<ServiceWorker | null>(null);
  const [embeddedAndroid, setEmbeddedAndroid] = useState(initialEmbedded && initialAndroid);
  const [canInstall, setCanInstall] = useState(false);

  const [canShowManualInstall, setCanShowManualInstall] = useState(false);
  const [iosHelpOpen, setIosHelpOpen] = useState(false);

  const [dismissed, setDismissed] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const env = environment();
    const embedded = initialEmbedded || env.embedded;
    setEmbeddedAndroid(Boolean(initialEmbedded && initialAndroid) || (env.embedded && env.android));
    setCanShowManualInstall(!env.standalone && !embedded && isIosSafari());


    let active = true;
    let registration: ServiceWorkerRegistration | null = null;
    let checkInProgress = false;
    const inspect = () => {
      if (!active || !registration) return;
      if (registration.waiting && navigator.serviceWorker.controller) {
        setUpdateReady(registration.waiting);
        setShellRefreshing(false);
        setShellMessage("A Ministry update is ready to apply.");
      } else if (!registration.installing) {
        setUpdateReady(null);
        setShellRefreshing(false);
        setShellMessage("");
      }
    };
    const checkUpdates = async () => {
      if (!registration || !navigator.onLine || checkInProgress) return;
      checkInProgress = true;
      setShellRefreshing(true);
      setShellMessage("Checking for Ministry updates…");
      try {
        await registration.update();
        if (!active) return;
        inspect();
        const installing = registration.installing;
        if (installing) {
          await new Promise<void>(resolve => {
            const finish = () => {
              if (installing.state === "installed" || installing.state === "redundant") {
                installing.removeEventListener("statechange", finish);
                resolve();
              }
            };
            installing.addEventListener("statechange", finish);
            finish();
            window.setTimeout(resolve, 30000);
          });
        }
        if (active) inspect();
      } catch {
        if (active) {
          setShellRefreshing(false);
          setShellMessage("Could not check for updates. Will retry when you reconnect.");
          window.setTimeout(() => { if (active && !updateReady) setShellMessage(""); }, 5000);
        }
      } finally {
        checkInProgress = false;
      }
    };
    const onPrompt = (event: Event) => {
      if (environment().standalone) return;
      event.preventDefault();
      promptRef.current = event as InstallPromptEvent;
      setCanInstall(true);
      setDismissed(false);
      setCollapsed(false);
    };
    const promptWindow = window as Window & { __ministryInstallPrompt?: Event; __ministryPwaListenerReady?: boolean };
    window.addEventListener("beforeinstallprompt", onPrompt);
    promptWindow.__ministryPwaListenerReady = true;
    const earlyPrompt = promptWindow.__ministryInstallPrompt;
    if (earlyPrompt) {
      delete promptWindow.__ministryInstallPrompt;
      onPrompt(earlyPrompt);
    }
    const requestInstall = () => {
      const current = environment();
      if (current.standalone) return;
      if (current.embedded) {
        setInstallState("embedded");
        return;
      }
      if (promptRef.current) {
        void install();
      }
    };
    const installed = () => {
      promptRef.current = null;
      setCanInstall(false);
      setCanShowManualInstall(false);

      setInstallState("hidden");
    };
    const onOnline = () => checkUpdates();
    const onVisible = () => { if (document.visibilityState === "visible") checkUpdates(); };
    window.addEventListener("ministry-open-install", requestInstall);
    window.addEventListener("appinstalled", installed);
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisible);

    const register = async () => {
      if (!("serviceWorker" in navigator)) return;
      try {
        registration = await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
        registrationRef.current = registration;
        if (!active) return;
        inspect();
        registration.addEventListener("updatefound", () => {
          registration?.installing?.addEventListener("statechange", inspect);
        });
        await checkUpdates();
      } catch (error) {
        console.error("Ministry offline support could not register.", error);
      }
    };
    void register();
    let hadController = Boolean(navigator.serviceWorker.controller);
    const onControllerChange = () => {
      // A newly installed worker now activates itself after its shell is safely
      // cached. Reload an already-controlled PWA once so the new route handler
      // and matching Next.js application shell are used together.
      if (reloadForUpdate.current || hadController) {
        reloadForUpdate.current = false;
        window.location.reload();
      } else {
        hadController = true;
      }
    };
    navigator.serviceWorker?.addEventListener("controllerchange", onControllerChange);
    if (env.standalone && !embedded) setInstallState("hidden");
    else if (embedded) setInstallState("embedded");

    return () => {
      active = false;
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("ministry-open-install", requestInstall);
      window.removeEventListener("appinstalled", installed);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisible);
      navigator.serviceWorker?.removeEventListener("controllerchange", onControllerChange);
    };
  }, [initialEmbedded, initialAndroid]);

  useEffect(() => {
    if (installState !== "embedded") return;
    const gate = true;
    const previousOverflow = document.body.style.overflow;
    if (gate) document.body.style.overflow = "hidden";
    embeddedActionRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && gate) {
        event.preventDefault();
        event.stopPropagation();
      }
      if (event.key === "Tab") {
        event.preventDefault();
        embeddedActionRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      if (gate) document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [installState]);

  function install() {
    const prompt = promptRef.current;
    if (!prompt) {
      if (isIosSafari()) setIosHelpOpen(true);
      return;
    }
    promptRef.current = null;
    void prompt.prompt()
      .then(() => prompt.userChoice)
      .catch(() => {})
      .finally(() => {
        setCanInstall(false);
        setInstallState("hidden");
      });
  }

  function refreshAppShell() {
    const worker = updateReady || registrationRef.current?.waiting || null;
    if (worker) {
      setShellMessage("Applying the Ministry update…");
      applyUpdate(worker);
    }
  }

  function dismissInstall() {
    setDismissed(true);
    setIosHelpOpen(false);
    setInstallState("hidden");
  }

  function openBrowser() {
    const url = window.location.href;
    if (environment().android) {
      window.location.href = "intent://" + url.replace(/^https?:\/\//, "") + "#Intent;scheme=https;package=com.android.chrome;end";
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function applyUpdate(worker: ServiceWorker | null = updateReady) {
    reloadForUpdate.current = true;
    try { worker?.postMessage({ type: "SKIP_WAITING" }); } catch {}
    window.setTimeout(() => {
      if (reloadForUpdate.current) window.location.reload();
    }, 1800);
  }

  const installVisible = !environment().standalone && installState !== "embedded" &&
    (canInstall || canShowManualInstall) && !dismissed;
  const instructions = installInstructions();

  return <MinistryTranslationBoundary language={language}><>
    {installVisible && <aside className={"ministry-install-card" + (collapsed ? " is-collapsed" : "")} aria-label="Install Ministry services">
      <div className="ministry-install-brand">
        <span className="ministry-install-mark"><img src="/ministry-icon.svg" alt="" /></span>
        <span><strong>MINISTRY SERVICES</strong><small>BOTSWANA · LABOUR &amp; HOME AFFAIRS</small></span>
      </div>
      <button className="ministry-install-collapse" type="button" aria-label={collapsed ? "Expand install invitation" : "Collapse install invitation"} aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)}>{collapsed ? "＋" : "−"}</button>
      <button className="ministry-install-close" type="button" aria-label="Dismiss install invitation" onClick={dismissInstall}>×</button>
      {!collapsed && <button className="ministry-install-action" type="button" onClick={install}>Install Ministry services <span aria-hidden="true">↗</span></button>}
    </aside>}
    {iosHelpOpen && canShowManualInstall && <div className="ministry-install-guide" role="presentation">
      <section role="dialog" aria-modal="false" aria-labelledby="ministry-install-title" aria-describedby="ministry-install-message">
        <button type="button" aria-label="Close install guidance" onClick={dismissInstall}>×</button><MinistryLanguageToggle/>
        <span>{instructions.kicker}</span>
        <h2 id="ministry-install-title">{instructions.heading}</h2>
        <p id="ministry-install-message">{instructions.body}</p>
        <button className="ministry-install-primary" type="button" onClick={dismissInstall}>Continue on the website</button>
      </section>
    </div>}
    {installState === "embedded" && <div className="ministry-embedded-gate" role="alertdialog" aria-modal="true" aria-labelledby="ministry-embedded-title" aria-describedby="ministry-embedded-message">
      <section><span aria-hidden="true">🌐</span><MinistryLanguageToggle/><h2 id="ministry-embedded-title">Open Ministry services in your browser</h2>
        <p id="ministry-embedded-message">{embeddedAndroid ? "Open this page in Chrome to continue. Chrome can offer installation when the app is eligible." : "This page opened inside another app. Open it in your browser to continue."}</p>
        <button ref={embeddedActionRef} type="button" onClick={openBrowser}>{embeddedAndroid ? "Open in Chrome" : "Open in browser"}</button>
      </section>
    </div>}
    {(shellRefreshing || shellMessage || updateReady) && <div className="pwaShellRefresh" role="status" aria-live="polite" aria-atomic="true">
      <div><strong>Ministry app</strong>{shellMessage && <span>{shellMessage}</span>}</div>
      {updateReady && <button type="button" onClick={refreshAppShell}>Apply update</button>}
    </div>}
  </></MinistryTranslationBoundary>;
}
