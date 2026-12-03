/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                                 POLYFILLS                                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A POLYFILL?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Code that implements a modern feature in environments
 *    (old browsers) that don't support it natively.
 *  • "Fills the gap" so you can use new APIs everywhere.
 *
 *     if (!Array.prototype.includes) {        ← feature detection
 *         Array.prototype.includes = function () {...}  ← fill
 *     }
 *
 *
 * POLYFILL vs TRANSPILER
 * ─────────────────────────────────────────────────────────────────────────────
 *   Polyfill   → adds missing APIs/METHODS at runtime
 *                (Promise, Array.flat, fetch)
 *   Transpiler → rewrites new SYNTAX into old syntax at build
 *                time (Babel: arrow fns, classes, ?.)
 *                Syntax CAN'T be polyfilled!
 *   Tools: core-js (polyfills), Babel (transpile)
 *
 *
 * WHY INTERVIEWERS ASK FOR POLYFILLS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ✔ Tests deep understanding of how built-ins work
 *  ✔ Tests `this`, prototypes, closures, callbacks, promises
 *
 *  Most asked: map, filter, reduce, forEach, find, flat,
 *  call, apply, bind, Promise.all, debounce, Object.create,
 *  Array.from, includes, String.trim, deep clone
 *
 *  (We use "my" prefix so built-ins are not overwritten.)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 1. Array.prototype.map
// ─────────────────────────────────────────────────────────────────────────────
Array.prototype.myMap = function (callback, thisArg) {
    if (typeof callback !== "function") throw new TypeError(callback + " is not a function");
    const result = new Array(this.length);
    for (let i = 0; i < this.length; i++) {
        if (i in this) result[i] = callback.call(thisArg, this[i], i, this); // skip holes
    }
    return result;
};
console.log([1, 2, 3].myMap((x) => x * 2)); // [2, 4, 6]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 2. Array.prototype.filter
// ─────────────────────────────────────────────────────────────────────────────
Array.prototype.myFilter = function (callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (i in this && callback.call(thisArg, this[i], i, this)) result.push(this[i]);
    }
    return result;
};
console.log([1, 2, 3, 4].myFilter((x) => x % 2 === 0)); // [2, 4]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 3. Array.prototype.reduce ★
// ─────────────────────────────────────────────────────────────────────────────
Array.prototype.myReduce = function (callback, ...init) {
    let i = 0;
    let acc;
    if (init.length) {
        acc = init[0];
    } else {
        while (i < this.length && !(i in this)) i++;
        if (i >= this.length) throw new TypeError("Reduce of empty array with no initial value");
        acc = this[i++];
    }
    for (; i < this.length; i++) {
        if (i in this) acc = callback(acc, this[i], i, this);
    }
    return acc;
};
console.log([1, 2, 3, 4].myReduce((a, b) => a + b));        // 10
console.log([1, 2, 3].myReduce((a, b) => a + b, 10));       // 16
try { [].myReduce((a, b) => a + b); } catch (e) { console.log(e.message); }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 4. forEach, find, findIndex, some, every
// ─────────────────────────────────────────────────────────────────────────────
Array.prototype.myForEach = function (cb, thisArg) {
    for (let i = 0; i < this.length; i++) if (i in this) cb.call(thisArg, this[i], i, this);
};
Array.prototype.myFind = function (cb) {
    for (let i = 0; i < this.length; i++) if (cb(this[i], i, this)) return this[i];
    return undefined;
};
Array.prototype.myFindIndex = function (cb) {
    for (let i = 0; i < this.length; i++) if (cb(this[i], i, this)) return i;
    return -1;
};
Array.prototype.mySome = function (cb) {
    for (let i = 0; i < this.length; i++) if (i in this && cb(this[i], i, this)) return true;
    return false;
};
Array.prototype.myEvery = function (cb) {
    for (let i = 0; i < this.length; i++) if (i in this && !cb(this[i], i, this)) return false;
    return true;
};
[10, 20].myForEach((v, i) => console.log("myForEach", i, v));
console.log([5, 12, 8].myFind((x) => x > 10), [5, 12].myFindIndex((x) => x > 10));
console.log([1, 2].mySome((x) => x > 1), [1, 2].myEvery((x) => x > 1)); // true false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 5. Array.prototype.includes & indexOf
// ─────────────────────────────────────────────────────────────────────────────
Array.prototype.myIncludes = function (search, fromIndex = 0) {
    for (let i = Math.max(fromIndex >= 0 ? fromIndex : this.length + fromIndex, 0); i < this.length; i++) {
        if (this[i] === search || (Number.isNaN(this[i]) && Number.isNaN(search))) return true;
    }
    return false;
};
console.log([1, NaN, 3].myIncludes(NaN), [1, 2].myIncludes(5)); // true false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 6. Array.prototype.flat ★
// ─────────────────────────────────────────────────────────────────────────────
Array.prototype.myFlat = function (depth = 1) {
    const result = [];
    (function flatten(arr, d) {
        for (const item of arr) {
            if (Array.isArray(item) && d > 0) flatten(item, d - 1);
            else result.push(item);
        }
    })(this, depth);
    return result;
};
console.log([1, [2, [3, [4]]]].myFlat());         // [1, 2, [3, [4]]]
console.log([1, [2, [3, [4]]]].myFlat(Infinity)); // [1, 2, 3, 4]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 7. Array.from & Array.of
// ─────────────────────────────────────────────────────────────────────────────
function myArrayFrom(arrayLike, mapFn) {
    const result = [];
    if (arrayLike[Symbol.iterator]) {
        for (const v of arrayLike) result.push(v);
    } else {
        for (let i = 0; i < (arrayLike.length >>> 0); i++) result.push(arrayLike[i]);
    }
    return mapFn ? result.map(mapFn) : result;
}
console.log(myArrayFrom("abc"), myArrayFrom({ length: 3 }, (_, i) => i * i)); // [a,b,c] [0,1,4]
const myArrayOf = (...items) => items;
console.log(myArrayOf(7)); // [7]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 8. Function.prototype.call / apply / bind ★
// ─────────────────────────────────────────────────────────────────────────────
Function.prototype.myCall = function (ctx, ...args) {
    ctx = ctx === null || ctx === undefined ? globalThis : Object(ctx);
    const key = Symbol();
    ctx[key] = this;
    const res = ctx[key](...args);
    delete ctx[key];
    return res;
};
Function.prototype.myApply = function (ctx, args = []) {
    return this.myCall(ctx, ...args);
};
Function.prototype.myBind = function (ctx, ...preset) {
    const fn = this;
    return function bound(...later) {
        return this instanceof bound ? new fn(...preset, ...later) : fn.myApply(ctx, [...preset, ...later]);
    };
};
function intro(greet, punct) { return `${greet}, I'm ${this.name}${punct}`; }
const me = { name: "Ankit Singh" };
console.log(intro.myCall(me, "Hi", "!"), "|", intro.myApply(me, ["Hello", "."]), "|", intro.myBind(me, "Hey")("?"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 9. Object.create, Object.assign, Object.entries/fromEntries
// ─────────────────────────────────────────────────────────────────────────────
function myCreate(proto) {
    if (typeof proto !== "object" && typeof proto !== "function") throw new TypeError("Proto must be object or null");
    function F() {}
    F.prototype = proto;
    return new F();
}
function myAssign(target, ...sources) {
    if (target == null) throw new TypeError("Cannot convert undefined or null to object");
    const to = Object(target);
    for (const src of sources) {
        if (src != null) for (const key of Object.keys(src)) to[key] = src[key];
    }
    return to;
}
const myEntries = (obj) => Object.keys(obj).map((k) => [k, obj[k]]);
const myFromEntries = (entries) => { const o = {}; for (const [k, v] of entries) o[k] = v; return o; };
console.log(myCreate({ hi() { return "proto hi"; } }).hi(), myAssign({ a: 1 }, { b: 2 }, null, { c: 3 }));
console.log(myEntries({ x: 1, y: 2 }), myFromEntries([["k", "v"]]));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 10. String polyfills — trim, repeat, padStart, includes
// ─────────────────────────────────────────────────────────────────────────────
String.prototype.myTrim = function () { return this.replace(/^\s+|\s+$/g, ""); };
String.prototype.myRepeat = function (n) { let s = ""; for (let i = 0; i < n; i++) s += this; return s; };
String.prototype.myPadStart = function (len, pad = " ") {
    const str = String(this);
    if (str.length >= len || !pad) return str;
    const needed = len - str.length;
    return pad.repeat(Math.ceil(needed / pad.length)).slice(0, needed) + str;
};
console.log(`[${"  hi  ".myTrim()}]`, "ab".myRepeat(3), "5".myPadStart(3, "0")); // [hi] ababab 005


// ─────────────────────────────────────────────────────────────────────────────
// 📌 11. Promise.all / allSettled / race / any ★
//     (Full set incl. finally, withResolvers, try → 44_Promises.js Example 11)
// ─────────────────────────────────────────────────────────────────────────────
Promise.myAll = function (iterable) {
    return new Promise((resolve, reject) => {
        const items = [...iterable];
        const results = new Array(items.length);
        let done = 0;
        if (!items.length) return resolve(results);
        items.forEach((p, i) =>
            Promise.resolve(p).then((v) => {
                results[i] = v;
                if (++done === items.length) resolve(results);
            }, reject)
        );
    });
};
Promise.myAllSettled = (iterable) =>
    Promise.myAll([...iterable].map((p) =>
        Promise.resolve(p).then((value) => ({ status: "fulfilled", value }), (reason) => ({ status: "rejected", reason }))
    ));
Promise.myRace = (iterable) =>
    new Promise((resolve, reject) => [...iterable].forEach((p) => Promise.resolve(p).then(resolve, reject)));
Promise.myAny = function (iterable) {
    return new Promise((resolve, reject) => {
        const items = [...iterable];
        const errors = [];
        let rejected = 0;
        if (!items.length) return reject(new AggregateError([], "All promises were rejected"));
        items.forEach((p, i) =>
            Promise.resolve(p).then(resolve, (err) => {
                errors[i] = err;
                if (++rejected === items.length) reject(new AggregateError(errors, "All promises were rejected"));
            })
        );
    });
};
const wait = (v, ms, fail) => new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));
Promise.myAll([wait("a", 30), wait("b", 10), 3]).then((r) => console.log("myAll:", r));
Promise.myAllSettled([wait("ok", 10), wait("bad", 5, true)]).then((r) => console.log("myAllSettled:", r));
Promise.myRace([wait("slow", 40), wait("fast", 5)]).then((r) => console.log("myRace:", r));
Promise.myAny([wait("e1", 5, true), wait("win", 20)]).then((r) => console.log("myAny:", r));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 12. A mini Promise implementation (advanced) ★★
//     (Detailed, spec-style version with all static methods → 44_Promises.js Example 10)
// ─────────────────────────────────────────────────────────────────────────────
class MyPromise {
    #state = "pending";
    #value;
    #handlers = [];

    constructor(executor) {
        const settle = (state, value) => {
            if (this.#state !== "pending") return;          // settle once
            if (value && typeof value.then === "function" && state === "fulfilled") {
                return value.then((v) => settle("fulfilled", v), (e) => settle("rejected", e));
            }
            this.#state = state;
            this.#value = value;
            this.#handlers.forEach((h) => this.#run(h));
        };
        try {
            executor((v) => settle("fulfilled", v), (e) => settle("rejected", e));
        } catch (e) {
            settle("rejected", e);
        }
    }
    #run({ onFulfilled, onRejected, resolve, reject }) {
        queueMicrotask(() => {
            const cb = this.#state === "fulfilled" ? onFulfilled : onRejected;
            if (typeof cb !== "function") {
                return this.#state === "fulfilled" ? resolve(this.#value) : reject(this.#value);
            }
            try { resolve(cb(this.#value)); } catch (e) { reject(e); }
        });
    }
    then(onFulfilled, onRejected) {
        return new MyPromise((resolve, reject) => {
            const handler = { onFulfilled, onRejected, resolve, reject };
            this.#state === "pending" ? this.#handlers.push(handler) : this.#run(handler);
        });
    }
    catch(onRejected) { return this.then(undefined, onRejected); }
    finally(cb) {
        return this.then(
            (v) => MyPromise.resolve(cb()).then(() => v),
            (e) => MyPromise.resolve(cb()).then(() => { throw e; })
        );
    }
    static resolve(v) { return v instanceof MyPromise ? v : new MyPromise((r) => r(v)); }
    static reject(e) { return new MyPromise((_, r) => r(e)); }
}
new MyPromise((res) => setTimeout(() => res(5), 20))
    .then((v) => v * 2)
    .then((v) => { throw new Error("boom at " + v); })
    .catch((e) => e.message)
    .finally(() => console.log("MyPromise finally"))
    .then((msg) => console.log("MyPromise result:", msg)); // boom at 10


// ─────────────────────────────────────────────────────────────────────────────
// 📌 13. Proper polyfill pattern (feature detection)
// ─────────────────────────────────────────────────────────────────────────────
if (!Array.prototype.last) {
    Object.defineProperty(Array.prototype, "last", {
        value: function () { return this[this.length - 1]; },
        writable: true,
        configurable: true,
        enumerable: false,       // ✔ won't show up in for...in loops
    });
}
console.log([1, 2, 3].last());


// Clean up the demo methods (good habit)
["myMap", "myFilter", "myReduce", "myForEach", "myFind", "myFindIndex", "mySome", "myEvery", "myIncludes", "myFlat", "last"]
    .forEach((m) => delete Array.prototype[m]);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Always feature-detect before polyfilling:
 *     if (!Array.prototype.x) {...}
 *  2. Inside prototype methods, `this` = the array/string.
 *  3. Use regular functions (not arrows) for prototype
 *     methods — arrows don't get `this`.
 *  4. Respect edge cases: holes (i in this), thisArg, empty
 *     reduce without initial value, NaN in includes.
 *  5. Define polyfills as non-enumerable (defineProperty).
 *  6. Syntax (?., =>, class) can't be polyfilled — transpile.
 *  7. In real projects use core-js / Babel preset-env.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a polyfill?
 *   →  Code that provides a modern feature in environments
 *      that don't support it natively.
 *
 *  Q2. Polyfill vs transpiler?
 *   →  Polyfill adds missing APIs at runtime; a transpiler
 *      (Babel) converts new syntax to old syntax at build time.
 *
 *  Q3. Write polyfills for map, filter, reduce.
 *   →  See sections 1–3.
 *
 *  Q4. Write a polyfill for bind.
 *   →  See section 8 (handles partial args & `new`).
 *
 *  Q5. Write Promise.all.
 *   →  See section 11 (order preserved, fail-fast).
 *
 *  Q6. Why not use arrow functions in prototype polyfills?
 *   →  Arrows capture lexical `this`, so `this` wouldn't refer
 *      to the array instance.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
