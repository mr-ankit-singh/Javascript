/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          CLOSURES IN JAVASCRIPT                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A CLOSURE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A closure is a function BUNDLED together with references
 *    to its surrounding state (its lexical environment).
 *  • In simple words: an inner function REMEMBERS the variables
 *    of its outer function EVEN AFTER the outer function has
 *    finished executing.
 *  • Closures are created every time a function is created.
 *
 *
 * HOW A CLOSURE IS FORMED
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *    function outer() {
 *        let count = 0;              ← outer variable
 *        return function inner() {   ← inner function
 *            count++;                ← uses outer variable
 *            return count;
 *        };
 *    }
 *    const fn = outer();   // outer() finished & popped from stack
 *    fn();  // 1           // ...but inner still remembers count!
 *
 *     ┌───────── fn (inner) ─────────┐
 *     │  code: count++; return count │
 *     │  🎒 [[Scope]] backpack:      │
 *     │      count : 0 → 1 → 2 ...   │
 *     └──────────────────────────────┘
 *
 *  The variable is not copied — a live REFERENCE is kept.
 *
 *
 * USES OF CLOSURES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Data privacy / encapsulation (private variables)
 *  ✔ Function factories
 *  ✔ Memoization / caching
 *  ✔ Currying & partial application
 *  ✔ Module pattern
 *  ✔ Event handlers & callbacks that keep state
 *  ✔ once(), debounce(), throttle()
 *  ✔ setTimeout inside loops
 *
 * DISADVANTAGES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✘ Over-consumption of memory (variables are not garbage
 *    collected while the closure is alive).
 *  ✘ Possible memory leaks if closures are not released.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Basic closure
// ─────────────────────────────────────────────────────────────────────────────
function outer() {
    const greeting = "Hello";
    function inner(name) {
        return `${greeting}, ${name}!`;  // uses outer variable
    }
    return inner;
}
const sayHello = outer();      // outer is done executing
console.log(sayHello("Ankit Singh")); // Hello, Ankit Singh!  (greeting remembered)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Counter with private state
// ─────────────────────────────────────────────────────────────────────────────
function createCounter() {
    let count = 0;                 // private — not accessible outside
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count,
    };
}
const counterA = createCounter();
const counterB = createCounter();  // separate closure → separate count
counterA.increment();
counterA.increment();
counterB.increment();
console.log(counterA.getCount(), counterB.getCount()); // 2 1
console.log(counterA.count);       // undefined → truly private


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Function factory
// ─────────────────────────────────────────────────────────────────────────────
function makeMultiplier(factor) {
    return (num) => num * factor;
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log(double(5), triple(5)); // 10 15

function makeGreeter(greeting) {
    return (name) => `${greeting} ${name}`;
}
console.log(makeGreeter("Namaste")("Nandini"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Closure keeps a REFERENCE, not a copy
// ─────────────────────────────────────────────────────────────────────────────
function test() {
    let value = 1;
    const show = () => console.log("value:", value);
    value = 100;       // changed AFTER closure created
    return show;
}
test()();              // value: 100


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Classic interview — setTimeout in a loop
// ─────────────────────────────────────────────────────────────────────────────
for (var i = 1; i <= 3; i++) {
    setTimeout(() => console.log("var:", i), 10);   // 4 4 4
}

// Fix 1: use let (new binding per iteration)
for (let k = 1; k <= 3; k++) {
    setTimeout(() => console.log("let:", k), 20);   // 1 2 3
}

// Fix 2: create a closure with an IIFE
for (var m = 1; m <= 3; m++) {
    ((x) => setTimeout(() => console.log("IIFE:", x), 30))(m); // 1 2 3
}

// Fix 3: pass as third argument of setTimeout
for (var p = 1; p <= 3; p++) {
    setTimeout((x) => console.log("arg:", x), 40, p); // 1 2 3
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Data privacy — bank account
// ─────────────────────────────────────────────────────────────────────────────
function createAccount(owner, initial = 0) {
    let balance = initial;
    const history = [];
    return {
        owner,
        deposit(amount) {
            balance += amount;
            history.push(`+${amount}`);
            return balance;
        },
        withdraw(amount) {
            if (amount > balance) return "Insufficient funds";
            balance -= amount;
            history.push(`-${amount}`);
            return balance;
        },
        getBalance: () => balance,
        getHistory: () => [...history],
    };
}
const acc = createAccount("Ankit Singh", 1000);
acc.deposit(500);
acc.withdraw(200);
console.log(acc.getBalance(), acc.getHistory()); // 1300 [ '+500', '-200' ]
acc.balance = 1_000_000;                        // no effect on real balance
console.log(acc.getBalance());                  // 1300


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: once() — run a function only one time
// ─────────────────────────────────────────────────────────────────────────────
function once(fn) {
    let called = false, result;
    return function (...args) {
        if (!called) {
            called = true;
            result = fn.apply(this, args);
        }
        return result;
    };
}
const initApp = once(() => {
    console.log("App initialised!");
    return "ready";
});
console.log(initApp(), initApp()); // logs once → ready ready


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Memoization with closures
// ─────────────────────────────────────────────────────────────────────────────
function memoize(fn) {
    const cache = {};
    return (n) => {
        if (n in cache) return `${cache[n]} (cached)`;
        cache[n] = fn(n);
        return cache[n];
    };
}
const slowSquare = (n) => n * n;
const fastSquare = memoize(slowSquare);
console.log(fastSquare(9));  // 81
console.log(fastSquare(9));  // 81 (cached)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Module pattern (IIFE + closure)
// ─────────────────────────────────────────────────────────────────────────────
const CartModule = (function () {
    const items = [];                              // private
    const calcTotal = () => items.reduce((s, i) => s + i.price, 0); // private
    return {                                       // public API
        add(item) { items.push(item); },
        total() { return calcTotal(); },
        count() { return items.length; },
    };
})();
CartModule.add({ name: "Pen", price: 10 });
CartModule.add({ name: "Book", price: 200 });
console.log(CartModule.count(), CartModule.total()); // 2 210


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Closure scope chain (3 levels)
// ─────────────────────────────────────────────────────────────────────────────
const globalVar = "G";
function a1(x) {
    return function a2(y) {
        return function a3(z) {
            return `${globalVar}-${x}-${y}-${z}`;
        };
    };
}
console.log(a1("x")("y")("z")); // G-x-y-z


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Freeing closure memory
// ─────────────────────────────────────────────────────────────────────────────
function heavy() {
    const bigData = new Array(1e5).fill("*");
    return () => bigData.length;
}
let getSize = heavy();
console.log(getSize());  // 100000
getSize = null;          // closure unreachable → bigData can be GC'd


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Closure = function + its lexical environment.
 *  2. Every function in JS forms a closure.
 *  3. Closures hold REFERENCES (live values), not snapshots.
 *  4. Each call of the outer function creates a NEW closure.
 *  5. Use closures for private state, factories, memoization.
 *  6. var in loops + async callbacks → share one variable;
 *     use let or IIFE to fix.
 *  7. Set references to null to let large closures be GC'd.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a closure?
 *   →  A function that remembers variables from its outer
 *      scope even after the outer function has returned.
 *
 *  Q2. Give real-world uses of closures.
 *   →  Private variables, module pattern, memoize, once,
 *      debounce/throttle, currying, event handlers.
 *
 *  Q3. Output of var loop with setTimeout? How to fix?
 *   →  Prints final value (4 4 4). Fix with let, IIFE, or
 *      passing the value as setTimeout's third argument.
 *
 *  Q4. Disadvantages of closures?
 *   →  Extra memory usage; potential memory leaks.
 *
 *  Q5. Does a closure capture value or reference?
 *   →  Reference to the variable — sees later changes.
 *
 *  Q6. Write a function that can only be called once.
 *   →  See once() above.
 *
 *  Q7. How do closures relate to garbage collection?
 *   →  Variables referenced by a reachable closure are not
 *      garbage collected; unreachable closures are freed.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
