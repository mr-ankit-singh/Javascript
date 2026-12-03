/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                        BOM — BROWSER OBJECT MODEL                         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT IS THE BOM?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • BOM = objects the browser provides to interact with the
 *    BROWSER itself (not the page content).
 *  • No official standard for a long time; now mostly covered
 *    by the HTML spec.
 *  • `window` is the root (global object in browsers).
 *
 *
 * BOM STRUCTURE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *                       window
 *     ┌────────┬─────────┼─────────┬──────────┬──────────┐
 *  document  location  history  navigator  screen  localStorage
 *   (DOM)    (URL)     (back/   (browser   (display  sessionStorage
 *                       fwd)     info)      info)
 *
 *   + alert, confirm, prompt, open, close, setTimeout,
 *     innerWidth, scrollTo, matchMedia, fetch ...
 *
 *
 * DOM vs BOM
 * ─────────────────────────────────────────────────────────────────────────────
 *   DOM → the PAGE (document, elements)        standardised
 *   BOM → the BROWSER (window, url, history)   browser-provided
 *
 *
 * LOCATION OBJECT (for URL)
 * ─────────────────────────────────────────────────────────────────────────────
 *   https://shop.com:8080/products/list?cat=books&page=2#reviews
 *   └─┬──┘ └──┬───┘└┬─┘└─────┬──────┘└──────┬──────┘└──┬───┘
 *  protocol hostname port  pathname       search      hash
 *           └────host────┘
 *   origin = protocol + host
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <p>Window size: <b id="size"></b></p>
  <p>Scroll Y: <b id="scrollY">0</b></p>
  <button id="alertBtn">alert()</button>
  <button id="confirmBtn">confirm()</button>
  <button id="promptBtn">prompt()</button>
  <button id="openBtn">open() new window</button>
  <button id="pushBtn">history.pushState</button>
  <button id="hashBtn">change #hash</button>
  <button id="copyBtn">Copy URL (clipboard)</button>
  <pre id="info"></pre>
  <div style="height:800px"></div>
`;
const info = document.getElementById("info");
const show = (obj) => (info.textContent = JSON.stringify(obj, null, 2));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: window — the global object
// ─────────────────────────────────────────────────────────────────────────────
var globalVar = "I am on window";          // var → becomes window property
let notOnWindow = "let is not on window";
console.log(window.globalVar);             // I am on window
console.log(window.notOnWindow);           // undefined
console.log(window === globalThis);        // true
console.log(window.document === document); // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Window size & resize
// ─────────────────────────────────────────────────────────────────────────────
const updateSize = () => {
    document.getElementById("size").textContent =
        `inner ${innerWidth}×${innerHeight} | outer ${outerWidth}×${outerHeight}`;
};
updateSize();
window.addEventListener("resize", updateSize);

// Responsive check in JS (like CSS media queries)
const mq = window.matchMedia("(max-width: 600px)");
console.log("Mobile layout?", mq.matches);
mq.addEventListener("change", (e) => console.log("Mobile layout?", e.matches));
console.log("Dark mode?", matchMedia("(prefers-color-scheme: dark)").matches);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Scrolling
// ─────────────────────────────────────────────────────────────────────────────
window.addEventListener("scroll", () => {
    document.getElementById("scrollY").textContent = Math.round(scrollY);
}, { passive: true });
// window.scrollTo({ top: 0, behavior: "smooth" });   // scroll to top
// window.scrollBy(0, 200);                           // scroll down by 200px
// element.scrollIntoView({ behavior: "smooth" });


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Dialogs — alert, confirm, prompt (blocking!)
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("alertBtn").onclick = () => alert("Hello from alert!");
document.getElementById("confirmBtn").onclick = () => {
    const ok = confirm("Delete this item?");          // true / false
    console.log("confirm →", ok);
};
document.getElementById("promptBtn").onclick = () => {
    const name = prompt("Your name?", "Guest");       // string / null
    console.log("prompt →", name);
};


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: window.open / close
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("openBtn").onclick = () => {
    const win = window.open("about:blank", "_blank", "width=400,height=300");
    if (win) {
        win.document.write("<h3>New window 🪟</h3><p>Closing in 2s...</p>");
        setTimeout(() => win.close(), 2000);
    } else {
        console.log("Popup blocked");
    }
};


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: location — read & change URL
// ─────────────────────────────────────────────────────────────────────────────
console.log({
    href: location.href,
    protocol: location.protocol,
    host: location.host,
    hostname: location.hostname,
    port: location.port,
    pathname: location.pathname,
    search: location.search,
    hash: location.hash,
    origin: location.origin,
});
/*
 *   location.href = "https://x.com"   → navigate (adds history entry)
 *   location.assign(url)              → same as above
 *   location.replace(url)             → navigate WITHOUT history entry
 *   location.reload()                 → refresh page
 */

// Query params the modern way
const params = new URLSearchParams(location.search);
console.log("file param:", params.get("file"));
const url = new URL("https://shop.com/list?cat=books&page=2#reviews");
url.searchParams.set("page", 3);
url.searchParams.append("sort", "price");
console.log(url.toString(), url.searchParams.get("cat"));

document.getElementById("hashBtn").onclick = () => (location.hash = "section-" + Date.now() % 100);
window.addEventListener("hashchange", () => console.log("hash changed →", location.hash));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: history — SPA navigation basics
// ─────────────────────────────────────────────────────────────────────────────
console.log("history length:", history.length);
/*
 *   history.back()      → like Back button
 *   history.forward()   → like Forward button
 *   history.go(-2)      → 2 steps back
 *   history.pushState(state, "", url)     → change URL, NO reload (adds entry)
 *   history.replaceState(state, "", url)  → change URL, NO reload (replaces)
 *   popstate event      → fires on back/forward
 *   (This is how React Router & other SPA routers work!)
 */
document.getElementById("pushBtn").onclick = () => {
    const page = Math.floor(Math.random() * 100);
    history.pushState({ page }, "", `?file=55_BOM_Window_Location_History.js&page=${page}`);
    show({ pushed: page, url: location.href });
};
window.addEventListener("popstate", (e) => show({ popstate: e.state, url: location.href }));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: navigator — browser & device info
// ─────────────────────────────────────────────────────────────────────────────
console.log({
    userAgent: navigator.userAgent,
    language: navigator.language,
    languages: navigator.languages,
    online: navigator.onLine,
    cookieEnabled: navigator.cookieEnabled,
    cores: navigator.hardwareConcurrency,
    platform: navigator.platform,
});
document.getElementById("copyBtn").onclick = async () => {
    try {
        await navigator.clipboard.writeText(location.href);
        show({ copied: location.href });
    } catch (err) {
        show({ clipboardError: err.message });
    }
};
// navigator.geolocation → file 57


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: screen — display info
// ─────────────────────────────────────────────────────────────────────────────
console.log({
    screenWidth: screen.width,
    screenHeight: screen.height,
    availWidth: screen.availWidth,       // minus taskbar
    availHeight: screen.availHeight,
    colorDepth: screen.colorDepth,
    pixelRatio: window.devicePixelRatio, // 2 on retina screens
    orientation: screen.orientation?.type,
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Page lifecycle events
// ─────────────────────────────────────────────────────────────────────────────
window.addEventListener("beforeunload", (e) => {
    // Show "Leave site?" warning if there are unsaved changes
    // e.preventDefault(); e.returnValue = "";
});
document.addEventListener("visibilitychange", () => {
    console.log(document.visibilityState); // "hidden" when user switches tab
});


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. window is the browser's global object (globalThis).
 *  2. var/function declarations at top level become window
 *     properties; let/const/class don't.
 *  3. alert/confirm/prompt BLOCK the main thread — avoid in
 *     real apps; use custom modals.
 *  4. location.replace() doesn't keep history;
 *     location.href / assign() do.
 *  5. Use URL & URLSearchParams to parse/build URLs.
 *  6. pushState/replaceState change URL without reload — the
 *     base of SPA routing; listen to popstate.
 *  7. navigator.userAgent is unreliable for feature detection
 *     — check features directly ("geolocation" in navigator).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is the BOM?
 *   →  Browser Object Model: window and its objects (location,
 *      history, navigator, screen) for browser interaction.
 *
 *  Q2. DOM vs BOM?
 *   →  DOM represents the document content; BOM represents the
 *      browser window & environment. document is part of both.
 *
 *  Q3. location.href vs location.replace?
 *   →  href adds a new history entry (back works); replace
 *      replaces the current entry.
 *
 *  Q4. How do SPAs change URLs without reloading?
 *   →  history.pushState / replaceState + popstate listener.
 *
 *  Q5. How to get query parameters from a URL?
 *   →  new URLSearchParams(location.search).get("key").
 *
 *  Q6. innerWidth vs outerWidth vs screen.width?
 *   →  innerWidth: viewport; outerWidth: whole browser window;
 *      screen.width: entire monitor.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
