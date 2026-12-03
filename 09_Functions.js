/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          FUNCTIONS IN JAVASCRIPT                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A FUNCTION?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A reusable block of code designed to perform a task.
 *  • Write once → call (invoke) many times.
 *  • In JS, functions are FIRST-CLASS CITIZENS:
 *      ✔ can be stored in variables
 *      ✔ can be passed as arguments
 *      ✔ can be returned from other functions
 *      ✔ can have properties (they are objects)
 *
 *
 * ANATOMY
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *    function  add ( a, b )  {  return a + b;  }
 *       │       │     │            │
 *    keyword   name  parameters   return value
 *
 *    add( 2, 3 );   ← 2, 3 are ARGUMENTS (actual values)
 *
 *    PARAMETERS = placeholders in definition
 *    ARGUMENTS  = real values passed while calling
 *
 *
 * WAYS TO CREATE A FUNCTION
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Function Declaration     function f() {}
 *   2. Function Expression      const f = function () {}
 *   3. Named Function Expr.     const f = function fact() {}
 *   4. Arrow Function (ES6)     const f = () => {}
 *   5. IIFE                     (function () {})()
 *   6. Function Constructor     new Function("a", "return a")  ✘ avoid
 *   7. Method (inside object)   { greet() {} }
 *   8. Generator                function* gen() {}   (file 35)
 *   9. Async function           async function f() {} (file 45)
 *
 *
 * DECLARATION vs EXPRESSION vs ARROW
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────────┬─────────────┬────────────┬───────────┐
 *  │ Feature            │ Declaration │ Expression │ Arrow     │
 *  ├────────────────────┼─────────────┼────────────┼───────────┤
 *  │ Hoisted (callable  │ ✔ Yes       │ ✘ No      │ ✘ No      │
 *  │ before definition) │             │            │           │
 *  │ Own `this`         │ ✔           │ ✔         │ ✘ lexical │
 *  │ `arguments` object │ ✔           │ ✔         │ ✘         │
 *  │ Use with `new`     │ ✔           │ ✔         │ ✘         │
 *  │ Implicit return    │ ✘           │ ✘         │ ✔ 1-liner │
 *  └────────────────────┴─────────────┴────────────┴───────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Function Declaration (hoisted)
// ─────────────────────────────────────────────────────────────────────────────
console.log(square(4)); // 16 ✔ works before definition (hoisting)

function square(n) {
    return n * n;
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Function Expression (not hoisted)
// ─────────────────────────────────────────────────────────────────────────────
// console.log(cube(2)); // ✘ ReferenceError (TDZ)
const cube = function (n) {
    return n ** 3;
};
console.log(cube(2)); // 8

// Named function expression — name usable only inside
const factorial = function fact(n) {
    return n <= 1 ? 1 : n * fact(n - 1);
};
console.log(factorial(5)); // 120


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Arrow functions (ES6)
// ─────────────────────────────────────────────────────────────────────────────
const add = (a, b) => a + b;               // implicit return
const double = n => n * 2;                 // single param, no ()
const greet = () => "Hello!";              // no params
const makeUser = (name) => ({ name });     // return object → wrap in ()
const sumAll = (a, b) => {                 // block body → need return
    const total = a + b;
    return total;
};
console.log(add(2, 3), double(5), greet(), makeUser("Ankit Singh"), sumAll(1, 1));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Parameters — default, rest, arguments
// ─────────────────────────────────────────────────────────────────────────────
// Default parameters (ES6)
function welcome(name = "Guest", city = "Earth") {
    return `Welcome ${name} from ${city}`;
}
console.log(welcome());                 // Welcome Guest from Earth
console.log(welcome("Nandini"));           // Welcome Nandini from Earth
console.log(welcome(undefined, "Goa")); // undefined → uses default

// Missing args → undefined; extra args → ignored
function show(a, b) { return [a, b]; }
console.log(show(1));        // [ 1, undefined ]
console.log(show(1, 2, 3));  // [ 1, 2 ]

// Rest parameter (ES6) → collects remaining args into an ARRAY
function total(first, ...others) {
    return first + others.reduce((s, n) => s + n, 0);
}
console.log(total(1, 2, 3, 4)); // 10

// arguments object (array-like, not in arrow functions)
function oldStyle() {
    console.log(arguments.length, Array.from(arguments));
}
oldStyle("a", "b", "c"); // 3 [ 'a', 'b', 'c' ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Return values
// ─────────────────────────────────────────────────────────────────────────────
function noReturn() {}
console.log(noReturn()); // undefined (default return)

function minMax(arr) {
    return [Math.min(...arr), Math.max(...arr)]; // return multiple via array
}
const [min, max] = minMax([4, 9, 1]);
console.log(min, max); // 1 9


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Functions are first-class citizens
// ─────────────────────────────────────────────────────────────────────────────
const sayHi = function () { return "Hi"; };   // stored in variable

function run(fn) { return fn(); }             // passed as argument
console.log(run(sayHi));                       // Hi

function multiplier(x) {                       // returned from function
    return (y) => x * y;
}
const triple = multiplier(3);
console.log(triple(10));                       // 30

sayHi.description = "greets";                  // functions have properties
console.log(sayHi.name, sayHi.description, sayHi.length); // sayHi greets 0


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: IIFE — Immediately Invoked Function Expression
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   (function () { ... })();
 *   • Runs immediately after it is defined.
 *   • Creates a private scope → avoids polluting global scope.
 *   • Used heavily before ES6 modules (module pattern).
 */
(function () {
    const secret = "hidden";
    console.log("IIFE ran! secret =", secret);
})();

const counter = (() => {
    let count = 0;
    return { inc: () => ++count };
})();
console.log(counter.inc(), counter.inc()); // 1 2


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Recursion — a function calling itself
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Every recursion needs:
 *     1. Base case    → when to stop
 *     2. Recursive case → call itself with a smaller problem
 *   Missing base case → "Maximum call stack size exceeded"
 */
function countDown(n) {
    if (n === 0) return console.log("Liftoff 🚀");
    console.log(n);
    countDown(n - 1);
}
countDown(3);

const fibonacci = (n) => (n < 2 ? n : fibonacci(n - 1) + fibonacci(n - 2));
console.log("fib(10) =", fibonacci(10)); // 55


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Pass by value vs reference in functions
// ─────────────────────────────────────────────────────────────────────────────
function change(num, obj) {
    num = 100;          // local copy changes only
    obj.value = 100;    // same object → original changes
}
let myNum = 1, myObj = { value: 1 };
change(myNum, myObj);
console.log(myNum, myObj.value); // 1 100


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Pure vs Impure functions
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  PURE   → same input = same output, no side effects
 *  IMPURE → depends on / modifies outside state
 */
const pureAdd = (a, b) => a + b;          // ✔ pure
let tax = 0.18;
const impurePrice = (p) => p + p * tax;   // ✘ depends on outer `tax`
console.log(pureAdd(2, 3), impurePrice(100));


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Function declarations are hoisted; expressions/arrows
 *     are not.
 *  2. A function without return gives undefined.
 *  3. Arrow functions have no own this, arguments, prototype
 *     and cannot be used with new.
 *  4. Default params apply only when arg is undefined
 *     (not null).
 *  5. Rest param must be the LAST parameter.
 *  6. fn.length = number of params before default/rest.
 *  7. Functions are objects → first-class citizens.
 *  8. Return an object from an arrow with ({ ... }).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Function declaration vs function expression?
 *   →  Declaration is hoisted completely; expression is
 *      assigned at runtime and can't be called before it.
 *
 *  Q2. Difference between arrow and normal functions?
 *   →  Arrow: no own this (lexical), no arguments, can't be a
 *      constructor, no prototype, implicit return.
 *
 *  Q3. What are first-class functions?
 *   →  Functions treated as values: assigned, passed, returned.
 *
 *  Q4. What is an IIFE and why use it?
 *   →  A function executed right after definition; creates a
 *      private scope and avoids global pollution.
 *
 *  Q5. Parameters vs arguments?
 *   →  Parameters are names in the definition; arguments are
 *      actual values passed during the call.
 *
 *  Q6. Rest parameter vs arguments object?
 *   →  Rest is a real Array & works in arrows; arguments is
 *      array-like, contains all args, not in arrow functions.
 *
 *  Q7. What is recursion? Risk?
 *   →  Function calling itself. Without a base case → stack
 *      overflow (RangeError: Maximum call stack size exceeded).
 *
 *  Q8. What is a pure function?
 *   →  Deterministic & side-effect free (file 25).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
