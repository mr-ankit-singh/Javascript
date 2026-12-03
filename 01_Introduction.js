/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                        INTRODUCTION TO JAVASCRIPT                         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS JAVASCRIPT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • JavaScript (JS) is a high-level, interpreted / JIT-compiled
 *    programming language.
 *  • It is the language of the web — every browser understands it.
 *  • It is single-threaded, dynamically typed & multi-paradigm
 *    (procedural, object-oriented, functional).
 *  • It is case-sensitive  →  myName and myname are different.
 *  • With Node.js it also runs on servers, desktops & IoT devices.
 *
 *
 * HISTORY / EVOLUTION
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *    1995  Brendan Eich creates "Mocha" in 10 days (Netscape)
 *      │
 *      ▼
 *    Mocha  →  LiveScript  →  JavaScript (marketing name)
 *      │
 *      ▼
 *    1997  ECMAScript 1 (standard by ECMA International)
 *      │
 *    1999  ES3   (regex, try/catch)
 *    2009  ES5   (strict mode, JSON, array methods)
 *    2015  ES6   (let/const, arrow, class, promise, modules)  ★
 *      │
 *    2016+ One new version every year (ES2016, ES2017 ... ES2025)
 *
 *    NOTE: JavaScript has NOTHING to do with Java.
 *          "ECMAScript" = the specification,
 *          "JavaScript" = the implementation of that spec.
 *
 *
 * HOW DOES JAVASCRIPT RUN?
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *    Your Code (.js)
 *         │
 *         ▼
 *    ┌───────────────── JS ENGINE ──────────────────┐
 *    │  Parser → AST → Interpreter (bytecode)       │
 *    │                    │                         │
 *    │                    ▼  (hot code)             │
 *    │            Optimizing JIT Compiler           │
 *    │                    │                         │
 *    │                    ▼                         │
 *    │              Machine Code                    │
 *    └──────────────────────────────────────────────┘
 *
 *    Popular engines:
 *      V8             → Chrome, Edge, Node.js, Deno
 *      SpiderMonkey   → Firefox
 *      JavaScriptCore → Safari, Bun
 *
 *
 * RUNTIME ENVIRONMENT
 * ─────────────────────────────────────────────────────────────────────────────
 *    Engine alone only understands the language. The RUNTIME
 *    adds extra powers (APIs):
 *
 *      Browser Runtime  = Engine + DOM + fetch + setTimeout + ...
 *      Node.js Runtime  = Engine + fs + http + process + ...
 *
 *
 * WHY USE JAVASCRIPT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Only language that runs natively in every browser.
 *  ✔ Full-stack with one language (React + Node.js).
 *  ✔ Mobile apps (React Native), Desktop apps (Electron).
 *  ✔ Huge ecosystem (npm — largest package registry).
 *  ✔ Easy to start, very deep to master.
 *
 *
 * WHAT CAN JAVASCRIPT DO?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Change HTML content & CSS styles dynamically.
 *  • React to user actions (click, type, scroll).
 *  • Talk to servers (fetch data without reloading page).
 *  • Store data in the browser (localStorage).
 *  • Build servers, APIs, CLIs, games, AI apps ...
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Your first JavaScript statement
// ─────────────────────────────────────────────────────────────────────────────
console.log("Hello, JavaScript World! 👋");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: JavaScript is case-sensitive
// ─────────────────────────────────────────────────────────────────────────────
let language = "JavaScript";
let Language = "Java";
console.log(language); // JavaScript
console.log(Language); // Java  → completely different variable


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Dynamically typed — a variable can hold any type
// ─────────────────────────────────────────────────────────────────────────────
let data = 10;
console.log(typeof data); // number
data = "ten";
console.log(typeof data); // string
data = true;
console.log(typeof data); // boolean


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Functions to interact with the user (BROWSER ONLY)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   alert("Hello")           → shows a message, returns undefined
 *   prompt("Your name?")     → returns typed text OR null (cancel/Esc)
 *   confirm("Are you sure?") → returns true (OK) / false (Cancel)
 *
 *   These are part of the BROWSER (window object), not the
 *   language itself — so they do NOT exist in Node.js.
 */
if (typeof window !== "undefined") {
    // const name = prompt("What is your name?");
    // alert("Welcome " + name);
} else {
    console.log("alert/prompt/confirm are not available in Node.js");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Where am I running? (Browser vs Node)
// ─────────────────────────────────────────────────────────────────────────────
const environment = typeof window !== "undefined" ? "Browser" : "Node.js";
console.log("Running in:", environment);
console.log("globalThis works everywhere:", typeof globalThis); // object


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JS is single-threaded → executes one thing at a time.
 *  2. JS is dynamically typed → type is decided at runtime.
 *  3. ECMAScript is the standard; JavaScript implements it.
 *  4. Engine (V8) ≠ Runtime (Browser / Node).
 *  5. alert/prompt/confirm/DOM are Web APIs, not core JS.
 *  6. Modern engines use JIT compilation, so JS is not
 *     "purely interpreted" anymore.
 *  7. globalThis = universal global object (window in browser,
 *     global in Node).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is JavaScript?
 *   →  A high-level, single-threaded, dynamically typed,
 *      JIT-compiled, multi-paradigm language used for web,
 *      server and app development.
 *
 *  Q2. Is JavaScript interpreted or compiled?
 *   →  Both. Engines first interpret to bytecode and then JIT
 *      compile frequently used ("hot") code to machine code.
 *
 *  Q3. Difference between Java and JavaScript?
 *   →  Unrelated languages. Java is statically typed, compiled
 *      to bytecode for JVM, class-based. JS is dynamically typed,
 *      prototype-based and runs in browsers/Node.
 *
 *  Q4. What is ECMAScript?
 *   →  The official specification (ECMA-262) that defines how
 *      JavaScript should work. ES6 = ECMAScript 2015.
 *
 *  Q5. What is a JavaScript engine? Name a few.
 *   →  Program that executes JS code. V8 (Chrome/Node),
 *      SpiderMonkey (Firefox), JavaScriptCore (Safari).
 *
 *  Q6. What is the difference between engine and runtime?
 *   →  Engine executes the language. Runtime = engine + extra
 *      APIs (DOM, timers, fetch in browser; fs, http in Node).
 *
 *  Q7. Why is JS called single-threaded?
 *   →  It has one call stack, so it executes one piece of code
 *      at a time. Async work is handled by the runtime + event
 *      loop (covered in file 46).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
