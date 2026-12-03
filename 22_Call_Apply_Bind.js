/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                         CALL(), APPLY() & BIND()                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT ARE THEY?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Methods available on EVERY function (Function.prototype).
 *  • Used to set the value of `this` explicitly
 *    → "explicit binding".
 *  • Allow METHOD BORROWING: use one object's method on
 *    another object.
 *
 *
 * COMPARISON
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────┬────────────────────────────┬─────────────────┐
 *  │ Method   │ Syntax                     │ Invokes now?    │
 *  ├──────────┼────────────────────────────┼─────────────────┤
 *  │ call()   │ fn.call(obj, a, b, c)      │ ✔ Yes           │
 *  │ apply()  │ fn.apply(obj, [a, b, c])   │ ✔ Yes           │
 *  │ bind()   │ const g = fn.bind(obj, a)  │ ✘ No → returns  │
 *  │          │ g(b, c)                    │   new function  │
 *  └──────────┴────────────────────────────┴─────────────────┘
 *
 *   Memory trick:
 *     Call  → Comma separated args
 *     Apply → Array of args
 *     Bind  → Bound function returned for later
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: call()
// ─────────────────────────────────────────────────────────────────────────────
function fullInfo(city, state) {
    return `${this.first} ${this.last} - ${city}, ${state}`;
}
const p1 = { first: "Ankit", last: "Singh" };
const p2 = { first: "Nandini", last: "Jain" };

console.log(fullInfo.call(p1, "Patna", "Bihar"));
console.log(fullInfo.call(p2, "Pune", "Maharashtra"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: apply()
// ─────────────────────────────────────────────────────────────────────────────
console.log(fullInfo.apply(p1, ["Patna", "Bihar"]));

// Classic use: Math.max with an array (before spread existed)
const nums = [5, 1, 9, 3];
console.log(Math.max.apply(null, nums)); // 9
console.log(Math.max(...nums));          // 9 (modern way)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: bind()
// ─────────────────────────────────────────────────────────────────────────────
const printAnkit = fullInfo.bind(p1, "Patna");   // partially applied
console.log(printAnkit("Bihar"));                // call later
console.log(typeof printAnkit);                  // function

// bind is permanent — can't re-bind
const rebound = printAnkit.bind(p2);
console.log(rebound("Bihar"));                  // still Ankit Singh!


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Method borrowing
// ─────────────────────────────────────────────────────────────────────────────
const student = {
    name: "Dev",
    marks: [80, 90, 70],
    average() {
        return this.marks.reduce((a, b) => a + b, 0) / this.marks.length;
    },
};
const anotherStudent = { name: "Muskan", marks: [95, 85] };
console.log(student.average.call(anotherStudent)); // 90

// Borrow array methods for array-like objects
function argsToArray() {
    return Array.prototype.slice.call(arguments);
}
console.log(argsToArray(1, 2, 3)); // [1, 2, 3]

const arrayLike = { 0: "a", 1: "b", length: 2 };
console.log(Array.prototype.map.call(arrayLike, (x) => x.toUpperCase())); // [A, B]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Fixing lost `this` in callbacks with bind
// ─────────────────────────────────────────────────────────────────────────────
const logger = {
    prefix: "[LOG]",
    log(msg) {
        console.log(this.prefix, msg);
    },
};
setTimeout(logger.log.bind(logger, "bound in setTimeout"), 0);
["a", "b"].forEach(logger.log, logger);  // forEach accepts thisArg too!


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Partial application with bind
// ─────────────────────────────────────────────────────────────────────────────
function multiply(a, b) {
    return a * b;
}
const double = multiply.bind(null, 2);
const triple = multiply.bind(null, 3);
console.log(double(10), triple(10)); // 20 30


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Constructor chaining with call()
// ─────────────────────────────────────────────────────────────────────────────
function Product(name, price) {
    this.name = name;
    this.price = price;
}
function Food(name, price) {
    Product.call(this, name, price);  // reuse parent constructor
    this.category = "food";
}
console.log(new Food("Pizza", 299)); // Food { name, price, category }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Passing null / primitives as this
// ─────────────────────────────────────────────────────────────────────────────
function showThis() {
    "use strict";
    return this;
}
console.log(showThis.call(null));    // null (strict mode keeps it)
console.log(showThis.call(5));       // 5
function sloppyThis() { return typeof this; }
console.log(sloppyThis.call(5));     // object (boxed in sloppy mode)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Arrow functions ignore call/apply/bind for this
// ─────────────────────────────────────────────────────────────────────────────
const arrowFn = () => this;
console.log(arrowFn.call({ a: 1 }));  // {} (module this, not {a:1})


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: POLYFILLS — write your own call, apply, bind ★
// ─────────────────────────────────────────────────────────────────────────────
Function.prototype.myCall = function (context = globalThis, ...args) {
    context = Object(context);                // box primitives
    const key = Symbol("fn");                 // unique key, no clash
    context[key] = this;                      // `this` = the function
    const result = context[key](...args);     // implicit binding
    delete context[key];
    return result;
};

Function.prototype.myApply = function (context = globalThis, args = []) {
    return this.myCall(context, ...args);
};

Function.prototype.myBind = function (context, ...boundArgs) {
    const fn = this;
    return function bound(...callArgs) {
        // support `new` on the bound function
        if (this instanceof bound) return new fn(...boundArgs, ...callArgs);
        return fn.myApply(context, [...boundArgs, ...callArgs]);
    };
};

console.log(fullInfo.myCall(p1, "Gaya", "Bihar"));
console.log(fullInfo.myApply(p2, ["Nagpur", "MH"]));
console.log(fullInfo.myBind(p1, "Ranchi")("Jharkhand"));


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. call & apply invoke immediately; bind returns a new fn.
 *  2. call takes args separately, apply takes an array.
 *  3. A bound function's `this` can't be changed again
 *     (except by `new`).
 *  4. bind supports partial application (pre-filling args).
 *  5. Arrow functions ignore the thisArg of call/apply/bind.
 *  6. In sloppy mode null/undefined this → globalThis;
 *     primitives get boxed.
 *  7. Writing polyfills for call/apply/bind is a very common
 *     interview task.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between call, apply and bind?
 *   →  call(obj, a, b) & apply(obj, [a, b]) invoke now;
 *      bind(obj, a) returns a new function with fixed this.
 *
 *  Q2. What is method borrowing?
 *   →  Using a method of one object on another via call/apply.
 *
 *  Q3. Can you re-bind a bound function?
 *   →  No, the first bind wins.
 *
 *  Q4. Write a polyfill for bind.
 *   →  See myBind above.
 *
 *  Q5. When would you use apply over call?
 *   →  When arguments are already in an array (today, spread
 *      with call works too).
 *
 *  Q6. What is partial application?
 *   →  Pre-fixing some arguments of a function, producing a
 *      function that takes the rest (bind does this).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
