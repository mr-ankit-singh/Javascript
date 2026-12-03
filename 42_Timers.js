/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                     TIMERS: setTimeout & setInterval                      ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT ARE TIMERS?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Functions provided by the RUNTIME (browser window / Node)
 *    — not by the JS language itself.
 *  • Schedule code to run LATER.
 *
 *  ┌───────────────────────────┬──────────────────────────────┐
 *  │ setTimeout(fn, ms, ...a)  │ run fn ONCE after ms         │
 *  │ clearTimeout(id)          │ cancel a pending timeout     │
 *  │ setInterval(fn, ms, ...a) │ run fn REPEATEDLY every ms   │
 *  │ clearInterval(id)         │ stop an interval             │
 *  │ requestAnimationFrame(fn) │ before next repaint (browser)│
 *  │ setImmediate(fn)          │ Node only: after I/O phase   │
 *  │ queueMicrotask(fn)        │ run as a microtask           │
 *  └───────────────────────────┴──────────────────────────────┘
 *
 *
 * KEY FACTS
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Delay is the MINIMUM time, not guaranteed exact time.
 *    The callback runs when the call stack is free.
 *  • Return a timer ID (number in browser, Timeout object in
 *    Node) used to cancel it.
 *  • Nested timers (≥5 levels) are clamped to ≥ 4ms in
 *    browsers. Inactive tabs are throttled (≥ 1s).
 *
 *
 * setInterval vs RECURSIVE setTimeout
 * ─────────────────────────────────────────────────────────────────────────────
 *   setInterval(fn, 100)
 *     |fn──|      |fn──|      |fn────────|  |fn──|
 *     0    100    200   ... fixed start times (can overlap
 *                           if fn is slow / drift)
 *
 *   recursive setTimeout
 *     |fn──|--100--|fn──|--100--|fn────────|--100--|
 *     guaranteed gap AFTER each run finishes ✔
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: setTimeout basics
// ─────────────────────────────────────────────────────────────────────────────
console.log("Start");
setTimeout(() => console.log("⏰ Runs after 100ms"), 100);

function greet(name, emoji) {
    console.log(`Hello ${name} ${emoji}`);
}
setTimeout(greet, 150, "Ankit Singh", "👋");     // extra args passed to callback
// setTimeout(greet("Ankit Singh"), 150);  // ✘ calls now! pass a reference
console.log("End");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: clearTimeout — cancel before it runs
// ─────────────────────────────────────────────────────────────────────────────
const timerId = setTimeout(() => console.log("You will NOT see this"), 200);
clearTimeout(timerId);
console.log("Timeout cancelled ✔");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: setInterval + clearInterval
// ─────────────────────────────────────────────────────────────────────────────
let count = 0;
const intervalId = setInterval(() => {
    count++;
    console.log(`🔁 Tick ${count}`);
    if (count === 3) {
        clearInterval(intervalId);
        console.log("Interval stopped ✔");
    }
}, 100);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Countdown timer
// ─────────────────────────────────────────────────────────────────────────────
function countdown(seconds, onDone) {
    let remaining = seconds;
    const id = setInterval(() => {
        console.log(`⏳ ${remaining}...`);
        remaining--;
        if (remaining < 0) {
            clearInterval(id);
            onDone();
        }
    }, 120);
}
setTimeout(() => countdown(3, () => console.log("🚀 Liftoff!")), 500);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Recursive setTimeout (better than setInterval)
// ─────────────────────────────────────────────────────────────────────────────
let polls = 0;
function poll() {
    polls++;
    console.log(`📡 Polling server... (${polls})`);
    if (polls < 3) setTimeout(poll, 100);   // schedule next only after this finishes
}
setTimeout(poll, 1200);

// Exponential backoff
function retryWithBackoff(attempt = 1) {
    const delay = 2 ** attempt * 25;
    console.log(`Retry #${attempt} in ${delay}ms`);
    if (attempt < 3) setTimeout(() => retryWithBackoff(attempt + 1), delay);
}
setTimeout(retryWithBackoff, 1700);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Delay is minimum, not exact
// ─────────────────────────────────────────────────────────────────────────────
const t0 = Date.now();
setTimeout(() => console.log(`Asked 50ms, actually waited ${Date.now() - t0}ms`), 50);
const end = Date.now() + 150;
while (Date.now() < end) {}                // block the stack for 150ms


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Promise-based sleep / delay helper
// ─────────────────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async () => {
    await sleep(2200);
    console.log("😴 Woke up after sleep(2200)");
})();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Timeout for a slow promise
// ─────────────────────────────────────────────────────────────────────────────
function withTimeout(promise, ms) {
    let id;
    const timeout = new Promise((_, reject) => {
        id = setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(id));
}
withTimeout(sleep(500), 100).catch((e) => console.log("⛔", e.message));
withTimeout(sleep(50).then(() => "fast ✔"), 300).then((v) => console.log("Result:", v));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: `this` inside timers
// ─────────────────────────────────────────────────────────────────────────────
const stopwatch = {
    seconds: 0,
    start() {
        // arrow keeps `this` = stopwatch
        const id = setInterval(() => {
            this.seconds++;
            if (this.seconds === 2) {
                clearInterval(id);
                console.log("Stopwatch seconds:", this.seconds);
            }
        }, 50);
    },
};
setTimeout(() => stopwatch.start(), 2400);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Digital clock (browser) — for reference
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   const clock = document.getElementById("clock");
 *   setInterval(() => {
 *       clock.textContent = new Date().toLocaleTimeString();
 *   }, 1000);
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Timers are Web/Node APIs, not part of ECMAScript.
 *  2. Pass a function REFERENCE, not a function call.
 *  3. Delay = minimum wait; actual time depends on the stack.
 *  4. Always clear intervals you no longer need (leaks!).
 *  5. Prefer recursive setTimeout for polling / variable
 *     delays.
 *  6. Use requestAnimationFrame for animations (smoother).
 *  7. Timer callbacks are MACROTASKS (run after microtasks).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. setTimeout vs setInterval?
 *   →  setTimeout runs once after a delay; setInterval
 *      repeats every interval until cleared.
 *
 *  Q2. Does setTimeout(fn, 0) run immediately?
 *   →  No. It's queued and runs after the current stack and
 *      all microtasks finish.
 *
 *  Q3. Why is recursive setTimeout preferred over setInterval?
 *   →  Guarantees a gap between executions, avoids overlap
 *      and allows dynamic delays.
 *
 *  Q4. How to cancel a timer?
 *   →  Save the returned id and call clearTimeout/clearInterval.
 *
 *  Q5. Implement sleep(ms).
 *   →  const sleep = ms => new Promise(r => setTimeout(r, ms));
 *
 *  Q6. Is the delay exact?
 *   →  No — it's the minimum; blocked stack, clamping, and tab
 *      throttling can delay it.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
