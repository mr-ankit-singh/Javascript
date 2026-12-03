/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          ITERATORS & GENERATORS                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * ITERATION PROTOCOLS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ITERABLE  → an object with a [Symbol.iterator]() method
 *              that returns an ITERATOR.
 *              (Array, String, Map, Set, arguments, NodeList)
 *
 *  ITERATOR  → an object with a next() method that returns
 *              { value: any, done: boolean }
 *
 *     iterable[Symbol.iterator]()  ──►  iterator
 *     iterator.next()  ──► { value: 1, done: false }
 *     iterator.next()  ──► { value: 2, done: false }
 *     iterator.next()  ──► { value: undefined, done: true }
 *
 *  Things that USE iterables:
 *     for...of, spread [...x], destructuring, Array.from,
 *     new Map/Set(x), Promise.all(x), yield*
 *
 *
 * GENERATORS
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Special functions declared with function* that can
 *    PAUSE (yield) and RESUME execution.
 *  • Calling a generator does NOT run it — it returns a
 *    generator object (which is both iterable & iterator).
 *
 *     function* gen() {
 *         yield 1;     ← pause, give 1
 *         yield 2;     ← pause, give 2
 *         return 3;    ← finish (done: true)
 *     }
 *
 *   Normal function  : run-to-completion  ▶━━━━━━━━■
 *   Generator        : pause / resume      ▶━━⏸━━⏸━━■
 *
 *  Generator object methods:
 *     next(value)   → resume, `value` becomes result of yield
 *     return(value) → finish early
 *     throw(error)  → throw error at the paused yield
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Using a built-in iterator manually
// ─────────────────────────────────────────────────────────────────────────────
const arr = ["a", "b"];
const it = arr[Symbol.iterator]();
console.log(it.next()); // { value: 'a', done: false }
console.log(it.next()); // { value: 'b', done: false }
console.log(it.next()); // { value: undefined, done: true }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Custom iterable object
// ─────────────────────────────────────────────────────────────────────────────
class Countdown {
    constructor(start) { this.start = start; }
    [Symbol.iterator]() {
        let n = this.start;
        return {
            next: () => (n >= 0 ? { value: n--, done: false } : { done: true, value: undefined }),
            [Symbol.iterator]() { return this; },
        };
    }
}
console.log([...new Countdown(5)]); // [5, 4, 3, 2, 1, 0]
const [first, second] = new Countdown(3);
console.log(first, second);         // 3 2


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Basic generator
// ─────────────────────────────────────────────────────────────────────────────
function* simpleGen() {
    console.log("  → started");
    yield 1;
    console.log("  → resumed after 1");
    yield 2;
    console.log("  → resumed after 2");
    return "done";
}
const g = simpleGen();           // nothing printed yet!
console.log(g.next());           // started → { value: 1, done: false }
console.log(g.next());           // { value: 2, done: false }
console.log(g.next());           // { value: 'done', done: true }
console.log(g.next());           // { value: undefined, done: true }

console.log([...simpleGen()]);   // [1, 2] → return value is NOT included


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Generators make iterables easy
// ─────────────────────────────────────────────────────────────────────────────
const range = {
    from: 1,
    to: 5,
    *[Symbol.iterator]() {
        for (let i = this.from; i <= this.to; i++) yield i;
    },
};
console.log([...range]);         // [1, 2, 3, 4, 5]

function* rangeGen(start, end, step = 1) {
    for (let i = start; i < end; i += step) yield i;
}
console.log([...rangeGen(0, 20, 5)]); // [0, 5, 10, 15]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Infinite sequences (lazy evaluation)
// ─────────────────────────────────────────────────────────────────────────────
function* idGenerator(prefix = "ID") {
    let id = 1;
    while (true) yield `${prefix}-${String(id++).padStart(3, "0")}`;
}
const ids = idGenerator("USR");
console.log(ids.next().value, ids.next().value, ids.next().value); // USR-001 USR-002 USR-003

function* fibonacci() {
    let [a, b] = [0, 1];
    while (true) {
        yield a;
        [a, b] = [b, a + b];
    }
}
function take(n, iterable) {
    const out = [];
    for (const v of iterable) {
        if (out.length >= n) break;     // break stops the generator
        out.push(v);
    }
    return out;
}
console.log(take(10, fibonacci())); // [0,1,1,2,3,5,8,13,21,34]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Two-way communication — next(value)
// ─────────────────────────────────────────────────────────────────────────────
function* conversation() {
    const name = yield "What is your name?";
    const hobby = yield `Hi ${name}! What's your hobby?`;
    return `${name} loves ${hobby}`;
}
const chat = conversation();
console.log(chat.next().value);          // What is your name?
console.log(chat.next("Ankit Singh").value);    // Hi Ankit Singh! What's your hobby?
console.log(chat.next("coding").value);  // Ankit Singh loves coding


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: return() and throw()
// ─────────────────────────────────────────────────────────────────────────────
function* guarded() {
    try {
        yield 1;
        yield 2;
    } catch (e) {
        console.log("  caught inside generator:", e.message);
        yield "recovered";
    } finally {
        console.log("  cleanup in finally");
    }
}
const g1 = guarded();
g1.next();
console.log(g1.return("stopped"));      // cleanup → { value: 'stopped', done: true }

const g2 = guarded();
g2.next();
console.log(g2.throw(new Error("boom"))); // { value: 'recovered', done: false }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: yield* — delegate to another iterable/generator
// ─────────────────────────────────────────────────────────────────────────────
function* inner() { yield "b"; yield "c"; }
function* outer() {
    yield "a";
    yield* inner();
    yield* [1, 2];
    yield "d";
}
console.log([...outer()]); // [ 'a', 'b', 'c', 1, 2, 'd' ]

// Recursive flatten with yield*
function* flatten(arr) {
    for (const item of arr) Array.isArray(item) ? yield* flatten(item) : yield item;
}
console.log([...flatten([1, [2, [3, [4, 5]]]])]); // [1,2,3,4,5]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Real use — pagination / batching
// ─────────────────────────────────────────────────────────────────────────────
function* paginate(items, pageSize) {
    for (let i = 0; i < items.length; i += pageSize) {
        yield items.slice(i, i + pageSize);
    }
}
const pages = paginate(["a", "b", "c", "d", "e"], 2);
for (const page of pages) console.log("page:", page);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Async generators & for await...of
// ─────────────────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function* fetchPages(total) {
    for (let page = 1; page <= total; page++) {
        await sleep(20);                       // simulate API call
        yield { page, data: [`item${page}a`, `item${page}b`] };
    }
}
(async () => {
    for await (const res of fetchPages(3)) {
        console.log("async page", res.page, res.data);
    }
})();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Iterator helpers (ES2025)
// ─────────────────────────────────────────────────────────────────────────────
if (typeof Iterator !== "undefined" && Iterator.prototype.take) {
    const firstEvenSquares = fibonacci()
        .filter((n) => n % 2 === 0)
        .map((n) => n * n)
        .take(4)
        .toArray();
    console.log("Iterator helpers:", firstEvenSquares); // [0, 4, 64, 1156]
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Iterable = has [Symbol.iterator]; iterator = has next().
 *  2. Plain objects are NOT iterable by default.
 *  3. Calling a generator returns a generator object; the
 *     body runs only on next().
 *  4. yield pauses; next(value) resumes & sends a value in.
 *  5. The `return` value isn't included in for...of/spread.
 *  6. Generators are lazy → perfect for infinite sequences
 *     and large data streams.
 *  7. Arrow functions can't be generators.
 *  8. Async generators + for await...of handle async streams.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is the difference between iterable and iterator?
 *   →  Iterable has [Symbol.iterator]() returning an iterator;
 *      iterator has next() returning {value, done}.
 *
 *  Q2. What is a generator function?
 *   →  A function* that can pause with yield and resume later,
 *      returning a generator (iterator) object.
 *
 *  Q3. yield vs return in generators?
 *   →  yield pauses and emits a value (done:false); return
 *      ends the generator (done:true).
 *
 *  Q4. How do you make an object iterable?
 *   →  Implement [Symbol.iterator]() — easiest with a generator.
 *
 *  Q5. Use cases of generators?
 *   →  Lazy/infinite sequences, ID generators, pagination,
 *      custom iterables, redux-saga, async flows.
 *
 *  Q6. What does yield* do?
 *   →  Delegates iteration to another iterable/generator.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
