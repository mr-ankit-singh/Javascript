/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                           SYMBOLS IN JAVASCRIPT                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A SYMBOL?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A PRIMITIVE data type (ES6) whose every value is UNIQUE.
 *  • Created with Symbol("description") — NOT with `new`.
 *  • Main use: unique, collision-free object property keys.
 *
 *        Symbol("id") === Symbol("id")   → false (always unique)
 *
 *
 * KEY FEATURES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Guaranteed unique → no name clashes between libraries
 *  ✔ Symbol keys are HIDDEN from:
 *        for...in, Object.keys(), JSON.stringify()
 *  ✔ Can be read with Object.getOwnPropertySymbols()
 *     or Reflect.ownKeys()
 *  ✘ NOT truly private (just non-enumerable-ish)
 *  ✘ Can't be implicitly converted to string ("" + sym → error)
 *
 *
 * GLOBAL SYMBOL REGISTRY
 * ─────────────────────────────────────────────────────────────────────────────
 *   Symbol.for("key")    → get/create shared symbol by key
 *   Symbol.keyFor(sym)   → get key of a registry symbol
 *
 *
 * WELL-KNOWN SYMBOLS (customise built-in behaviour)
 * ─────────────────────────────────────────────────────────────────────────────
 *   Symbol.iterator       → make object iterable (for...of)
 *   Symbol.asyncIterator  → for await...of
 *   Symbol.toPrimitive    → control type conversion
 *   Symbol.toStringTag    → Object.prototype.toString output
 *   Symbol.hasInstance    → customise instanceof
 *   Symbol.species        → constructor for derived objects
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Creating symbols
// ─────────────────────────────────────────────────────────────────────────────
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(typeof id1);          // symbol
console.log(id1 === id2);         // false
console.log(id1.toString());      // Symbol(id)
console.log(id1.description);     // id
// new Symbol();                  // ✘ TypeError: Symbol is not a constructor
// "key: " + id1;           // ✘ TypeError: Cannot convert Symbol to string
console.log(`key: ${String(id1)}`); // ✔ explicit conversion


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Symbols as object keys
// ─────────────────────────────────────────────────────────────────────────────
const ID = Symbol("id");
const user = {
    name: "Ankit Singh",
    [ID]: 101,                    // symbol key (computed)
};
console.log(user[ID]);            // 101
console.log(Object.keys(user));   // [ 'name' ]  → hidden
console.log(JSON.stringify(user)); // {"name":"Ankit Singh"}
for (const k in user) console.log("for...in:", k); // only name
console.log(Object.getOwnPropertySymbols(user)); // [ Symbol(id) ]
console.log(Reflect.ownKeys(user));              // [ 'name', Symbol(id) ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Avoiding property name collisions
// ─────────────────────────────────────────────────────────────────────────────
// Imagine two libraries both want to add an "id" to the same object
const libA_id = Symbol("id");
const libB_id = Symbol("id");
const sharedObj = {};
sharedObj[libA_id] = "A-123";
sharedObj[libB_id] = "B-999";     // no overwrite!
console.log(sharedObj[libA_id], sharedObj[libB_id]);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Global registry — Symbol.for
// ─────────────────────────────────────────────────────────────────────────────
const s1 = Symbol.for("app.token");
const s2 = Symbol.for("app.token");
console.log(s1 === s2);              // true (same registry key)
console.log(Symbol.keyFor(s1));      // app.token
console.log(Symbol.keyFor(Symbol("local"))); // undefined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Enum-like constants
// ─────────────────────────────────────────────────────────────────────────────
const Status = Object.freeze({
    PENDING: Symbol("pending"),
    SUCCESS: Symbol("success"),
    ERROR: Symbol("error"),
});
function handle(status) {
    switch (status) {
        case Status.SUCCESS: return "✅ Done";
        case Status.ERROR: return "❌ Failed";
        default: return "⏳ Waiting";
    }
}
console.log(handle(Status.SUCCESS), handle("success")); // ✅ Done ⏳ Waiting (string ≠ symbol)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Symbol.iterator — make an object iterable
// ─────────────────────────────────────────────────────────────────────────────
const range = {
    from: 1,
    to: 5,
    [Symbol.iterator]() {
        let current = this.from;
        const last = this.to;
        return {
            next: () => (current <= last ? { value: current++, done: false } : { value: undefined, done: true }),
        };
    },
};
console.log([...range]);              // [1, 2, 3, 4, 5]
for (const n of range) console.log("for...of:", n);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Symbol.toPrimitive — control conversion
// ─────────────────────────────────────────────────────────────────────────────
const money = {
    amount: 500,
    currency: "INR",
    [Symbol.toPrimitive](hint) {
        if (hint === "number") return this.amount;
        if (hint === "string") return `₹${this.amount}`;
        return `${this.amount} ${this.currency}`; // "default"
    },
};
console.log(+money);          // 500         (number hint)
console.log(`${money}`);      // ₹500        (string hint)
console.log(money + "");      // 500 INR     (default hint)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Symbol.toStringTag & Symbol.hasInstance
// ─────────────────────────────────────────────────────────────────────────────
class Validator {
    get [Symbol.toStringTag]() { return "Validator"; }
}
console.log(Object.prototype.toString.call(new Validator())); // [object Validator]

class Even {
    static [Symbol.hasInstance](num) { return num % 2 === 0; }
}
console.log(4 instanceof Even, 3 instanceof Even); // true false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: "Soft private" properties in classes
// ─────────────────────────────────────────────────────────────────────────────
const _secret = Symbol("secret");
class Vault {
    constructor(value) { this[_secret] = value; }
    reveal() { return this[_secret]; }
}
const v = new Vault("gold");
console.log(v.reveal(), Object.keys(v));     // gold []
console.log(v[Object.getOwnPropertySymbols(v)[0]]); // gold → still reachable (not truly private)


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Symbol is a primitive; every Symbol() is unique.
 *  2. Don't use `new` with Symbol.
 *  3. Symbol keys are skipped by for...in, Object.keys and
 *     JSON.stringify.
 *  4. Symbol.for() creates shared/global symbols.
 *  5. Well-known symbols let you hook into language features
 *     (iteration, conversion, instanceof).
 *  6. Symbols are NOT private — use #fields for real privacy.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a Symbol and why use it?
 *   →  A unique primitive used as collision-free property keys
 *      and to customise built-in behaviours.
 *
 *  Q2. Symbol() vs Symbol.for()?
 *   →  Symbol() always creates a new unique symbol;
 *      Symbol.for(key) returns a shared symbol from the
 *      global registry.
 *
 *  Q3. Are symbol properties private?
 *   →  No — accessible via getOwnPropertySymbols/Reflect.ownKeys.
 *
 *  Q4. What is Symbol.iterator?
 *   →  A well-known symbol that defines the default iterator,
 *      making an object usable with for...of and spread.
 *
 *  Q5. Does JSON.stringify include symbol keys?
 *   →  No, they are ignored.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
