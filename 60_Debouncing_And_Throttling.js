/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          DEBOUNCING & THROTTLING                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * THE PROBLEM
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Some events fire VERY frequently:
 *      input (every keystroke), scroll, resize, mousemove
 *  • Running expensive work (API call, layout calc) on every
 *    event → wasted requests, laggy UI.
 *  • Solution: RATE-LIMIT the function → debounce or throttle.
 *
 *
 * DEBOUNCE
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Run the function only AFTER the events STOP for `delay` ms.
 *  • Every new event RESETS the timer.
 *  • "Wait until the user is done."
 *
 *    events :  x x x x x        x x x
 *    debounce:            ──►✔             ──►✔   (once per burst)
 *                       (delay)          (delay)
 *
 *  Use cases: search-as-you-type, auto-save, form validation,
 *             window resize end
 *
 *
 * THROTTLE
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Run the function at most ONCE every `limit` ms, no matter
 *    how many times the event fires.
 *  • "Run regularly while it's happening."
 *
 *    events  :  x x x x x x x x x x x x
 *    throttle:  ✔       ✔       ✔          (fixed rate)
 *               |─limit─|─limit─|
 *
 *  Use cases: scroll position, infinite scroll check, mousemove
 *             tracking, button spam prevention, game input
 *
 *
 * DEBOUNCE vs THROTTLE
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────┬──────────────────────┬──────────────────────┐
 *  │                │ Debounce             │ Throttle             │
 *  ├────────────────┼──────────────────────┼──────────────────────┤
 *  │ Runs           │ after activity stops │ at regular intervals │
 *  │ During burst   │ never (waits)        │ periodically         │
 *  │ Calls in burst │ 1                    │ burst / limit        │
 *  │ Best for       │ search input         │ scroll / resize      │
 *  └────────────────┴──────────────────────┴──────────────────────┘
 *
 *  Both are built on CLOSURES + setTimeout.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Basic debounce ★ (write this in interviews)
// ─────────────────────────────────────────────────────────────────────────────
function debounce(fn, delay = 300) {
    let timerId;                              // closure keeps the timer
    return function (...args) {
        clearTimeout(timerId);                // reset on every call
        timerId = setTimeout(() => fn.apply(this, args), delay);
    };
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Basic throttle ★ (timestamp version)
// ─────────────────────────────────────────────────────────────────────────────
function throttle(fn, limit = 300) {
    let lastCall = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= limit) {
            lastCall = now;
            fn.apply(this, args);
        }
    };
}

// Throttle — timer/flag version
function throttleFlag(fn, limit = 300) {
    let waiting = false;
    return function (...args) {
        if (waiting) return;
        fn.apply(this, args);
        waiting = true;
        setTimeout(() => (waiting = false), limit);
    };
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Simulate a user typing "javascript"
// ─────────────────────────────────────────────────────────────────────────────
const searchAPI = (q) => console.log(`🔍 API call for "${q}"`);
const debouncedSearch = debounce(searchAPI, 200);

const word = "javascript";
word.split("").forEach((_, i) => {
    setTimeout(() => {
        const typed = word.slice(0, i + 1);
        console.log(`⌨  typed: ${typed}`);
        debouncedSearch(typed);              // only the LAST call fires
    }, i * 50);                              // typing every 50ms
});
// Result: 10 keystrokes → ONLY 1 API call ("javascript")


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Simulate scroll events with throttle
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── throttle demo ──");
    const onScroll = (y) => console.log(`📜 handle scroll at y=${y}`);
    const throttledScroll = throttle(onScroll, 100);
    let y = 0;
    const id = setInterval(() => {
        y += 10;
        throttledScroll(y);                  // fires every 10ms...
        if (y >= 500) clearInterval(id);
    }, 10);
    // ...but the handler runs only ~every 100ms
}, 900);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Advanced debounce — leading / trailing / cancel / flush
// ─────────────────────────────────────────────────────────────────────────────
function debounceAdvanced(fn, delay, { leading = false, trailing = true } = {}) {
    let timer = null, lastArgs, lastThis;
    function invoke() {
        fn.apply(lastThis, lastArgs);
        lastArgs = lastThis = null;
    }
    function debounced(...args) {
        lastArgs = args;
        lastThis = this;
        const callNow = leading && !timer;
        clearTimeout(timer);
        timer = setTimeout(() => {
            timer = null;
            if (trailing && lastArgs) invoke();
        }, delay);
        if (callNow) invoke();
    }
    debounced.cancel = () => { clearTimeout(timer); timer = lastArgs = null; };
    debounced.flush = () => { if (timer) { clearTimeout(timer); timer = null; invoke(); } };
    return debounced;
}

setTimeout(() => {
    console.log("\n── leading debounce (e.g. prevent double-submit) ──");
    const submit = debounceAdvanced(() => console.log("💳 Payment submitted"), 300, { leading: true, trailing: false });
    submit(); submit(); submit();            // only first click counts
}, 1700);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Throttle with trailing call (don't lose last event)
// ─────────────────────────────────────────────────────────────────────────────
function throttleTrailing(fn, limit) {
    let last = 0, timer = null, latestArgs, latestThis;
    return function (...args) {
        latestArgs = args;                    // always remember the NEWEST call
        latestThis = this;
        const remaining = limit - (Date.now() - last);
        if (remaining <= 0) {
            clearTimeout(timer);
            timer = null;
            last = Date.now();
            fn.apply(latestThis, latestArgs);
        } else if (!timer) {
            timer = setTimeout(() => {
                last = Date.now();
                timer = null;
                fn.apply(latestThis, latestArgs); // trailing call uses latest args ✔
            }, remaining);
        }
    };
}
setTimeout(() => {
    console.log("\n── throttle with trailing ──");
    const t = throttleTrailing((v) => console.log("value:", v), 100);
    [1, 2, 3, 4, 5].forEach((v, i) => setTimeout(() => t(v), i * 20));
}, 2100);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Real browser usage (reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   // Search box
 *   searchInput.addEventListener("input", debounce(async (e) => {
 *       const q = encodeURIComponent(e.target.value);
 *       const res = await fetch(`/api/search?q=${q}`);
 *       renderResults(await res.json());
 *   }, 400));
 *
 *   // Scroll-to-top button
 *   window.addEventListener("scroll", throttle(() => {
 *       topBtn.hidden = window.scrollY < 300;
 *   }, 200), { passive: true });
 *
 *   // Resize end
 *   window.addEventListener("resize", debounce(recalculateLayout, 250));
 *
 *   ⚠ Create the debounced function ONCE (outside the handler),
 *     otherwise every event gets a fresh timer and nothing is
 *     debounced!
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Debounce = wait for silence; throttle = fixed rate.
 *  2. Both rely on closures to remember timer/state.
 *  3. Use fn.apply(this, args) to preserve `this` & arguments.
 *  4. Create the wrapped function once, reuse it.
 *  5. Leading-edge debounce is great for preventing
 *     double clicks/submits.
 *  6. For animations, requestAnimationFrame-based throttling
 *     is even smoother.
 *  7. Libraries: lodash.debounce / lodash.throttle.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is debouncing?
 *   →  Delaying a function until a pause in events of `delay`
 *      ms; each new event resets the timer.
 *
 *  Q2. What is throttling?
 *   →  Ensuring a function runs at most once per `limit` ms
 *      regardless of how often it's triggered.
 *
 *  Q3. When to use which?
 *   →  Debounce: search input, autosave, resize end.
 *      Throttle: scroll, mousemove, infinite scroll checks.
 *
 *  Q4. Implement debounce.
 *   →  See Example 1 (clearTimeout + setTimeout in closure).
 *
 *  Q5. Implement throttle.
 *   →  See Example 2 (timestamp) or throttleFlag (timer flag).
 *
 *  Q6. Why use apply(this, args) inside?
 *   →  To keep the original `this` (e.g. element in event
 *      handler) and pass all arguments through.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
