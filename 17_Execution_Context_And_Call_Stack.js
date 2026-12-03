/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                      EXECUTION CONTEXT & CALL STACK                       ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS AN EXECUTION CONTEXT (EC)?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • "Everything in JavaScript happens inside an Execution
 *     Context."
 *  • It is an environment (a box) in which JS code is
 *    evaluated and executed.
 *  • It holds: variables, functions, scope chain and `this`.
 *
 *
 * TYPES OF EXECUTION CONTEXT
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Global Execution Context (GEC)
 *        → created once when the script starts
 *        → creates the global object (window / global) & `this`
 *
 *   2. Function Execution Context (FEC)
 *        → created EVERY time a function is CALLED
 *
 *   3. Eval Execution Context  (code inside eval — avoid)
 *
 *
 * STRUCTURE OF AN EXECUTION CONTEXT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   ┌──────────────────────────┬──────────────────────────┐
 *   │   MEMORY COMPONENT       │   CODE COMPONENT         │
 *   │  (Variable Environment)  │  (Thread of Execution)   │
 *   ├──────────────────────────┼──────────────────────────┤
 *   │  n      : undefined      │                          │
 *   │  square : ƒ {...}        │  executes code line by   │
 *   │  result : undefined      │  line, one at a time     │
 *   └──────────────────────────┴──────────────────────────┘
 *
 *
 * TWO PHASES OF EVERY EXECUTION CONTEXT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   PHASE 1 ─ CREATION (Memory Allocation) Phase
 *     • var variables      → stored as  undefined
 *     • let / const        → stored but UNINITIALIZED (TDZ)
 *     • function declar.   → stored COMPLETELY (whole code)
 *     • `this` is set, scope chain is created
 *
 *   PHASE 2 ─ EXECUTION Phase
 *     • code runs line by line
 *     • values are assigned to variables
 *     • when a function is called → NEW FEC is created
 *
 *
 * CALL STACK
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A stack (LIFO — Last In, First Out) that keeps track of
 *    execution contexts.
 *  • Also called: Execution Context Stack, Program Stack,
 *    Control Stack, Runtime Stack, Machine Stack.
 *
 *      function one() { two(); }
 *      function two() { three(); }
 *      function three() { console.log("hi"); }
 *      one();
 *
 *      step1      step2      step3      step4       ...  end
 *    ┌───────┐  ┌───────┐  ┌───────┐  ┌───────┐
 *    │       │  │       │  │       │  │ three │
 *    │       │  │       │  │  two  │  │  two  │
 *    │       │  │  one  │  │  one  │  │  one  │
 *    │  GEC  │  │  GEC  │  │  GEC  │  │  GEC  │       (empty)
 *    └───────┘  └───────┘  └───────┘  └───────┘
 *     then three pops → two pops → one pops → GEC pops
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Walkthrough of execution context
// ─────────────────────────────────────────────────────────────────────────────
var n = 2;
function square(num) {
    var ans = num * num;
    return ans;
}
var square2 = square(n);
var square4 = square(4);
console.log(square2, square4); // 4 16

/*
 *  ── GLOBAL EC: CREATION PHASE ────────────────────────────
 *     n        : undefined
 *     square   : ƒ square(num) {...}
 *     square2  : undefined
 *     square4  : undefined
 *
 *  ── GLOBAL EC: EXECUTION PHASE ───────────────────────────
 *     n = 2
 *     square(n) called → NEW FEC pushed to call stack
 *
 *        ── square FEC: CREATION ──      ── EXECUTION ──
 *           num : undefined                num = 2
 *           ans : undefined                ans = 4
 *                                          return 4 → FEC destroyed
 *     square2 = 4
 *     square(4) → another FEC → returns 16 → destroyed
 *     square4 = 16
 *     console.log → prints 4 16
 *  ─────────────────────────────────────────────────────────
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Proof of creation phase (hoisting)
// ─────────────────────────────────────────────────────────────────────────────
console.log(hoistedVar);           // undefined (memory allocated)
console.log(hoistedFn());          // "I am hoisted" (full function stored)
var hoistedVar = "value";
function hoistedFn() {
    return "I am hoisted";
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Call stack in action
// ─────────────────────────────────────────────────────────────────────────────
function first() {
    console.log("first start");
    second();
    console.log("first end");
}
function second() {
    console.log("second start");
    third();
    console.log("second end");
}
function third() {
    console.log("third (top of stack)");
    console.trace("Stack trace →"); // shows current call stack
}
first();
/*
 *  Output order:
 *   first start → second start → third → second end → first end
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Stack Overflow
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  The call stack has a limited size. Infinite recursion keeps
 *  pushing FECs until → RangeError: Maximum call stack size exceeded
 */
function infinite() {
    return infinite();
}
try {
    infinite();
} catch (err) {
    console.log(err.name + ":", err.message);
}

// Measure stack depth (approximate)
let depth = 0;
function measure() { depth++; measure(); }
try { measure(); } catch { console.log("Approx max stack depth:", depth); }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Each call gets its own variables
// ─────────────────────────────────────────────────────────────────────────────
function makeLocal(value) {
    let local = value * 10;     // new `local` for each call
    return local;
}
console.log(makeLocal(1), makeLocal(2)); // 10 20


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: The global object & `this` in GEC
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Browser (non-module script) → this === window
 *   Node.js (CommonJS module)    → this === module.exports ({})
 *   globalThis                   → universal global object
 */
console.log(typeof globalThis);  // object
console.log(this);               // {} in Node CommonJS


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JS is synchronous & single-threaded → one call stack.
 *  2. Every EC has 2 phases: Creation (memory) & Execution.
 *  3. GEC is created once; FEC is created on every call.
 *  4. Hoisting is a side effect of the creation phase.
 *  5. When a function returns, its EC is popped & destroyed
 *     (unless a closure keeps its variables alive — file 20).
 *  6. Infinite recursion → stack overflow (RangeError).
 *  7. Modern spec terms: Lexical Environment + Variable
 *     Environment + this binding.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is an execution context?
 *   →  An environment where JS code is evaluated; contains
 *      memory (variables/functions), scope chain and `this`.
 *
 *  Q2. What are the phases of execution context?
 *   →  Creation phase (memory allocated, hoisting) and
 *      Execution phase (code runs, values assigned).
 *
 *  Q3. What is the call stack?
 *   →  A LIFO stack that tracks execution contexts; the
 *      currently running function is at the top.
 *
 *  Q4. What happens when a function is invoked?
 *   →  A new FEC is created, pushed onto the stack, goes
 *      through creation & execution, then popped on return.
 *
 *  Q5. What is stack overflow?
 *   →  When the call stack exceeds its limit, usually due to
 *      recursion without a base case.
 *
 *  Q6. How many global execution contexts exist?
 *   →  One per program (per realm/script environment).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
