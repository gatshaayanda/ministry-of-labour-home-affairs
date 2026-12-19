"use client";

import { useEffect, useRef, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};
type InstallState = "hidden" | "native" | "embedded";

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
  const env = environment();
  if (env.ios && isIosSafari()) {
    return {
      heading: "Add Ministry services to your Home Screen.",
      kicker: "IPHONE & IPAD · SAFARI",
      body: <>In Safari, tap <b>Share</b>, choose <b>Add to Home Screen</b>, then tap <b>Add</b>. Open the new icon to launch Ministry services.</>,
    };
  }
  if (env.android) {
    return {
      heading: "Install Ministry services.",
      kicker: "ANDROID · CHROME",
      body: <>In Chrome, open the <b>⋮ menu</b> and choose <b>Install app</b> or <b>Add to Home screen</b> if that option is available. If Chrome does not offer it, the browser has not made this site installable on this device yet.</>,
    };
  }
  return {
    heading: "Install Ministry services.",
    kicker: "DESKTOP · CHROME / EDGE",
    body: <>In Chrome or Edge, use the browser&apos;s <b>Install</b> control in the address bar, or open the browser menu and look for <b>Install page as app</b>. If neither option appears, this browser has not offered installation for this visit.</>,
  };
}

export default function PwaRegister({ initialEmbedded = false, initialAndroid = false }: { initialEmbedded?: boolean; initialAndroid?: boolean }) {
  const promptRef = useRef<InstallPromptEvent | null>(null);
  const embeddedActionRef = useRef<HTMLButtonElement | null>(null);
  const reloadForUpdate = useRef(false);
  const [installState, setInstallState] = useState<InstallState>(initialEmbedded ? "embedded" : "hidden");
  const [updateReady, setUpdateReady] = useState<ServiceWorker | null>(null);
  const [embeddedAndroid, setEmbeddedAndroid] = useState(initialEmbedded && initialAndroid);
  const [canInstall, setCanInstall] = useState(false);
  const [showChromeInstallFallback, setShowChromeInstallFallback] = useState(false);
  const [canShowManualInstall, setCanShowManualInstall] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const env = environment();
    const embedded = initialEmbedded || env.embedded;
    setEmbeddedAndroid(Boolean(initialEmbedded && initialAndroid) || (env.embedded && env.android));
    setCanShowManualInstall(!env.standalone && !embedded && isIosSafari());
    setShowChromeInstallFallback(Boolean(!env.standalone && !embedded && env.chrome));

    let active = true;
    let registration: ServiceWorkerRegistration | null = null;
    const inspect = () => {
      if (registration?.waiting && navigator.serviceWorker.controller) setUpdateReady(registration.waiting);
    };
    const checkUpdates = () => {
      if (registration && navigator.onLine) void registration.update().then(inspect).catch(() => {});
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
      } else if (!current.embedded) {
        setHelpOpen(true);
        setInstallState("native");
      }
    };
    const installed = () => {
      promptRef.current = null;
      setCanInstall(false);
      setCanShowManualInstall(false);
      setHelpOpen(false);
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
        if (!active) return;
        inspect();
        registration.addEventListener("updatefound", () => {
          registration?.installing?.addEventListener("statechange", inspect);
        });
        await registration.update();
        inspect();
      } catch (error) {
        console.error("Ministry offline support could not register.", error);
      }
    };
    void register();
    const onControllerChange = () => {
      if (reloadForUpdate.current) window.location.reload();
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
    if (installState !== "embedded" && installState !== "native") return;
    const gate = installState === "embedded";
    const previousOverflow = document.body.style.overflow;
    if (gate) document.body.style.overflow = "hidden";
    if (gate) embeddedActionRef.current?.focus();
    else document.querySelector<HTMLButtonElement>(".ministry-install-primary")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && gate) {
        event.preventDefault();
        event.stopPropagation();
      } else if (event.key === "Escape" && !gate) {
        dismissInstall();
      }
      if (event.key === "Tab" && gate) {
        event.preventDefault();
        embeddedActionRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      if (gate) document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [installState, helpOpen]);

  function install() {
    const prompt = promptRef.current;
    if (!prompt) {
      if (!environment().standalone && !environment().embedded) {
        setHelpOpen(true);
        setInstallState("native");
      }
      return;
    }
    promptRef.current = null;
    void prompt.prompt()
      .then(() => prompt.userChoice)
      .catch(() => {})
      .finally(() => {
        setCanInstall(false);
        setHelpOpen(false);
        setInstallState("hidden");
      });
  }

  function dismissInstall() {
    setDismissed(true);
    setHelpOpen(false);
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

  function applyUpdate() {
    reloadForUpdate.current = true;
    try { updateReady?.postMessage({ type: "SKIP_WAITING" }); } catch {}
    window.setTimeout(() => {
      if (reloadForUpdate.current) window.location.reload();
    }, 1800);
  }

  const installVisible = !environment().standalone && installState !== "embedded" &&
    (canInstall || canShowManualInstall || showChromeInstallFallback) && !dismissed && !(installState === "native" && helpOpen);
  const instructions = installInstructions();

  return <>
    {installVisible && <aside className={"ministry-install-card" + (collapsed ? " is-collapsed" : "")} aria-label="Install Ministry services">
      <div className="ministry-install-brand">
        <span className="ministry-install-mark"><img src="/ministry-icon.svg" alt="" /></span>
        <span><strong>MINISTRY SERVICES</strong><small>BOTSWANA · LABOUR &amp; HOME AFFAIRS</small></span>
      </div>
      <button className="ministry-install-collapse" type="button" aria-label={collapsed ? "Expand install invitation" : "Collapse install invitation"} aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)}>{collapsed ? "＋" : "−"}</button>
      <button className="ministry-install-close" type="button" aria-label="Dismiss install invitation" onClick={dismissInstall}>×</button>
      {!collapsed && <button className="ministry-install-action" type="button" onClick={install}>Install Ministry services <span aria-hidden="true">↗</span></button>}
    </aside>}
    {installState === "native" && helpOpen && !environment().embedded && <div className="ministry-install-guide" role="presentation">
      <section role="dialog" aria-modal="false" aria-labelledby="ministry-install-title" aria-describedby="ministry-install-message">
        <button type="button" aria-label="Close install guidance" onClick={dismissInstall}>×</button>
        <span>{instructions.kicker}</span>
        <h2 id="ministry-install-title">{instructions.heading}</h2>
        <p id="ministry-install-message">{instructions.body}</p>
        <button className="ministry-install-primary" type="button" onClick={dismissInstall}>Continue on the website</button>
      </section>
    </div>}
    {installState === "embedded" && <div className="ministry-embedded-gate" role="alertdialog" aria-modal="true" aria-labelledby="ministry-embedded-title" aria-describedby="ministry-embedded-message">
      <section><span aria-hidden="true">🌐</span><h2 id="ministry-embedded-title">Open Ministry services in your browser</h2>
        <p id="ministry-embedded-message">{embeddedAndroid ? "Open this page in Chrome to continue. Chrome can offer installation when the app is eligible." : "This page opened inside another app. Open it in your browser to continue."}</p>
        <button ref={embeddedActionRef} type="button" onClick={openBrowser}>{embeddedAndroid ? "Open in Chrome" : "Open in browser"}</button>
      </section>
    </div>}
    {updateReady && <div className="pwaUpdate" role="status" aria-live="polite" aria-atomic="true">
      <div><strong>Ministry update ready</strong><span>Refresh to load the latest service information and app shell.</span></div>
      <div className="pwaUpdateActions"><button type="button" className="pwaUpdateDismiss" onClick={() => setUpdateReady(null)}>Later</button><button type="button" className="button buttonPrimary" onClick={applyUpdate}>Refresh</button></div>
    </div>}
  </>;
}
