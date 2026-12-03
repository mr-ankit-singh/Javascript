/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                         DATA TYPES IN JAVASCRIPT                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A DATA TYPE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A data type tells what KIND of value a variable holds.
 *  • JS is dynamically typed → the type belongs to the VALUE,
 *    not the variable.
 *  • There are 8 data types: 7 primitive + 1 non-primitive.
 *
 *
 * CLASSIFICATION
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *                      DATA TYPES
 *                    /            \
 *           PRIMITIVE              NON-PRIMITIVE (Reference)
 *          (immutable,             (mutable, stored by
 *           copied by value)        reference)
 *              │                           │
 *     ┌────────┼────────┐                  │
 *   Number   String   Boolean            Object
 *   BigInt   Symbol   undefined            ├── Array
 *   null                                   ├── Function
 *                                          ├── Date, RegExp
 *                                          └── Map, Set ...
 *
 *
 * MEMORY: STACK vs HEAP
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *     STACK (primitives)            HEAP (objects)
 *    ┌──────────────────┐         ┌───────────────────────┐
 *    │ a  │ 10          │         │                       │
 *    │ b  │ "hi"        │         │ {name:"Ankit Singh"}◄─┼──┐
 *    │ u1 │ 0x01 (ref)──┼─────────┼──────────────────────►│  │
 *    │ u2 │ 0x01 (ref)──┼─────────┼───────────────────────┘  │
 *    └──────────────────┘         └──────────────────────────┘
 *    u1 and u2 point to the SAME object in the heap.
 *
 *
 * typeof RESULTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   typeof 42            → "number"
 *   typeof "hi"          → "string"
 *   typeof true          → "boolean"
 *   typeof undefined     → "undefined"
 *   typeof 10n           → "bigint"
 *   typeof Symbol()      → "symbol"
 *   typeof null          → "object"    ⚠ historic bug
 *   typeof {}            → "object"
 *   typeof []            → "object"    ⚠ use Array.isArray()
 *   typeof function(){}  → "function"
 *   typeof NaN           → "number"    ⚠ NaN is a number!
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Number
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • One type for integers AND decimals (64-bit floating point).
 *  • Special values: Infinity, -Infinity, NaN
 *  • Safe integer range: ±(2^53 − 1)
 */
let int = 42;
let float = 3.14;
let negative = -7;
let exponent = 2.5e3;          // 2500
let hex = 0xff;                // 255
let binary = 0b1010;           // 10
let readable = 1_000_000;      // numeric separator (ES2021)

console.log(int, float, negative, exponent, hex, binary, readable);
console.log(1 / 0);            // Infinity
console.log("abc" * 2);        // NaN (Not a Number)
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(0.1 + 0.2);        // 0.30000000000000004 ⚠ floating point


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: String
// ─────────────────────────────────────────────────────────────────────────────
let single = 'Single quotes';
let double = "Double quotes";
let name = "Ankit Singh";
let template = `Hello ${name}, 2 + 2 = ${2 + 2}`; // template literal
console.log(single, double);
console.log(template);         // Hello Ankit Singh, 2 + 2 = 4


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Boolean
// ─────────────────────────────────────────────────────────────────────────────
let isLoggedIn = true;
let hasPermission = false;
console.log(10 > 5);           // true
console.log(isLoggedIn && hasPermission); // false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: undefined vs null
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   undefined → variable declared but value NOT assigned
 *               (set by JavaScript automatically)
 *   null      → intentional "no value" / empty
 *               (set by the PROGRAMMER)
 *
 *    ┌──────────────┬──────────────┬──────────────┐
 *    │              │ undefined    │ null         │
 *    ├──────────────┼──────────────┼──────────────┤
 *    │ typeof       │ "undefined"  │ "object"     │
 *    │ Who sets it  │ JS engine    │ Developer    │
 *    │ Number()     │ NaN          │ 0            │
 *    │ ==           │ null == undefined  → true   │
 *    │ ===          │ null === undefined → false  │
 *    └──────────────┴──────────────┴──────────────┘
 */
let notAssigned;
let emptyValue = null;
console.log(notAssigned, emptyValue);     // undefined null
console.log(Number(undefined), Number(null)); // NaN 0
console.log(null == undefined);           // true
console.log(null === undefined);          // false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: BigInt  (ES2020)
// ─────────────────────────────────────────────────────────────────────────────
/*  For integers larger than Number.MAX_SAFE_INTEGER. */
console.log(9007199254740991 + 2);        // 9007199254740992 ✘ wrong
let big = 9007199254740991n + 2n;
console.log(big);                         // 9007199254740993n ✔
console.log(typeof big);                  // bigint
// console.log(10n + 5);    // ✘ TypeError: can't mix BigInt & Number
console.log(10n + BigInt(5));             // 15n


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Symbol  (ES6)  — always unique
// ─────────────────────────────────────────────────────────────────────────────
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1 === id2);                 // false (every Symbol is unique)
console.log(id1.description);             // id


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Object (Reference type)
// ─────────────────────────────────────────────────────────────────────────────
const person = { name: "Nandini", age: 24 };
const colors = ["red", "green"];
function greet() { return "hi"; }

console.log(typeof person, typeof colors, typeof greet); // object object function
console.log(Array.isArray(colors));      // true ✔ correct way to check array


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Copy by VALUE vs Copy by REFERENCE
// ─────────────────────────────────────────────────────────────────────────────
let m = 10;
let n = m;               // copy of the value
n = 20;
console.log(m, n);       // 10 20  → original unchanged

let obj1 = { score: 10 };
let obj2 = obj1;         // copy of the REFERENCE (same object)
obj2.score = 99;
console.log(obj1.score); // 99 → original changed!

// console.log({} === {});  // false → two different references
console.log(obj1 === obj2); // true → same reference


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Primitives are immutable
// ─────────────────────────────────────────────────────────────────────────────
let str = "hello";
str[0] = "H";            // ignored
console.log(str);        // hello
str = "Hello";           // ✔ new string assigned (not mutation)
console.log(str);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Accurate type checking helper
// ─────────────────────────────────────────────────────────────────────────────
const getType = (v) => Object.prototype.toString.call(v).slice(8, -1);
console.log(getType(null));       // Null
console.log(getType([]));         // Array
console.log(getType(new Date())); // Date
console.log(getType(/abc/));      // RegExp


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. 7 primitives: number, string, boolean, undefined, null,
 *     bigint, symbol. Everything else is an object.
 *  2. typeof null === "object" is a bug from JS v1.
 *  3. Arrays & functions are objects. Use Array.isArray().
 *  4. Primitives → copied by value. Objects → by reference.
 *  5. NaN is of type number and NaN !== NaN. Use Number.isNaN().
 *  6. 0.1 + 0.2 !== 0.3 because of binary floating point.
 *  7. Don't mix BigInt and Number in arithmetic.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. How many data types are there in JS?
 *   →  8: Number, String, Boolean, Undefined, Null, BigInt,
 *      Symbol (primitives) and Object (non-primitive).
 *
 *  Q2. Why does typeof null return "object"?
 *   →  A bug in the first JS implementation (type tag 0 was used
 *      for objects and null). Kept for backward compatibility.
 *
 *  Q3. Difference between null and undefined?
 *   →  undefined = not assigned (by JS). null = intentionally
 *      empty (by developer). typeof differs; == equal, === not.
 *
 *  Q4. Primitive vs Reference types?
 *   →  Primitives are immutable & stored/copied by value.
 *      Objects are mutable & variables hold a reference.
 *
 *  Q5. Why is 0.1 + 0.2 !== 0.3?
 *   →  IEEE-754 binary floats can't represent 0.1 exactly.
 *      Fix: Math.abs(a - b) < Number.EPSILON or toFixed().
 *
 *  Q6. How to check if a value is an array?
 *   →  Array.isArray(value).
 *
 *  Q7. What is the type of NaN?
 *   →  "number".
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
