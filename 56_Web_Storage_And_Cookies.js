/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                  WEB STORAGE (LOCAL / SESSION) & COOKIES                  ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *    (Use Live Server — some browsers restrict storage on file://)
 *
 * WHY CLIENT-SIDE STORAGE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Save data in the user's browser: theme, cart, drafts,
 *    tokens, preferences — survives page reloads.
 *
 *
 * COMPARISON ★ (very common interview question)
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────┬───────────────┬────────────────┬──────────────────┐
 *  │ Feature          │ localStorage  │ sessionStorage │ Cookies          │
 *  ├──────────────────┼───────────────┼────────────────┼──────────────────┤
 *  │ Capacity         │ ~5–10 MB      │ ~5 MB          │ ~4 KB per cookie │
 *  │ Expires          │ Never (manual)│ Tab closes     │ Set by expires/  │
 *  │                  │               │                │ max-age          │
 *  │ Scope            │ Same origin,  │ Same origin +  │ Domain + path    │
 *  │                  │ all tabs      │ SAME TAB only  │                  │
 *  │ Sent to server   │ ✘ No          │ ✘ No           │ ✔ Every request  │
 *  │ Accessible from  │ JS only       │ JS only        │ JS + server      │
 *  │                  │               │                │ (HttpOnly → no JS)│
 *  │ API              │ Simple        │ Simple         │ String parsing   │
 *  └──────────────────┴───────────────┴────────────────┴──────────────────┘
 *
 *  Larger / structured data → IndexedDB (async, MBs–GBs)
 *
 *
 * WEB STORAGE API (same for local & session)
 * ─────────────────────────────────────────────────────────────────────────────
 *   setItem(key, value)   → store (value converted to STRING)
 *   getItem(key)          → read (null if missing)
 *   removeItem(key)       → delete one
 *   clear()               → delete all (for this origin)
 *   key(index)            → key name by index
 *   length                → number of items
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <h3>Theme (localStorage)</h3>
  <button id="themeBtn">Toggle theme</button> <span id="themeLabel"></span>

  <h3>Visit counter</h3>
  <p>localStorage visits: <b id="localVisits"></b> | sessionStorage visits (this tab): <b id="sessionVisits"></b></p>

  <h3>Draft autosave</h3>
  <textarea id="draft" rows="3" cols="40" placeholder="Type... reload the page, text stays!"></textarea>

  <h3>Cookies</h3>
  <button id="setCookie">Set cookie</button>
  <button id="delCookie">Delete cookie</button>
  <pre id="cookieOut"></pre>
`;


// Safe storage wrapper — storage can throw (private mode, quota, blocked)
const storage = {
    get(key, fallback = null) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.warn("Storage failed:", e.name); // QuotaExceededError / SecurityError
            return false;
        }
    },
    remove(key) {
        try { localStorage.removeItem(key); } catch {}
    },
};


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Basic localStorage
// ─────────────────────────────────────────────────────────────────────────────
try {
    localStorage.setItem("username", "Ankit Singh");
    console.log(localStorage.getItem("username"));  // Ankit Singh
    console.log(localStorage.getItem("missing"));   // null
    console.log(localStorage.length);
    localStorage.removeItem("username");
} catch (e) {
    console.log("localStorage unavailable:", e.message);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Everything is stored as a STRING ⚠
// ─────────────────────────────────────────────────────────────────────────────
try {
    localStorage.setItem("count", 5);
    console.log(typeof localStorage.getItem("count"));      // string
    localStorage.setItem("user", { name: "Ankit Singh" });
    console.log(localStorage.getItem("user"));              // "[object Object]" ✘

    // ✔ Use JSON for objects/arrays/numbers/booleans
    localStorage.setItem("user", JSON.stringify({ name: "Ankit Singh", skills: ["JS"] }));
    const user = JSON.parse(localStorage.getItem("user"));
    console.log(user.skills[0]);                            // JS
    localStorage.removeItem("count");
    localStorage.removeItem("user");
} catch {}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Theme preference (persisted)
// ─────────────────────────────────────────────────────────────────────────────
const applyTheme = (theme) => {
    document.body.style.background = theme === "dark" ? "#15151c" : "#f7f7fb";
    document.body.style.color = theme === "dark" ? "#ececf1" : "#1d1d27";
    document.getElementById("themeLabel").textContent = `Current: ${theme}`;
};
let theme = storage.get("theme", "light");
applyTheme(theme);
document.getElementById("themeBtn").addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    storage.set("theme", theme);
    applyTheme(theme);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: localStorage vs sessionStorage visit counters
// ─────────────────────────────────────────────────────────────────────────────
try {
    const lv = Number(localStorage.getItem("visits") || 0) + 1;
    localStorage.setItem("visits", lv);
    const sv = Number(sessionStorage.getItem("visits") || 0) + 1;
    sessionStorage.setItem("visits", sv);
    document.getElementById("localVisits").textContent = lv;     // keeps growing forever
    document.getElementById("sessionVisits").textContent = sv;   // resets in new tab
} catch {}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Draft autosave
// ─────────────────────────────────────────────────────────────────────────────
const draft = document.getElementById("draft");
draft.value = storage.get("draft", "");
draft.addEventListener("input", () => storage.set("draft", draft.value));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Iterate all keys
// ─────────────────────────────────────────────────────────────────────────────
try {
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        console.log(`🔑 ${key} = ${localStorage.getItem(key)}`);
    }
    console.log(Object.keys(localStorage));
} catch {}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: storage event — sync across tabs
// ─────────────────────────────────────────────────────────────────────────────
window.addEventListener("storage", (e) => {
    // Fires in OTHER tabs of the same origin when localStorage changes
    console.log(`🔄 "${e.key}" changed from ${e.oldValue} → ${e.newValue}`);
    if (e.key === "theme") applyTheme(JSON.parse(e.newValue));
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Expiring localStorage items (TTL)
// ─────────────────────────────────────────────────────────────────────────────
function setWithExpiry(key, value, ttlMs) {
    storage.set(key, { value, expiry: Date.now() + ttlMs });
}
function getWithExpiry(key) {
    const item = storage.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
        storage.remove(key);
        return null;
    }
    return item.value;
}
setWithExpiry("otp", "482913", 3000);
console.log("OTP now:", getWithExpiry("otp"));
setTimeout(() => console.log("OTP after 4s:", getWithExpiry("otp")), 4000); // null


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Cookies
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   document.cookie = "name=value; expires=DATE; max-age=SECONDS;
 *                      path=/; domain=site.com; secure; samesite=strict"
 *
 *   • Writing document.cookie ADDS/UPDATES one cookie (doesn't overwrite all)
 *   • Reading returns ALL cookies as one string: "a=1; b=2"
 *   • HttpOnly cookies (set by server) are invisible to JS → safer for auth
 */
const cookies = {
    set(name, value, days = 7) {
        const maxAge = days * 24 * 60 * 60;
        document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; samesite=lax`;
    },
    get(name) {
        return document.cookie
            .split("; ")
            .map((c) => c.split("="))
            .reduce((acc, [k, v]) => (k === encodeURIComponent(name) ? decodeURIComponent(v) : acc), null);
    },
    remove(name) {
        document.cookie = `${encodeURIComponent(name)}=; max-age=0; path=/`;
    },
    all() {
        return Object.fromEntries(document.cookie.split("; ").filter(Boolean).map((c) => c.split("=").map(decodeURIComponent)));
    },
};
const cookieOut = document.getElementById("cookieOut");
const showCookies = () => (cookieOut.textContent = `document.cookie = "${document.cookie}"\nparsed: ${JSON.stringify(cookies.all())}`);
document.getElementById("setCookie").onclick = () => { cookies.set("lang", "en-IN"); cookies.set("visited", "yes"); showCookies(); };
document.getElementById("delCookie").onclick = () => { cookies.remove("lang"); cookies.remove("visited"); showCookies(); };
showCookies();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Security notes
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  ✘ Don't store sensitive data (passwords, card numbers) in
 *    localStorage — any XSS script can read it.
 *  ✔ Auth tokens: prefer HttpOnly + Secure + SameSite cookies.
 *  ✔ Validate data read from storage — users can edit it in
 *    DevTools (Application tab).
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Web Storage stores STRINGS only → JSON.stringify/parse.
 *  2. localStorage persists forever; sessionStorage is per
 *     tab and cleared when the tab closes.
 *  3. Storage is per ORIGIN (protocol + domain + port).
 *  4. Web Storage is synchronous — avoid storing huge data.
 *  5. Storage access can throw → wrap in try/catch.
 *  6. Cookies are sent with every HTTP request (adds weight);
 *     use them for server-needed data (sessions).
 *  7. The storage event syncs data across tabs.
 *  8. Never store secrets in localStorage (XSS risk).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. localStorage vs sessionStorage vs cookies?
 *   →  See comparison table (capacity, expiry, scope, sent to
 *      server).
 *
 *  Q2. How to store an object in localStorage?
 *   →  localStorage.setItem("k", JSON.stringify(obj)) and
 *      JSON.parse(localStorage.getItem("k")).
 *
 *  Q3. Is localStorage synchronous?
 *   →  Yes — it blocks the main thread; use IndexedDB for
 *      large/async needs.
 *
 *  Q4. What is an HttpOnly cookie?
 *   →  A cookie that JS cannot read (document.cookie), which
 *      protects it from XSS theft.
 *
 *  Q5. How to make localStorage data expire?
 *   →  Store a timestamp with the value and check it on read.
 *
 *  Q6. Where should JWT tokens be stored?
 *   →  Preferably in HttpOnly Secure SameSite cookies; if in
 *      memory/localStorage, protect strongly against XSS.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
