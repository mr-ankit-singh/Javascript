/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                     PROXY & REFLECT (METAPROGRAMMING)                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A PROXY?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A Proxy WRAPS an object and INTERCEPTS operations on it
 *    (get, set, delete, function call, `in`, ...).
 *  • Lets you customise fundamental behaviour → validation,
 *    logging, default values, reactivity (Vue 3!), access
 *    control.
 *
 *      const proxy = new Proxy(target, handler);
 *                               │        │
 *                   original object   object of "traps"
 *
 *      code ──► proxy ──(trap)──► target
 *
 *
 * COMMON TRAPS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────────┬──────────────────────────────────┐
 *  │ Trap               │ Intercepts                       │
 *  ├────────────────────┼──────────────────────────────────┤
 *  │ get                │ proxy.prop  /  proxy[key]        │
 *  │ set                │ proxy.prop = value               │
 *  │ has                │ "prop" in proxy                  │
 *  │ deleteProperty     │ delete proxy.prop                │
 *  │ apply              │ proxy(...args)  (function target)│
 *  │ construct          │ new proxy(...)                   │
 *  │ ownKeys            │ Object.keys, for...in            │
 *  │ getOwnPropertyDesc.│ Object.getOwnPropertyDescriptor  │
 *  │ defineProperty     │ Object.defineProperty            │
 *  └────────────────────┴──────────────────────────────────┘
 *
 *
 * WHAT IS REFLECT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A built-in object with static methods that mirror every
 *    proxy trap: Reflect.get, Reflect.set, Reflect.has ...
 *  • Used inside traps to perform the DEFAULT behaviour
 *    correctly (handles receivers/getters properly).
 *  • Returns booleans instead of throwing (Reflect.set,
 *    Reflect.defineProperty).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Basic get/set traps (logging)
// ─────────────────────────────────────────────────────────────────────────────
const user = { name: "Ankit Singh", age: 22 };
const logged = new Proxy(user, {
    get(target, prop, receiver) {
        console.log(`👀 GET ${String(prop)}`);
        return Reflect.get(target, prop, receiver);
    },
    set(target, prop, value, receiver) {
        console.log(`✏️  SET ${String(prop)} = ${value}`);
        return Reflect.set(target, prop, value, receiver);
    },
});
logged.name;            // 👀 GET name
logged.age = 23;        // ✏️  SET age = 23
console.log(user.age);  // 23 → target is updated


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Validation
// ─────────────────────────────────────────────────────────────────────────────
const validator = {
    set(target, prop, value) {
        if (prop === "age") {
            if (!Number.isInteger(value)) throw new TypeError("Age must be an integer");
            if (value < 0 || value > 150) throw new RangeError("Age must be 0–150");
        }
        if (prop === "email" && !/^\S+@\S+\.\S+$/.test(value)) throw new Error("Invalid email");
        target[prop] = value;
        return true;                    // must return true on success
    },
};
const person = new Proxy({}, validator);
person.age = 30;
person.email = "ankit@mail.com";
for (const [k, v] of [["age", -5], ["age", "x"], ["email", "bad"]]) {
    try { person[k] = v; } catch (e) { console.log(`❌ ${e.name}: ${e.message}`); }
}
console.log(person);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Default values for missing properties
// ─────────────────────────────────────────────────────────────────────────────
const withDefaults = (obj, fallback) =>
    new Proxy(obj, { get: (t, p) => (p in t ? t[p] : fallback) });
const settings = withDefaults({ theme: "dark" }, "N/A");
console.log(settings.theme, settings.language);   // dark N/A


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Negative array indexes (like Python)
// ─────────────────────────────────────────────────────────────────────────────
const negArray = (arr) =>
    new Proxy(arr, {
        get(target, prop, receiver) {
            const i = Number(prop);
            if (Number.isInteger(i) && i < 0) prop = String(target.length + i);
            return Reflect.get(target, prop, receiver);
        },
    });
const letters = negArray(["a", "b", "c", "d"]);
console.log(letters[-1], letters[-2], letters[0], letters.length); // d c a 4


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Private properties & hiding keys
// ─────────────────────────────────────────────────────────────────────────────
const hidePrivate = (obj) =>
    new Proxy(obj, {
        get: (t, p) => (String(p).startsWith("_") ? undefined : t[p]),
        set: (t, p, v) => {
            if (String(p).startsWith("_")) throw new Error(`Cannot set private "${p}"`);
            t[p] = v;
            return true;
        },
        has: (t, p) => !String(p).startsWith("_") && p in t,
        ownKeys: (t) => Reflect.ownKeys(t).filter((k) => !String(k).startsWith("_")),
        deleteProperty: (t, p) => {
            if (String(p).startsWith("_")) return false;
            return delete t[p];
        },
    });
const account = hidePrivate({ owner: "Nandini", _pin: 1234 });
console.log(account._pin, "_pin" in account, Object.keys(account)); // undefined false [ 'owner' ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Read-only (immutable) view
// ─────────────────────────────────────────────────────────────────────────────
const readOnly = (obj) =>
    new Proxy(obj, {
        set() { console.log("⛔ read-only!"); return true; },     // silently refuse
        deleteProperty() { console.log("⛔ read-only!"); return true; },
    });
const config = readOnly({ api: "/v1" });
config.api = "/v2";
delete config.api;
console.log(config.api);   // /v1


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Reactivity — observe changes (how Vue 3 works)
// ─────────────────────────────────────────────────────────────────────────────
function reactive(obj, onChange) {
    return new Proxy(obj, {
        set(target, prop, value, receiver) {
            const old = target[prop];
            const ok = Reflect.set(target, prop, value, receiver);
            if (old !== value) onChange(prop, old, value);
            return ok;
        },
    });
}
const state = reactive({ count: 0 }, (key, oldV, newV) =>
    console.log(`🔄 re-render: ${key} ${oldV} → ${newV}`)
);
state.count++;
state.count++;
state.count = 2;           // same value → no re-render


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: apply & construct traps (function proxies)
// ─────────────────────────────────────────────────────────────────────────────
function sum(a, b) { return a + b; }
const timedSum = new Proxy(sum, {
    apply(target, thisArg, args) {
        const t0 = performance.now();
        const result = Reflect.apply(target, thisArg, args);
        console.log(`⏱ ${target.name}(${args}) = ${result} in ${(performance.now() - t0).toFixed(3)}ms`);
        return result;
    },
});
timedSum(2, 3);

class Car { constructor(brand) { this.brand = brand; } }
const TrackedCar = new Proxy(Car, {
    construct(target, args) {
        console.log(`🏭 creating ${target.name} with`, args);
        return Reflect.construct(target, args);
    },
});
console.log(new TrackedCar("Tata"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Reflect API on its own
// ─────────────────────────────────────────────────────────────────────────────
const obj = { x: 1 };
console.log(Reflect.has(obj, "x"));                 // true  (like "x" in obj)
console.log(Reflect.ownKeys({ a: 1, [Symbol("s")]: 2 })); // [ 'a', Symbol(s) ]
console.log(Reflect.set(Object.freeze({ y: 1 }), "y", 2)); // false (no throw)
console.log(Reflect.getPrototypeOf([]) === Array.prototype); // true
console.log(Reflect.apply(Math.max, null, [1, 5, 3]));      // 5


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Revocable proxy
// ─────────────────────────────────────────────────────────────────────────────
const { proxy: tempAccess, revoke } = Proxy.revocable({ secret: "🔑" }, {});
console.log(tempAccess.secret);   // 🔑
revoke();
try { tempAccess.secret; } catch (e) { console.log("Revoked:", e.message); }


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Proxy intercepts operations; Reflect performs defaults.
 *  2. The `set` trap must return true (or TypeError in strict
 *     mode).
 *  3. Use Reflect.* inside traps to keep correct behaviour
 *     with getters/inheritance (receiver).
 *  4. Modify the proxy, not the target, to trigger traps.
 *  5. Proxies add overhead — avoid on hot paths.
 *  6. Proxy powers Vue 3 reactivity, MobX, Immer, validation
 *     libraries.
 *  7. Proxy.revocable() lets you cut access later.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a Proxy in JS?
 *   →  An object wrapper that intercepts and customises
 *      fundamental operations through handler traps.
 *
 *  Q2. What is Reflect used for?
 *   →  Provides methods matching proxy traps to invoke default
 *      behaviour; cleaner than older Object.* equivalents.
 *
 *  Q3. Real-world uses of Proxy?
 *   →  Validation, logging, default values, reactivity
 *      (Vue 3), negative indexes, access control, mocking.
 *
 *  Q4. Proxy vs Object.defineProperty (getter/setter)?
 *   →  defineProperty works per existing property; Proxy
 *      intercepts ALL properties, including new ones, delete,
 *      `in`, and more operations.
 *
 *  Q5. Implement an object that throws on unknown properties.
 *   →  new Proxy(obj, { get(t, p) { if (!(p in t)) throw
 *      new Error(`No ${p}`); return t[p]; } })
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
