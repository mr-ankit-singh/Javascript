/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          VARIABLES IN JAVASCRIPT                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A VARIABLE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A variable is a named container that stores a value in memory.
 *  • JavaScript has 3 keywords to declare variables:
 *        var    → old (ES5), function-scoped
 *        let    → ES6, block-scoped, can be reassigned
 *        const  → ES6, block-scoped, cannot be reassigned
 *
 *        let  age   =  25 ;
 *         │    │    │   │
 *    keyword  name  │  value
 *               assignment operator
 *
 *
 * DECLARATION vs INITIALIZATION vs ASSIGNMENT
 * ─────────────────────────────────────────────────────────────────────────────
 *    let x;        → declaration    (x is undefined)
 *    x = 10;       → assignment
 *    let y = 20;   → declaration + initialization
 *
 *
 * VAR vs LET vs CONST  (Most asked table!)
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────┬──────────────┬─────────────┬─────────────┐
 *  │ Feature          │ var          │ let         │ const       │
 *  ├──────────────────┼──────────────┼─────────────┼─────────────┤
 *  │ Scope            │ Function     │ Block {}    │ Block {}    │
 *  │ Re-declare       │ ✔ Yes        │ ✘ No       │ ✘ No        │
 *  │ Re-assign        │ ✔ Yes        │ ✔ Yes      │ ✘ No        │
 *  │ Hoisted          │ ✔ (undefined)│ ✔ (TDZ)    │ ✔ (TDZ)     │
 *  │ Must initialize  │ ✘ No         │ ✘ No       │ ✔ Yes       │
 *  │ Adds to window   │ ✔ Yes        │ ✘ No       │ ✘ No        │
 *  └──────────────────┴──────────────┴─────────────┴─────────────┘
 *
 *
 * NAMING RULES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Can contain letters, digits, _ and $
 *  ✔ Must start with a letter, _ or $
 *  ✘ Cannot start with a digit       (1name ✘)
 *  ✘ Cannot be a reserved keyword    (let, class, return ✘)
 *  ✘ No spaces or hyphens            (my-name ✘)
 *  ✔ Case-sensitive                  (age ≠ Age)
 *
 *  CONVENTIONS
 *    camelCase       → variables & functions   userName
 *    PascalCase      → classes / constructors  UserProfile
 *    UPPER_SNAKE     → true constants          MAX_SIZE
 *    _private        → "private" by convention _count
 *    isX / hasX      → booleans                isLoggedIn
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Declaring variables
// ─────────────────────────────────────────────────────────────────────────────
var city = "Delhi";
let age = 25;
const PI = 3.14159;

console.log(city, age, PI); // Delhi 25 3.14159

let a, b, c;            // multiple declarations
let x = 1, y = 2, z = 3; // multiple with values
console.log(a, x + y + z); // undefined 6


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Re-declare & Re-assign
// ─────────────────────────────────────────────────────────────────────────────
var fruit = "Apple";
var fruit = "Mango";     // ✔ var allows re-declaration (dangerous!)
console.log(fruit);      // Mango

let color = "Red";
// let color = "Blue";   // ✘ SyntaxError: already declared
color = "Blue";          // ✔ reassignment allowed
console.log(color);      // Blue

const country = "India";
// country = "USA";      // ✘ TypeError: Assignment to constant
// const empty;          // ✘ SyntaxError: Missing initializer


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Block scope vs Function scope
// ─────────────────────────────────────────────────────────────────────────────
function scopeTest() {
    if (true) {
        var v = "var";
        let l = "let";
        const k = "const";
    }
    console.log(v);           // var ✔ (function-scoped → visible)
    // console.log(l);        // ✘ ReferenceError (block-scoped)
    // console.log(k);        // ✘ ReferenceError (block-scoped)
}
scopeTest();


/* ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: const with objects & arrays (Very important!)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   const stops RE-ASSIGNMENT of the variable (the reference),
 *   NOT mutation of the value inside it.
 *
 *     user ──► { name: "Ankit Singh" }    // you can change the object
 *      ✘ cannot point user to a new object
 */
const user = { name: "Ankit Singh" };
user.name = "Dev";            // ✔ mutation allowed
user.age = 30;                 // ✔ adding property allowed
console.log(user);             // { name: 'Dev', age: 30 }
// user = { name: "New" };     // ✘ TypeError

const nums = [1, 2, 3];
nums.push(4);                  // ✔ allowed
console.log(nums);             // [ 1, 2, 3, 4 ]

const frozen = Object.freeze({ id: 1 });
frozen.id = 99;                // silently ignored (TypeError in strict)
console.log(frozen.id);        // 1  → Object.freeze makes it immutable


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Classic var-in-loop problem
// ─────────────────────────────────────────────────────────────────────────────
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var i:", i), 0); // 3 3 3
}
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let j:", j), 0); // 0 1 2
}
/*
 *  var → ONE shared i for all iterations (ends at 3)
 *  let → a NEW j is created for every iteration
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Undeclared vs undefined
// ─────────────────────────────────────────────────────────────────────────────
let declared;
console.log(declared);              // undefined (declared, no value)
console.log(typeof notDeclared);    // "undefined" (typeof is safe)
// console.log(notDeclared);        // ✘ ReferenceError: not defined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Swapping two variables
// ─────────────────────────────────────────────────────────────────────────────
let p = 10, q = 20;
[p, q] = [q, p];          // destructuring swap
console.log(p, q);        // 20 10


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Use const by default, let when value changes, avoid var.
 *  2. const objects/arrays CAN be mutated — use Object.freeze
 *     for immutability (shallow only).
 *  3. var is function-scoped & leaks out of if/for blocks.
 *  4. let/const are hoisted but stay in Temporal Dead Zone
 *     until the declaration line (see file 18).
 *  5. Global var becomes property of window; let/const don't.
 *  6. Accessing an undeclared variable → ReferenceError,
 *     but typeof undeclared → "undefined".
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between var, let and const?
 *   →  See table above: scope, re-declare, re-assign, TDZ.
 *
 *  Q2. Can we change a const array/object?
 *   →  Yes, its contents can be mutated; only reassignment of
 *      the variable is blocked.
 *
 *  Q3. Output?  for (var i=0;i<3;i++) setTimeout(()=>log(i))
 *   →  3 3 3. With let → 0 1 2 (new binding per iteration).
 *
 *  Q4. undefined vs not defined?
 *   →  undefined: declared but no value assigned.
 *      not defined: never declared → ReferenceError.
 *
 *  Q5. Why is var considered bad?
 *   →  Function scope leaks, allows re-declaration, hoists as
 *      undefined (silent bugs), pollutes global object.
 *
 *  Q6. Is const fully immutable?
 *   →  No. Use Object.freeze() (shallow) or deep freeze.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
