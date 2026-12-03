/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                       HOISTING & TEMPORAL DEAD ZONE                       ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS HOISTING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Hoisting is JavaScript's behaviour of allocating memory
 *    for variables and functions BEFORE code executes
 *    (during the creation phase of the execution context).
 *  • It LOOKS like declarations are "moved to the top" —
 *    but code is NOT physically moved.
 *  • Only DECLARATIONS are hoisted, NOT initializations.
 *
 *
 * HOW EACH DECLARATION IS HOISTED
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌─────────────────────────┬──────────┬─────────────────────┐
 *  │ Declaration             │ Hoisted? │ Initial value       │
 *  ├─────────────────────────┼──────────┼─────────────────────┤
 *  │ var x                   │ ✔        │ undefined           │
 *  │ let x / const x         │ ✔        │ uninitialized (TDZ) │
 *  │ function f() {}         │ ✔        │ full function       │
 *  │ var f = function(){}    │ ✔ (var)  │ undefined           │
 *  │ const f = () => {}      │ ✔        │ uninitialized (TDZ) │
 *  │ class A {}              │ ✔        │ uninitialized (TDZ) │
 *  │ import                  │ ✔        │ fully hoisted       │
 *  └─────────────────────────┴──────────┴─────────────────────┘
 *
 *
 * TEMPORAL DEAD ZONE (TDZ)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • The time between entering a scope and the line where a
 *    let/const/class is declared.
 *  • Accessing the variable inside the TDZ → ReferenceError.
 *
 *     {
 *        ┌──────────── TDZ for `a` ────────────┐
 *        │ console.log(a);   // ReferenceError │
 *        │ ...                                 │
 *        └─────────────────────────────────────┘
 *        let a = 10;   ← TDZ ends here
 *        console.log(a);   // 10
 *     }
 *
 *  Where do let/const live?
 *    var      → global object (window) / function memory
 *    let/const→ separate "Script" / block memory, not on window
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: var hoisting
// ─────────────────────────────────────────────────────────────────────────────
console.log(city);   // undefined (not an error!)
var city = "Mumbai";
console.log(city);   // Mumbai

/*  How JS sees it:
 *     var city;            ← declaration hoisted
 *     console.log(city);   ← undefined
 *     city = "Mumbai";     ← assignment stays here
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: let / const → TDZ
// ─────────────────────────────────────────────────────────────────────────────
try {
    console.log(score); // ReferenceError: Cannot access 'score' before initialization
    let score = 100;
} catch (err) {
    console.log("TDZ:", err.message);
}

try {
    console.log(undeclaredThing); // ReferenceError: not defined (different message!)
} catch (err) {
    console.log("Not declared:", err.message);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Function declaration hoisting
// ─────────────────────────────────────────────────────────────────────────────
console.log(greet("Ankit Singh")); // works ✔

function greet(name) {
    return `Hello ${name}`;
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Function expression & arrow are NOT callable early
// ─────────────────────────────────────────────────────────────────────────────
try {
    sayHi();             // TypeError: sayHi is not a function (it's undefined)
} catch (err) {
    console.log("var fn expr:", err.message);
}
var sayHi = function () { return "hi"; };

try {
    sayBye();            // ReferenceError (TDZ)
} catch (err) {
    console.log("const arrow:", err.message);
}
const sayBye = () => "bye";


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Function vs variable with same name
// ─────────────────────────────────────────────────────────────────────────────
/*  Functions are hoisted first; a var with the same name does
 *  not override it during creation, but assignment does later. */
console.log(typeof foo); // function
var foo = "now a string";
function foo() {}
console.log(typeof foo); // string


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Hoisting inside functions (local scope)
// ─────────────────────────────────────────────────────────────────────────────
var value = "global";
function test() {
    console.log(value);  // undefined ⚠ (local var shadows global, hoisted)
    var value = "local";
    console.log(value);  // local
}
test();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: TDZ even when an outer variable exists
// ─────────────────────────────────────────────────────────────────────────────
let level = "outer";
function check() {
    try {
        console.log(level); // ReferenceError — inner `level` is in TDZ
    } catch (e) {
        console.log("Shadowed TDZ:", e.message);
    }
    let level = "inner";
}
check();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: TDZ with default parameters & typeof
// ─────────────────────────────────────────────────────────────────────────────
try {
    (function (a = b, b = 2) {})(); // b is in TDZ when a is evaluated
} catch (e) {
    console.log("Param TDZ:", e.message);
}

try {
    typeof tdzVar;      // ⚠ typeof does NOT protect from TDZ
    let tdzVar = 1;
} catch (e) {
    console.log("typeof in TDZ:", e.message);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Classes are hoisted but in TDZ
// ─────────────────────────────────────────────────────────────────────────────
try {
    new Car();
} catch (e) {
    console.log("Class TDZ:", e.message);
}
class Car {}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Block-level function declarations
// ─────────────────────────────────────────────────────────────────────────────
/*  Behaviour differs between strict & sloppy mode → avoid
 *  declaring functions inside if-blocks; use expressions. */
if (true) {
    const inBlock = () => "safe";
    console.log(inBlock());
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. All declarations are hoisted (var, let, const, function,
 *     class) — they differ in INITIALIZATION.
 *  2. var → undefined;  let/const/class → TDZ.
 *  3. Function declarations can be called before definition.
 *  4. Function expressions follow their variable's rules.
 *  5. "Cannot access before initialization" = TDZ;
 *     "is not defined" = never declared.
 *  6. typeof does not save you from TDZ errors.
 *  7. Best practice: declare at the top, use let/const.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is hoisting?
 *   →  Memory allocation for declarations during the creation
 *      phase, making them accessible before their line.
 *
 *  Q2. Are let and const hoisted?
 *   →  Yes, but they stay uninitialized in the TDZ, so access
 *      before declaration throws ReferenceError.
 *
 *  Q3. What is the Temporal Dead Zone?
 *   →  Period from start of scope until let/const declaration
 *      is executed; accessing the variable throws.
 *
 *  Q4. Output?
 *        console.log(a); var a = 5;   → undefined
 *        console.log(b); let b = 5;   → ReferenceError
 *
 *  Q5. Output?
 *        var x = 1;
 *        function f() { console.log(x); var x = 2; }
 *        f();
 *   →  undefined (local x is hoisted and shadows global).
 *
 *  Q6. Why does calling a function expression early fail?
 *   →  Only the variable is hoisted (undefined / TDZ), not the
 *      function value → TypeError or ReferenceError.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
