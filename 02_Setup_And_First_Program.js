/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║               SETUP, FIRST PROGRAM, COMMENTS & STRICT MODE                ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHERE CAN WE WRITE JAVASCRIPT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Browser Console  → F12 → Console tab (quick testing)
 *  2. Inside HTML      → <script> tag
 *  3. External file    → <script src="app.js"></script>  ✔ best
 *  4. Node.js          → node app.js   (terminal)
 *
 *
 * 3 WAYS TO ADD JS IN HTML
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   ① Inline     <button onclick="alert('Hi')">Click</button>
 *                 ✘ mixes HTML & JS — avoid
 *
 *   ② Internal   <script>
 *                    console.log("Hello");
 *                 </script>
 *
 *   ③ External   <script src="app.js"></script>
 *                 ✔ clean, cacheable, reusable
 *
 *
 * SCRIPT LOADING:  normal vs async vs defer
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   <script src="a.js">          HTML parsing STOPS, script is
 *                                downloaded + executed, then
 *                                parsing continues.
 *
 *   <script async src="a.js">    Downloads in parallel, executes
 *                                AS SOON AS downloaded (may
 *                                interrupt parsing). Order NOT
 *                                guaranteed. Good for analytics.
 *
 *   <script defer src="a.js">    Downloads in parallel, executes
 *                                AFTER HTML is parsed, in order.
 *                                ✔ Best for most app scripts.
 *
 *   <script type="module">       Deferred by default.
 *
 *     Timeline
 *     normal : HTML ███▌   ⬇⚙   ███████
 *     async  : HTML ██████⚙██████        (⬇ parallel)
 *     defer  : HTML █████████████ ⚙      (⬇ parallel)
 *
 *
 * CONSOLE METHODS (Debugging toolbox)
 * ─────────────────────────────────────────────────────────────────────────────
 *   console.log()     normal output
 *   console.info()    info message
 *   console.warn()    yellow warning
 *   console.error()   red error
 *   console.table()   prints arrays/objects as a table
 *   console.group()   groups logs together
 *   console.time()    measure execution time
 *   console.count()   counts how many times it ran
 *   console.assert()  logs only when condition is false
 *   console.dir()     shows object properties
 *   console.clear()   clears the console
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Comments
// ─────────────────────────────────────────────────────────────────────────────

// This is a single-line comment

/*
   This is a
   multi-line comment
*/

/**
 * JSDoc comment — documents functions (editors show hints)
 * @param {number} a first number
 * @param {number} b second number
 * @returns {number} sum
 */
function add(a, b) {
    return a + b;
}
console.log(add(2, 3)); // 5


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Statements & Semicolons (ASI)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • A statement is one instruction.  let x = 5;
 *  • Semicolons are optional because of ASI
 *    (Automatic Semicolon Insertion) — but ASI can trick you.
 */
function getUser() {
    return          // ⚠ ASI inserts ";" here!
    {
        name: "Khushi"
    };
}
console.log(getUser()); // undefined  (not the object!)

function getUserCorrect() {
    return {        // ✔ keep the "{" on the same line
        name: "Khushi"
    };
}
console.log(getUserCorrect()); // { name: 'Khushi' }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Console methods in action
// ─────────────────────────────────────────────────────────────────────────────
console.info("Info message");
console.warn("Warning message");
console.error("Error message");

console.table([
    { name: "Ankit Singh", age: 22 },
    { name: "Nandini", age: 25 },
]);

console.group("User Details");
console.log("Name: Ankit Singh");
console.log("Age : 22");
console.groupEnd();

console.time("loop");
for (let i = 0; i < 1e6; i++) {}
console.timeEnd("loop"); // loop: 2.1ms

console.count("clicked"); // clicked: 1
console.count("clicked"); // clicked: 2

console.assert(1 === 2, "1 is not equal to 2"); // prints because false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Strict Mode  ("use strict")
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • Introduced in ES5. Turns silent mistakes into ERRORS.
 *  • Add "use strict"; at the TOP of a file or function.
 *  • ES6 classes & modules are strict by default.
 *
 *   What strict mode changes:
 *   ┌───────────────────────────────┬──────────────┬──────────────┐
 *   │ Action                        │ Sloppy mode  │ Strict mode  │
 *   ├───────────────────────────────┼──────────────┼──────────────┤
 *   │ x = 10 (undeclared)           │ creates glob │ ReferenceErr │
 *   │ this in plain function        │ window/global│ undefined    │
 *   │ duplicate param names         │ allowed      │ SyntaxError  │
 *   │ write to read-only property   │ silent fail  │ TypeError    │
 *   │ delete undeletable property   │ silent fail  │ TypeError    │
 *   │ with statement                │ allowed      │ SyntaxError  │
 *   │ octal literal 010             │ allowed      │ SyntaxError  │
 *   └───────────────────────────────┴──────────────┴──────────────┘
 */
function sloppy() {
    accidentalGlobal = "oops"; // creates a global variable silently
    return this === undefined;
}
sloppy();
console.log(typeof accidentalGlobal); // string  (leaked!)

function strict() {
    "use strict";
    try {
        undeclaredVar = 5; // ✘ ReferenceError
    } catch (err) {
        console.log("Strict mode caught:", err.message);
    }
    return this; // undefined in strict mode
}
console.log(strict()); // undefined


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Prefer external JS files + "defer" attribute.
 *  2. async → order not guaranteed; defer → order guaranteed.
 *  3. Never put "{" on next line after return (ASI trap).
 *  4. Always use strict mode (or modules, which are strict).
 *  5. console.table / console.time are great debugging tools.
 *  6. Put <script> at the end of <body> if not using defer.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between async and defer?
 *   →  Both download in parallel. async executes immediately
 *      after download (no order). defer executes after HTML
 *      parsing finishes, in document order.
 *
 *  Q2. What is "use strict"? Benefits?
 *   →  Opt-in restricted mode. Prevents accidental globals,
 *      makes `this` undefined in plain functions, throws on
 *      silent errors, forbids duplicate params & `with`.
 *
 *  Q3. What is ASI?
 *   →  Automatic Semicolon Insertion — the parser adds missing
 *      semicolons. Can cause bugs like `return` on its own line.
 *
 *  Q4. Why place scripts at the bottom of <body>?
 *   →  So the HTML is parsed & elements exist before the script
 *      tries to access them, and the page renders faster.
 *
 *  Q5. Are ES modules strict by default?
 *   →  Yes. Classes and modules are always strict.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
