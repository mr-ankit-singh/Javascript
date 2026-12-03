/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                       ERROR HANDLING IN JAVASCRIPT                        ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHY ERROR HANDLING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • An uncaught error STOPS the program.
 *  • Error handling lets you catch problems, recover
 *    gracefully, and show useful messages to users.
 *
 *
 * TYPES OF ERRORS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Syntax errors    → code can't be parsed (caught before
 *                         running; try/catch can't help)
 *   2. Runtime errors   → happen while running (exceptions)
 *   3. Logical errors   → wrong output, no error thrown
 *
 *
 * BUILT-IN ERROR OBJECTS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────┬─────────────────────────────────────────┐
 *  │ Error          │ base type for all errors                │
 *  │ ReferenceError │ variable not defined / TDZ              │
 *  │ TypeError      │ wrong type: null.x, x() not a function  │
 *  │ SyntaxError    │ invalid code / JSON.parse("{bad")       │
 *  │ RangeError     │ value out of range: new Array(-1)       │
 *  │ URIError       │ decodeURIComponent("%")                 │
 *  │ EvalError      │ legacy, related to eval()               │
 *  │ AggregateError │ many errors at once (Promise.any)       │
 *  └────────────────┴─────────────────────────────────────────┘
 *   Every error has: name, message, stack (+ cause ES2022)
 *
 *
 * try...catch...finally FLOW
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *     try {             ← code that might fail
 *        ...  ── error? ──┐
 *     }                   ▼
 *     catch (err) {     ← runs ONLY if an error occurred
 *        ...
 *     }
 *     finally {         ← ALWAYS runs (cleanup)
 *        ...
 *     }
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Basic try...catch
// ─────────────────────────────────────────────────────────────────────────────
try {
    const user = null;
    console.log(user.name);       // TypeError
} catch (error) {
    console.log("Name   :", error.name);     // TypeError
    console.log("Message:", error.message);
}
console.log("Program continues ✔");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Built-in error types in action
// ─────────────────────────────────────────────────────────────────────────────
const tests = [
    () => undefinedVariable,              // ReferenceError
    () => (123)(),                        // TypeError
    () => JSON.parse("{bad json}"),       // SyntaxError
    () => new Array(-1),                  // RangeError
    () => decodeURIComponent("%"),        // URIError
    () => (1.5).toFixed(500),             // RangeError
];
for (const t of tests) {
    try {
        t();
    } catch (e) {
        console.log(`${e.name.padEnd(15)} → ${e.message}`);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: finally always runs
// ─────────────────────────────────────────────────────────────────────────────
function readFile() {
    console.log("Opening file...");
    try {
        throw new Error("Disk failure");
    } catch (e) {
        console.log("Error:", e.message);
        return "from catch";
    } finally {
        console.log("Closing file (finally)"); // runs even after return
    }
}
console.log(readFile());

function finallyOverride() {
    try { return "try"; }
    finally { return "finally"; }  // ⚠ overrides the try's return
}
console.log(finallyOverride());     // finally


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: throw — create your own errors
// ─────────────────────────────────────────────────────────────────────────────
function divide(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        throw new TypeError("Both arguments must be numbers");
    }
    if (b === 0) throw new RangeError("Cannot divide by zero");
    return a / b;
}
try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (e) {
    console.log(`${e.name}: ${e.message}`);
}

// You can throw anything, but ALWAYS throw Error objects (stack trace!)
try { throw "just a string"; } catch (e) { console.log(typeof e, e.stack); } // string undefined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Custom error classes
// ─────────────────────────────────────────────────────────────────────────────
class AppError extends Error {
    constructor(message, options) {
        super(message, options);
        this.name = this.constructor.name;
    }
}
class ValidationError extends AppError {
    constructor(field, message) {
        super(message);
        this.field = field;
    }
}
class NotFoundError extends AppError {
    constructor(resource) {
        super(`${resource} not found`);
        this.statusCode = 404;
    }
}

function registerUser({ email, age }) {
    if (!email?.includes("@")) throw new ValidationError("email", "Invalid email");
    if (age < 18) throw new ValidationError("age", "Must be 18+");
    return "Registered ✔";
}

for (const input of [{ email: "a@b.com", age: 20 }, { email: "bad", age: 20 }, { email: "x@y.z", age: 15 }]) {
    try {
        console.log(registerUser(input));
    } catch (e) {
        if (e instanceof ValidationError) console.log(`❌ ${e.field}: ${e.message}`);
        else throw e;          // re-throw unknown errors
    }
}
console.log(new NotFoundError("User").statusCode);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Error cause (ES2022) — wrap low-level errors
// ─────────────────────────────────────────────────────────────────────────────
function loadConfig(raw) {
    try {
        return JSON.parse(raw);
    } catch (err) {
        throw new AppError("Failed to load config", { cause: err });
    }
}
try {
    loadConfig("{oops");
} catch (e) {
    console.log(e.message, "← caused by →", e.cause.name);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Optional catch binding (ES2019)
// ─────────────────────────────────────────────────────────────────────────────
function isValidJSON(str) {
    try {
        JSON.parse(str);
        return true;
    } catch {          // no (err) needed
        return false;
    }
}
console.log(isValidJSON('{"a":1}'), isValidJSON("{a:1}")); // true false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Nested try/catch & re-throwing
// ─────────────────────────────────────────────────────────────────────────────
try {
    try {
        throw new Error("inner problem");
    } catch (e) {
        console.log("Inner caught:", e.message);
        throw new Error("outer problem", { cause: e });
    } finally {
        console.log("Inner finally");
    }
} catch (e) {
    console.log("Outer caught:", e.message, "| cause:", e.cause.message);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: try/catch does NOT catch async errors directly
// ─────────────────────────────────────────────────────────────────────────────
try {
    setTimeout(() => {
        try {
            throw new Error("async error");
        } catch (e) {
            console.log("Must catch INSIDE the callback:", e.message);
        }
    }, 0);
} catch (e) {
    console.log("Never reached");
}

// Promises → .catch() ; async/await → try/catch
Promise.reject(new Error("promise failed")).catch((e) => console.log("Promise .catch:", e.message));
(async () => {
    try {
        await Promise.reject(new Error("await failed"));
    } catch (e) {
        console.log("async/await catch:", e.message);
    }
})();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Global error handlers (last line of defence)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  BROWSER
 *    window.addEventListener("error", (e) => log(e.message));
 *    window.addEventListener("unhandledrejection", (e) => log(e.reason));
 *
 *  NODE.JS
 *    process.on("uncaughtException", (err) => { log(err); process.exit(1); });
 *    process.on("unhandledRejection", (reason) => log(reason));
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Retry pattern
// ─────────────────────────────────────────────────────────────────────────────
async function withRetry(fn, retries = 3) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            return await fn(attempt);
        } catch (e) {
            console.log(`  attempt ${attempt} failed: ${e.message}`);
            if (attempt === retries) throw e;
        }
    }
}
withRetry(async (n) => {
    if (n < 3) throw new Error("network glitch");
    return "success on attempt " + n;
}).then((r) => console.log("Retry result:", r));


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. try/catch only catches RUNTIME errors in SYNC code.
 *  2. finally always runs — use it for cleanup.
 *  3. A return in finally overrides try/catch returns.
 *  4. Always throw Error objects (they carry a stack trace).
 *  5. Extend Error for custom errors; set this.name.
 *  6. Use instanceof to handle specific error types and
 *     re-throw the rest.
 *  7. Use { cause } to wrap errors without losing info.
 *  8. Async: .catch() for promises, try/catch with await.
 *  9. Never swallow errors silently (empty catch).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What are the types of errors in JS?
 *   →  Error, ReferenceError, TypeError, SyntaxError,
 *      RangeError, URIError, EvalError, AggregateError.
 *
 *  Q2. Purpose of finally?
 *   →  Code that must run regardless of success/failure
 *      (closing connections, hiding loaders).
 *
 *  Q3. Can try/catch catch errors in setTimeout?
 *   →  No — the callback runs later on a new stack. Catch
 *      inside the callback.
 *
 *  Q4. How to create a custom error?
 *   →  class MyError extends Error { constructor(msg){
 *        super(msg); this.name = "MyError"; } }
 *
 *  Q5. ReferenceError vs TypeError?
 *   →  ReferenceError: variable doesn't exist.
 *      TypeError: value exists but operation is invalid on it.
 *
 *  Q6. What is error.cause?
 *   →  ES2022 option to attach the original error when
 *      throwing a higher-level one.
 *
 *  Q7. Can try/catch catch syntax errors?
 *   →  Not in the same script (parsing fails first). It can
 *      catch SyntaxError from JSON.parse / eval / new Function.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
