// Background push is optional for this service worker. A failed remote import must never
// prevent the service worker from registering its offline shell and fetch handlers.
try {
  importScripts(
    "https://www.gstatic.com/firebasejs/11.9.0/firebase-app-compat.js",
    "https://www.gstatic.com/firebasejs/11.9.0/firebase-messaging-compat.js",
    "/api/firebase/messaging-sw-config"
  );
} catch (error) {
  console.warn("Background messaging is unavailable; offline app-shell support remains enabled.", error);
}

let ministryMessaging = null;
try {
  const config = self.__MINISTRY_FIREBASE_CONFIG__;
  if (config && config.apiKey && config.projectId && config.messagingSenderId && config.appId) {
    firebase.initializeApp(config);
    ministryMessaging = firebase.messaging();
    ministryMessaging.onBackgroundMessage((payload) => {
      // Notification payloads are displayed automatically by Firebase. Only render
      // data-only pushes here to avoid showing the same notification twice.
      if (payload.notification) return;
      const title = payload.data?.title || "Ministry service update";
      const options = {
        body: payload.data?.body || "Open your Citizen Account to review the latest available update.",
        icon: "/ministry-icon.svg",
        badge: "/ministry-icon.svg",
        data: { link: payload.data?.link || "/account" },
      };
      self.registration.showNotification(title, options);
    });
  } else {
    console.error("Ministry Firebase Messaging configuration is incomplete.");
  }
} catch (error) {
  console.error("Ministry Firebase Messaging service worker could not initialize.", error);
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawLink = event.notification.data?.link || "/account";
  const link = rawLink.startsWith("/") ? rawLink : "/account";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const client of list) {
      if ("focus" in client) {
        void client.navigate(link);
        return client.focus();
      }
    }
    return clients.openWindow(link);
  }));
});

const CACHE_VERSION = "ministry-os-shell-v20";
const MEDIA_CACHE = "ministry-os-media-v4";
const SHELL_CACHE = CACHE_VERSION;
const STATIC_LIMIT = 100;
const PUBLIC_PAGE_LIMIT = 12;
const MEDIA_LIMIT = 24;
const MEDIA_MAX_BYTES = 4 * 1024 * 1024;
const MEDIA_HOSTS = ["images.unsplash.com", "utfs.io", "ufs.sh"];
const APP_SHELL = ["/", "/account", "/offline", "/admin", "/admin/news", "/news", "/patterns", "/iphone-install", "/iphone-install.svg", "/ministry-icon.svg", "/manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    await precacheShell();
    // Activate the worker that contains the canonical Citizen Account route as soon
    // as its complete shell is cached. A waiting worker would leave installed PWAs
    // controlled by the older worker, which can still route citizens to the legacy
    // reduced offline-account screen.
    await self.skipWaiting();
  })());
});

async function precacheShell() {
  // The worker is not installable until the essential Store and offline fallback are
  // safely stored. Optional artwork and utility pages must never block installation.
  const shell = await caches.open(SHELL_CACHE);
  const discovered = new Set();

  for (const path of APP_SHELL) {
    const required = path === "/" || path === "/account" || path === "/offline" || path === "/admin" || path === "/news";
    try {
      const request = new Request(path, { cache: "reload" });
      const response = await fetch(request);
      if (!response.ok) {
        if (required) throw new Error("Required app-shell route returned " + response.status + ": " + path);
        continue;
      }

      const isHtml = (response.headers.get("content-type") || "").includes("text/html");
      if (required && !isHtml) throw new Error("Required app-shell route was not HTML: " + path);
      if (path === "/account") {
        if (!isSafeAccountShell(request, response)) throw new Error("The Citizen Account shell is not safe to cache.");
        await shell.put(request, response.clone());
      } else if (path === "/admin") {
        if (!isSafeAdminShell(request, response)) throw new Error("The Ministry Briefcase access shell is not safe to cache.");
        await shell.put(request, response.clone());
      } else if (path === "/admin/news") {
        // News Desk HTML is a private staff shell; validate it before caching.
        if (!isSafeAdminShell(request, response)) continue;
        await shell.put(request, response.clone());
      } else if (required) {
        await shell.put(request, response.clone());
      } else {
        try { await shell.put(request, response.clone()); } catch {}
      }

      if (!isHtml) continue;
      const html = await response.text();
      for (const match of html.matchAll(/(?:src|href)=["'](\/_next\/static\/[^"']+)["']/g)) discovered.add(match[1]);
    } catch (error) {
      if (required) throw error;
    }
  }

  const criticalAssets = [...discovered].filter(path => /\.(?:js|css)(?:[?#]|$)/i.test(path));
  if (!criticalAssets.some(path => /\.js(?:[?#]|$)/i.test(path)) || !criticalAssets.some(path => /\.css(?:[?#]|$)/i.test(path))) {
    throw new Error("The Store HTML did not expose its required Next.js JavaScript and CSS assets.");
  }

  await Promise.all(criticalAssets.map(async path => {
    const request = new Request(path, { cache: "reload" });
    const response = await fetch(request);
    if (!response.ok) throw new Error("Required app-shell asset returned " + response.status + ": " + path);
    await shell.put(request, response);
  }));

  const optionalAssets = [...discovered].filter(path => !criticalAssets.includes(path));
  await Promise.all(optionalAssets.map(async path => {
    try {
      const request = new Request(path, { cache: "reload" });
      const response = await fetch(request);
      if (response.ok) {
        try { await shell.put(request, response); } catch {}
      }
    } catch {}
  }));

  try { await trimCache(SHELL_CACHE, STATIC_LIMIT, APP_SHELL); } catch {}
}

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") {
    // Keep the message event alive until the user-approved update activation is requested.
    event.waitUntil(self.skipWaiting());
    return;
  }
  if (event.data?.type === "CACHE_MEDIA" && Array.isArray(event.data.urls)) {
    const urls = [...new Set(event.data.urls.filter(url => typeof url === "string" && isApprovedMediaUrl(url)))].slice(0, MEDIA_LIMIT);
    event.waitUntil(cacheMediaBatch(urls));
  }
});

function isApprovedMediaUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && MEDIA_HOSTS.some(host => url.hostname === host || url.hostname.endsWith("." + host));
  } catch {
    return false;
  }
}

async function cacheMediaBatch(urls) {
  // Limit concurrency and total entries: large media must not crowd out the app shell.
  for (let index = 0; index < urls.length; index += 3) {
    await Promise.all(urls.slice(index, index + 3).map(cacheMediaUrl));
  }
  try { await trimCache(MEDIA_CACHE, MEDIA_LIMIT); } catch { /* Media is optional; cache quota must not break the app. */ }
}

async function cacheMediaUrl(value) {
  if (!isApprovedMediaUrl(value)) return;
  // Use a readable CORS response so storage can be bounded by actual declared size.
  // If a host does not permit CORS, its image still works online but is not prefetched.
  const request = new Request(value, { mode: "cors", credentials: "omit", cache: "reload" });
  const cache = await caches.open(MEDIA_CACHE);
  if (await cache.match(request)) return;
  try {
    const response = await fetch(request);
    const declaredSize = Number(response.headers.get("content-length") || 0);
    if (response.ok && response.type !== "opaque" && (response.headers.get("content-type") || "").startsWith("image/") && declaredSize > 0 && declaredSize <= MEDIA_MAX_BYTES) {
      await cache.put(request, response.clone());
      await trimCache(MEDIA_CACHE, MEDIA_LIMIT);
    }
  } catch {
    // Media remains optional; a failed prefetch must never interrupt app-shell use.
  }
}

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("theplug-shell-") || key.startsWith("theplug-media-") || (key.startsWith("iteration13-shell-") && key !== SHELL_CACHE) || (key.startsWith("iteration13-media-") && key !== MEDIA_CACHE) || (key.startsWith("ministry-os-shell-") && key !== SHELL_CACHE) || (key.startsWith("ministry-os-media-") && key !== MEDIA_CACHE)).map(key => caches.delete(key)));
    // Navigation preload overlaps the network request with worker startup. It is
    // optional and must never prevent activation on browsers that do not support it.
    try {
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    } catch {}
    await self.clients.claim();
  })());
});

function isSafeAccountShell(request, response) {
  // The account route is a client-rendered shell. Cache only its generic HTML document;
  // signed-in records are loaded after auth through UID-scoped Firestore/IndexedDB.
  const url = new URL(request.url);
  const cacheControl = response.headers.get("cache-control") || "";
  const vary = (response.headers.get("vary") || "").split(",").map(value => value.trim().toLowerCase());
  let responseOrigin = self.location.origin;
  try { if (response.url) responseOrigin = new URL(response.url).origin; } catch { return false; }
  return request.method === "GET"
    && url.pathname === "/account"
    && !url.search
    && !request.headers.has("authorization")
    && response.type === "basic"
    && responseOrigin === self.location.origin
    && (response.headers.get("content-type") || "").includes("text/html")
    && !/private|no-store/i.test(cacheControl)
    && !vary.some(value => value === "*" || value === "cookie" || value === "authorization")
    && !response.headers.has("set-cookie");
}

function isSafeAdminShell(request, response) {
  // /admin is a client-rendered access gate and empty Briefcase shell only; private
  // Ministry records are loaded after auth and are never embedded in this HTML.
  const url = new URL(request.url);
  const cacheControl = response.headers.get("cache-control") || "";
  const vary = (response.headers.get("vary") || "").split(",").map(value => value.trim().toLowerCase());
  let responseOrigin = self.location.origin;
  try { if (response.url) responseOrigin = new URL(response.url).origin; } catch { return false; }
  return request.method === "GET"
    && (url.pathname === "/admin" || url.pathname === "/admin/news")
    && !request.headers.has("authorization")
    && response.type === "basic"
    && responseOrigin === self.location.origin
    && (response.headers.get("content-type") || "").includes("text/html")
    && !/private|no-store/i.test(cacheControl)
    && !vary.some(value => value === "*" || value === "cookie" || value === "authorization")
    && !response.headers.has("set-cookie")
    && ![...url.searchParams.keys()].some(key => /^(?:token|access_token|code|email|auth|authorization|invite|key|signature|sig)$/i.test(key));
}
function isSafePublicHtml(request, response) {
  const cacheControl = response.headers.get("cache-control") || "";
  const vary = (response.headers.get("vary") || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const queryKeys = [...new URL(request.url).searchParams.keys()];
  const sensitiveQuery = /^(?:token|access_token|code|email|auth|authorization|invite|key|signature|sig)$/i;
  let responseOrigin = self.location.origin;
  try { if (response.url) responseOrigin = new URL(response.url).origin; } catch { return false; }

  return request.method === "GET"
    && !request.headers.has("authorization")
    && response.type === "basic"
    && responseOrigin === self.location.origin
    && (response.headers.get("content-type") || "").includes("text/html")
    && !/private|no-store/i.test(cacheControl)
    && !vary.some(value => value === "*" || value === "cookie" || value === "authorization")
    && !response.headers.has("set-cookie")
    && !queryKeys.some(key => sensitiveQuery.test(key));
}

async function networkFirstNavigation(request, event) {
  try {
    const preloaded = event.preloadResponse ? await event.preloadResponse.catch(() => undefined) : undefined;
    const response = preloaded || await fetch(request);
    if (response.ok && (isSafePublicHtml(request, response) || isSafeAccountShell(request, response) || (new URL(request.url).pathname === "/admin" && isSafeAdminShell(request, response)))) {
      // Cache writes are deliberately detached from the navigation response.
      // Keep cache maintenance detached so a slow disk write never delays navigation.
      void caches.open(SHELL_CACHE).then(async cache => {
        try {
          await cache.put(request, response.clone());
          await trimCache(SHELL_CACHE, PUBLIC_PAGE_LIMIT + STATIC_LIMIT, APP_SHELL);
        } catch {
          // Cache quota failures must not affect the live navigation response.
        }
      }).catch(() => {});
    } else if (!response.ok) {
      // An error-status navigation response (including navigation-preload failures)
      // must not hide a previously cached public newsroom shell.
      try {
        const cache = await caches.open(SHELL_CACHE);
        const cached = await cache.match(request);
        if (cached) return cached;
        const failedPath = new URL(request.url).pathname;
        if (failedPath === "/news") {
          const newsroom = await cache.match("/news");
          if (newsroom) return newsroom;
        }
        if (failedPath.startsWith("/news/")) {
          const slug = failedPath.slice("/news/".length).split("/")[0];
          if (slug) return Response.redirect(new URL("/news?article=" + encodeURIComponent(slug), self.location.origin), 302);
        }
      } catch {}
    }
    return response;
  } catch {
    try {
      const cache = await caches.open(SHELL_CACHE);
      const path = new URL(request.url).pathname;
      if (path === "/account") return await cache.match("/account") || Response.error();
      if (path === "/news") return await cache.match("/news") || await cache.match("/") || Response.error();
      if (path.startsWith("/news/")) {
        const slug = path.slice("/news/".length).split("/")[0];
        if (slug) return Response.redirect(new URL("/news?article=" + encodeURIComponent(slug), self.location.origin), 302);
        return await cache.match("/news") || Response.error();
      }
      if (path === "/admin") return await cache.match(request) || await cache.match("/admin") || Response.error();
      return await cache.match(request) || await cache.match(new URL(request.url).pathname) || await cache.match("/") || await cache.match("/offline") || Response.error();
    } catch {
      return Response.error();
    }
  }
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Cache only explicitly approved image CDNs. Video streams and arbitrary third-party
  // traffic stay network-dependent so they cannot consume the app-shell storage budget.
  if (request.destination === "image" && isApprovedMediaUrl(request.url)) {
    event.respondWith(cacheMediaRequest(request, event));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  const isNavigation = request.mode === "navigate" || request.headers.get("accept")?.includes("text/html");
  // The legacy offline-account URL is only an entry point, never a second account
  // experience. Canonicalise it to the one Citizen Account route before navigation.
  if (isNavigation && /^\/offline\/account\/?$/.test(url.pathname)) {
    const canonical = new URL(url.href);
    canonical.pathname = "/account";
    event.respondWith(Response.redirect(canonical, 302));
    return;
  }
  if (isNavigation && url.pathname === "/account/") {
    const canonical = new URL(url.href);
    canonical.pathname = "/account";
    event.respondWith(Response.redirect(canonical, 302));
    return;
  }
  const isPrivate = /^\/(?:account|requests|orders|admin|invite)(?:\/|$)/.test(url.pathname);

  // Private/member routes are network-only. Never serve a cached account/request page as
  // a substitute for a different route or when the authenticated page cannot be fetched.
  if (isNavigation && isPrivate) {
    if (url.pathname === "/admin") {
      event.respondWith(networkFirstNavigation(request, event));
    } else if (url.pathname === "/admin/news") {
      event.respondWith(fetch(new Request(request, { cache: "no-store" })).then(async response => {
        if (response.ok && await isSafeAdminShell(request, response)) { try { const cache = await caches.open(SHELL_CACHE); await cache.put("/admin/news", response.clone()); } catch {} }
        return response;
      }).catch(async () => { const cache = await caches.open(SHELL_CACHE); return await cache.match("/admin/news") || await cache.match("/admin") || Response.error(); }));
    } else if (url.pathname === "/account") {
      // Keep the real Citizen Account route available offline. Its generic HTML
      // shell and hashed Next assets are precached during worker installation;
      // the page then hydrates the same navigation and local-first workflows.
      // Query parameters (for example a selected service) must not force users
      // into the separate fallback screen when the network is unavailable.
      event.respondWith(networkFirstNavigation(request, event));
    } else {
      event.respondWith(fetch(new Request(request, { cache: "no-store" })).catch(async () => {
        try {
          const fallback = url.pathname.startsWith("/account") ? "/offline/account" : "/offline";
          return Response.redirect(new URL(fallback, self.location.origin), 302);
        } catch {
          return Response.error();
        }
      }));
    }
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname === "/manifest.webmanifest" || /\.(?:css|js|woff2?|ttf|otf|png|jpe?g|webp|svg|ico|avif)$/i.test(url.pathname)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (isNavigation) {
    event.respondWith(networkFirstNavigation(request, event));
  }
});

async function cacheMediaRequest(request, event) {
  let cache;
  try {
    cache = await caches.open(MEDIA_CACHE);
  } catch {
    try { return await fetch(request); } catch { return Response.error(); }
  }
  const cached = await cache.match(request);
  const refresh = async () => {
    // Convert the browser's often-opaque image request to CORS where supported.
    // Opaque responses cannot be size-checked and are deliberately not persisted.
    const readableRequest = new Request(request, { mode: "cors", credentials: "omit" });
    const response = await fetch(readableRequest);
    const declaredSize = Number(response.headers.get("content-length") || 0);
    if (response.ok && response.type !== "opaque" && (response.headers.get("content-type") || "").startsWith("image/") && declaredSize > 0 && declaredSize <= MEDIA_MAX_BYTES) {
      await cache.put(request, response.clone());
      await trimCache(MEDIA_CACHE, MEDIA_LIMIT);
    }
    return response;
  };
  if (cached) {
    // Return the known-good cached image immediately; refresh without blocking paint.
    event.waitUntil(refresh().catch(() => {}));
    return cached;
  }
  try {
    try {
      return await refresh();
    } catch {
      // Preserve normal online rendering for CDNs that reject CORS; do not cache opaque data.
      return await fetch(request);
    }
  } catch {
    return Response.error();
  }
}

async function cacheFirst(request) {
  let cache;
  try {
    cache = await caches.open(SHELL_CACHE);
  } catch {
    try { return await fetch(request); } catch { return Response.error(); }
  }
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      try {
        await cache.put(request, response.clone());
        await trimCache(SHELL_CACHE, STATIC_LIMIT + PUBLIC_PAGE_LIMIT, APP_SHELL);
      } catch {
        // Storage quota failures must not block a successfully fetched asset.
      }
    }
    return response;
  } catch {
    return Response.error();
  }
}

async function trimCache(cacheName, maxEntries, preservePaths = []) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const preserved = new Set(preservePaths.map(path => new URL(path, self.location.origin).href));
  const removable = keys.filter(request => !preserved.has(request.url));
  const excess = keys.length - maxEntries;
  await Promise.all(removable.slice(0, excess).map(request => cache.delete(request)));
}