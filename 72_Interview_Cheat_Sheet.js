/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                     JAVASCRIPT INTERVIEW CHEAT SHEET                      ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  One-page revision of the WHOLE course. Read this the night
 *  before an interview. File numbers point to the deep dives.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  1. BASICS                                       (01–09)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • JS: single-threaded, dynamically typed, JIT-compiled,
 *    prototype-based, multi-paradigm.
 *  • Engine (V8) runs code; runtime (browser/Node) adds APIs.
 *  • var = function scope, hoisted as undefined, re-declarable.
 *    let/const = block scope, TDZ. const = no re-assign (can
 *    still mutate objects).
 *  • 8 types: number, string, boolean, undefined, null,
 *    bigint, symbol + object.
 *  • typeof null === "object" (bug). Arrays → Array.isArray().
 *  • Falsy: false 0 -0 0n "" null undefined NaN.
 *  • == coerces, === doesn't. Object.is(NaN, NaN) → true.
 *  • ?? only for null/undefined; || for any falsy.
 *  • ?. stops at null/undefined and returns undefined.
 *  • Function declaration hoisted; expressions/arrows aren't.
 *  • Arrow fn: no this, arguments, prototype, can't `new`.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  2. STRINGS / ARRAYS / OBJECTS                   (10–16)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Strings are immutable. slice(neg ok) vs substring.
 *  • Mutating array methods: push pop shift unshift splice
 *    sort reverse fill. Immutable: toSorted toReversed
 *    toSpliced with (ES2023).
 *  • sort() default = string order → use (a, b) => a - b.
 *  • map → same length; filter → subset; reduce → one value;
 *    forEach → undefined (can't break).
 *  • Spread / Object.assign = SHALLOW copy.
 *    structuredClone = deep copy (no functions).
 *  • JSON deep copy loses functions, undefined, Dates, Maps.
 *  • freeze (nothing) > seal (modify only) >
 *    preventExtensions (no add). All shallow.
 *  • Destructuring defaults apply only for undefined.
 *  • Rest collects (left side); spread expands (right side).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  3. HOW JS WORKS                                 (17–20)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Execution Context: creation phase (memory/hoisting) →
 *    execution phase. Global EC once, Function EC per call.
 *  • Call stack: LIFO; infinite recursion → RangeError.
 *  • Hoisting: declarations allocated before execution.
 *  • TDZ: let/const/class inaccessible before declaration.
 *  • Lexical scope: decided by where code is WRITTEN.
 *  • Scope chain: local → parent → global → ReferenceError.
 *  • Closure: function + its lexical environment; remembers
 *    outer variables after outer function returns.
 *    Uses: privacy, factories, memoize, once, debounce.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  4. this / call / apply / bind                   (21–22)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Priority: new > bind/call/apply > obj.method() > default
 *    (globalThis or undefined in strict). Arrow = lexical.
 *  • call(obj, a, b)  apply(obj, [a, b])  bind(obj, a) → fn.
 *  • Detached method / callback → loses this → bind or arrow.
 *  • Bound functions can't be re-bound (except by new).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  5. FUNCTIONAL                                   (23–25)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • HOF: takes or returns a function. Callback: passed fn.
 *  • Currying: f(a,b,c) → f(a)(b)(c). Generic curry uses
 *    fn.length.
 *  • Pure fn: same input → same output, no side effects.
 *  • compose = right→left (reduceRight); pipe = left→right.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  6. OOP                                          (27–31)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • 4 pillars: Encapsulation, Abstraction, Inheritance,
 *    Polymorphism.
 *  • new: create {}, link prototype, bind this, return obj.
 *  • obj.__proto__ === Ctor.prototype. Chain ends at null.
 *  • class = sugar over prototypes; strict; TDZ; must use new.
 *  • super() before this in child constructor.
 *  • #private fields; static members on class.
 *  • Object.create(proto) for direct prototype linking.
 *  • Prefer composition over deep inheritance.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  7. BUILT-INS                                    (32–40)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Map: any key type, ordered, .size. WeakMap: object keys,
 *    GC-able, not iterable.
 *  • Set: unique values, O(1) has. [...new Set(arr)] dedupes.
 *  • Symbol: unique keys; hidden from keys/JSON/for...in.
 *  • Iterable = [Symbol.iterator]; iterator = next().
 *  • Generator function*: pause with yield, lazy sequences.
 *  • JSON.parse can throw → try/catch. stringify(o, replacer,
 *    space); parse(s, reviver).
 *  • Errors: TypeError, ReferenceError, SyntaxError,
 *    RangeError... custom: class X extends Error.
 *  • try/catch doesn't catch async callback errors.
 *  • ESM (import/export, static, async, tree-shaking) vs
 *    CommonJS (require, dynamic, sync).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  8. ASYNC                                        (41–47)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Promise states: pending → fulfilled / rejected (once).
 *  • Promise executor runs synchronously; then is a microtask.
 *  • all (fail-fast), allSettled (never rejects), race (first
 *    settled), any (first fulfilled / AggregateError).
 *  • async fn always returns a promise; await pauses only
 *    that function.
 *  • Parallel: await Promise.all([...]); forEach ignores await.
 *  • EVENT LOOP: sync → ALL microtasks (promises, await,
 *    queueMicrotask) → render → ONE macrotask (setTimeout,
 *    I/O, events) → repeat.
 *  • setTimeout(fn, 0) still waits for stack + microtasks.
 *  • fetch rejects only on network error → check res.ok.
 *  • AbortController cancels fetch.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  9. DOM & BROWSER                                (49–57)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • querySelectorAll → static NodeList; getElementsBy* →
 *    live HTMLCollection.
 *  • textContent (safe, fast) vs innerHTML (parses, XSS risk)
 *    vs innerText (visible text, layout).
 *  • addEventListener supports multiple handlers & options
 *    {once, capture, passive, signal}.
 *  • e.target (origin) vs e.currentTarget (listener owner).
 *  • Propagation: capture ↓ → target → bubble ↑.
 *  • stopPropagation (travel) ≠ preventDefault (default action).
 *  • Event delegation: one parent listener + e.target.closest.
 *  • DOMContentLoaded (HTML parsed) vs load (all resources).
 *  • localStorage (forever), sessionStorage (tab), cookies
 *    (4KB, sent to server, HttpOnly safest for auth).
 *  • pushState + popstate = SPA routing.
 *  • IntersectionObserver (lazy load / infinite scroll),
 *    requestAnimationFrame (animations), Web Workers (CPU).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  10. ADVANCED                                    (60–66)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Debounce: run after events stop (search box).
 *    Throttle: run at most once per interval (scroll).
 *  • Polyfill = add missing API; transpiler = convert syntax.
 *  • Memoization = cache pure function results (closure+Map).
 *  • GC = mark-and-sweep by reachability. Leaks: globals,
 *    timers, listeners, closures, detached DOM, caches.
 *  • Proxy intercepts operations (get/set/has/delete/apply);
 *    Reflect performs the default behaviour.
 *  • Patterns: Module, Singleton, Factory, Observer, Pub/Sub,
 *    Strategy, Decorator, Middleware.
 *  • Rendering: DOM+CSSOM → render tree → layout → paint →
 *    composite. Reflow is expensive; animate transform/opacity.
 *  • Virtual DOM: diff new vs old JS tree, patch minimal changes.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  11. EXTRA TOPICS                         (15, 37, 48, 58, 59, 67–71)
 * ═════════════════════════════════════════════════════════════════════════════
 *  • Intl: NumberFormat (₹2,50,000), DateTimeFormat, RelativeTimeFormat
 *    ("3 days ago"), PluralRules, Collator (natural sort), Segmenter.
 *  • ArrayBuffer = raw bytes; Typed Arrays / DataView are views on it.
 *    Blob / File for files; URL.createObjectURL for previews.
 *  • Real-time: polling < SSE (server→client, auto-reconnect) <
 *    WebSocket (two-way, persistent).
 *  • Web Components: customElements.define("my-el", class), Shadow DOM
 *    scopes CSS, <slot> for content, lifecycle callbacks.
 *  • Service Worker = network proxy → offline caching; PWA = HTTPS +
 *    manifest + service worker.
 *  • Security: XSS (textContent, sanitize, CSP), CSRF (SameSite + token),
 *    prototype pollution (block __proto__), never eval user input.
 *  • Tooling: npm, package.json, SemVer (^), Vite, Babel, ESLint,
 *    Prettier, TypeScript, node:test / Vitest.
 *  • DSA: Stack, Queue, Linked List, Hash table, BST, Heap, Graph
 *    (BFS/DFS), Trie, binary search, merge/quick sort.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 TOP 30 MOST-ASKED QUESTIONS (say these confidently)
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. var vs let vs const
 *   2. == vs ===
 *   3. null vs undefined
 *   4. Hoisting & TDZ
 *   5. Closures (with a real example)
 *   6. this in different contexts
 *   7. call vs apply vs bind (+ polyfill)
 *   8. Arrow vs regular functions
 *   9. Prototype & prototype chain
 *  10. Classes vs constructor functions
 *  11. Shallow vs deep copy
 *  12. map vs forEach vs filter vs reduce (+ polyfills)
 *  13. Event loop, microtask vs macrotask
 *  14. Promise vs async/await; Promise.all vs allSettled
 *  15. Callback hell & how to avoid it
 *  16. Debounce vs throttle (+ implement)
 *  17. Event bubbling, capturing & delegation
 *  18. localStorage vs sessionStorage vs cookies
 *  19. Currying (sum(1)(2)(3))
 *  20. Spread vs rest
 *  21. Map vs Object, Set vs Array
 *  22. Pure functions & immutability
 *  23. Higher-order functions
 *  24. Memoization
 *  25. Garbage collection & memory leaks
 *  26. ES modules vs CommonJS
 *  27. Truthy/falsy & type coercion puzzles
 *  28. Generators & iterators
 *  29. Error handling (sync vs async)
 *  30. Critical rendering path / reflow vs repaint
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🧠 "MUST-CODE" LIST (practice until you can write them
 *      from memory in under 5 minutes each)
 * ─────────────────────────────────────────────────────────────────────────────
 *   □ debounce / throttle             (60)
 *   □ Array map / filter / reduce     (61)
 *   □ call / apply / bind             (22, 61)
 *   □ Promise.all / allSettled / race (44, 61)
 *   □ curry / infinite sum            (24)
 *   □ memoize                         (62)
 *   □ deep clone / deep equal         (70)
 *   □ flatten array / object          (70)
 *   □ EventEmitter (on/off/once/emit) (65)
 *   □ once()                          (20)
 *   □ LRU cache                       (32)
 *   □ compose / pipe                  (25)
 *   □ new operator / instanceof       (28, 29)
 *   □ Concurrency limiter             (70)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🚀 WHAT TO LEARN NEXT (after mastering this course)
 * ─────────────────────────────────────────────────────────────────────────────
 *   • TypeScript
 *   • React (or Vue/Angular) + state management
 *   • Node.js + Express + databases
 *   • Testing (Jest / Vitest, Testing Library, Playwright)
 *   • Build tools (Vite, npm scripts), Git
 *   • Web security (XSS, CSRF, CORS, CSP) & performance
 *   • DSA in JavaScript (LeetCode practice)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *   🎉 CONGRATULATIONS — YOU HAVE COMPLETED THE COURSE!
 * ═════════════════════════════════════════════════════════════════════════════
 */

console.log("✅ Course complete! Revise this cheat sheet before interviews 🚀");
