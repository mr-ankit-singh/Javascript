/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                  MEMORY MANAGEMENT & GARBAGE COLLECTION                   ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * MEMORY LIFECYCLE
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. ALLOCATE   → JS allocates memory when you create values
 *   2. USE        → read / write the memory
 *   3. RELEASE    → free it when no longer needed
 *                   (done AUTOMATICALLY by the Garbage Collector)
 *
 *  JS is a garbage-collected language — no malloc/free like C.
 *
 *
 * STACK vs HEAP
 * ─────────────────────────────────────────────────────────────────────────────
 *   STACK → primitives & references, function frames
 *           fixed size, fast, auto-cleaned when function returns
 *   HEAP  → objects, arrays, functions, closures
 *           dynamic size, managed by the Garbage Collector
 *
 *
 * HOW GC DECIDES: REACHABILITY
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A value is kept alive if it is REACHABLE from a "root":
 *      roots = global object, current call stack (local vars),
 *              active closures, DOM tree ...
 *  • Unreachable values are garbage → freed.
 *
 *    ALGORITHM: MARK-AND-SWEEP  (used by all modern engines)
 *
 *     roots ──► A ──► B          ① MARK: start from roots, mark
 *               │                   everything reachable (A,B,C)
 *               └──► C           ② SWEEP: free everything NOT
 *                                   marked (D, E)
 *          D ◄──► E   (cycle, but unreachable → collected ✔)
 *
 *    Old algorithm "reference counting" failed on cycles (D↔E).
 *
 *  V8 extras: Generational GC — young generation (Scavenger,
 *  frequent & fast) + old generation (Mark-Sweep-Compact),
 *  incremental & concurrent marking to avoid long pauses.
 *
 *
 * COMMON MEMORY LEAKS ⚠
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Accidental global variables
 *   2. Forgotten timers / intervals
 *   3. Event listeners never removed
 *   4. Closures holding large data unnecessarily
 *   5. Detached DOM nodes still referenced in JS
 *   6. Ever-growing caches / arrays / Maps
 *   7. Unclosed subscriptions (WebSocket, observers)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

// Heap usage helper (Node only — in the browser use DevTools → Memory tab)
const mb = () =>
    typeof process !== "undefined" ? (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + " MB" : "n/a";


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Reachability in action
// ─────────────────────────────────────────────────────────────────────────────
let user = { name: "Ankit Singh" };      // object reachable via `user`
let admin = user;                 // two references
user = null;                      // still reachable via admin
console.log(admin.name);          // Ankit Singh
admin = null;                     // now unreachable → eligible for GC ✔


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Cycles are collected (mark-and-sweep)
// ─────────────────────────────────────────────────────────────────────────────
function createCycle() {
    const a = {};
    const b = {};
    a.ref = b;
    b.ref = a;                    // a ↔ b cycle
    return "cycle created";
}
console.log(createCycle());       // after return, a & b unreachable → collected


// ─────────────────────────────────────────────────────────────────────────────
// 📌 LEAK 1: Accidental globals
// ─────────────────────────────────────────────────────────────────────────────
function leakyGlobal() {
    leakedData = new Array(1000).fill("x"); // no let/const → global (sloppy mode)
}
leakyGlobal();
console.log("leaked global exists:", typeof globalThis.leakedData); // object (never freed!)
delete globalThis.leakedData;
// ✔ Fix: "use strict" + always declare with let/const


// ─────────────────────────────────────────────────────────────────────────────
// 📌 LEAK 2: Forgotten intervals
// ─────────────────────────────────────────────────────────────────────────────
function startPolling() {
    const hugeData = new Array(1e5).fill("data");
    const id = setInterval(() => {
        // hugeData stays alive as long as interval runs
        if (hugeData.length === 0) console.log("never");
    }, 1000);
    return () => clearInterval(id);  // ✔ return a cleanup function
}
const stopPolling = startPolling();
stopPolling();                        // ✔ always clean up
console.log("interval cleared ✔");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 LEAK 3: Event listeners (browser reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   ✘ function setup() {
 *         const big = new Array(1e6);
 *         window.addEventListener("resize", () => console.log(big.length));
 *     }   // listener (and big) live forever, even if component is gone
 *
 *   ✔ const handler = () => {...};
 *     window.addEventListener("resize", handler);
 *     // on cleanup:
 *     window.removeEventListener("resize", handler);
 *
 *   ✔ Or use AbortController:
 *     const ctrl = new AbortController();
 *     el.addEventListener("click", fn, { signal: ctrl.signal });
 *     ctrl.abort();  // removes all listeners using this signal
 *
 *   (React: return cleanup from useEffect)
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 LEAK 4: Closures holding big data
// ─────────────────────────────────────────────────────────────────────────────
function createHandler() {
    const bigArray = new Array(1e6).fill("*");     // 1M items
    const length = bigArray.length;
    // ✘ return () => bigArray.length;   → keeps whole array alive
    return () => length;                            // ✔ keep only what's needed
}
const handler = createHandler();
console.log("closure keeps only a number:", handler());


// ─────────────────────────────────────────────────────────────────────────────
// 📌 LEAK 5: Detached DOM nodes (browser reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   const elements = { button: document.getElementById("btn") };
 *   document.body.removeChild(elements.button);
 *   // ✘ Button removed from page but still referenced in `elements`
 *   //   → "detached DOM node", can't be GC'd
 *   elements.button = null;   // ✔ release the reference
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 LEAK 6: Unbounded caches → use WeakMap / limits
// ─────────────────────────────────────────────────────────────────────────────
const strongCache = new Map();
const weakCache = new WeakMap();

function processObj(obj) {
    if (!weakCache.has(obj)) weakCache.set(obj, { processedAt: Date.now() });
    return weakCache.get(obj);
}
let temp = { id: 1 };
processObj(temp);
strongCache.set(temp, "kept forever unless deleted");
temp = null;
// weakCache entry → auto-removed when object is collected ✔
// strongCache entry → object stays alive (leak) ✘
strongCache.clear();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Watching heap usage (Node)
// ─────────────────────────────────────────────────────────────────────────────
console.log("heap before:", mb());
let bigArr = new Array(5e6).fill(0);
console.log("heap after allocating 5M numbers:", mb());
bigArr = null;                         // release the reference
if (global.gc) {                       // available with: node --expose-gc file.js
    global.gc();
    console.log("heap after GC:", mb());
} else {
    console.log("(run with `node --expose-gc` to force GC and see memory drop)");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: WeakRef & FinalizationRegistry (ES2021, advanced)
// ─────────────────────────────────────────────────────────────────────────────
let heavy = { data: new Array(1000).fill("🔥") };
const weakRef = new WeakRef(heavy);
console.log("WeakRef deref:", weakRef.deref()?.data.length); // 1000 (still alive)

const registry = new FinalizationRegistry((label) => console.log(`🧹 ${label} was garbage collected`));
registry.register(heavy, "heavy object");
heavy = null;      // may be collected later — timing NOT guaranteed
/*  ⚠ Don't build program logic on GC timing. Use these only for
 *    caches / cleanup hints. */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JS frees memory automatically via the Garbage Collector.
 *  2. GC is based on REACHABILITY, using mark-and-sweep.
 *  3. Circular references are NOT a problem for modern GC.
 *  4. Setting a variable to null only removes ONE reference.
 *  5. Always clean up: timers, listeners, observers, sockets.
 *  6. Use WeakMap/WeakSet for object-keyed caches.
 *  7. Debug leaks with Chrome DevTools → Memory tab
 *     (heap snapshots, allocation timeline).
 *  8. You cannot force GC in normal JS (only debug flags).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. How does garbage collection work in JS?
 *   →  Mark-and-sweep: from roots, mark all reachable objects;
 *      sweep (free) unmarked ones.
 *
 *  Q2. What causes memory leaks in JS?
 *   →  Accidental globals, uncleared timers, un-removed event
 *      listeners, closures holding big data, detached DOM
 *      nodes, unbounded caches.
 *
 *  Q3. Are circular references a memory leak?
 *   →  Not with mark-and-sweep — unreachable cycles are freed.
 *      (They were with old reference-counting GCs.)
 *
 *  Q4. Stack vs heap memory?
 *   →  Stack: primitives & call frames, fast, fixed size.
 *      Heap: objects & functions, dynamic, managed by GC.
 *
 *  Q5. How do WeakMap/WeakSet help memory?
 *   →  They hold keys weakly, so entries vanish when the key
 *      object is no longer referenced elsewhere.
 *
 *  Q6. How to find memory leaks?
 *   →  DevTools Memory panel: take heap snapshots, compare,
 *      look for growing objects & detached DOM trees.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
