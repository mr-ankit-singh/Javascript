/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                    HIGHER-ORDER FUNCTIONS & CALLBACKS                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * CALLBACK FUNCTION
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A function PASSED as an argument to another function,
 *    to be "called back" later.
 *
 * HIGHER-ORDER FUNCTION (HOF)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A function that does at least ONE of these:
 *      ✔ takes another function as an argument
 *      ✔ returns a function
 *  • Possible because functions are first-class citizens.
 *
 *        function calculate(a, b, operation) {   ← HOF
 *            return operation(a, b);
 *        }
 *        calculate(2, 3, add);                   ← add is callback
 *
 *
 * BUILT-IN HIGHER-ORDER FUNCTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *   Array : map, filter, reduce, forEach, find, some, every,
 *           sort, flatMap
 *   Timers: setTimeout, setInterval
 *   DOM   : addEventListener
 *   Promise: then, catch, finally
 *
 *
 * SYNC vs ASYNC CALLBACKS
 * ─────────────────────────────────────────────────────────────────────────────
 *   SYNC  → executed immediately inside the HOF
 *           [1,2].map(x => x*2)
 *   ASYNC → executed later, after some task completes
 *           setTimeout(cb, 1000), fs.readFile(path, cb)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Simple callback
// ─────────────────────────────────────────────────────────────────────────────
function greet(name, callback) {
    console.log(`Hello ${name}`);
    callback();
}
greet("Ankit Singh", () => console.log("Callback executed ✔"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: HOF that takes a function — reusable logic
// ─────────────────────────────────────────────────────────────────────────────
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

function calculate(a, b, operation) {
    return operation(a, b);
}
console.log(calculate(10, 5, add));       // 15
console.log(calculate(10, 5, subtract));  // 5
console.log(calculate(10, 5, multiply));  // 50
console.log(calculate(10, 5, (x, y) => x ** y)); // inline callback


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Without HOF (repetitive) vs With HOF (DRY)
// ─────────────────────────────────────────────────────────────────────────────
const radius = [1, 2, 3];

// ✘ Repetitive
const areaOld = [];
for (const r of radius) areaOld.push(Math.PI * r * r);
const diameterOld = [];
for (const r of radius) diameterOld.push(2 * r);

// ✔ Generic HOF
const area = (r) => Math.PI * r * r;
const diameter = (r) => 2 * r;
function computeAll(arr, logic) {
    const out = [];
    for (const item of arr) out.push(logic(item));
    return out;
}
console.log(computeAll(radius, area).map((n) => n.toFixed(2)));
console.log(computeAll(radius, diameter));
// computeAll is basically our own version of map!


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: HOF that returns a function
// ─────────────────────────────────────────────────────────────────────────────
function createDiscount(percent) {
    return (price) => price - (price * percent) / 100;
}
const festiveSale = createDiscount(20);
const clearanceSale = createDiscount(50);
console.log(festiveSale(1000), clearanceSale(1000)); // 800 500


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Built-in HOFs on real data
// ─────────────────────────────────────────────────────────────────────────────
const employees = [
    { name: "Ankit Singh", dept: "IT", salary: 60000 },
    { name: "Nandini", dept: "HR", salary: 45000 },
    { name: "Dev", dept: "IT", salary: 80000 },
    { name: "Shivani", dept: "Sales", salary: 50000 },
];
const itNames = employees.filter((e) => e.dept === "IT").map((e) => e.name);
const payroll = employees.reduce((sum, e) => sum + e.salary, 0);
const highest = employees.reduce((top, e) => (e.salary > top.salary ? e : top));
const anyHR = employees.some((e) => e.dept === "HR");
const allPaidWell = employees.every((e) => e.salary > 40000);
console.log({ itNames, payroll, highest: highest.name, anyHR, allPaidWell });


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Async callback
// ─────────────────────────────────────────────────────────────────────────────
function fetchUser(id, onSuccess, onError) {
    setTimeout(() => {
        if (id <= 0) return onError(new Error("Invalid id"));
        onSuccess({ id, name: "User" + id });
    }, 50);
}
fetchUser(1, (u) => console.log("Got user:", u), (e) => console.log(e.message));
fetchUser(0, (u) => console.log(u), (e) => console.log("Error:", e.message));

// Node style "error-first" callback
function readConfig(cb) {
    setTimeout(() => cb(null, { port: 3000 }), 60);
}
readConfig((err, data) => {
    if (err) return console.error(err);
    console.log("Config:", data);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Write your own map, filter, reduce (HOFs)
// ─────────────────────────────────────────────────────────────────────────────
function myMap(arr, cb) {
    const result = [];
    for (let i = 0; i < arr.length; i++) result.push(cb(arr[i], i, arr));
    return result;
}
function myFilter(arr, cb) {
    const result = [];
    for (let i = 0; i < arr.length; i++) if (cb(arr[i], i, arr)) result.push(arr[i]);
    return result;
}
function myReduce(arr, cb, initial) {
    let acc = initial, start = 0;
    if (acc === undefined) { acc = arr[0]; start = 1; }
    for (let i = start; i < arr.length; i++) acc = cb(acc, arr[i], i, arr);
    return acc;
}
console.log(myMap([1, 2, 3], (x) => x * 10));
console.log(myFilter([1, 2, 3, 4], (x) => x % 2));
console.log(myReduce([1, 2, 3, 4], (a, b) => a + b));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: HOF wrappers — logging & timing (decorators)
// ─────────────────────────────────────────────────────────────────────────────
function withLogging(fn) {
    return function (...args) {
        console.log(`→ ${fn.name}(${args.join(", ")})`);
        const result = fn(...args);
        console.log(`← ${result}`);
        return result;
    };
}
const loggedAdd = withLogging(add);
loggedAdd(3, 4);

function withTiming(fn) {
    return (...args) => {
        const t0 = performance.now();
        const r = fn(...args);
        console.log(`${fn.name} took ${(performance.now() - t0).toFixed(3)}ms`);
        return r;
    };
}
const sumTo = (n) => { let s = 0; for (let i = 0; i < n; i++) s += i; return s; };
withTiming(sumTo)(1e6);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Pass the function reference — fn, NOT fn() — as a
 *     callback (fn() passes its RESULT).
 *  2. HOF = takes and/or returns a function.
 *  3. map/filter/reduce are HOFs → declarative, cleaner code.
 *  4. Callbacks can be sync or async.
 *  5. Node uses error-first callbacks: cb(err, data).
 *  6. Deeply nested async callbacks → callback hell (file 43).
 *  7. HOFs enable decorators, currying, composition.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a callback function?
 *   →  A function passed into another function to be executed
 *      later (sync or async).
 *
 *  Q2. What is a higher-order function?
 *   →  A function that accepts a function as an argument
 *      and/or returns a function.
 *
 *  Q3. Name built-in HOFs.
 *   →  map, filter, reduce, forEach, sort, setTimeout,
 *      addEventListener, Promise.then.
 *
 *  Q4. Why are HOFs useful?
 *   →  Abstraction, reusability, less repetition, composition.
 *
 *  Q5. Implement your own map / filter / reduce.
 *   →  See Example 7 (and prototype versions in file 61).
 *
 *  Q6. What is an error-first callback?
 *   →  Node convention: first param is error (or null),
 *      second is the result.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
