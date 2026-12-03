/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                            USEFUL BROWSER APIs                            ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * OVERVIEW
 * ─────────────────────────────────────────────────────────────────────────────
 *  Modern browsers ship powerful APIs beyond the DOM:
 *
 *  ┌─────────────────────────┬──────────────────────────────────┐
 *  │ API                     │ Use case                         │
 *  ├─────────────────────────┼──────────────────────────────────┤
 *  │ IntersectionObserver    │ lazy-load images, infinite scroll│
 *  │                         │ animate on scroll, analytics     │
 *  │ MutationObserver        │ watch DOM changes                │
 *  │ ResizeObserver          │ watch element size changes       │
 *  │ requestAnimationFrame   │ smooth 60fps animations          │
 *  │ Web Workers             │ heavy CPU work off main thread   │
 *  │ Geolocation             │ user's location (with permission)│
 *  │ Clipboard               │ copy / paste                     │
 *  │ Notifications           │ system notifications             │
 *  │ BroadcastChannel        │ talk between tabs                │
 *  │ Performance             │ measure timing                   │
 *  │ Page Visibility         │ pause work when tab hidden       │
 *  └─────────────────────────┴──────────────────────────────────┘
 *
 *  ✔ Always FEATURE-DETECT:  if ("IntersectionObserver" in window)
 *
 *
 * WHY OBSERVERS INSTEAD OF EVENTS?
 * ─────────────────────────────────────────────────────────────────────────────
 *   scroll + getBoundingClientRect()   ✘ runs on every scroll,
 *                                        forces layout (janky)
 *   IntersectionObserver               ✔ async, browser-optimised,
 *                                        fires only on change
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <h3>1. requestAnimationFrame</h3>
  <div id="ball" style="width:30px;height:30px;border-radius:50%;background:#5b5bd6;position:relative"></div>
  <button id="animBtn">Animate</button>

  <h3>2. Web Worker (heavy calc without freezing UI)</h3>
  <button id="workerBtn">Sum 1..300 million in worker</button>
  <button id="mainBtn">Same on main thread (freezes!)</button>
  <span id="workerOut"></span>

  <h3>3. Geolocation</h3>
  <button id="geoBtn">Get my location</button> <span id="geoOut"></span>

  <h3>4. MutationObserver / ResizeObserver</h3>
  <button id="mutateBtn">Add child</button>
  <div id="watched" class="box" style="resize:both;overflow:auto;width:200px">Resize me ↘</div>
  <span id="sizeOut"></span>

  <h3>5. IntersectionObserver (scroll down ⬇)</h3>
  <div id="feed"></div>
  <div id="sentinel" class="hint">Loading more...</div>
`;


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: requestAnimationFrame — smooth animation
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • Calls your function right BEFORE the next repaint
 *    (~60 times/sec, synced with the display refresh rate).
 *  • Pauses automatically in background tabs (saves battery).
 *  • Better than setInterval for animations.
 */
const ball = document.getElementById("ball");
document.getElementById("animBtn").addEventListener("click", () => {
    const duration = 1000;
    let start = null;
    function step(timestamp) {
        start ??= timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        ball.style.transform = `translateX(${progress * 250}px)`;
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Web Worker — run JS in a background thread
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • Separate thread → no DOM access, communicates via messages.
 *  • main ── postMessage(data) ──► worker
 *    main ◄── postMessage(result) ── worker
 *  • Usually in its own file: new Worker("worker.js").
 *    Here we create one from a Blob for a single-file demo.
 */
const workerCode = `
  self.onmessage = (e) => {
    let sum = 0;
    for (let i = 1; i <= e.data; i++) sum += i;
    self.postMessage(sum);
  };
`;
const workerOut = document.getElementById("workerOut");
document.getElementById("workerBtn").addEventListener("click", () => {
    const blobURL = URL.createObjectURL(new Blob([workerCode], { type: "text/javascript" }));
    const worker = new Worker(blobURL);
    const t0 = performance.now();
    workerOut.textContent = "⏳ working in background (UI still responsive)...";
    worker.onmessage = (e) => {
        workerOut.textContent = `✅ ${e.data.toLocaleString()} in ${Math.round(performance.now() - t0)}ms`;
        worker.terminate();
        URL.revokeObjectURL(blobURL);
    };
    worker.onerror = (err) => (workerOut.textContent = "Worker error: " + err.message);
    worker.postMessage(300_000_000);
});
document.getElementById("mainBtn").addEventListener("click", () => {
    const t0 = performance.now();
    let sum = 0;
    for (let i = 1; i <= 300_000_000; i++) sum += i;   // UI frozen during this
    workerOut.textContent = `🥶 main thread: ${sum.toLocaleString()} in ${Math.round(performance.now() - t0)}ms`;
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Geolocation (needs permission + HTTPS/localhost)
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("geoBtn").addEventListener("click", () => {
    const out = document.getElementById("geoOut");
    if (!("geolocation" in navigator)) return (out.textContent = "Not supported");
    out.textContent = "Requesting permission...";
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude, accuracy } = pos.coords;
            out.textContent = `📍 ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (±${Math.round(accuracy)}m)`;
        },
        (err) => (out.textContent = `❌ ${err.message}`),
        { enableHighAccuracy: false, timeout: 10000 }
    );
    // navigator.geolocation.watchPosition(...) → continuous updates
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: MutationObserver — react to DOM changes
// ─────────────────────────────────────────────────────────────────────────────
const watched = document.getElementById("watched");
const mutationObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
        console.log(`🧬 Mutation: ${m.type}`, m.addedNodes.length ? `(+${m.addedNodes.length} node)` : m.attributeName ?? "");
    }
});
mutationObserver.observe(watched, { childList: true, attributes: true, subtree: true });
document.getElementById("mutateBtn").addEventListener("click", () => {
    const p = document.createElement("p");
    p.textContent = `Child added at ${new Date().toLocaleTimeString()}`;
    watched.append(p);
    watched.dataset.count = watched.children.length;    // attribute mutation
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: ResizeObserver — element-level resize
// ─────────────────────────────────────────────────────────────────────────────
const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
        const { width, height } = entry.contentRect;
        document.getElementById("sizeOut").textContent = `📐 ${Math.round(width)} × ${Math.round(height)}`;
    }
});
resizeObserver.observe(watched);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: IntersectionObserver — infinite scroll ★
// ─────────────────────────────────────────────────────────────────────────────
const feed = document.getElementById("feed");
const sentinel = document.getElementById("sentinel");
let page = 0;
function loadMore() {
    page++;
    for (let i = 1; i <= 5; i++) {
        const card = document.createElement("div");
        card.className = "box";
        card.style.opacity = "0";
        card.style.transition = "opacity .6s";
        card.textContent = `📰 Post ${(page - 1) * 5 + i}`;
        feed.append(card);
        fadeInObserver.observe(card);
    }
    if (page >= 6) {
        infiniteObserver.disconnect();
        sentinel.textContent = "🎉 No more posts";
    }
}
// Fade-in when cards enter viewport
const fadeInObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            obs.unobserve(entry.target);              // animate once
        }
    });
}, { threshold: 0.2 });
// Load next page when sentinel becomes visible
const infiniteObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) loadMore();
}, { rootMargin: "100px" });                          // trigger 100px before visible
infiniteObserver.observe(sentinel);

/*  Lazy-loading images:
 *    <img data-src="big.jpg" class="lazy">
 *    observer callback: img.src = img.dataset.src; observer.unobserve(img);
 *    (or simply <img loading="lazy"> natively!) */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: BroadcastChannel — talk between tabs
// ─────────────────────────────────────────────────────────────────────────────
const channel = new BroadcastChannel("playground");
channel.onmessage = (e) => console.log("📡 Message from another tab:", e.data);
channel.postMessage({ hello: "from tab opened at " + new Date().toLocaleTimeString() });
// Open playground in 2 tabs to see messages


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Performance API
// ─────────────────────────────────────────────────────────────────────────────
performance.mark("start-task");
for (let i = 0; i < 1e6; i++);
performance.mark("end-task");
performance.measure("task", "start-task", "end-task");
console.log("⏱ task took", performance.getEntriesByName("task")[0].duration.toFixed(2), "ms");
console.log("Page load info:", performance.getEntriesByType("navigation")[0]?.domContentLoadedEventEnd);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Notifications (permission needed)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   if ("Notification" in window) {
 *       const perm = await Notification.requestPermission();
 *       if (perm === "granted")
 *           new Notification("Hello!", { body: "From JS 🎉" });
 *   }
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Feature-detect before using any browser API.
 *  2. Observers are async & efficient — prefer them over
 *     scroll/resize listeners + manual measurements.
 *  3. Call unobserve()/disconnect() when done (avoid leaks).
 *  4. requestAnimationFrame for animations; it pauses in
 *     hidden tabs.
 *  5. Web Workers have no DOM/window access; use postMessage.
 *  6. Geolocation, notifications, clipboard need permission
 *     and a secure context (HTTPS or localhost).
 *  7. <img loading="lazy"> gives native lazy loading.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is IntersectionObserver used for?
 *   →  Detecting when elements enter/leave the viewport —
 *      lazy loading, infinite scroll, scroll animations.
 *
 *  Q2. requestAnimationFrame vs setInterval for animation?
 *   →  rAF syncs with screen refresh, skips hidden tabs and
 *      gives smoother results; setInterval can drift/jank.
 *
 *  Q3. What are Web Workers? Limitations?
 *   →  Background threads for heavy computation. No DOM
 *      access; communicate via postMessage (data is copied).
 *
 *  Q4. How to implement infinite scroll?
 *   →  Observe a sentinel element at the end of the list
 *      with IntersectionObserver and load more when visible.
 *
 *  Q5. What does MutationObserver do?
 *   →  Notifies about DOM changes (children, attributes,
 *      text) asynchronously (as microtasks).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
