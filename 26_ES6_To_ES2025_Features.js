/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                      ES6 → ES2025 FEATURES TIMELINE                       ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS ECMASCRIPT VERSIONING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • ECMAScript (ES) is the standard behind JavaScript.
 *  • TC39 committee adds new features every year (since 2015).
 *  • ES6 = ES2015 → the BIGGEST update in JS history.
 *
 *
 * TIMELINE AT A GLANCE
 * ─────────────────────────────────────────────────────────────────────────────
 *  ES2015 (ES6) let/const, arrow fn, template literals,
 *               classes, modules, promises, destructuring,
 *               default/rest/spread, Map/Set, Symbol,
 *               iterators, generators, for...of, Proxy
 *  ES2016       Array.includes(), ** operator
 *  ES2017       async/await, Object.values/entries,
 *               padStart/padEnd, trailing commas in params
 *  ES2018       object rest/spread, Promise.finally,
 *               async iteration (for await), regex named groups
 *  ES2019       flat(), flatMap(), Object.fromEntries,
 *               trimStart/End, optional catch binding
 *  ES2020       ?. optional chaining, ?? nullish, BigInt,
 *               Promise.allSettled, globalThis, dynamic import
 *  ES2021       replaceAll, Promise.any, ||= &&= ??=,
 *               numeric separators 1_000, WeakRef
 *  ES2022       at(), Object.hasOwn, class fields & #private,
 *               static blocks, top-level await, error.cause
 *  ES2023       findLast/findLastIndex, toSorted, toReversed,
 *               toSpliced, with(), hashbang #!
 *  ES2024       Object.groupBy, Map.groupBy,
 *               Promise.withResolvers, Array buffer resize,
 *               String isWellFormed, regex /v flag
 *  ES2025       Iterator helpers (.map/.filter on iterators),
 *               new Set methods (union, intersection...),
 *               Promise.try, RegExp.escape, JSON modules,
 *               Float16Array
 *
 *  (Each big feature has its own file — this file is a quick
 *   tour with examples you can run.)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//   ES2015 (ES6)
// ═════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// 📌 let / const, template literals, arrow functions
// ─────────────────────────────────────────────────────────────────────────────
const lang = "JS";
let version = 6;
const banner = (l, v) => `Welcome to ${l} ES${v}`;
console.log(banner(lang, version));

// ─────────────────────────────────────────────────────────────────────────────
// 📌 Default, rest, spread, destructuring
// ─────────────────────────────────────────────────────────────────────────────
const sum = (a = 0, ...rest) => a + rest.reduce((x, y) => x + y, 0);
const [first, ...others] = [10, 20, 30];
const { x, y = 5 } = { x: 1 };
console.log(sum(1, 2, 3), first, others, x, y, [...others, 40]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 Enhanced object literals
// ─────────────────────────────────────────────────────────────────────────────
const key = "dynamic";
const obj = { lang, [key + "Key"]: true, hello() { return "hi"; } };
console.log(obj);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 Classes, Map, Set, Symbol, for...of, Promise
// ─────────────────────────────────────────────────────────────────────────────
class Animal {
    constructor(name) { this.name = name; }
    speak() { return `${this.name} makes a sound`; }
}
console.log(new Animal("Dog").speak());
console.log(new Map([["a", 1]]).get("a"), new Set([1, 1, 2]).size, typeof Symbol("id"));
for (const ch of "ES6") console.log("for...of:", ch);
Promise.resolve("ES6 Promise").then(console.log);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 Generators
// ─────────────────────────────────────────────────────────────────────────────
function* idGen() { let id = 1; while (true) yield id++; }
const ids = idGen();
console.log(ids.next().value, ids.next().value); // 1 2


// ═════════════════════════════════════════════════════════════════════════════
//   ES2016
// ═════════════════════════════════════════════════════════════════════════════
console.log([1, 2, NaN].includes(NaN)); // true
console.log(2 ** 10);                   // 1024


// ═════════════════════════════════════════════════════════════════════════════
//   ES2017
// ═════════════════════════════════════════════════════════════════════════════
const scores = { a: 10, b: 20 };
console.log(Object.values(scores), Object.entries(scores));
console.log("7".padStart(3, "0"), "ab".padEnd(5, "."));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
    await wait(10);
    console.log("async/await (ES2017) done");
})();
console.log(Object.getOwnPropertyDescriptors({ get z() { return 1; } }));


// ═════════════════════════════════════════════════════════════════════════════
//   ES2018
// ═════════════════════════════════════════════════════════════════════════════
const { a, ...restScores } = { a: 1, b: 2, c: 3 };
console.log(restScores);                                    // { b: 2, c: 3 }
const m = "2025-08-15".match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/);
console.log(m.groups.year, m.groups.month);                 // 2025 08
Promise.reject(new Error("x")).catch(() => {}).finally(() => console.log("finally (ES2018)"));
(async () => {
    async function* stream() { yield 1; yield 2; }
    for await (const v of stream()) console.log("for await:", v);
})();


// ═════════════════════════════════════════════════════════════════════════════
//   ES2019
// ═════════════════════════════════════════════════════════════════════════════
console.log([1, [2, [3]]].flat(2));                         // [1, 2, 3]
console.log(["a b", "c"].flatMap((s) => s.split(" ")));     // [a, b, c]
console.log(Object.fromEntries([["k", "v"]]));              // { k: 'v' }
console.log("  hi  ".trimStart() + "|");
try { JSON.parse("{bad"); } catch { console.log("optional catch binding (ES2019)"); }


// ═════════════════════════════════════════════════════════════════════════════
//   ES2020
// ═════════════════════════════════════════════════════════════════════════════
const config = { db: { host: "localhost" }, retries: 0 };
console.log(config.cache?.ttl);                // undefined
console.log(config.retries ?? 3);              // 0
console.log(2n ** 64n);                        // BigInt
console.log(typeof globalThis);                // object
Promise.allSettled([Promise.resolve(1), Promise.reject("err")]).then((r) =>
    console.log("allSettled:", r.map((x) => x.status))
);
// dynamic import:  const mod = await import("./math.js");


// ═════════════════════════════════════════════════════════════════════════════
//   ES2021
// ═════════════════════════════════════════════════════════════════════════════
console.log("a-b-c".replaceAll("-", "+"));     // a+b+c
console.log(1_000_000);                        // 1000000
let opts = { theme: null, count: 0 };
opts.theme ??= "dark";
opts.count ||= 10;
console.log(opts);                             // { theme: 'dark', count: 10 }
Promise.any([Promise.reject(1), Promise.resolve("first success")]).then((v) => console.log("any:", v));


// ═════════════════════════════════════════════════════════════════════════════
//   ES2022
// ═════════════════════════════════════════════════════════════════════════════
console.log([1, 2, 3].at(-1));                 // 3
console.log(Object.hasOwn({ q: 1 }, "q"));     // true
class Counter {
    #count = 0;                                // private field
    static instances = 0;                      // static field
    static { Counter.instances = 0; }          // static block
    inc() { return ++this.#count; }
    static #secret() { return "private static"; }
    static reveal() { return Counter.#secret(); }
}
const c = new Counter();
c.inc();
console.log(c.inc(), Counter.reveal());        // 2 private static
const err = new Error("Outer", { cause: new Error("Inner") });
console.log(err.cause.message);                // Inner
// top-level await works in ES modules:  const data = await fetch(...)


// ═════════════════════════════════════════════════════════════════════════════
//   ES2023
// ═════════════════════════════════════════════════════════════════════════════
const arr = [5, 1, 4, 1];
console.log(arr.findLast((n) => n === 1), arr.findLastIndex((n) => n === 1)); // 1 3
console.log(arr.toSorted(), arr.toReversed(), arr.toSpliced(0, 1), arr.with(0, 9));
console.log(arr);                               // unchanged [5, 1, 4, 1]


// ═════════════════════════════════════════════════════════════════════════════
//   ES2024
// ═════════════════════════════════════════════════════════════════════════════
const people = [{ n: "A", age: 15 }, { n: "B", age: 30 }, { n: "C", age: 40 }];
console.log(Object.groupBy(people, (p) => (p.age >= 18 ? "adult" : "minor")));
console.log(Map.groupBy(people, (p) => p.age > 35).get(true));
const { promise, resolve } = Promise.withResolvers();
promise.then((v) => console.log("withResolvers:", v));
resolve("resolved outside!");


// ═════════════════════════════════════════════════════════════════════════════
//   ES2025
// ═════════════════════════════════════════════════════════════════════════════
const setA = new Set([1, 2, 3]), setB = new Set([2, 3, 4]);
if (setA.union) {
    console.log(setA.union(setB), setA.intersection(setB), setA.difference(setB));
    console.log(setA.symmetricDifference(setB), setA.isSubsetOf(new Set([1, 2, 3, 4])));
}
if (typeof Iterator !== "undefined" && Iterator.prototype.map) {
    const squares = [1, 2, 3, 4].values().map((n) => n * n).filter((n) => n > 1).toArray();
    console.log("Iterator helpers:", squares); // [4, 9, 16]
}
if (Promise.try) Promise.try(() => "Promise.try").then(console.log);
if (RegExp.escape) console.log(RegExp.escape("1+1=2?"));


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. ES6 (2015) introduced most modern syntax — master it.
 *  2. Since 2016, small yearly releases (ES2016, ES2017...).
 *  3. Use Babel / TypeScript to support old browsers.
 *  4. Check support on caniuse.com / MDN before using new APIs.
 *  5. Must-know modern features: ?. ?? async/await, private
 *     fields, at(), structuredClone, toSorted, groupBy.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Name key ES6 features.
 *   →  let/const, arrow functions, classes, template literals,
 *      destructuring, spread/rest, default params, promises,
 *      modules, Map/Set, Symbol, iterators, generators.
 *
 *  Q2. What came in ES2017? ES2020?
 *   →  ES2017: async/await, Object.entries/values, padStart.
 *      ES2020: ?., ??, BigInt, allSettled, globalThis.
 *
 *  Q3. What is TC39?
 *   →  The committee that evolves ECMAScript through a 5-stage
 *      proposal process (Stage 0 → Stage 4).
 *
 *  Q4. What is Babel / transpiling?
 *   →  Converting modern JS into older JS that more browsers
 *      understand.
 *
 *  Q5. How do you make class members private?
 *   →  Use # prefix (ES2022):  #balance.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
