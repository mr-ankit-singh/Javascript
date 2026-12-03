/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                  SYNCHRONOUS vs ASYNCHRONOUS JAVASCRIPT                   ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * SYNCHRONOUS (Blocking)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Code runs LINE BY LINE, one after another.
 *  • Each line WAITS for the previous one to finish.
 *  • A slow task BLOCKS everything after it (UI freezes).
 *
 *     Task 1 ████
 *     Task 2      ████████████  (slow)
 *     Task 3                    ███     ← had to wait
 *
 *
 * ASYNCHRONOUS (Non-blocking)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Long tasks are started and handed off to the runtime
 *    (browser / Node). JS moves on immediately.
 *  • When the task finishes, its callback is queued and run
 *    later by the EVENT LOOP.
 *
 *     Task 1 ████
 *     Task 2 ██ (start timer/fetch) ........ ██ (callback later)
 *     Task 3      ███                ← didn't wait
 *
 *
 * HOW CAN SINGLE-THREADED JS BE ASYNC?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • The JS ENGINE is single-threaded (one call stack).
 *  • The RUNTIME (browser/Node) provides extra threads/APIs:
 *        setTimeout, fetch, DOM events, file system ...
 *  • The EVENT LOOP moves finished callbacks back to the
 *    call stack when it's empty. (Deep dive → file 46)
 *
 *    ┌───────────┐   hand off   ┌──────────────────┐
 *    │ Call Stack│ ───────────► │ Web APIs / libuv │
 *    └─────▲─────┘              └────────┬─────────┘
 *          │  event loop                 │ done
 *          │                    ┌────────▼─────────┐
 *          └────────────────────┤  Callback Queue  │
 *                               └──────────────────┘
 *
 *
 * EXAMPLES OF ASYNC OPERATIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *   • Timers           → setTimeout, setInterval
 *   • Network          → fetch, XMLHttpRequest, WebSocket
 *   • Events           → click, keypress, scroll
 *   • File / DB        → fs.readFile, database queries
 *   • Promises         → .then, async/await
 *
 *
 * EVOLUTION OF ASYNC PATTERNS
 * ─────────────────────────────────────────────────────────────────────────────
 *     Callbacks  ──►  Promises (ES6)  ──►  Async/Await (ES2017)
 *     (file 43)        (file 44)            (file 45)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Synchronous code
// ─────────────────────────────────────────────────────────────────────────────
console.log("1️⃣  Start");
function syncTask() {
    console.log("2️⃣  Doing sync task");
}
syncTask();
console.log("3️⃣  End");
// Output order: 1 → 2 → 3


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Blocking code freezes everything
// ─────────────────────────────────────────────────────────────────────────────
function blockFor(ms) {
    const end = Date.now() + ms;
    while (Date.now() < end) {}   // busy wait ✘ never do this in real apps
}
console.log("Before blocking");
console.time("blocked");
blockFor(300);                     // nothing else can run for 300ms
console.timeEnd("blocked");
console.log("After blocking");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Asynchronous code
// ─────────────────────────────────────────────────────────────────────────────
console.log("A. Order placed");
setTimeout(() => {
    console.log("C. Pizza delivered 🍕 (after 100ms)");
}, 100);
console.log("B. Watching TV while waiting");
// Output: A → B → C


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: setTimeout(fn, 0) is still async!
// ─────────────────────────────────────────────────────────────────────────────
console.log("X");
setTimeout(() => console.log("Z (timeout 0)"), 0);
console.log("Y");
// Output: X → Y → Z  (callback waits for the stack to be empty)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Async results aren't available immediately
// ─────────────────────────────────────────────────────────────────────────────
function getUserWrong() {
    let user;
    setTimeout(() => {
        user = { name: "Ankit Singh" };
    }, 50);
    return user;                  // returns before timeout runs
}
console.log("Wrong:", getUserWrong()); // undefined ✘

// ✔ Fix 1: callback
function getUserCallback(cb) {
    setTimeout(() => cb({ name: "Ankit Singh" }), 50);
}
getUserCallback((u) => console.log("Callback:", u));

// ✔ Fix 2: promise
function getUserPromise() {
    return new Promise((resolve) => setTimeout(() => resolve({ name: "Ankit Singh" }), 50));
}
getUserPromise().then((u) => console.log("Promise:", u));

// ✔ Fix 3: async/await
(async () => {
    const u = await getUserPromise();
    console.log("Async/await:", u);
})();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Parallel async tasks save time
// ─────────────────────────────────────────────────────────────────────────────
const task = (name, ms) => new Promise((r) => setTimeout(() => r(name), ms));

(async () => {
    console.time("sequential");
    await task("a", 100);
    await task("b", 100);
    console.timeEnd("sequential");       // ~200ms

    console.time("parallel");
    await Promise.all([task("a", 100), task("b", 100)]);
    console.timeEnd("parallel");         // ~100ms
})();


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JS engine is single-threaded & synchronous by nature.
 *  2. Async behaviour comes from the runtime + event loop.
 *  3. Async callbacks run only when the call stack is empty.
 *  4. setTimeout(fn, 0) does NOT run immediately.
 *  5. You can't "return" an async result directly — use
 *     callbacks, promises or async/await.
 *  6. Avoid long blocking loops on the main thread — use
 *     Web Workers for heavy CPU tasks.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Is JavaScript synchronous or asynchronous?
 *   →  Synchronous & single-threaded by design, but it can
 *      perform async operations via runtime APIs & event loop.
 *
 *  Q2. How does JS handle async tasks with one thread?
 *   →  Tasks are offloaded to Web APIs/libuv; callbacks are
 *      queued and the event loop pushes them to the stack.
 *
 *  Q3. Output?
 *        console.log(1); setTimeout(()=>console.log(2),0);
 *        console.log(3);
 *   →  1 3 2
 *
 *  Q4. What is blocking code?
 *   →  Long synchronous work that prevents other code (and
 *      UI rendering) from running until it finishes.
 *
 *  Q5. Ways to handle async code?
 *   →  Callbacks, Promises, async/await (+ generators, events,
 *      observables).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
