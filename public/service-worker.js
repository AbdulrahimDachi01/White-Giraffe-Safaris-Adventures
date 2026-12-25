const CACHE_PREFIX = "wg-pwa-";
const CACHE_NAME = `${CACHE_PREFIX}v5`;
const CONNECTIVITY_CHECK_HEADER = "x-wg-connectivity-check";
const FONT_STYLESHEET_URL =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap";

const SHELL_URLS = [
  "/",
  "/index.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/assets/logo.png",
  "/icons/apple-touch-icon.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
];

const PUBLIC_PAGES = new Set([
  "/",
  "/index.html",
  "/about",
  "/activities",
  "/destinations",
  "/enquiry",
  "/packages",
  "/policy",
  "/privacy",
  "/safaris",
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(SHELL_URLS);
      await Promise.all([precacheBuildAssets(cache), precacheGoogleFonts(cache)]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (request.headers.has(CONNECTIVITY_CHECK_HEADER)) {
    event.respondWith(fetch(request));
    return;
  }

  const url = new URL(request.url);
  if (isGoogleFontRequest(url)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (url.origin !== self.location.origin || isApiRequest(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (isPublicStaticAsset(url)) {
    event.respondWith(cacheFirst(request));
  }
});

async function precacheBuildAssets(cache) {
  const response = await fetch("/vite-manifest.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Vite manifest request failed with status ${response.status}.`);
  }

  const manifest = await response.json();
  const files = new Set();
  for (const entry of Object.values(manifest)) {
    if (entry.file) files.add(entry.file);
    for (const cssFile of entry.css || []) files.add(cssFile);
  }

  const assets = [...files].filter((file) => /\.(?:css|js)$/i.test(file));
  const results = await Promise.allSettled(
    assets.map(async (file) => {
      const url = new URL(file, self.registration.scope);
      if (url.origin !== self.location.origin || !url.pathname.startsWith("/assets/")) return;

      const asset = await fetch(url, { cache: "no-store" });
      if (!asset.ok) throw new Error(`Build asset request failed: ${url.pathname}`);
      await cacheStaticAsset(cache, url, asset);
    }),
  );

  const failures = results.filter((result) => result.status === "rejected");
  for (const failure of failures) {
    console.error("Could not precache an essential build asset.", failure.reason);
  }
  if (failures.length) throw new Error(`Failed to precache ${failures.length} build assets.`);
}

async function precacheGoogleFonts(cache) {
  try {
    const request = new Request(FONT_STYLESHEET_URL, {
      mode: "cors",
      credentials: "omit",
    });
    const response = await fetch(request);
    if (!response.ok) {
      throw new Error(`Google Fonts stylesheet request failed with status ${response.status}.`);
    }

    const stylesheet = await response.clone().text();
    await cache.put(request, response);

    const fontUrls = new Set(
      [...stylesheet.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(
        (match) => match[1],
      ),
    );
    await Promise.all(
      [...fontUrls].map(async (fontUrl) => {
        const fontRequest = new Request(fontUrl, { mode: "cors", credentials: "omit" });
        try {
          const font = await fetch(fontRequest);
          if (!font.ok) throw new Error(`Font request failed with status ${font.status}.`);
          await cache.put(fontRequest, font);
        } catch (error) {
          console.warn("Could not precache a Google font.", error);
        }
      }),
    );
  } catch (error) {
    console.warn("Could not precache Google Fonts; local fallback fonts remain available.", error);
  }
}

async function handleNavigation(request) {
  const url = new URL(request.url);
  const cache = await caches.open(CACHE_NAME);
  const canUsePublicCache =
    PUBLIC_PAGES.has(url.pathname) && !request.headers.has("authorization");

  try {
    const response = await fetch(request);
    if (
      canUsePublicCache &&
      !url.search &&
      isCacheableResponse(response)
    ) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.info("Navigation request failed; checking the offline app shell.", error);
    if (canUsePublicCache) {
      const savedPage = await cache.match(request);
      if (savedPage) return savedPage;

      const appShell = (await cache.match("/")) || (await cache.match("/index.html"));
      if (appShell) return appShell;
    }

    return offlineResponse(cache);
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  const url = new URL(request.url);
  const cacheable =
    url.origin === self.location.origin
      ? !url.search && isPublicStaticAsset(url)
      : isGoogleFontRequest(url);
  if (response.ok && cacheable) {
    if (url.origin === self.location.origin) {
      await cacheStaticAsset(cache, request, response);
    } else {
      await cache.put(request, response.clone());
    }
  }
  return response;
}

async function cacheStaticAsset(cache, request, response) {
  const headers = new Headers(response.headers);
  headers.delete("Vary");
  await cache.put(
    request,
    new Response(response.clone().body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    }),
  );
}

async function offlineResponse(cache) {
  const offlinePage = await cache.match("/offline.html");
  if (!offlinePage) {
    console.error("The offline page is missing from the installed cache.");
    return Response.error();
  }

  return new Response(await offlinePage.text(), {
    status: 503,
    statusText: "Offline",
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function isApiRequest(pathname) {
  return pathname === "/api" || pathname.startsWith("/api/");
}

function isPublicStaticAsset(url) {
  return (
    !url.search &&
    (url.pathname.startsWith("/assets/") ||
      url.pathname.startsWith("/icons/") ||
      url.pathname === "/manifest.webmanifest")
  );
}

function isGoogleFontRequest(url) {
  return (
    (url.hostname === "fonts.googleapis.com" && url.pathname === "/css2") ||
    (url.hostname === "fonts.gstatic.com" && /\.woff2?$/i.test(url.pathname))
  );
}

function isCacheableResponse(response) {
  const cacheControl = response.headers.get("Cache-Control") || "";
  return (
    response.ok &&
    response.type === "basic" &&
    !/\b(?:private|no-store)\b/i.test(cacheControl)
  );
}
