/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                  MEMOIZATION & PERFORMANCE OPTIMIZATION                   ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS MEMOIZATION?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • An optimisation technique: CACHE the result of a function
 *    for given inputs; return the cached result when the same
 *    inputs occur again.
 *  • Trade MEMORY for SPEED.
 *  • Works only for PURE functions (same input → same output).
 *
 *      memoFn(5)  → not in cache → compute → store {5: 120}
 *      memoFn(5)  → found in cache → return 120 instantly ⚡
 *
 *
 * WHEN TO MEMOIZE
 * ─────────────────────────────────────────────────────────────────────────────
 *   ✔ Expensive pure computations (recursion, heavy math)
 *   ✔ Repeated calls with the same arguments
 *   ✔ Recursive problems with overlapping sub-problems
 *     (fibonacci, grid paths) → Dynamic Programming
 *   ✘ Functions with side effects / random / time-based output
 *   ✘ Cheap functions (caching overhead > benefit)
 *   ✘ Unbounded unique inputs (memory grows forever)
 *
 *
 * BIG-O QUICK REFERENCE
 * ─────────────────────────────────────────────────────────────────────────────
 *   O(1)       constant      → obj[key], map.get, arr[i]
 *   O(log n)   logarithmic   → binary search
 *   O(n)       linear        → single loop, includes, indexOf
 *   O(n log n) linearithmic  → sort
 *   O(n²)      quadratic     → nested loops
 *   O(2ⁿ)      exponential   → naive recursive fibonacci
 *
 *
 * GENERAL JS PERFORMANCE TIPS
 * ─────────────────────────────────────────────────────────────────────────────
 *   • Pick the right data structure (Set/Map for lookups)
 *   • Avoid unnecessary work inside loops
 *   • Batch DOM reads/writes (avoid layout thrashing)
 *   • Debounce/throttle frequent events
 *   • Lazy-load code, images & data
 *   • Use Web Workers for heavy CPU work
 *   • Avoid memory leaks (file 63)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Naive vs memoized fibonacci
// ─────────────────────────────────────────────────────────────────────────────
let naiveCalls = 0;
function fibNaive(n) {
    naiveCalls++;
    return n < 2 ? n : fibNaive(n - 1) + fibNaive(n - 2);
}
console.time("naive fib(30)");
console.log(fibNaive(30), "calls:", naiveCalls);       // 832040, ~1.6 million calls!
console.timeEnd("naive fib(30)");

let memoCalls = 0;
function fibMemo(n, cache = {}) {
    memoCalls++;
    if (n in cache) return cache[n];
    if (n < 2) return n;
    return (cache[n] = fibMemo(n - 1, cache) + fibMemo(n - 2, cache));
}
console.time("memo fib(30)");
console.log(fibMemo(30), "calls:", memoCalls);          // 832040, only 59 calls
console.timeEnd("memo fib(30)");
console.log("fib(100) =", fibMemo(100));                // instant (naive would take forever)

/*
 *            fib(5)                         naive: same sub-problems
 *          /        \                       computed again & again
 *       fib(4)      fib(3)  ← computed twice
 *       /    \      /    \
 *    fib(3) fib(2) fib(2) fib(1)  ← fib(2) computed 3 times
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Generic memoize() utility ★
// ─────────────────────────────────────────────────────────────────────────────
function memoize(fn, keyResolver = (...args) => JSON.stringify(args)) {
    const cache = new Map();
    function memoized(...args) {
        const key = keyResolver(...args);
        if (cache.has(key)) return cache.get(key);
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    }
    memoized.cache = cache;              // expose for clearing/inspection
    return memoized;
}

const slowSquare = (n) => {
    for (let i = 0; i < 5e7; i++);       // simulate heavy work
    return n * n;
};
const fastSquare = memoize(slowSquare);
console.time("first call");
console.log(fastSquare(9));
console.timeEnd("first call");
console.time("cached call");
console.log(fastSquare(9));
console.timeEnd("cached call");

// Multiple arguments work too
const add = memoize((a, b) => a + b);
console.log(add(2, 3), add(2, 3), add.cache.size); // 5 5 1


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Memoizing a recursive function correctly
// ─────────────────────────────────────────────────────────────────────────────
/*  The recursive calls must go through the memoized version! */
const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
console.log("memoized recursive fib(80):", fib(80));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Bounded cache (LRU) to limit memory
// ─────────────────────────────────────────────────────────────────────────────
function memoizeLRU(fn, limit = 3) {
    const cache = new Map();
    return (arg) => {
        if (cache.has(arg)) {
            const val = cache.get(arg);
            cache.delete(arg);
            cache.set(arg, val);         // mark as recently used
            return val;
        }
        const val = fn(arg);
        cache.set(arg, val);
        if (cache.size > limit) cache.delete(cache.keys().next().value); // evict oldest
        return val;
    };
}
const cube = memoizeLRU((n) => n ** 3, 2);
cube(1); cube(2); cube(3);                // 1 evicted
console.log("LRU memo works:", cube(3));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Memoizing async functions (cache promises)
// ─────────────────────────────────────────────────────────────────────────────
function memoizeAsync(fn) {
    const cache = new Map();
    return (key) => {
        if (!cache.has(key)) {
            const promise = fn(key).catch((err) => {
                cache.delete(key);       // don't cache failures
                throw err;
            });
            cache.set(key, promise);     // concurrent calls share ONE request
        }
        return cache.get(key);
    };
}
let apiHits = 0;
const fetchUser = memoizeAsync(async (id) => {
    apiHits++;
    await new Promise((r) => setTimeout(r, 30));
    return { id, name: "User" + id };
});
Promise.all([fetchUser(1), fetchUser(1), fetchUser(1)]).then((users) => {
    console.log("3 calls, API hits:", apiHits, users[0]); // 1 hit
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Dynamic programming — tabulation (bottom-up)
// ─────────────────────────────────────────────────────────────────────────────
function fibTab(n) {
    if (n < 2) return n;
    let [prev, curr] = [0, 1];
    for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
    return curr;                         // O(n) time, O(1) space ✔
}
console.log("tabulated fib(50):", fibTab(50));

// Climbing stairs (1 or 2 steps) — classic DP
const climbStairs = memoize((n) => (n <= 2 ? n : climbStairs(n - 1) + climbStairs(n - 2)));
console.log("ways to climb 10 stairs:", climbStairs(10)); // 89


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Choosing the right data structure
// ─────────────────────────────────────────────────────────────────────────────
const bigList = Array.from({ length: 50000 }, (_, i) => i);
const lookups = Array.from({ length: 5000 }, (_, i) => i * 7);

console.time("Array.includes O(n·m)");
lookups.filter((x) => bigList.includes(x));
console.timeEnd("Array.includes O(n·m)");

console.time("Set.has O(n+m)");
const set = new Set(bigList);
lookups.filter((x) => set.has(x));
console.timeEnd("Set.has O(n+m)");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Loop micro-optimisations & avoiding repeated work
// ─────────────────────────────────────────────────────────────────────────────
const users = Array.from({ length: 10000 }, (_, i) => ({ id: i, active: i % 2 === 0 }));

// ✘ Recomputing inside the loop
console.time("find in loop O(n²)");
const orders = Array.from({ length: 2000 }, (_, i) => ({ userId: i }));
orders.map((o) => users.find((u) => u.id === o.userId));
console.timeEnd("find in loop O(n²)");

// ✔ Build an index once
console.time("index map O(n)");
const userById = new Map(users.map((u) => [u.id, u]));
orders.map((o) => userById.get(o.userId));
console.timeEnd("index map O(n)");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: DOM performance (browser reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  ✘ LAYOUT THRASHING — read/write/read/write forces reflow each time
 *     boxes.forEach(b => { b.style.width = b.offsetWidth + 10 + "px"; });
 *
 *  ✔ Batch: read all first, then write all
 *     const widths = boxes.map(b => b.offsetWidth);
 *     boxes.forEach((b, i) => b.style.width = widths[i] + 10 + "px");
 *
 *  ✔ Use DocumentFragment / one innerHTML for many inserts
 *  ✔ Animate transform/opacity (GPU) instead of top/left/width
 *  ✔ Event delegation instead of thousands of listeners
 *  ✔ Virtualise long lists (render only visible rows)
 *  ✔ <img loading="lazy">, <script defer>, code-splitting
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Memoization = caching results of pure functions.
 *  2. It relies on closures (the cache lives in the closure).
 *  3. Use Map for caches; JSON.stringify for multi-arg keys
 *     (careful with objects/functions as args).
 *  4. Bound the cache (LRU / TTL) to avoid memory growth.
 *  5. For async, cache the PROMISE to dedupe concurrent calls,
 *     and evict on failure.
 *  6. Memoization (top-down) vs tabulation (bottom-up) are
 *     the two Dynamic Programming approaches.
 *  7. Measure first (console.time / performance.now) —
 *     don't optimise blindly.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is memoization?
 *   →  Caching function results keyed by inputs so repeated
 *      calls return instantly.
 *
 *  Q2. Implement a memoize function.
 *   →  See Example 2 (closure + Map + key from args).
 *
 *  Q3. Memoization vs caching?
 *   →  Memoization is a specific kind of caching applied to
 *      function return values based on arguments.
 *
 *  Q4. When should you NOT memoize?
 *   →  Impure functions, cheap functions, or unbounded unique
 *      inputs (memory leak risk).
 *
 *  Q5. Time complexity of fib with and without memoization?
 *   →  Naive O(2ⁿ); memoized O(n).
 *
 *  Q6. What is layout thrashing?
 *   →  Interleaving DOM reads and writes causing repeated
 *      forced synchronous reflows.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
