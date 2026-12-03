/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                             FUNCTION CURRYING                             ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS CURRYING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Currying transforms a function with MULTIPLE arguments
 *    into a SEQUENCE of functions, each taking ONE argument.
 *
 *        f(a, b, c)    ──►    f(a)(b)(c)
 *
 *  • Named after mathematician Haskell Curry.
 *  • Works because of CLOSURES — each inner function remembers
 *    the arguments given before.
 *
 *
 *     sum(1)(2)(3)
 *       │
 *       └─► returns fn(b) ── remembers a=1
 *                 │
 *                 └─► returns fn(c) ── remembers a=1, b=2
 *                           │
 *                           └─► returns 1 + 2 + 3 = 6
 *
 *
 * CURRYING vs PARTIAL APPLICATION
 * ─────────────────────────────────────────────────────────────────────────────
 *   Currying            → always one argument at a time
 *                         f(a)(b)(c)
 *   Partial application → fix SOME arguments, rest later
 *                         f.bind(null, a)  → g(b, c)
 *
 *
 * WHY USE CURRYING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Reusability → create specialised functions
 *  ✔ Avoid passing the same argument again & again
 *  ✔ Function composition (functional programming)
 *  ✔ Cleaner configuration-style APIs
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Normal function vs curried function
// ─────────────────────────────────────────────────────────────────────────────
function sumNormal(a, b, c) {
    return a + b + c;
}
console.log(sumNormal(1, 2, 3)); // 6

function sumCurried(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        };
    };
}
console.log(sumCurried(1)(2)(3)); // 6

// Arrow version (one-liner)
const sumArrow = (a) => (b) => (c) => a + b + c;
console.log(sumArrow(1)(2)(3));   // 6


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Reusable specialised functions
// ─────────────────────────────────────────────────────────────────────────────
const multiply = (a) => (b) => a * b;
const double = multiply(2);
const triple = multiply(3);
console.log(double(7), triple(7)); // 14 21

const greet = (greeting) => (name) => `${greeting}, ${name}!`;
const sayNamaste = greet("Namaste");
const sayHello = greet("Hello");
console.log(sayNamaste("Ankit Singh"), sayHello("Khushi"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Real-world — logger
// ─────────────────────────────────────────────────────────────────────────────
const log = (level) => (module) => (message) =>
    `[${level}] [${module}] ${message}`;

const errorLog = log("ERROR");
const authError = errorLog("AUTH");
console.log(authError("Invalid password"));
console.log(authError("Token expired"));
console.log(log("INFO")("DB")("Connected"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Real-world — discount & tax calculators
// ─────────────────────────────────────────────────────────────────────────────
const applyDiscount = (discount) => (price) => price - price * discount;
const tenOff = applyDiscount(0.1);
const prices = [100, 250, 400];
console.log(prices.map(tenOff)); // [90, 225, 360]

const addTax = (rate) => (amount) => +(amount * (1 + rate)).toFixed(2);
console.log(prices.map(tenOff).map(addTax(0.18))); // [106.2, 265.5, 424.8]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Currying with bind (partial application)
// ─────────────────────────────────────────────────────────────────────────────
function volume(l, w, h) {
    return l * w * h;
}
const baseArea10 = volume.bind(null, 10);      // l fixed
const base10x5 = volume.bind(null, 10, 5);     // l, w fixed
console.log(baseArea10(2, 3), base10x5(4));    // 60 200


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Generic curry() utility ★ (interview favourite)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  Converts any function into a curried one.
 *  Supports f(a)(b)(c), f(a, b)(c), f(a)(b, c), f(a, b, c)
 *  Uses fn.length → number of expected parameters.
 */
function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return (...next) => curried.apply(this, [...args, ...next]);
    };
}
const curriedVolume = curry(volume);
console.log(curriedVolume(2)(3)(4));  // 24
console.log(curriedVolume(2, 3)(4));  // 24
console.log(curriedVolume(2)(3, 4));  // 24
console.log(curriedVolume(2, 3, 4));  // 24


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Infinite currying — sum(1)(2)(3)...()
// ─────────────────────────────────────────────────────────────────────────────
/*  Keep collecting until called with no argument. */
function infiniteSum(a) {
    return function (b) {
        if (b === undefined) return a;
        return infiniteSum(a + b);
    };
}
console.log(infiniteSum(1)(2)(3)(4)()); // 10

// Variant: works with multiple args per call
const add = (...a) => {
    const total = a.reduce((x, y) => x + y, 0);
    const next = (...b) => (b.length ? add(total, ...b) : total);
    return next;
};
console.log(add(1, 2)(3)(4, 5)()); // 15


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Currying with valueOf/toString trick
// ─────────────────────────────────────────────────────────────────────────────
/*  sum(1)(2)(3) == 6 without the final () */
function magicSum(a) {
    const fn = (b) => magicSum(a + b);
    fn.valueOf = () => a;
    return fn;
}
console.log(+magicSum(1)(2)(3)); // 6
console.log(magicSum(5)(5) == 10); // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Curried event/filter helpers
// ─────────────────────────────────────────────────────────────────────────────
const users = [
    { name: "A", role: "admin", active: true },
    { name: "B", role: "user", active: false },
    { name: "C", role: "admin", active: false },
];
const hasProp = (key) => (value) => (obj) => obj[key] === value;
const isAdmin = hasProp("role")("admin");
const isActive = hasProp("active")(true);
console.log(users.filter(isAdmin).map((u) => u.name));  // [A, C]
console.log(users.filter(isActive).map((u) => u.name)); // [A]


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Currying = f(a, b, c) → f(a)(b)(c).
 *  2. It relies on closures to remember earlier arguments.
 *  3. fn.length gives expected arg count (ignores default &
 *     rest params) — used in generic curry().
 *  4. Currying ≠ partial application (but related).
 *  5. Curried functions are great with map/filter & compose.
 *  6. Infinite currying needs a terminating call () or a
 *     valueOf/toString trick.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is currying?
 *   →  Transforming a multi-arg function into nested unary
 *      functions: f(a,b,c) → f(a)(b)(c).
 *
 *  Q2. Implement sum(1)(2)(3)() for any number of calls.
 *   →  See infiniteSum (Example 7).
 *
 *  Q3. Write a generic curry function.
 *   →  See curry() in Example 6 (uses fn.length & closures).
 *
 *  Q4. Currying vs partial application?
 *   →  Currying takes one arg at a time; partial application
 *      fixes some args and returns a fn for the rest.
 *
 *  Q5. Benefits of currying?
 *   →  Reusable specialised functions, composition, cleaner
 *      code, delayed execution.
 *
 *  Q6. How can you curry using bind?
 *   →  fn.bind(null, a) returns a function with `a` pre-filled.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
