/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║          SERVICE WORKERS, CACHE API & PROGRESSIVE WEB APPS (PWA)          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER via Live Server (http://localhost) → playground.html
 *    Service workers do NOT work on file:// — they need HTTPS or localhost.
 *    ONE file = page demo + the service worker itself (PART 1 below).
 *
 * WHAT IS A SERVICE WORKER?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A JS file the browser runs in the BACKGROUND, separate from the page.
 *  • Acts like a programmable NETWORK PROXY between your app and internet.
 *  • Enables: offline support, caching, push notifications, background sync.
 *  • No DOM access; communicates with pages via postMessage.
 *
 *
 *       Page (app.js)            Service Worker              Network
 *     ┌──────────────┐         ┌─────────────────┐        ┌──────────┐
 *     │ fetch(url) ──┼────────►│ "fetch" event   │───────►│  server  │
 *     │              │◄────────┤ cache or network│◄───────┤          │
 *     └──────────────┘         └────────┬────────┘        └──────────┘
 *                                       │
 *                                 ┌─────▼─────┐
 *                                 │ Cache API │  (offline copies)
 *                                 └───────────┘
 *
 *
 * LIFECYCLE
 * ─────────────────────────────────────────────────────────────────────────────
 *   register() → INSTALL (pre-cache files) → WAITING (old SW still active)
 *              → ACTIVATE (clean old caches) → IDLE ⇄ FETCH / MESSAGE / PUSH
 *
 *
 * CACHING STRATEGIES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────────┬─────────────────────────────────────────────┐
 *  │ Cache First              │ cache → network if missing (static assets)  │
 *  │ Network First            │ network → cache if offline (API, HTML)      │
 *  │ Stale-While-Revalidate   │ return cache now, update cache in background│
 *  │ Network Only / Cache Only│ special cases                               │
 *  └──────────────────────────┴─────────────────────────────────────────────┘
 *
 *
 * WHAT MAKES A PWA?
 * ─────────────────────────────────────────────────────────────────────────────
 *   ✔ Served over HTTPS
 *   ✔ Web App Manifest (manifest.json: name, icons, start_url, display)
 *   ✔ Service worker for offline support
 *   → Installable to home screen / desktop, works offline, feels native.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//  PART 1 — SERVICE WORKER CODE
//  This SAME file is registered as the service worker. Inside a worker
//  there is no window/document (`self` is the global), so ONLY this block
//  runs there — the page code in PART 2 is skipped.
// ═════════════════════════════════════════════════════════════════════════════
const IS_SERVICE_WORKER =
    typeof ServiceWorkerGlobalScope !== "undefined" &&
    self instanceof ServiceWorkerGlobalScope;

if (IS_SERVICE_WORKER) {
    const CACHE = "js-mastery-v1";
    const PRECACHE = ["playground.html", "59_Service_Workers_And_PWA.js"];

    // 1️⃣ INSTALL — runs once per new version: pre-cache important files
    self.addEventListener("install", (event) => {
        event.waitUntil(
            caches.open(CACHE).then((cache) => cache.addAll(PRECACHE))
        );
        self.skipWaiting();  // activate new version right away
    });

    // 2️⃣ ACTIVATE — clean up old caches
    self.addEventListener("activate", (event) => {
        event.waitUntil(
            caches.keys().then((keys) =>
                Promise.all(
                    keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
                )
            )
        );
        self.clients.claim();  // control open pages immediately
    });

    // 3️⃣ FETCH — intercept every request from controlled pages
    //    Strategy: NETWORK FIRST, fall back to CACHE when offline
    self.addEventListener("fetch", (event) => {
        if (event.request.method !== "GET") return;
        event.respondWith(
            fetch(event.request)
                .then((res) => {
                    // a response body can be read once
                    const copy = res.clone();
                    caches.open(CACHE).then((c) => c.put(event.request, copy));
                    return res;
                })
                .catch(() => caches.match(event.request))
        );
    });

    // 4️⃣ MESSAGE — talk with the page
    self.addEventListener("message", (event) => {
        if (event.data === "ping") {
            event.source.postMessage("pong from service worker 👷");
        }
    });
}


// ═════════════════════════════════════════════════════════════════════════════
//  PART 2 — PAGE CODE (runs in the browser tab)
// ═════════════════════════════════════════════════════════════════════════════
if (!IS_SERVICE_WORKER) {
    // URL of THIS file — registered as the service worker in Example 1
    const SW_URL =
        document.currentScript?.src ?? "59_Service_Workers_And_PWA.js";

    // ─────────────────────────────────────────────────────────────────────────
    // 🛠 SETUP
    // ─────────────────────────────────────────────────────────────────────────
    document.getElementById("app").innerHTML = `
      <p>Protocol: <b id="proto"></b> · Online: <b id="online"></b></p>
      <h3>1. Service worker</h3>
      <button id="regBtn">Register service worker</button>
      <button id="pingBtn">Ping service worker</button>
      <button id="unregBtn">Unregister</button>
      <pre id="swOut">—</pre>
      <h3>2. Cache API (works without a service worker too)</h3>
      <button id="cacheBtn">Cache a response</button>
      <button id="readCacheBtn">Read from cache</button>
      <button id="listCacheBtn">List caches</button>
      <pre id="cacheOut">—</pre>
    `;
    const swOut = document.getElementById("swOut");
    const cacheOut = document.getElementById("cacheOut");
    const log = (el, msg) => { el.textContent = msg; console.log(msg); };

    document.getElementById("proto").textContent = location.protocol;
    const updateOnline = () => {
        const label = navigator.onLine ? "yes 🌐" : "no 📴";
        document.getElementById("online").textContent = label;
    };
    updateOnline();
    addEventListener("online", updateOnline);
    addEventListener("offline", updateOnline);


    // ─────────────────────────────────────────────────────────────────────────
    // 📌 EXAMPLE 1: Register a service worker (with feature detection)
    // ─────────────────────────────────────────────────────────────────────────
    document.getElementById("regBtn").onclick = async () => {
        if (!("serviceWorker" in navigator)) {
            return log(swOut, "❌ Service workers not supported");
        }
        if (!isSecureContext) {
            return log(swOut, "❌ Needs HTTPS or localhost (use Live Server)");
        }
        try {
            const reg = await navigator.serviceWorker.register(SW_URL);
            log(swOut, `✅ Registered. scope = ${reg.scope}`);
            reg.addEventListener("updatefound", () =>
                console.log("new service worker installing...")
            );
        } catch (err) {
            log(swOut, "❌ Registration failed: " + err.message);
        }
    };


    // ─────────────────────────────────────────────────────────────────────────
    // 📌 EXAMPLE 2: Talk to the service worker (postMessage)
    // ─────────────────────────────────────────────────────────────────────────
    navigator.serviceWorker?.addEventListener("message", (e) =>
        log(swOut, `📨 ${e.data}`)
    );
    document.getElementById("pingBtn").onclick = async () => {
        const reg = await navigator.serviceWorker?.getRegistration();
        const worker = reg?.active;
        if (!worker) {
            return log(swOut, "Register first, then reload once");
        }
        worker.postMessage("ping");
    };

    document.getElementById("unregBtn").onclick = async () => {
        const regs = (await navigator.serviceWorker?.getRegistrations()) ?? [];
        await Promise.all(regs.map((r) => r.unregister()));
        log(swOut, `🗑 Unregistered ${regs.length} service worker(s)`);
    };


    // ─────────────────────────────────────────────────────────────────────────
    // 📌 EXAMPLE 3: Cache API — store & read Request/Response pairs
    // ─────────────────────────────────────────────────────────────────────────
    /*
     *   caches.open(name)          → Promise<Cache>
     *   cache.put(request, resp)   → store
     *   cache.add(url)             → fetch + store
     *   cache.match(request)       → Promise<Response | undefined>
     *   cache.keys() / delete()    → list / remove entries
     *   caches.keys() / delete()   → list / remove whole caches
     */
    document.getElementById("cacheBtn").onclick = async () => {
        if (!("caches" in window)) {
            return log(cacheOut, "❌ Cache API unavailable (needs http/https)");
        }
        const cache = await caches.open("demo-cache");
        const body = JSON.stringify({
            savedAt: new Date().toLocaleTimeString(),
            msg: "Hello cache!",
        });
        const headers = { "Content-Type": "application/json" };
        await cache.put("/demo/data.json", new Response(body, { headers }));
        log(cacheOut, "✅ Stored /demo/data.json in 'demo-cache'");
    };
    document.getElementById("readCacheBtn").onclick = async () => {
        if (!("caches" in window)) {
            return log(cacheOut, "❌ Cache API unavailable");
        }
        const res = await caches.match("/demo/data.json");
        log(cacheOut, res ? `📦 ${await res.text()}` : "Nothing cached yet");
    };
    document.getElementById("listCacheBtn").onclick = async () => {
        if (!("caches" in window)) {
            return log(cacheOut, "❌ Cache API unavailable");
        }
        log(cacheOut, `🗂 caches: ${JSON.stringify(await caches.keys())}`);
    };


    // ─────────────────────────────────────────────────────────────────────────
    // 📌 EXAMPLE 4: Caching strategies (code you'd put in a service worker)
    // ─────────────────────────────────────────────────────────────────────────
    /*
     *   // CACHE FIRST — great for CSS/JS/images
     *   event.respondWith(
     *    caches.match(event.request).then((hit) => hit || fetch(event.request))
     *   );
     *
     *   // STALE-WHILE-REVALIDATE — fast + fresh next time
     *   event.respondWith(caches.open(CACHE).then(async (cache) => {
     *       const cached = await cache.match(event.request);
     *       const network = fetch(event.request).then((res) => {
     *           cache.put(event.request, res.clone());
     *           return res;
     *       });
     *       return cached || network;
     *   }));
     *
     *   (Network-first is implemented in PART 1 at the top)
     */


    // ─────────────────────────────────────────────────────────────────────────
    // 📌 EXAMPLE 5: Web App Manifest (manifest.json) — reference
    // ─────────────────────────────────────────────────────────────────────────
    /*
     *   <link rel="manifest" href="/manifest.json">
     *
     *   {
     *     "name": "JS Mastery",
     *     "short_name": "JSM",
     *     "start_url": "/",
     *     "display": "standalone",         // no browser UI
     *     "background_color": "#ffffff",
     *     "theme_color": "#5b5bd6",
     *     "icons": [
     *      { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
     *       { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
     *     ]
     *   }
     *
     *   // Custom "Install app" button
     *   let deferredPrompt;
     *   addEventListener("beforeinstallprompt", (e) => {
     *       e.preventDefault();
     *       deferredPrompt = e;
     *       installBtn.hidden = false;
     *   });
     *   installBtn.onclick = () => deferredPrompt.prompt();
     */
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Service workers need HTTPS (or localhost) and their own JS file.
 *  2. They have no DOM; `self` is the global; talk via postMessage.
 *  3. Lifecycle: install → activate → fetch/message. Use waitUntil().
 *  4. A SW controls pages within its scope (folder of the SW file).
 *  5. A new SW waits until old tabs close — skipWaiting()/clients.claim()
 *     make it take over immediately.
 *  6. Response bodies can be read once → response.clone() before caching.
 *  7. Version your cache names and delete old caches on activate.
 *  8. PWA = HTTPS + manifest + service worker.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a service worker?
 *   →  A background script that intercepts network requests, enabling
 *      offline caching, push notifications and background sync.
 *
 *  Q2. Service Worker vs Web Worker?
 *   →  Both run off the main thread without DOM. A Web Worker belongs to a
 *      page for heavy computation; a Service Worker is a network proxy
 *      that outlives pages and controls many of them.
 *
 *  Q3. Explain caching strategies.
 *   →  Cache-first, network-first, stale-while-revalidate (see table).
 *
 *  Q4. What makes an app a PWA?
 *   →  HTTPS, a web app manifest, and a service worker providing offline
 *      functionality; installable and app-like.
 *
 *  Q5. Why does my updated service worker not take effect?
 *   →  It's "waiting" while old tabs are open; call skipWaiting() and
 *      clients.claim(), or close all tabs.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
