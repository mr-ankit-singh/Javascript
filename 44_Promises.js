/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          PROMISES IN JAVASCRIPT                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A PROMISE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • An OBJECT representing the eventual completion (or
 *    failure) of an async operation and its resulting value.
 *  • A "placeholder" for a value that will be available later.
 *  • Real life: ordering food → you get a token (promise);
 *    later you get food (resolve) or "sold out" (reject).
 *
 *
 * PROMISE STATES
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *                        ┌──────────────┐
 *              resolve() │  FULFILLED   │ → .then(value)
 *            ┌──────────►│   (value)    │
 *   ┌────────┴──┐        └──────────────┘
 *   │  PENDING  │                              "SETTLED"
 *   └────────┬──┘        ┌──────────────┐     (final, can't
 *            └──────────►│   REJECTED   │ →    change again)
 *              reject()  │   (reason)   │ .catch(error)
 *                        └──────────────┘
 *
 *  • A promise settles ONLY ONCE. Later resolve/reject calls
 *    are ignored → solves "callback called twice".
 *
 *
 * CREATING & CONSUMING
 * ─────────────────────────────────────────────────────────────────────────────
 *   const p = new Promise((resolve, reject) => { ... });  ← producer
 *   p.then(onFulfilled)                                   ← consumer
 *    .catch(onRejected)
 *    .finally(onSettled);
 *
 *
 * PROMISE COMBINATORS (static methods)
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────┬────────────────────────┬──────────────────────┐
 *  │ Method               │ Resolves when          │ Rejects when         │
 *  ├──────────────────────┼────────────────────────┼──────────────────────┤
 *  │ Promise.all          │ ALL fulfil → [values]  │ ANY one rejects      │
 *  │ Promise.allSettled   │ ALL settle → [results] │ never                │
 *  │ Promise.race         │ FIRST settles (value)  │ FIRST settles (error)│
 *  │ Promise.any          │ FIRST fulfils          │ ALL reject →         │
 *  │                      │                        │ AggregateError       │
 *  └──────────────────────┴────────────────────────┴──────────────────────┘
 *   Also: Promise.resolve(v), Promise.reject(e),
 *         Promise.withResolvers() (ES2024), Promise.try() (ES2025)
 *
 *
 * IN THIS FILE
 * ─────────────────────────────────────────────────────────────────────────────
 *   1–9  Using promises (create, chain, combinators, mistakes)
 *   10   ★ MyPromise — building a Promise from scratch
 *   11   ★ Polyfills — Promise, resolve/reject, all, race, finally,
 *          allSettled, any, withResolvers, try
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const section = (title, ms) => setTimeout(() => console.log(`\n── ${title} ──`), ms);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Creating and consuming a promise
// ─────────────────────────────────────────────────────────────────────────────
const orderPizza = (available) =>
    new Promise((resolve, reject) => {
        console.log("🍕 Order placed...");
        setTimeout(() => {
            if (available) resolve("Pizza delivered 🍕");
            else reject(new Error("Sorry, pizza sold out 😢"));
        }, 50);
    });

orderPizza(true)
    .then((msg) => console.log("✅", msg))
    .catch((err) => console.log("❌", err.message))
    .finally(() => console.log("🧹 Order closed (finally)"));

orderPizza(false)
    .then((msg) => console.log("✅", msg))
    .catch((err) => console.log("❌", err.message));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Promise executor runs SYNCHRONOUSLY
// ─────────────────────────────────────────────────────────────────────────────
section("Executor is sync", 150);
setTimeout(() => {
    console.log("A");
    new Promise((resolve) => {
        console.log("B (inside executor - runs immediately)");
        resolve();
    }).then(() => console.log("D (then is async)"));
    console.log("C");
    // Output: A B C D
}, 160);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Settles only once
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    new Promise((resolve, reject) => {
        resolve("first");
        resolve("second");    // ignored
        reject("error");      // ignored
    }).then((v) => console.log("Settled once with:", v));
}, 200);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Promise chaining
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • .then() ALWAYS returns a NEW promise.
 *  • Return a value   → next .then gets that value.
 *  • Return a promise → next .then waits for it.
 *  • Throw an error   → jumps to the nearest .catch.
 */
section("Chaining", 260);
setTimeout(() => {
    Promise.resolve(2)
        .then((n) => n * 2)                          // 4
        .then((n) => sleep(30).then(() => n + 10))   // waits → 14
        .then((n) => {
            console.log("Chain value:", n);          // 14
            throw new Error("Something broke");
        })
        .then(() => console.log("⏭️  skipped"))      // skipped!
        .catch((e) => {
            console.log("Caught:", e.message);
            return "recovered";                      // chain continues
        })
        .then((v) => console.log("After catch:", v));
}, 270);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Callback hell → promise chain
// ─────────────────────────────────────────────────────────────────────────────
const getUser = (id) => sleep(20).then(() => ({ id, name: "Ankit Singh" }));
const getPosts = (user) => sleep(20).then(() => [`${user.name}'s post 1`, "post 2"]);
const getComments = (post) => sleep(20).then(() => [`Nice "${post}"!`]);

setTimeout(() => {
    getUser(1)
        .then(getPosts)
        .then((posts) => getComments(posts[0]))
        .then((comments) => console.log("💬 Comments:", comments))
        .catch(console.error);
}, 400);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Promise.all — run in parallel, need ALL
// ─────────────────────────────────────────────────────────────────────────────
const fetchData = (name, ms, fail = false) =>
    new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(`${name} failed`)) : res(name)), ms));

section("Combinators", 520);
setTimeout(() => {
    Promise.all([fetchData("users", 50), fetchData("posts", 30), fetchData("likes", 10)])
        .then((results) => console.log("all ✔:", results)); // order preserved!

    Promise.all([fetchData("users", 50), fetchData("posts", 30, true)])
        .then(console.log)
        .catch((e) => console.log("all ✘:", e.message));   // fails fast

    // allSettled — never rejects
    Promise.allSettled([fetchData("A", 20), fetchData("B", 10, true)])
        .then((results) => console.log("allSettled:", results.map((r) => r.status + ":" + (r.value ?? r.reason.message))));

    // race — first to SETTLE wins (fulfil or reject)
    Promise.race([fetchData("slow", 80), fetchData("fast", 15)])
        .then((v) => console.log("race winner:", v));

    // any — first to FULFIL wins
    Promise.any([fetchData("x", 10, true), fetchData("y", 40), fetchData("z", 60)])
        .then((v) => console.log("any:", v));
    Promise.any([fetchData("p", 10, true), fetchData("q", 20, true)])
        .catch((e) => console.log("any ✘:", e.constructor.name, e.errors.map((x) => x.message)));
}, 530);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Promise.resolve / reject / withResolvers
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    Promise.resolve("instant value").then((v) => console.log("resolve:", v));
    Promise.reject(new Error("instant error")).catch((e) => console.log("reject:", e.message));

    const { promise, resolve } = Promise.withResolvers();   // ES2024
    promise.then((v) => console.log("withResolvers:", v));
    setTimeout(() => resolve("resolved from outside"), 10);
}, 700);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Common mistakes
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    // ✘ Forgetting to return inside .then → next gets undefined
    Promise.resolve(1)
        .then((n) => { n * 2; })
        .then((v) => console.log("Forgot return →", v)); // undefined

    // ✘ Nesting thens (promise hell) — flatten instead
    // getUser(1).then(u => { getPosts(u).then(p => {...}) })  ✘
    // getUser(1).then(getPosts).then(p => {...})              ✔

    // ✘ Unhandled rejection — always add .catch()
}, 800);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Sequential vs parallel with arrays
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(async () => {
    const ids = [1, 2, 3];

    console.time("parallel map");
    await Promise.all(ids.map((id) => sleep(40).then(() => id)));
    console.timeEnd("parallel map");             // ~40ms

    console.time("sequential reduce");
    await ids.reduce((chain, id) => chain.then(() => sleep(40)), Promise.resolve());
    console.timeEnd("sequential reduce");        // ~120ms
}, 900);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Implementing Promise from scratch — MyPromise ★★★
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  Interview favourite: "Build your own Promise."
 *  A Promise is just an object that stores 3 things:
 *
 *   ┌──────────────────────────────────────────────────────────┐
 *   │  MyPromise                                               │
 *   │   state    : "pending" | "fulfilled" | "rejected"        │
 *   │   value    : result (if fulfilled) / reason (if rejected)│
 *   │   handlers : [{onFulfilled, onRejected, resolve, reject}]│
 *   │              ▲ callbacks saved by .then() while pending  │
 *   └──────────────────────────────────────────────────────────┘
 *
 *  FLOW
 *   new MyPromise(executor)
 *        │  executor(resolve, reject) runs SYNCHRONOUSLY
 *        ▼
 *   resolve(x) ──► x is a promise/thenable? ──yes──► wait for it (adopt state)
 *        │                    │no
 *        │                    ▼
 *        │           settle("fulfilled", x)
 *        ▼
 *   settle(state, value)
 *        │  only if still "pending" (settles ONCE)
 *        ▼
 *   run every saved handler as a MICROTASK (queueMicrotask)
 *        │
 *        ▼
 *   handler result → resolves the NEXT promise returned by .then()
 *                    (that's how chaining works)
 *
 *  RULES WE MUST FOLLOW (Promises/A+ spec, simplified)
 *   1. Settle only once — later resolve/reject calls are ignored.
 *   2. .then callbacks always run ASYNC (microtask), even if
 *      the promise is already settled.
 *   3. .then returns a NEW promise.
 *   4. If a callback is not a function → value/error passes
 *      through to the next promise.
 *   5. If a callback throws → next promise rejects.
 *   6. If a callback returns a promise/thenable → next promise
 *      waits for it (flattening).
 *   7. Resolving a promise with itself → TypeError (cycle).
 */

const PENDING = "pending";
const FULFILLED = "fulfilled";
const REJECTED = "rejected";

class MyPromise {
    #state = PENDING;
    #value = undefined;
    #handlers = [];                                  // waiting .then() callbacks

    constructor(executor) {
        if (typeof executor !== "function") {
            throw new TypeError(`Promise resolver ${executor} is not a function`);
        }

        let alreadyCalled = false;                   // resolve/reject work only once
        const resolve = (value) => {
            if (alreadyCalled) return;
            alreadyCalled = true;
            this.#resolveWith(value);
        };
        const reject = (reason) => {
            if (alreadyCalled) return;
            alreadyCalled = true;
            this.#settle(REJECTED, reason);
        };

        try {
            executor(resolve, reject);               // runs synchronously
        } catch (err) {
            reject(err);                             // throw inside executor = reject
        }
    }

    // ── Resolution procedure: handles promises & thenables ─────────────────
    #resolveWith(value) {
        if (value === this) {
            return this.#settle(REJECTED, new TypeError("Chaining cycle detected for promise"));
        }

        if (value !== null && (typeof value === "object" || typeof value === "function")) {
            let then;
            try {
                then = value.then;                   // reading .then can throw (getter)
            } catch (err) {
                return this.#settle(REJECTED, err);
            }

            if (typeof then === "function") {        // it's a promise / thenable → adopt it
                let called = false;
                queueMicrotask(() => {
                    try {
                        then.call(
                            value,
                            (v) => { if (!called) { called = true; this.#resolveWith(v); } },
                            (r) => { if (!called) { called = true; this.#settle(REJECTED, r); } }
                        );
                    } catch (err) {
                        if (!called) { called = true; this.#settle(REJECTED, err); }
                    }
                });
                return;
            }
        }

        this.#settle(FULFILLED, value);              // plain value
    }

    // ── Final state change (happens exactly once) ──────────────────────────
    #settle(state, value) {
        if (this.#state !== PENDING) return;
        this.#state = state;
        this.#value = value;
        this.#handlers.forEach((h) => this.#runHandler(h));
        this.#handlers = [];
    }

    // ── Run one .then() handler as a microtask ─────────────────────────────
    #runHandler({ onFulfilled, onRejected, resolve, reject }) {
        queueMicrotask(() => {
            const callback = this.#state === FULFILLED ? onFulfilled : onRejected;

            if (typeof callback !== "function") {    // pass-through
                return this.#state === FULFILLED ? resolve(this.#value) : reject(this.#value);
            }
            try {
                resolve(callback(this.#value));      // return value feeds next promise
            } catch (err) {
                reject(err);                         // throw → next promise rejects
            }
        });
    }

    // ── Instance methods ───────────────────────────────────────────────────
    then(onFulfilled, onRejected) {
        return new MyPromise((resolve, reject) => {
            const handler = { onFulfilled, onRejected, resolve, reject };
            if (this.#state === PENDING) this.#handlers.push(handler);  // save for later
            else this.#runHandler(handler);                            // already settled
        });
    }

    catch(onRejected) {
        return this.then(undefined, onRejected);
    }

    finally(onFinally) {
        if (typeof onFinally !== "function") return this.then(onFinally, onFinally);
        return this.then(
            (value) => MyPromise.resolve(onFinally()).then(() => value),            // keep value
            (reason) => MyPromise.resolve(onFinally()).then(() => { throw reason; }) // keep error
        );
    }

    get [Symbol.toStringTag]() {
        return "MyPromise";
    }

    // ── Static methods ─────────────────────────────────────────────────────
    static resolve(value) {
        if (value instanceof MyPromise) return value;   // already ours → return as is
        return new MyPromise((resolve) => resolve(value));
    }

    static reject(reason) {
        return new MyPromise((_, reject) => reject(reason));
    }

    static all(iterable) {
        return new MyPromise((resolve, reject) => {
            const results = [];
            let total = 0;
            let done = 0;
            for (const item of iterable) {
                const index = total++;
                MyPromise.resolve(item).then((value) => {
                    results[index] = value;                     // keep input order
                    if (++done === total) resolve(results);
                }, reject);                                     // first rejection wins
            }
            if (total === 0) resolve(results);                  // empty → []
        });
    }

    static allSettled(iterable) {
        return MyPromise.all(
            [...iterable].map((item) =>
                MyPromise.resolve(item).then(
                    (value) => ({ status: FULFILLED, value }),
                    (reason) => ({ status: REJECTED, reason })
                )
            )
        );
    }

    static race(iterable) {
        return new MyPromise((resolve, reject) => {
            for (const item of iterable) MyPromise.resolve(item).then(resolve, reject);
            // empty iterable → stays pending forever (same as native)
        });
    }

    static any(iterable) {
        return new MyPromise((resolve, reject) => {
            const errors = [];
            let total = 0;
            let rejected = 0;
            for (const item of iterable) {
                const index = total++;
                MyPromise.resolve(item).then(resolve, (reason) => {
                    errors[index] = reason;
                    if (++rejected === total) reject(new AggregateError(errors, "All promises were rejected"));
                });
            }
            if (total === 0) reject(new AggregateError([], "All promises were rejected"));
        });
    }

    static withResolvers() {
        let resolve, reject;
        const promise = new MyPromise((res, rej) => { resolve = res; reject = rej; });
        return { promise, resolve, reject };
    }

    static try(fn, ...args) {
        return new MyPromise((resolve) => resolve(fn(...args)));  // sync throw → rejection
    }
}

const mySleep = (ms, value) => new MyPromise((res) => setTimeout(() => res(value), ms));
const myFail = (ms, reason) => new MyPromise((_, rej) => setTimeout(() => rej(new Error(reason)), ms));

section("MyPromise (from scratch)", 1150);
setTimeout(async () => {
    // 1️⃣ Basic: async resolve + chaining + throw + catch + finally
    await new MyPromise((resolve) => setTimeout(() => resolve(5), 20))
        .then((v) => v * 2)                                      // 10
        .then((v) => { throw new Error("boom at " + v); })
        .then(() => console.log("⏭️  skipped"))
        .catch((e) => e.message)
        .finally(() => console.log("1. finally ran"))
        .then((msg) => console.log("1. result:", msg));         // boom at 10

    // 2️⃣ Executor is sync, .then is async → A B C D (same as native)
    const order = [];
    order.push("A");
    const p = new MyPromise((resolve) => { order.push("B"); resolve(); }).then(() => order.push("D"));
    order.push("C");
    await p;
    console.log("2. order:", order.join(" "));                   // A B C D

    // 3️⃣ Settles only once
    await new MyPromise((resolve, reject) => {
        resolve("first");
        resolve("second");                                       // ignored
        reject(new Error("err"));                                // ignored
    }).then((v) => console.log("3. settled once with:", v));     // first

    // 4️⃣ Returning a promise / thenable from .then gets flattened
    await MyPromise.resolve(1)
        .then((v) => mySleep(10, v + 1))                         // MyPromise
        .then((v) => Promise.resolve(v + 1))                     // native promise
        .then((v) => ({ then: (res) => res(v + 1) }))            // plain thenable
        .then((v) => console.log("4. flattened value:", v));     // 4

    // 5️⃣ Chaining cycle → TypeError
    const cyc = MyPromise.resolve().then(() => cyc);
    await cyc.catch((e) => console.log("5. cycle:", e.constructor.name, "-", e.message));

    // 6️⃣ Static methods
    console.log("6. all:", await MyPromise.all([mySleep(20, "a"), "b", mySleep(5, "c")]));
    await MyPromise.all([mySleep(20, "a"), myFail(5, "b failed")]).catch((e) => console.log("6. all ✘:", e.message));
    console.log("6. allSettled:", (await MyPromise.allSettled([mySleep(5, "ok"), myFail(5, "bad")]))
        .map((r) => r.status + ":" + (r.value ?? r.reason.message)));
    console.log("6. race:", await MyPromise.race([mySleep(30, "slow"), mySleep(5, "fast")]));
    console.log("6. any:", await MyPromise.any([myFail(5, "x"), mySleep(15, "y")]));
    await MyPromise.any([myFail(5, "p"), myFail(10, "q")])
        .catch((e) => console.log("6. any ✘:", e.constructor.name, e.errors.map((x) => x.message)));

    const { promise, resolve } = MyPromise.withResolvers();
    setTimeout(() => resolve("resolved from outside"), 5);
    console.log("6. withResolvers:", await promise);

    await MyPromise.try(() => { throw new Error("sync error caught"); })
        .catch((e) => console.log("6. try:", e.message));

    // 7️⃣ Works with async/await because it has a .then method (thenable)
    const value = await mySleep(5, "awaited MyPromise ✔");
    console.log("7.", value, "|", Object.prototype.toString.call(MyPromise.resolve()));
}, 1160);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Promise POLYFILLS — every method ★★
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  A polyfill adds a method ONLY if the browser doesn't have it.
 *  Pattern:
 *       if (!Promise.allSettled) {
 *           Promise.allSettled = function (iterable) { ... };
 *       }
 *
 *  ┌──────────────────────────────┬────────┬────────────────────────────┐
 *  │ Method                       │ Added  │ Polyfill below             │
 *  ├──────────────────────────────┼────────┼────────────────────────────┤
 *  │ Promise (constructor)        │ ES2015 │ globalThis.Promise fallback│
 *  │ Promise.resolve / reject     │ ES2015 │ Promise.myResolve/myReject │
 *  │ Promise.all                  │ ES2015 │ Promise.myAll              │
 *  │ Promise.race                 │ ES2015 │ Promise.myRace             │
 *  │ Promise.prototype.finally    │ ES2018 │ .myFinally                 │
 *  │ Promise.allSettled           │ ES2020 │ Promise.myAllSettled       │
 *  │ Promise.any                  │ ES2021 │ Promise.myAny              │
 *  │ Promise.withResolvers        │ ES2024 │ Promise.myWithResolvers    │
 *  │ Promise.try                  │ ES2025 │ Promise.myTry              │
 *  └──────────────────────────────┴────────┴────────────────────────────┘
 *
 *  Modern Node/browsers already have all of these, so the demos
 *  use a "my" prefix to avoid overwriting the real ones.
 */

// ── 0. The Promise constructor itself ──────────────────────────────────────
//    Very old browsers (IE11) have NO Promise at all.
//    Fallback = our MyPromise from Example 10.
if (typeof globalThis.Promise !== "function") {
    globalThis.Promise = MyPromise;
}

// Helper: add a method as non-enumerable (just like built-ins)
function definePolyfill(target, name, fn) {
    if (!Object.prototype.hasOwnProperty.call(target, name)) {
        Object.defineProperty(target, name, { value: fn, writable: true, configurable: true, enumerable: false });
    }
}

// ── 1. Promise.resolve / Promise.reject ────────────────────────────────────
definePolyfill(Promise, "myResolve", function (value) {
    if (value instanceof Promise) return value;
    return new Promise((resolve) => resolve(value));
});
definePolyfill(Promise, "myReject", function (reason) {
    return new Promise((_, reject) => reject(reason));
});

// ── 2. Promise.all — all fulfil → [values] in order; any reject → fail fast ──
definePolyfill(Promise, "myAll", function (iterable) {
    return new Promise((resolve, reject) => {
        const results = [];
        let total = 0;
        let done = 0;
        for (const item of iterable) {
            const index = total++;
            Promise.resolve(item).then((value) => {
                results[index] = value;                         // original order
                if (++done === total) resolve(results);
            }, reject);
        }
        if (total === 0) resolve(results);
    });
});

// ── 3. Promise.race — first to SETTLE wins ─────────────────────────────────
definePolyfill(Promise, "myRace", function (iterable) {
    return new Promise((resolve, reject) => {
        for (const item of iterable) Promise.resolve(item).then(resolve, reject);
    });
});

// ── 4. Promise.prototype.finally — runs on both, passes value/error through ─
definePolyfill(Promise.prototype, "myFinally", function (onFinally) {
    if (typeof onFinally !== "function") return this.then(onFinally, onFinally);
    return this.then(
        (value) => Promise.resolve(onFinally()).then(() => value),
        (reason) => Promise.resolve(onFinally()).then(() => { throw reason; })
    );
});

// ── 5. Promise.allSettled — waits for all, never rejects ───────────────────
definePolyfill(Promise, "myAllSettled", function (iterable) {
    return Promise.myAll(
        [...iterable].map((item) =>
            Promise.resolve(item).then(
                (value) => ({ status: "fulfilled", value }),
                (reason) => ({ status: "rejected", reason })
            )
        )
    );
});

// ── 6. Promise.any — first to FULFIL wins; all reject → AggregateError ─────
definePolyfill(Promise, "myAny", function (iterable) {
    return new Promise((resolve, reject) => {
        const errors = [];
        let total = 0;
        let rejected = 0;
        for (const item of iterable) {
            const index = total++;
            Promise.resolve(item).then(resolve, (reason) => {
                errors[index] = reason;
                if (++rejected === total) reject(new AggregateError(errors, "All promises were rejected"));
            });
        }
        if (total === 0) reject(new AggregateError([], "All promises were rejected"));
    });
});

// ── 7. Promise.withResolvers — get resolve/reject outside the executor ─────
definePolyfill(Promise, "myWithResolvers", function () {
    let resolve, reject;
    const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
    return { promise, resolve, reject };
});

// ── 8. Promise.try — run a fn; sync throw OR async reject → rejection ──────
definePolyfill(Promise, "myTry", function (fn, ...args) {
    return new Promise((resolve) => resolve(fn(...args)));
});

section("Promise polyfills", 1500);
setTimeout(async () => {
    console.log("myResolve:", await Promise.myResolve("value"));
    await Promise.myReject(new Error("nope")).catch((e) => console.log("myReject:", e.message));

    console.log("myAll:", await Promise.myAll([sleep(20).then(() => "a"), "b", Promise.resolve("c")]));
    await Promise.myAll([fetchData("users", 20), fetchData("posts", 5, true)])
        .catch((e) => console.log("myAll ✘:", e.message));
    console.log("myAll([]):", await Promise.myAll([]));

    console.log("myRace:", await Promise.myRace([fetchData("slow", 30), fetchData("fast", 5)]));

    await fetchData("data", 5)
        .myFinally(() => console.log("myFinally ran (success)"))
        .then((v) => console.log("value passed through:", v));
    await fetchData("data", 5, true)
        .myFinally(() => console.log("myFinally ran (failure)"))
        .catch((e) => console.log("error passed through:", e.message));

    console.log("myAllSettled:", (await Promise.myAllSettled([fetchData("ok", 5), fetchData("bad", 5, true), 42]))
        .map((r) => r.status + ":" + (r.value ?? r.reason.message)));

    console.log("myAny:", await Promise.myAny([fetchData("x", 5, true), fetchData("y", 15)]));
    await Promise.myAny([fetchData("p", 5, true), fetchData("q", 10, true)])
        .catch((e) => console.log("myAny ✘:", e.constructor.name, e.errors.map((x) => x.message)));

    const { promise, resolve } = Promise.myWithResolvers();
    setTimeout(() => resolve("resolved from outside"), 5);
    console.log("myWithResolvers:", await promise);

    await Promise.myTry(() => JSON.parse("{bad json"))
        .catch((e) => console.log("myTry caught:", e.constructor.name));

    // Same results as native?
    const input = () => [fetchData("1", 10), fetchData("2", 5), 3];
    console.log("same as native all:", JSON.stringify(await Promise.myAll(input())) === JSON.stringify(await Promise.all(input())));

    // Clean up demo methods (good habit)
    ["myResolve", "myReject", "myAll", "myRace", "myAllSettled", "myAny", "myWithResolvers", "myTry"]
        .forEach((m) => delete Promise[m]);
    delete Promise.prototype.myFinally;
}, 1510);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. States: pending → fulfilled / rejected (settled once).
 *  2. Executor runs synchronously; .then callbacks are async
 *     (microtasks).
 *  3. .then returns a new promise → enables chaining.
 *  4. ALWAYS return inside .then to pass values along.
 *  5. One .catch at the end handles errors from the whole
 *     chain.
 *  6. all = fail-fast; allSettled = never fails;
 *     race = first settled; any = first fulfilled.
 *  7. Promise.all preserves input order, not completion order.
 *  8. Always handle rejections (unhandledrejection warnings).
 *  9. A Promise internally = state + value + list of waiting
 *     handlers. Handlers always run as microtasks.
 * 10. Anything with a .then method (thenable) can be awaited
 *     and is flattened by .then / resolve.
 * 11. Polyfill = feature-detect first (if (!Promise.x)), then
 *     define as non-enumerable, like built-ins.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a promise?
 *   →  An object representing the future result of an async
 *      operation, with states pending/fulfilled/rejected.
 *
 *  Q2. Promise.all vs allSettled vs race vs any?
 *   →  See table above.
 *
 *  Q3. How do promises solve callback hell?
 *   →  Flat chaining, single error handler, settle-once
 *      guarantee (fixes inversion of control).
 *
 *  Q4. Output?
 *        console.log(1);
 *        new Promise(r => { console.log(2); r(); })
 *          .then(() => console.log(3));
 *        console.log(4);
 *   →  1 2 4 3
 *
 *  Q5. What does .finally() receive?
 *   →  No arguments; it passes the original value/error through.
 *
 *  Q6. Implement Promise.all / allSettled / race / any.
 *   →  See Promise.myAll, myAllSettled, myRace, myAny in
 *      Example 11.
 *
 *  Q7. What happens if you throw inside .then?
 *   →  The returned promise rejects → goes to next .catch.
 *
 *  Q8. Implement your own Promise.
 *   →  See MyPromise in Example 10: store state/value/handlers,
 *      settle once, run handlers in microtasks, return a new
 *      promise from .then, flatten thenables.
 *
 *  Q9. Implement Promise.prototype.finally.
 *   →  then(v => resolve(cb()).then(() => v),
 *           e => resolve(cb()).then(() => { throw e; }))
 *      — callback gets no args, original value/error passes on.
 *
 *  Q10. Why does Promise.race([]) never settle but
 *       Promise.any([]) rejects?
 *   →  race has nothing to wait for → stays pending;
 *      any rejects with an empty AggregateError (spec).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
