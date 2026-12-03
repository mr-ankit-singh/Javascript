/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                       FETCH API, AJAX & HTTP BASICS                       ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS AJAX?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Asynchronous JavaScript And XML.
 *  • Technique to talk to a server WITHOUT reloading the page.
 *  • Today data is mostly JSON (not XML).
 *  • Tools: XMLHttpRequest (old) → fetch() (modern) → axios (lib)
 *
 *
 * HTTP BASICS
 * ─────────────────────────────────────────────────────────────────────────────
 *   Client ──── Request (method, URL, headers, body) ────► Server
 *   Client ◄─── Response (status, headers, body) ───────── Server
 *
 *   METHODS                     STATUS CODES
 *    GET     read data           1xx  informational
 *    POST    create data         2xx  success   (200 OK, 201 Created,
 *    PUT     replace data                        204 No Content)
 *    PATCH   update partially    3xx  redirect  (301, 304)
 *    DELETE  remove data         4xx  client err(400, 401, 403, 404, 429)
 *                                5xx  server err(500, 502, 503)
 *
 *
 * FETCH API
 * ─────────────────────────────────────────────────────────────────────────────
 *   fetch(url, options) → Promise<Response>
 *
 *   const res = await fetch(url, {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify(data),
 *       signal: controller.signal,      // for cancel / timeout
 *   });
 *
 *   Response properties / methods:
 *     res.ok          true if status 200–299
 *     res.status      e.g. 404
 *     res.statusText  e.g. "Not Found"
 *     res.headers     Headers object
 *     res.json()      → Promise<object>   (body can be read ONCE)
 *     res.text()      → Promise<string>
 *     res.blob()      → Promise<Blob>     (images/files)
 *     res.formData() / res.arrayBuffer()
 *
 *   ⚠ fetch only REJECTS on network failure / abort.
 *     HTTP errors (404, 500) still RESOLVE → check res.ok!
 *
 *
 * CORS (Cross-Origin Resource Sharing)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Browsers block requests to a different origin
 *    (protocol + domain + port) unless the SERVER allows it
 *    with header:  Access-Control-Allow-Origin
 *  • It's a server-side setting, not fixable in frontend code.
 *
 *  (Examples use https://jsonplaceholder.typicode.com — a free
 *   fake REST API. Needs internet. Errors are handled gracefully.)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

const API = "https://jsonplaceholder.typicode.com";


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: GET request with .then()
// ─────────────────────────────────────────────────────────────────────────────
function getPostThen() {
    return fetch(`${API}/posts/1`)
        .then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then((post) => console.log("1️⃣  GET (then):", post.title))
        .catch((err) => console.log("1️⃣  Failed:", err.message));
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: GET with async/await (recommended)
// ─────────────────────────────────────────────────────────────────────────────
async function getUsers() {
    try {
        const res = await fetch(`${API}/users?_limit=3`);
        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
        const users = await res.json();
        console.log("2️⃣  GET (await):", users.map((u) => u.name));
    } catch (err) {
        console.log("2️⃣  Failed:", err.message);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: POST — send JSON data
// ─────────────────────────────────────────────────────────────────────────────
async function createPost() {
    try {
        const res = await fetch(`${API}/posts`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: "Learning fetch", body: "It's great!", userId: 1 }),
        });
        const data = await res.json();
        console.log("3️⃣  POST:", res.status, data);         // 201 Created
    } catch (err) {
        console.log("3️⃣  Failed:", err.message);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: PUT, PATCH, DELETE
// ─────────────────────────────────────────────────────────────────────────────
async function updateAndDelete() {
    try {
        const put = await fetch(`${API}/posts/1`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: 1, title: "Replaced", body: "...", userId: 1 }),
        });
        const patch = await fetch(`${API}/posts/1`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: "Only title changed" }),
        });
        const del = await fetch(`${API}/posts/1`, { method: "DELETE" });
        console.log("4️⃣  PUT/PATCH/DELETE status:", put.status, patch.status, del.status);
    } catch (err) {
        console.log("4️⃣  Failed:", err.message);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: 404 does NOT reject — check res.ok
// ─────────────────────────────────────────────────────────────────────────────
async function handle404() {
    try {
        const res = await fetch(`${API}/posts/999999`);
        console.log("5️⃣  ok:", res.ok, "status:", res.status); // false 404 (no throw!)
    } catch (err) {
        console.log("5️⃣  Network error:", err.message);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Timeout & cancel with AbortController
// ─────────────────────────────────────────────────────────────────────────────
async function fetchWithTimeout(url, ms = 5000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), ms);
    try {
        const res = await fetch(url, { signal: controller.signal });
        return await res.json();
    } finally {
        clearTimeout(id);
    }
}
async function abortDemo() {
    try {
        await fetchWithTimeout(`${API}/photos`, 1);     // 1ms → surely aborts
    } catch (err) {
        console.log("6️⃣  Aborted:", err.name);          // AbortError
    }
    // Modern shortcut: AbortSignal.timeout(ms)
    // fetch(url, { signal: AbortSignal.timeout(3000) })
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Parallel requests
// ─────────────────────────────────────────────────────────────────────────────
async function parallelRequests() {
    try {
        const [user, posts, todos] = await Promise.all([
            fetch(`${API}/users/1`).then((r) => r.json()),
            fetch(`${API}/posts?userId=1`).then((r) => r.json()),
            fetch(`${API}/todos?userId=1`).then((r) => r.json()),
        ]);
        console.log(`7️⃣  ${user.name}: ${posts.length} posts, ${todos.length} todos`);
    } catch (err) {
        console.log("7️⃣  Failed:", err.message);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Reusable API client (real-world pattern)
// ─────────────────────────────────────────────────────────────────────────────
class HttpError extends Error {
    constructor(res) {
        super(`HTTP ${res.status} ${res.statusText}`);
        this.name = "HttpError";
        this.status = res.status;
    }
}
const api = {
    async request(path, { method = "GET", body, headers = {}, timeout = 8000 } = {}) {
        const res = await fetch(`${API}${path}`, {
            method,
            headers: { "Content-Type": "application/json", ...headers },
            body: body ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout(timeout),
        });
        if (!res.ok) throw new HttpError(res);
        return res.status === 204 ? null : res.json();
    },
    get: (p, o) => api.request(p, o),
    post: (p, body, o) => api.request(p, { ...o, method: "POST", body }),
};
async function apiClientDemo() {
    try {
        const todo = await api.get("/todos/1");
        console.log("8️⃣  api.get:", todo.title);
        await api.get("/nope/404");
    } catch (err) {
        console.log("8️⃣ ", err.name, err.status ?? "", err.message);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Query params, headers & form data
// ─────────────────────────────────────────────────────────────────────────────
const params = new URLSearchParams({ userId: 1, _limit: 2, q: "hello world" });
console.log("Query string:", params.toString());       // userId=1&_limit=2&q=hello+world

const headers = new Headers({ Authorization: "Bearer <token>" });
headers.append("Accept", "application/json");
console.log("Headers:", [...headers.keys()]);
/*
 *  Uploading a file (browser):
 *    const form = new FormData();
 *    form.append("avatar", fileInput.files[0]);
 *    // don't set Content-Type — browser adds it for FormData
 *    await fetch("/upload", { method: "POST", body: form });
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Old way — XMLHttpRequest (for reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   const xhr = new XMLHttpRequest();
 *   xhr.open("GET", `${API}/posts/1`);
 *   xhr.onload = () => {
 *       if (xhr.status === 200) console.log(JSON.parse(xhr.responseText));
 *   };
 *   xhr.onerror = () => console.log("Network error");
 *   xhr.send();
 */


// Run all demos one after another
(async () => {
    if (typeof fetch !== "function") return console.log("fetch not available in this runtime");
    await getPostThen();
    await getUsers();
    await createPost();
    await updateAndDelete();
    await handle404();
    await abortDemo();
    await parallelRequests();
    await apiClientDemo();
})();


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. fetch returns a promise that resolves to a Response.
 *  2. fetch does NOT reject on HTTP errors — check res.ok.
 *  3. Body can be read only once (res.json() OR res.text()).
 *  4. For JSON POST: set Content-Type & JSON.stringify(body).
 *  5. Don't set Content-Type manually for FormData.
 *  6. Use AbortController / AbortSignal.timeout for timeouts.
 *  7. Use Promise.all for independent parallel requests.
 *  8. CORS errors are fixed on the server, not the client.
 *  9. Credentials (cookies) need { credentials: "include" }.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is AJAX?
 *   →  Making async HTTP requests from the browser to update
 *      parts of a page without a full reload.
 *
 *  Q2. fetch vs XMLHttpRequest vs axios?
 *   →  fetch: modern, promise-based, built-in. XHR: old,
 *      callback-based. axios: library with auto JSON, rejects
 *      on HTTP errors, interceptors, timeouts.
 *
 *  Q3. Does fetch reject on 404?
 *   →  No. Only network errors/abort reject. Check res.ok.
 *
 *  Q4. How to cancel a fetch request?
 *   →  AbortController: pass signal, then controller.abort().
 *
 *  Q5. What is CORS?
 *   →  Browser security that blocks cross-origin requests
 *      unless the server allows them via CORS headers.
 *
 *  Q6. PUT vs PATCH?
 *   →  PUT replaces the whole resource; PATCH updates part.
 *
 *  Q7. GET vs POST?
 *   →  GET reads (params in URL, cacheable, idempotent);
 *      POST creates (data in body, not idempotent).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
