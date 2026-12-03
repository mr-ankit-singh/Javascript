/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                              THE EVENT LOOP                               ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS THE EVENT LOOP?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • The mechanism that lets single-threaded JS perform
 *    non-blocking async operations.
 *  • It continuously checks: "Is the call stack empty?
 *    If yes, take the next task from the queues and run it."
 *
 *
 * THE BIG PICTURE  (JS Runtime = Engine + Web APIs + Queues + Event Loop)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * ┌───────────── JAVASCRIPT ENGINE (V8) ──────────────┐  ┌──── WEB APIs ────┐
 * │                                                   │  │ (browser / Node) │
 * │ ┌─────── HEAP ────────┐  ┌───── CALL STACK ─────┐ │  │                  │
 * │ │ objects, arrays,    │  │   (LIFO — one at     │ │  │ setTimeout       │
 * │ │ functions, closures │  │    a time)           │ │  │ setInterval      │
 * │ │                     │  │                      │ │  │ fetch / XHR      │
 * │ │ {name:"Ankit Singh"}│  │   ┌──────────────┐   │ │  │ DOM events       │
 * │ │ [1, 2, 3]           │  │   │ greet()      │   │ │  │ localStorage     │
 * │ │ ƒ greet()           │  │   ├──────────────┤   │ │  │ sessionStorage   │
 * │ │                     │  │   │ main()       │   │ │  │ WebSocket        │
 * │ │ (memory — managed   │  │   ├──────────────┤   │ │  │ Web Worker       │
 * │ │  by Garbage Coll.)  │  │   │ Global EC    │   │ │  │ geolocation      │
 * │ │                     │  │   └──────────────┘   │ │  │                  │
 * │ └─────────────────────┘  └──────────────────────┘ │  │ run OUTSIDE the  │
 * │                                                   │  │ JS thread        │
 * └───────────────────────────────────────────────────┘  └──────────────────┘
 *                                                             │ (1) async work
 *         ▲ (3) loop pushes callback                          │     finishes
 *         │     only when stack is EMPTY                      ▼ (2) queued
 * ┌──────── EVENT LOOP ────────┐    ┌────────────── QUEUES ───────────────┐
 * │ while (true) {             │    │ MICROTASK QUEUE   (HIGH priority)   │
 * │   if (stack is empty) {    │ ◄──│ • Promise.then / catch / finally    │
 * │     ① run ALL microtasks   │    │ • code after await                  │
 * │     ② render (browser)     │    │ • queueMicrotask, MutationObserver  │
 * │     ③ run ONE macrotask    │    ├─────────────────────────────────────┤
 * │   }                        │    │ MACROTASK QUEUE   (lower priority)  │
 * │ }                          │ ◄──│ • setTimeout, setInterval           │
 * │                            │    │ • DOM events (click, keypress)      │
 * │ keeps checking forever     │    │ • I/O, MessageChannel, setImmediate │
 * └────────────────────────────┘    └─────────────────────────────────────┘
 *
 *   FLOW:  (1) JS hands async work to Web APIs  →  (2) when finished, its
 *          callback goes to a queue  →  (3) the event loop moves it to the
 *          call stack ONLY when the stack is empty (microtasks first).
 *
 *
 * STEP-BY-STEP WALKTHROUGH
 * ─────────────────────────────────────────────────────────────────────────────
 *     console.log("A");
 *     setTimeout(() => console.log("D"), 0);           // cbT
 *     Promise.resolve().then(() => console.log("C"));  // cbP
 *     console.log("B");
 *
 * ┌───┬───────────────────┬────────────┬─────────┬─────────┬─────────┬─────┐
 * │ # │ What happens      │ Stack      │ Web API │ Micro Q │ Macro Q │ Out │
 * ├───┼───────────────────┼────────────┼─────────┼─────────┼─────────┼─────┤
 * │ 1 │ log("A")          │ log        │ —       │ —       │ —       │ A   │
 * │ 2 │ setTimeout(cbT)   │ setTimeout │ timer   │ —       │ —       │     │
 * │ 3 │ timer done (bg)   │ —          │ —       │ —       │ cbT     │     │
 * │ 4 │ .then(cbP)        │ then       │ —       │ cbP     │ cbT     │     │
 * │ 5 │ log("B")          │ log        │ —       │ cbP     │ cbT     │ B   │
 * │ 6 │ stack empty→micro │ cbP        │ —       │ —       │ cbT     │ C   │
 * │ 7 │ micro empty→macro │ cbT        │ —       │ —       │ —       │ D   │
 * └───┴───────────────────┴────────────┴─────────┴─────────┴─────────┴─────┘
 *     Output:  A  B  C  D
 *
 *
 * EVENT LOOP ALGORITHM (one "tick")
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Run all synchronous code until the call stack is empty.
 *   2. Run ALL microtasks (including new ones added meanwhile)
 *      until the microtask queue is empty.
 *   3. (Browser) Render / repaint if needed;
 *      requestAnimationFrame callbacks run before paint.
 *   4. Take ONE macrotask from the task queue and run it.
 *   5. Go back to step 2. Repeat forever.
 *
 *   PRIORITY:  Sync code  >  Microtasks  >  Macrotasks
 *
 *
 * NODE.JS EXTRAS
 * ─────────────────────────────────────────────────────────────────────────────
 *   process.nextTick()  → runs BEFORE promise microtasks
 *   setImmediate()      → "check" phase, after I/O
 *   Node phases: timers → pending → poll (I/O) → check → close
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Classic order question ★★★
// ─────────────────────────────────────────────────────────────────────────────
console.log("1. sync start");

setTimeout(() => console.log("6. setTimeout (macrotask)"), 0);

Promise.resolve().then(() => console.log("4. promise.then (microtask)"));

queueMicrotask(() => console.log("5. queueMicrotask (microtask)"));

if (typeof process !== "undefined") process.nextTick(() => console.log("3. process.nextTick (Node: before promises)"));

console.log("2. sync end");

/*
 *  Step-by-step:
 *   ┌──────────────────────────────────────────────────────┐
 *   │ Call stack  : logs 1, 2  (sync code)                 │
 *   │ nextTick q. : 3          (Node only)                 │
 *   │ Microtasks  : 4, 5       (FIFO)                      │
 *   │ Macrotasks  : 6                                      │
 *   └──────────────────────────────────────────────────────┘
 *   Output: 1 2 3 4 5 6
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Microtasks scheduled inside microtasks
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── Example 2 ──");
    setTimeout(() => console.log("E. timeout"), 0);
    Promise.resolve()
        .then(() => {
            console.log("B. micro 1");
            Promise.resolve().then(() => console.log("D. micro inside micro"));
        })
        .then(() => console.log("C. second .then"));
    console.log("A. sync");
    // Output: A, B, D, C, E
    //  → after B runs, D and the next .then (C) are queued; D was
    //    queued first. ALL microtasks drain before the timeout.
}, 50);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: setTimeout inside promise & vice-versa
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── Example 3 ──");
    setTimeout(() => {
        console.log("3. timeout 1");
        Promise.resolve().then(() => console.log("4. promise inside timeout 1"));
    }, 0);
    setTimeout(() => console.log("5. timeout 2"), 0);
    Promise.resolve().then(() => {
        console.log("2. promise 1");
        setTimeout(() => console.log("6. timeout inside promise"), 0);
    });
    console.log("1. sync");
    // Output: 1 2 3 4 5 6
    //  → microtasks run between EACH macrotask (4 before 5)
}, 100);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: async/await in the event loop
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── Example 4 ──");
    async function async1() {
        console.log("2. async1 start");
        await async2();
        console.log("6. async1 end (microtask)");
    }
    async function async2() {
        console.log("3. async2");
    }
    console.log("1. script start");
    setTimeout(() => console.log("8. setTimeout"), 0);
    async1();
    new Promise((resolve) => {
        console.log("4. promise executor");
        resolve();
    }).then(() => console.log("7. promise then"));
    console.log("5. script end");
    // Output: 1 2 3 4 5 6 7 8
}, 150);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Timers with different delays
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── Example 5 ──");
    setTimeout(() => console.log("C. 30ms"), 30);
    setTimeout(() => console.log("A. 0ms"), 0);
    setTimeout(() => console.log("B. 10ms"), 10);
    // Output: A B C — ordered by expiry time, then insertion
}, 200);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Blocking the event loop
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── Example 6 ──");
    const start = Date.now();
    setTimeout(() => console.log(`timeout(0) ran after ${Date.now() - start}ms (blocked!)`), 0);
    while (Date.now() - start < 100) {} // sync loop blocks everything
}, 300);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Microtask starvation ⚠
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  If microtasks keep adding microtasks forever, macrotasks
 *  (timers, clicks, rendering) NEVER get a chance → page freezes.
 *
 *   function loop() { Promise.resolve().then(loop); }  // ✘ freezes
 *   function loop() { setTimeout(loop, 0); }            // ✔ UI stays alive
 */
setTimeout(() => {
    console.log("\n── Example 7 ──");
    let n = 0;
    function limitedMicroLoop() {
        if (++n < 5) Promise.resolve().then(limitedMicroLoop);
        else console.log("microtask loop ran", n, "times before any timer");
    }
    setTimeout(() => console.log("timer finally runs"), 0);
    limitedMicroLoop();
}, 500);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Node — setImmediate vs setTimeout vs nextTick
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    console.log("\n── Example 8 (Node) ──");
    if (typeof setImmediate === "function") {
        setImmediate(() => console.log("3. setImmediate"));
        setTimeout(() => console.log("4. setTimeout 0"), 0);
        Promise.resolve().then(() => console.log("2. promise"));
        process.nextTick(() => console.log("1. nextTick"));
        // inside a timer callback: setImmediate runs before the next timer
    }
}, 600);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Order: synchronous → microtasks → (render) → 1 macrotask.
 *  2. Microtasks: promise callbacks, await continuations,
 *     queueMicrotask, MutationObserver.
 *  3. Macrotasks: setTimeout, setInterval, I/O, UI events,
 *     setImmediate, MessageChannel.
 *  4. The microtask queue is fully drained before the next
 *     macrotask — even newly added microtasks.
 *  5. Promise executors run synchronously.
 *  6. Code after `await` = microtask.
 *  7. Long sync code blocks rendering & all callbacks.
 *  8. Node: process.nextTick runs before promise microtasks.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is the event loop?
 *   →  A loop that moves callbacks from task queues to the
 *      call stack whenever the stack is empty.
 *
 *  Q2. Microtask vs macrotask?
 *   →  Microtasks (promises) have higher priority and all run
 *      before the next macrotask (timers, events).
 *
 *  Q3. Output?
 *        setTimeout(()=>log("A"),0);
 *        Promise.resolve().then(()=>log("B"));
 *        log("C");
 *   →  C B A
 *
 *  Q4. Why might setTimeout(fn, 0) run after 100ms?
 *   →  The call stack was busy (blocking code) or many
 *      microtasks/macrotasks were queued ahead.
 *
 *  Q5. What is microtask starvation?
 *   →  Endless microtasks preventing macrotasks & rendering.
 *
 *  Q6. process.nextTick vs setImmediate?
 *   →  nextTick runs right after the current operation, before
 *      promises; setImmediate runs in the check phase of the
 *      next loop iteration.
 *
 *  Q7. Is the event loop part of the JS engine (V8)?
 *   →  No, it's provided by the runtime (browser / libuv).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
