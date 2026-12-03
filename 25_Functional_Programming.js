/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                   FUNCTIONAL PROGRAMMING IN JAVASCRIPT                    ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS FUNCTIONAL PROGRAMMING (FP)?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A programming style where programs are built by
 *    COMPOSING PURE FUNCTIONS, avoiding shared state, mutable
 *    data and side effects.
 *  • Focus on WHAT to do (declarative), not HOW (imperative).
 *
 *
 * CORE CONCEPTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Pure functions
 *   2. Immutability
 *   3. First-class & higher-order functions
 *   4. No side effects
 *   5. Function composition (compose / pipe)
 *   6. Currying & partial application
 *   7. Declarative code (map/filter/reduce over loops)
 *   8. Referential transparency
 *
 *
 * PURE FUNCTION RULES
 * ─────────────────────────────────────────────────────────────────────────────
 *   ✔ Same input → ALWAYS same output (deterministic)
 *   ✔ No side effects:
 *        ✘ modifying globals / arguments
 *        ✘ console.log, DOM changes, API calls
 *        ✘ Math.random(), Date.now()
 *
 *
 * IMPERATIVE vs DECLARATIVE
 * ─────────────────────────────────────────────────────────────────────────────
 *    Imperative (HOW)               Declarative (WHAT)
 *    ─────────────────              ─────────────────────
 *    const out = [];                const out = nums
 *    for (let i...) {                 .filter(isEven)
 *      if (nums[i] % 2 === 0)         .map(double);
 *        out.push(nums[i] * 2);
 *    }
 *
 *
 * COMPOSE vs PIPE
 * ─────────────────────────────────────────────────────────────────────────────
 *    compose(f, g, h)(x)  =  f(g(h(x)))   → right to left
 *    pipe(f, g, h)(x)     =  h(g(f(x)))   → left to right
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Pure vs impure functions
// ─────────────────────────────────────────────────────────────────────────────
// ✔ Pure
const add = (a, b) => a + b;
const toUpper = (s) => s.toUpperCase();

// ✘ Impure — depends on external state
let rate = 0.18;
const withTax = (amt) => amt * (1 + rate);

// ✘ Impure — modifies its input
const addItemImpure = (cart, item) => {
    cart.push(item);
    return cart;
};

// ✔ Pure version
const addItemPure = (cart, item) => [...cart, item];

const cart = ["pen"];
const newCart = addItemPure(cart, "book");
console.log(cart, newCart); // [ 'pen' ] [ 'pen', 'book' ]
console.log(add(2, 3), toUpper("fp"), withTax(100));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Immutability techniques
// ─────────────────────────────────────────────────────────────────────────────
const user = { name: "Ankit Singh", skills: ["JS"] };

// Update object immutably
const updated = { ...user, name: "Ankit S", skills: [...user.skills, "React"] };
console.log(user, updated);

// Array operations without mutation
const nums = [3, 1, 2];
console.log(nums.toSorted());          // [1, 2, 3]  (ES2023)
console.log([...nums].reverse());      // copy first
console.log(nums.filter((n) => n !== 1)); // remove
console.log(nums.map((n, i) => (i === 0 ? 99 : n))); // update index 0
console.log(nums);                     // untouched [3, 1, 2]

// Enforce immutability
const frozen = Object.freeze([1, 2, 3]);
try {
    frozen.push(4);              // push on a frozen array always throws
} catch (e) {
    console.log("Frozen:", e.message);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Declarative data processing
// ─────────────────────────────────────────────────────────────────────────────
const products = [
    { name: "Laptop", price: 60000, inStock: true },
    { name: "Phone", price: 25000, inStock: false },
    { name: "Mouse", price: 500, inStock: true },
    { name: "Monitor", price: 12000, inStock: true },
];
const isInStock = (p) => p.inStock;
const isAffordable = (p) => p.price < 20000;
const getName = (p) => p.name;

console.log(products.filter(isInStock).filter(isAffordable).map(getName)); // [Mouse, Monitor]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: compose & pipe ★
// ─────────────────────────────────────────────────────────────────────────────
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const slugify = (s) => s.replace(/\s+/g, "-");

const toSlug = pipe(trim, lower, slugify);
console.log(toSlug("   Learn JavaScript Deeply  ")); // learn-javascript-deeply

const double = (x) => x * 2;
const inc = (x) => x + 1;
console.log(compose(double, inc)(5)); // double(inc(5)) = 12
console.log(pipe(double, inc)(5));    // inc(double(5)) = 11


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Point-free style with curried helpers
// ─────────────────────────────────────────────────────────────────────────────
const map = (fn) => (arr) => arr.map(fn);
const filter = (fn) => (arr) => arr.filter(fn);
const reduce = (fn, init) => (arr) => arr.reduce(fn, init);

const totalInStockValue = pipe(
    filter(isInStock),
    map((p) => p.price),
    reduce((a, b) => a + b, 0)
);
console.log("Stock value:", totalInStockValue(products)); // 72500


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Referential transparency
// ─────────────────────────────────────────────────────────────────────────────
/*  A pure call can be replaced by its value without changing
 *  the program:  add(2, 3) can always be replaced by 5. */
const result1 = add(2, 3) * 2;
const result2 = 5 * 2;
console.log(result1 === result2); // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Recursion instead of loops
// ─────────────────────────────────────────────────────────────────────────────
const sumList = ([head, ...tail]) => (head === undefined ? 0 : head + sumList(tail));
console.log(sumList([1, 2, 3, 4])); // 10

const flatten = (arr) =>
    arr.reduce((acc, v) => (Array.isArray(v) ? [...acc, ...flatten(v)] : [...acc, v]), []);
console.log(flatten([1, [2, [3, [4]]]])); // [1, 2, 3, 4]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Isolating side effects
// ─────────────────────────────────────────────────────────────────────────────
/*  Keep the core logic pure; push side effects (logging,
 *  DOM, network) to the edges of your program. */
const formatReport = (items) => items.map((p) => `${p.name}: ₹${p.price}`).join("\n"); // pure
const printReport = (text) => console.log(text);                                      // side effect
printReport(formatReport(products.slice(0, 2)));


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Pure functions are predictable, testable & cacheable.
 *  2. Never mutate arguments — return new data.
 *  3. Prefer map/filter/reduce + small named functions.
 *  4. compose = right→left, pipe = left→right.
 *  5. Side effects are unavoidable — isolate them.
 *  6. Object.freeze is shallow; spread copies are shallow.
 *  7. React/Redux are built heavily on FP & immutability.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a pure function?
 *   →  Returns the same output for the same input and has no
 *      side effects.
 *
 *  Q2. What are side effects? Examples?
 *   →  Any observable change outside the function: mutating
 *      globals/args, I/O, DOM, network, logging, timers.
 *
 *  Q3. Implement compose and pipe.
 *   →  compose: fns.reduceRight((acc, f) => f(acc), x)
 *      pipe:    fns.reduce((acc, f) => f(acc), x)
 *
 *  Q4. Why is immutability important?
 *   →  Predictable state, easier debugging, enables change
 *      detection by reference (React), safe sharing.
 *
 *  Q5. Imperative vs declarative?
 *   →  Imperative describes steps (loops); declarative
 *      describes the result (map/filter).
 *
 *  Q6. Is Array.prototype.sort pure?
 *   →  No — it mutates. toSorted() is the pure alternative.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
