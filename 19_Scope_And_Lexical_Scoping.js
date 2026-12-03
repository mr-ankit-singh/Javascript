/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                   SCOPE, SCOPE CHAIN & LEXICAL SCOPING                    ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS SCOPE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Scope decides WHERE a variable can be accessed.
 *  • It defines the visibility / lifetime of variables.
 *
 *  TYPES OF SCOPE
 *   1. Global scope   → declared outside everything,
 *                       accessible everywhere.
 *   2. Function scope → declared inside a function (var, let,
 *                       const) — visible only inside it.
 *   3. Block scope    → declared inside { } with let/const
 *                       (if, for, while, plain blocks).
 *   4. Module scope   → top-level of an ES module.
 *
 *
 * LEXICAL SCOPE (Static Scope)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • "Lexical" = based on WHERE the code is WRITTEN, not where
 *    it is called.
 *  • An inner function can access variables of its outer
 *    (parent) functions.
 *  • Lexical Environment = Local Memory + reference to the
 *    Parent's Lexical Environment.
 *
 *
 * SCOPE CHAIN
 * ─────────────────────────────────────────────────────────────────────────────
 *  • When a variable is used, JS looks for it:
 *       current scope → parent scope → ... → global scope
 *  • If not found anywhere → ReferenceError.
 *  • The lookup NEVER goes downward (outer can't see inner).
 *
 *     ┌──────────────── GLOBAL ─────────────────────┐
 *     │  const a = 1                                │
 *     │  ┌───────────── outer() ─────────────────┐  │
 *     │  │  const b = 2                          │  │
 *     │  │  ┌────────── inner() ──────────────┐  │  │
 *     │  │  │  const c = 3                    │  │  │
 *     │  │  │  console.log(a, b, c) ✔         │  │  │
 *     │  │  └─────────────────────────────────┘  │  │
 *     │  │  console.log(c) ✘ ReferenceError      │  │
 *     │  └───────────────────────────────────────┘  │
 *     └─────────────────────────────────────────────┘
 *
 *     inner ──► outer ──► global ──► null   (scope chain)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Global scope
// ─────────────────────────────────────────────────────────────────────────────
const appName = "MyApp";          // global
function showApp() {
    console.log("Inside function:", appName); // ✔ accessible
}
showApp();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Function scope
// ─────────────────────────────────────────────────────────────────────────────
function login() {
    var token = "abc123";
    let user = "ankit";
    console.log(token, user);
}
login();
// console.log(token); // ✘ ReferenceError


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Block scope (let/const) vs var
// ─────────────────────────────────────────────────────────────────────────────
{
    let blockLet = "let in block";
    const blockConst = "const in block";
    var blockVar = "var ignores blocks";
}
console.log(blockVar);         // ✔ var leaks out of block
// console.log(blockLet);      // ✘ ReferenceError

for (let i = 0; i < 2; i++) {}
// console.log(i);             // ✘ ReferenceError
for (var j = 0; j < 2; j++) {}
console.log(j);                // 2 (leaked)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Scope chain
// ─────────────────────────────────────────────────────────────────────────────
const a = "global-a";
function outer() {
    const b = "outer-b";
    function inner() {
        const c = "inner-c";
        console.log(a, b, c); // looks up the chain ✔
    }
    inner();
}
outer();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Lexical scope = where written, NOT where called
// ─────────────────────────────────────────────────────────────────────────────
const msg = "global message";

function printMessage() {
    console.log(msg);        // looks at where printMessage is WRITTEN
}

function caller() {
    const msg = "caller message";
    printMessage();          // prints "global message" (not caller's!)
}
caller();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Shadowing
// ─────────────────────────────────────────────────────────────────────────────
/*  An inner variable with the same name HIDES the outer one. */
let color = "red";
function paint() {
    let color = "blue";      // shadows outer color
    console.log("inner:", color); // blue
}
paint();
console.log("outer:", color);     // red


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Illegal shadowing
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   let x = 1;  { var x = 2; }   ✘ SyntaxError (var crosses the
 *                                  block and clashes with let)
 *   var x = 1;  { let x = 2; }   ✔ legal
 *   let x = 1;  function f() { var x = 2; }  ✔ legal (function boundary)
 */
var shade = 1;
{
    let shade = 2;           // ✔ legal
    console.log(shade);      // 2
}
console.log(shade);          // 1


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Variable lookup fails → ReferenceError
// ─────────────────────────────────────────────────────────────────────────────
function deep() {
    try {
        console.log(notAnywhere);
    } catch (e) {
        console.log("Lookup failed:", e.message);
    }
}
deep();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Accidental globals
// ─────────────────────────────────────────────────────────────────────────────
function leak() {
    leaked = "I became global!";   // no keyword → global (sloppy mode)
}
leak();
console.log(leaked);
// In "use strict" this throws ReferenceError ✔


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Nested functions & multiple levels
// ─────────────────────────────────────────────────────────────────────────────
function level1() {
    const l1 = "L1";
    return function level2() {
        const l2 = "L2";
        return function level3() {
            return `${l1} → ${l2} → L3`;
        };
    };
}
console.log(level1()()()); // L1 → L2 → L3  (this is also a closure!)


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. var → function scope; let/const → block scope.
 *  2. Scope is decided at WRITE time (lexical), not call time.
 *  3. Lookup goes inner → outer → global, never outer → inner.
 *  4. Inner variables shadow outer ones with the same name.
 *  5. Variables without a keyword become globals (sloppy mode).
 *  6. Minimise global variables → avoid name collisions.
 *  7. Lexical environment = local memory + parent reference.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is scope?
 *   →  The region where a variable is accessible.
 *
 *  Q2. What is lexical scoping?
 *   →  Scope determined by the physical placement of code;
 *      inner functions access outer variables.
 *
 *  Q3. What is the scope chain?
 *   →  The chain of lexical environments JS walks through to
 *      resolve a variable (local → parent → global).
 *
 *  Q4. Block scope vs function scope?
 *   →  Block scope limits to {} (let/const). Function scope
 *      limits to the function body (var).
 *
 *  Q5. What is variable shadowing? Illegal shadowing?
 *   →  Inner declaration hiding an outer one. Illegal when a
 *      var in a block tries to shadow an outer let/const.
 *
 *  Q6. Output?
 *       const x = 1;
 *       function a() { console.log(x); }
 *       function b() { const x = 2; a(); }
 *       b();
 *   →  1 (lexical scope).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
