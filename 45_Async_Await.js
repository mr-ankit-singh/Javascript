/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                               ASYNC / AWAIT                               ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS ASYNC / AWAIT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Introduced in ES2017. SYNTACTIC SUGAR over promises.
 *  • Lets you write async code that LOOKS synchronous —
 *    top-to-bottom, easy to read, easy to debug.
 *
 *  async  → placed before a function
 *           • the function ALWAYS returns a promise
 *           • a returned value is wrapped: Promise.resolve(value)
 *           • a thrown error becomes a rejected promise
 *
 *  await  → used inside async functions (or top-level ESM)
 *           • PAUSES the async function until the promise settles
 *           • returns the fulfilled value
 *           • throws the rejection reason (catch with try/catch)
 *           • does NOT block the main thread — only that function
 *
 *
 * PROMISE CHAIN vs ASYNC/AWAIT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   getUser(1)                         async function show() {
 *     .then(user => getPosts(user))      try {
 *     .then(posts => show(posts))          const user  = await getUser(1);
 *     .catch(err => log(err));             const posts = await getPosts(user);
 *                                          show(posts);
 *                                        } catch (err) { log(err); }
 *                                      }
 *
 *
 * HOW await PAUSES (and frees the stack)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   main() ─► fn() starts ─► hits await ─► fn PAUSED, removed
 *                                          from call stack
 *   main continues running other code...
 *   promise resolves ─► rest of fn() queued as a MICROTASK
 *                   ─► fn resumes after the await line
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getUser = (id) => sleep(30).then(() => (id > 0 ? { id, name: "Ankit Singh" } : Promise.reject(new Error("User not found"))));
const getPosts = (user) => sleep(30).then(() => [`${user.name}: Hello`, `${user.name}: JS rocks`]);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: async always returns a promise
// ─────────────────────────────────────────────────────────────────────────────
async function greet() {
    return "Hello";              // wrapped in Promise.resolve
}
console.log(greet());            // Promise { 'Hello' }
greet().then((v) => console.log("greet():", v));

async function fail() {
    throw new Error("oops");     // becomes a rejected promise
}
fail().catch((e) => console.log("fail():", e.message));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: await pauses only the async function
// ─────────────────────────────────────────────────────────────────────────────
async function demo() {
    console.log("2. demo started");
    await sleep(50);
    console.log("4. demo resumed after await");
}
console.log("1. before demo()");
demo();
console.log("3. after demo() — main thread NOT blocked");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Sequential async steps (readable!)
// ─────────────────────────────────────────────────────────────────────────────
async function showUserPosts(id) {
    const user = await getUser(id);
    const posts = await getPosts(user);
    console.log(`📝 ${user.name}'s posts:`, posts);
    return posts.length;
}
setTimeout(() => showUserPosts(1).then((n) => console.log("Total posts:", n)), 100);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Error handling with try / catch / finally
// ─────────────────────────────────────────────────────────────────────────────
async function loadProfile(id) {
    console.log("⏳ loading...");
    try {
        const user = await getUser(id);
        console.log("✅ Loaded", user.name);
    } catch (err) {
        console.log("❌ Error:", err.message);
    } finally {
        console.log("🧹 hide spinner");
    }
}
setTimeout(() => loadProfile(-1), 250);

// Alternative: catch on the call
setTimeout(() => getUser(-1).catch((e) => console.log("inline catch:", e.message)), 350);

// Go-style helper: [error, data]
const to = (promise) => promise.then((d) => [null, d]).catch((e) => [e, null]);
setTimeout(async () => {
    const [err, user] = await to(getUser(-5));
    console.log("to() helper →", err?.message, user);
}, 400);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Sequential vs Parallel ★ (performance!)
// ─────────────────────────────────────────────────────────────────────────────
const fetchItem = (name, ms) => sleep(ms).then(() => name);

setTimeout(async () => {
    // ✘ Sequential — each waits for the previous (~300ms)
    console.time("sequential");
    const a = await fetchItem("A", 100);
    const b = await fetchItem("B", 100);
    const c = await fetchItem("C", 100);
    console.timeEnd("sequential");

    // ✔ Parallel — start all, then await together (~100ms)
    console.time("parallel");
    const [x, y, z] = await Promise.all([fetchItem("X", 100), fetchItem("Y", 100), fetchItem("Z", 100)]);
    console.timeEnd("parallel");
    console.log(a, b, c, x, y, z);

    // ✔ Start early, await later
    const p1 = fetchItem("P1", 50);
    const p2 = fetchItem("P2", 50);
    console.log(await p1, await p2);
}, 500);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Loops with await
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(async () => {
    const ids = [1, 2, 3];

    // ✔ for...of → sequential, awaits each
    for (const id of ids) {
        const u = await getUser(id);
        console.log("for...of user", u.id);
    }

    // ✘ forEach does NOT wait for async callbacks
    ids.forEach(async (id) => {
        await sleep(10);
        console.log("forEach (fires all, doesn't wait)", id);
    });
    console.log("This prints BEFORE forEach callbacks finish");

    // ✔ parallel with map + Promise.all
    const users = await Promise.all(ids.map(getUser));
    console.log("map + Promise.all:", users.map((u) => u.id));
}, 1000);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: async in different function styles
// ─────────────────────────────────────────────────────────────────────────────
const arrowAsync = async () => "arrow";
const obj = { async method() { return "method"; } };
class Service { async fetch() { return "class method"; } }
(async function iife() {
    console.log(await arrowAsync(), await obj.method(), await new Service().fetch());
})();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: await non-promise values & thenables
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(async () => {
    const v = await 42;                  // wrapped in Promise.resolve(42)
    console.log("await 42 →", v);
    const thenable = { then(res) { res("from thenable"); } };
    console.log(await thenable);
}, 1300);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Real-world — timeout + retry with async/await
// ─────────────────────────────────────────────────────────────────────────────
async function fetchWithRetry(fn, { retries = 3, delayMs = 50 } = {}) {
    for (let i = 1; i <= retries; i++) {
        try {
            return await fn();
        } catch (e) {
            console.log(`  try ${i} failed: ${e.message}`);
            if (i === retries) throw new Error("All retries failed", { cause: e });
            await sleep(delayMs * i);
        }
    }
}
let calls = 0;
setTimeout(() => {
    fetchWithRetry(async () => {
        calls++;
        if (calls < 3) throw new Error("server busy");
        return "📦 data received";
    }).then((d) => console.log("Retry result:", d));
}, 1400);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Output-order puzzle
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── order puzzle ──");
    async function first() {
        console.log("2");
        await second();
        console.log("5");
    }
    async function second() {
        console.log("3");
    }
    console.log("1");
    first();
    console.log("4");
    // Output: 1 2 3 4 5   (code after await runs as microtask)
}, 1800);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. async functions always return a promise.
 *  2. await works only inside async functions (and top-level
 *     in ES modules).
 *  3. await pauses the function, NOT the whole program.
 *  4. Use try/catch for errors; finally for cleanup.
 *  5. Independent tasks → Promise.all (parallel), not
 *     sequential awaits.
 *  6. forEach doesn't await; use for...of or map+Promise.all.
 *  7. Code after await runs as a microtask.
 *  8. An un-awaited rejected promise is an unhandled rejection.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is async/await?
 *   →  Syntax sugar over promises to write async code in a
 *      synchronous style.
 *
 *  Q2. What does an async function return?
 *   →  Always a Promise.
 *
 *  Q3. Does await block the main thread?
 *   →  No. It suspends only the async function; the event
 *      loop keeps running other code.
 *
 *  Q4. How to run multiple awaits in parallel?
 *   →  await Promise.all([p1, p2, p3]).
 *
 *  Q5. Why doesn't forEach work with await?
 *   →  forEach ignores the returned promises of its callbacks.
 *
 *  Q6. Promises vs async/await?
 *   →  Same mechanism; async/await is more readable, uses
 *      try/catch, easier debugging & stack traces.
 *
 *  Q7. Output?  (see Example 10)  → 1 2 3 4 5
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
