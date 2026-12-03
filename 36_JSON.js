/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                     JSON — JAVASCRIPT OBJECT NOTATION                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS JSON?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A lightweight TEXT format for storing & exchanging data.
 *  • Language-independent (used by APIs, configs, databases).
 *  • Syntax inspired by JS objects, but STRICTER.
 *
 *
 * JSON RULES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Keys MUST be in "double quotes"
 *  ✔ Strings MUST use "double quotes"
 *  ✔ Allowed values: string, number, boolean, null,
 *    object {}, array []
 *  ✘ No functions, undefined, Symbol, Date objects, NaN,
 *    Infinity, comments, trailing commas, single quotes
 *
 *     Valid JSON                      JS object (not JSON)
 *     ─────────────                   ─────────────────────
 *     {                               {
 *       "name": "Ankit Singh",          name: 'Ankit Singh',
 *       "age": 22,                      age: 22,
 *       "skills": ["JS"],               greet() {},
 *       "active": true                  date: new Date(),
 *     }                               }
 *
 *
 * TWO MAIN METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *    JS Object  ── JSON.stringify(obj, replacer, space) ──►  JSON string
 *    JS Object  ◄──────── JSON.parse(str, reviver) ───────  JSON string
 *
 *
 * HOW stringify TREATS SPECIAL VALUES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌─────────────────────┬──────────────────┬────────────────┐
 *  │ Value               │ In object        │ In array       │
 *  ├─────────────────────┼──────────────────┼────────────────┤
 *  │ undefined           │ key omitted      │ null           │
 *  │ function            │ key omitted      │ null           │
 *  │ Symbol              │ key omitted      │ null           │
 *  │ NaN / Infinity      │ null             │ null           │
 *  │ Date                │ ISO string       │ ISO string     │
 *  │ Map / Set           │ {}               │ {}             │
 *  │ BigInt              │ ✘ TypeError      │ ✘ TypeError    │
 *  │ circular reference  │ ✘ TypeError      │ ✘ TypeError    │
 *  └─────────────────────┴──────────────────┴────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: JSON.stringify basics
// ─────────────────────────────────────────────────────────────────────────────
const user = { name: "Ankit Singh", age: 22, skills: ["JS", "React"], active: true, spouse: null };
const json = JSON.stringify(user);
console.log(json);                // {"name":"Ankit Singh","age":22,...}
console.log(typeof json);         // string

console.log(JSON.stringify("hello")); // "\"hello\""
console.log(JSON.stringify(42));      // "42"
console.log(JSON.stringify([1, "a", true])); // [1,"a",true]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: JSON.parse basics
// ─────────────────────────────────────────────────────────────────────────────
const text = '{"id":1,"title":"Learn JSON","done":false,"tags":["js","api"]}';
const todo = JSON.parse(text);
console.log(todo.title, todo.tags[1]); // Learn JSON api

// Invalid JSON throws SyntaxError → always use try/catch
function safeParse(str, fallback = null) {
    try {
        return JSON.parse(str);
    } catch (err) {
        console.log("Invalid JSON:", err.message);
        return fallback;
    }
}
safeParse("{name: 'Ankit Singh'}");         // keys/strings not double-quoted
safeParse('{"a":1,}');               // trailing comma
console.log(safeParse("[1,2]"));     // [1, 2]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Special values with stringify
// ─────────────────────────────────────────────────────────────────────────────
const tricky = {
    u: undefined,
    f() {},
    s: Symbol("x"),
    n: NaN,
    i: Infinity,
    d: new Date(Date.UTC(2025, 0, 1)),
    m: new Map([["a", 1]]),
    arr: [undefined, () => {}, NaN],
};
console.log(JSON.stringify(tricky));
// {"n":null,"i":null,"d":"2025-01-01T00:00:00.000Z","m":{},
//  "arr":[null,null,null]}

try {
    JSON.stringify({ big: 10n });
} catch (e) {
    console.log("BigInt:", e.message);
}

const circular = { name: "loop" };
circular.self = circular;
try {
    JSON.stringify(circular);
} catch (e) {
    console.log("Circular:", e.message.split("\n")[0]);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Pretty printing (space argument)
// ─────────────────────────────────────────────────────────────────────────────
console.log(JSON.stringify(user, null, 2));    // 2-space indent
console.log(JSON.stringify({ a: 1 }, null, "\t--"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Replacer — filter / transform while stringifying
// ─────────────────────────────────────────────────────────────────────────────
const account = { username: "ankit", password: "s3cret", balance: 5000 };

// Array replacer → whitelist keys
console.log(JSON.stringify(account, ["username", "balance"]));

// Function replacer → custom logic
const masked = JSON.stringify(account, (key, value) => (key === "password" ? "******" : value));
console.log(masked);

// Make BigInt serialisable
console.log(JSON.stringify({ big: 12345678901234567890n }, (k, v) => (typeof v === "bigint" ? v.toString() : v)));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Reviver — transform while parsing
// ─────────────────────────────────────────────────────────────────────────────
const eventJSON = '{"title":"Launch","date":"2025-08-15T10:00:00.000Z","seats":"120"}';
const event = JSON.parse(eventJSON, (key, value) => {
    if (key === "date") return new Date(value);   // string → Date
    if (key === "seats") return Number(value);    // string → number
    return value;
});
console.log(event.date instanceof Date, event.date.getUTCFullYear(), typeof event.seats);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: toJSON — custom serialisation
// ─────────────────────────────────────────────────────────────────────────────
class Money {
    constructor(amount, currency) { this.amount = amount; this.currency = currency; }
    toJSON() { return `${this.amount} ${this.currency}`; }
}
console.log(JSON.stringify({ price: new Money(499, "INR") })); // {"price":"499 INR"}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Deep copy using JSON (and its limits)
// ─────────────────────────────────────────────────────────────────────────────
const original = { a: 1, nested: { b: 2 }, date: new Date(), fn() {} };
const copy = JSON.parse(JSON.stringify(original));
copy.nested.b = 99;
console.log(original.nested.b);             // 2 → deep copied ✔
console.log(typeof copy.date, copy.fn);     // string undefined ✘ lost info
const better = structuredClone({ a: 1, nested: { b: 2 }, date: new Date() });
console.log(better.date instanceof Date);   // true ✔


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Real-world — localStorage & fetch
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   // Save
 *   localStorage.setItem("user", JSON.stringify(user));
 *   // Load
 *   const saved = JSON.parse(localStorage.getItem("user") ?? "null");
 *
 *   // Send to API
 *   fetch("/api/users", {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify(user),
 *   });
 *   // Read API response
 *   const data = await response.json();   // = JSON.parse(text)
 */

// Comparing objects quickly (only when key order is the same!)
console.log(JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ a: 1, b: 2 })); // true
console.log(JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ b: 2, a: 1 })); // false ⚠


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JSON is a string format; keys & strings use " " only.
 *  2. stringify drops undefined/functions/symbols in objects
 *     and turns them into null in arrays.
 *  3. NaN/Infinity → null; Date → ISO string; Map/Set → {}.
 *  4. Circular references & BigInt throw TypeError.
 *  5. Always wrap JSON.parse in try/catch.
 *  6. replacer filters output; reviver transforms input.
 *  7. Define toJSON() to control how an object serialises.
 *  8. Prefer structuredClone over JSON for deep copies.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between JSON and a JS object?
 *   →  JSON is a text format with strict rules (double-quoted
 *      keys, limited types); a JS object is an in-memory
 *      structure that can hold functions, undefined, etc.
 *
 *  Q2. What do JSON.stringify and JSON.parse do?
 *   →  stringify converts a value to a JSON string; parse
 *      converts a JSON string back to a value.
 *
 *  Q3. What happens to functions/undefined in stringify?
 *   →  Omitted in objects, become null in arrays.
 *
 *  Q4. How to handle circular references?
 *   →  Use a replacer with a WeakSet to skip seen objects, or
 *      libraries like flatted.
 *
 *  Q5. What is the reviver parameter?
 *   →  A function called for each key/value during parse to
 *      transform values (e.g., strings → Date).
 *
 *  Q6. Why is JSON deep copy not reliable?
 *   →  Loses functions, undefined, Dates, Maps, Sets, Infinity
 *      and fails on circular references.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
