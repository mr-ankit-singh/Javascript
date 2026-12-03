/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                  MODULES IN JAVASCRIPT (ESM & COMMONJS)                   ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A MODULE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A module is simply ONE FILE with its OWN SCOPE that can EXPORT values
 *    and IMPORT values from other files.
 *  • Benefits:
 *      ✔ Organisation  → split a big program into small files
 *      ✔ Encapsulation → variables are PRIVATE unless exported
 *      ✔ Reusability   → share code across files & projects
 *      ✔ No global pollution / naming conflicts
 *
 *
 * HOW MODULES CONNECT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *     📄 math.js                              📄 main.js
 *   ┌────────────────────────────┐        ┌──────────────────────────────┐
 *   │ const secret = 42;  private│        │ import Calc, { PI, add }     │
 *   │                            │        │        from "./math.js";     │
 *   │ export const PI = 3.14; ───┼──────► │                              │
 *   │ export function add() {} ──┼──────► │ add(2, 3);   // 5            │
 *   │ export default class Calc ─┼──────► │ new Calc();                  │
 *   └────────────────────────────┘        │ secret;      // ✘ not visible│
 *                                         └──────────────────────────────┘
 *
 *
 * HISTORY
 * ─────────────────────────────────────────────────────────────────────────────
 *    Global <script> files  →  IIFE / Module pattern  →  CommonJS (Node, 2009)
 *       →  AMD / RequireJS  →  ES Modules (ES2015, the official standard ✔)
 *
 *
 * TWO MODULE SYSTEMS YOU MUST KNOW
 * ─────────────────────────────────────────────────────────────────────────────
 *   ES MODULES (ESM)  → import / export        browsers + modern Node  ✔
 *   COMMONJS (CJS)    → require / module.exports   Node's original system
 *
 *
 * ESM vs COMMONJS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────┬──────────────────────┬─────────────────────────┐
 *  │ Feature              │ ES Modules           │ CommonJS                │
 *  ├──────────────────────┼──────────────────────┼─────────────────────────┤
 *  │ Syntax               │ import / export      │ require / exports       │
 *  │ Loading              │ async, static        │ sync, dynamic           │
 *  │ Analysed at          │ parse time           │ runtime                 │
 *  │ Tree-shaking         │ ✔                    │ ✘ (hard)               │
 *  │ Top-level await      │ ✔                    │ ✘                      │
 *  │ Strict mode          │ always               │ optional                │
 *  │ `this` at top level  │ undefined            │ module.exports ({})     │
 *  │ Imported values      │ LIVE read-only links │ copies (a snapshot)     │
 *  │ File extension (Node)│ .mjs / "type":"module│ .cjs / default .js      │
 *  │ Browser support      │ ✔ native             │ ✘ (needs a bundler)    │
 *  └──────────────────────┴──────────────────────┴─────────────────────────┘
 *
 *  ▶ This file runs as CommonJS (plain .js). We still demo REAL ES modules
 *    by creating them from strings with dynamic import("data:...").
 *    So everything is explained in ONE file — no extra files needed.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

// ═════════════════════════════════════════════════════════════════════════════
//  PART A — COMMONJS (CJS): NODE'S ORIGINAL SYSTEM
// ═════════════════════════════════════════════════════════════════════════════

/*
 * CJS SYNTAX
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   📄 utils.js                              📄 app.js
 *   ┌─────────────────────────────────┐    ┌──────────────────────────────┐
 *   │ const VERSION = "1.0.0";        │    │ const utils =                │
 *   │ function greet(n) {             │    │     require("./utils.js");   │
 *   │   return "Hello " + n;          │    │ utils.greet("Ankit Singh");  │
 *   │ }                               │    │                              │
 *   │ module.exports = {              │    │ // or destructure:           │
 *   │   greet, VERSION                │    │ const { greet } =            │
 *   │ };                              │    │     require("./utils.js");   │
 *   └─────────────────────────────────┘    └──────────────────────────────┘
 *
 *   Option 1:  module.exports = { greet, VERSION };    ✔ export many at once
 *   Option 2:  exports.greet = greet;                  ✔ add one by one
 *   ✘ WRONG :  exports = { greet };                    breaks the link!
 *
 *
 * WHAT NODE DOES BEHIND THE SCENES
 * ─────────────────────────────────────────────────────────────────────────────
 *   Every CommonJS file is wrapped in a function before it runs:
 *
 *     (function (exports, require, module, __filename, __dirname) {
 *         // ← your file's code goes here
 *     });
 *
 *   → that's why top-level variables are private to the file, and why
 *     module, exports, require, __dirname "magically" exist.
 */

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A1: Real require() with Node's built-in modules
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n── PART A: COMMONJS ──");
const path = require("path");
const { basename } = require("path"); // destructured require
console.log(path.extname("photo.png")); // ".png"
console.log(basename("/users/ankit/notes.txt")); // "notes.txt"
console.log(require("path") === path); // true  ← cached module

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A2: The module wrapper — these exist in every CJS file
// ─────────────────────────────────────────────────────────────────────────────
console.log(typeof module); // "object"
console.log(typeof exports); // "object"
console.log(typeof require); // "function"
console.log(exports === module.exports); // true  ← same object
console.log(this === module.exports); // true  ← `this` at top
console.log(path.basename(__filename)); // "40_Modules.js"

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A3: Build our OWN mini require() to see how it works ★
// ─────────────────────────────────────────────────────────────────────────────
/*  Our fake "file system": file name → source code.
 *  (new Function is used ONLY to imitate Node's wrapper for learning.)   */
const fakeFiles = {
  "utils.js": `
        const VERSION = "1.0.0";
        let loadCount = 0;
        loadCount++;                              // runs once per load
        function greet(name) { return "Hello " + name; }
        module.exports = { greet, VERSION, getLoads: () => loadCount };
    `,
  "counter.js": `
        let count = 0;
        exports.count = count;                    // a COPY of the value
        exports.increment = () => { count++; exports.current = count; };
    `,
  "broken.js": `
        exports = { greet: () => "hi" };          // ✘ reassigning exports
    `,
};
const cache = {};

function miniRequire(name) {
  if (cache[name]) return cache[name].exports; // ① cached?
  const module = { exports: {} }; // ② new module
  cache[name] = module;
  const params = ["exports", "require", "module"];
  const wrapper = new Function(...params, fakeFiles[name]);
  wrapper(module.exports, miniRequire, module); // ③ run the code
  return module.exports; // ④ return exports
}

const utils = miniRequire("utils.js");
console.log(utils.greet("Ankit Singh")); // "Hello Ankit Singh"
console.log(utils.VERSION); // "1.0.0"
console.log(miniRequire("utils.js") === utils); // true  ← cached
console.log(utils.getLoads()); // 1     ← ran only once

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A4: CommonJS gives COPIES, not live bindings
// ─────────────────────────────────────────────────────────────────────────────
const counter = miniRequire("counter.js");
counter.increment();
counter.increment();
console.log(counter.count); // 0  ← old copy (vs ESM: 2)
console.log(counter.current); // 2  ← only if re-exported

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A5: The classic `exports = {...}` mistake
// ─────────────────────────────────────────────────────────────────────────────
/*
 *    module.exports ──► { }  ◄── exports        (both point to same object)
 *
 *    exports = { greet };   →  exports ──► { greet }   (new object)
 *                              module.exports ──► { }  ← this is returned!
 */
console.log(miniRequire("broken.js")); // {}  ← greet is lost

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A6: ESM ⇄ CommonJS interoperability (reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   In an ES module (.mjs):
 *     import utils from "./utils.cjs";          ✔ default = module.exports
 *     import { greet } from "./utils.cjs";      ✔ usually works (named)
 *     import { createRequire } from "node:module";
 *     const require = createRequire(import.meta.url);   // require in ESM
 *
 *   In a CommonJS file (.cjs / .js):
 *     const mod = await import("./math.mjs");   ✔ dynamic import works
 *     require("./math.mjs");                    ✔ Node 22+ (sync ESM only)
 */

// ═════════════════════════════════════════════════════════════════════════════
//  PART B — ES MODULES (ESM): THE STANDARD
// ═════════════════════════════════════════════════════════════════════════════

/*
 * ESM SYNTAX CHEAT SHEET
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   ── EXPORTING ────────────────────────────────────────────────────────────
 *   export const PI = 3.14;                  named export (inline)
 *   export function add(a, b) {}             named export (inline)
 *   const sq = (n) => n * n;
 *   export { sq, sq as square };             export list + rename
 *   export default class Calculator {}       default export (max ONE)
 *   export { add } from "./math.js";         re-export (barrel files)
 *   export * from "./math.js";               re-export everything named
 *
 *   ── IMPORTING ────────────────────────────────────────────────────────────
 *   import Calculator from "./math.js";      default  (any name, no { })
 *   import { PI, add } from "./math.js";     named    (exact names in { })
 *   import { add as sum } from "./math.js";  rename
 *   import * as MathLib from "./math.js";    namespace object
 *   import Calc, { PI } from "./math.js";    default + named together
 *   import "./polyfills.js";                 run file only (side effects)
 *   const mod = await import("./math.js");   dynamic import → Promise
 *
 *   ── RUNNING ESM ──────────────────────────────────────────────────────────
 *   Browser : <script type="module" src="main.js"></script>
 *   Node    : name files .mjs  OR  add "type": "module" in package.json
 */

// Helper: turn source code into an importable ES module URL.
// (In a real project these would be separate files like math.js.)
const moduleURL = (code) => "data:text/javascript," + encodeURIComponent(code);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE B1: Exporting — this string is our "📄 math.js" file
// ─────────────────────────────────────────────────────────────────────────────
const mathSource = `
    const secret = "only visible inside math.js";   // NOT exported → private

    export const PI = 3.14159;                       // named export
    export function add(a, b) { return a + b; }      // named export
    const square = (n) => n * n;
    export { square, square as sq };                 // export list + rename

    export let counter = 0;                          // for live-binding demo
    export function increment() { counter++; }

    export default class Calculator {                // default export
        multiply(a, b) { return a * b; }
    }
`;
const mathURL = moduleURL(mathSource);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE B2: Importing — static import syntax inside "📄 main.js"
// ─────────────────────────────────────────────────────────────────────────────
/*  This module uses the REAL static `import` statements.
 *  It imports from math.js (its URL is injected below).                    */
const mainSource = `
    import Calculator, { PI, add } from "${mathURL}";   // default + named
    import { square as sqr } from "${mathURL}";        // rename on import
    import * as MathLib from "${mathURL}";             // namespace

    export const results = {
        PI,
        sum: add(2, 3),
        squared: sqr(4),
        product: new Calculator().multiply(6, 7),
        namespaceKeys: Object.keys(MathLib),
        secretVisible: typeof secret !== "undefined",
        thisAtTopLevel: String(this),                  // undefined in ESM
    };
`;

(async () => {
  const { results } = await import(moduleURL(mainSource));
  console.log("\n── PART B: ES MODULES ──");
  console.log(results.PI); // 3.14159
  console.log(results.sum); // 5
  console.log(results.squared); // 16
  console.log(results.product); // 42
  console.log(results.namespaceKeys);
  // → ["PI", "add", "counter", "default", "increment", "sq", "square"]
  console.log(results.secretVisible); // false  ← private stays private
  console.log(results.thisAtTopLevel); // "undefined"

  // ─────────────────────────────────────────────────────────────────────
  // 📌 EXAMPLE B3: Dynamic import() — returns a Promise of the module
  // ─────────────────────────────────────────────────────────────────────
  /*  Use it for lazy loading / conditional loading:
   *    button.onclick = async () => {
   *        const { openChart } = await import("./chart.js");  // on demand
   *        openChart();
   *    };                                → smaller first page load       */
  const MathModule = await import(mathURL);
  console.log(typeof MathModule.default); // "function"  ← the class
  console.log(MathModule.add(10, 5)); // 15

  // ─────────────────────────────────────────────────────────────────────
  // 📌 EXAMPLE B4: Modules run ONCE and are cached
  // ─────────────────────────────────────────────────────────────────────
  const again = await import(mathURL);
  console.log(again === MathModule); // true  ← same module instance

  // ─────────────────────────────────────────────────────────────────────
  // 📌 EXAMPLE B5: LIVE bindings — imports always see the current value
  // ─────────────────────────────────────────────────────────────────────
  console.log(MathModule.counter); // 0
  MathModule.increment();
  MathModule.increment();
  console.log(MathModule.counter); // 2  ← updated value, not a copy

  // Imports are READ-ONLY from the importing side
  try {
    (() => {
      "use strict"; // ESM code is always strict
      MathModule.counter = 100;
    })();
  } catch (e) {
    console.log(e.constructor.name); // "TypeError"
  }
  console.log(MathModule.counter); // 2  ← unchanged

  // ─────────────────────────────────────────────────────────────────────
  // 📌 EXAMPLE B6: Re-exporting — "barrel" index file
  // ─────────────────────────────────────────────────────────────────────
  /*  📄 utils/index.js collects exports from many files so users write
   *     import { add, PI } from "./utils/index.js";  (one import line)  */
  const barrel = await import(
    moduleURL(`
        export { add, PI } from "${mathURL}";
        export { default as Calc } from "${mathURL}";
    `)
  );
  console.log(Object.keys(barrel)); // ["Calc", "PI", "add"]

  // ─────────────────────────────────────────────────────────────────────
  // 📌 EXAMPLE B7: Top-level await & import.meta (ESM only)
  // ─────────────────────────────────────────────────────────────────────
  const tla = await import(
    moduleURL(`
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        await wait(10);                       // top-level await ✔
        export const ready = true;
        export const metaType = typeof import.meta.url;
    `)
  );
  console.log(tla.ready); // true
  console.log(tla.metaType); // "string"
})();

// ═════════════════════════════════════════════════════════════════════════════
//  PART C — MODULES IN THE BROWSER
// ═════════════════════════════════════════════════════════════════════════════
/*
 *   <script type="module" src="main.js"></script>
 *
 *   ✔ type="module" scripts are DEFERRED automatically
 *   ✔ always strict mode, own scope (no globals leak)
 *   ✔ executed once even if included twice
 *   ✘ need a web server (Live Server) — file:// is blocked by CORS
 *   ✘ import paths must be relative ("./x.js") or full URLs; bare names
 *     like "lodash" need a bundler (Vite) or an import map:
 *
 *       <script type="importmap">
 *         { "imports": {
 *             "lodash": "https://cdn.jsdelivr.net/npm/lodash-es/+esm"
 *         } }
 *       </script>
 *
 *   <script nomodule src="legacy.js"></script>  → only old browsers run this
 */

/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. ESM (import/export) is the official standard — prefer it in new code.
 *  2. Only ONE default export per module; unlimited named exports.
 *  3. Static import statements are hoisted and must be at the top level;
 *     use import() for lazy / conditional loading.
 *  4. ESM imports are LIVE, READ-ONLY bindings; CommonJS gives copies.
 *  5. Modules execute ONCE and are cached for every later import/require.
 *  6. Every CJS file is wrapped in a function → module, exports, require,
 *     __filename, __dirname.
 *  7. Never write exports = {...}; use module.exports = {...}.
 *  8. In browsers modules need a server (not file://) and are deferred.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. ES Modules vs CommonJS?
 *   →  import/export vs require; static & async vs dynamic & sync;
 *      live bindings vs copies; tree-shakeable; top-level await (see table).
 *
 *  Q2. Named vs default export?
 *   →  Named: many per file, imported with exact names in { }.
 *      Default: one per file, imported with any name, no braces.
 *
 *  Q3. module.exports vs exports?
 *   →  exports is a shortcut reference to module.exports. Reassigning
 *      exports breaks the link; require() returns module.exports.
 *
 *  Q4. What happens if a module is imported twice?
 *   →  It runs once; every importer gets the same cached instance.
 *
 *  Q5. What is dynamic import()?
 *   →  A function-like expression returning a Promise of the module, used
 *      for lazy loading and code splitting.
 *
 *  Q6. What is tree-shaking and why does it need ESM?
 *   →  Removing unused exports at build time; possible because ESM imports
 *      are static and can be analysed without running code.
 *
 *  Q7. How does Node give each file its own scope?
 *   →  It wraps the file in a function (the module wrapper).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
