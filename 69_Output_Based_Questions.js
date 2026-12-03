/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                 OUTPUT-BASED (TRICKY) INTERVIEW QUESTIONS                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * HOW TO USE THIS FILE
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Each question prints its own output when you run the file.
 *  • COVER the "Answer" comment, predict the output, then run:
 *        node 69_Output_Based_Questions.js
 *  • Every answer has a short WHY.
 *
 *
 * TOPICS COVERED
 * ─────────────────────────────────────────────────────────────────────────────
 *   A. Hoisting & TDZ          F. Promises & Event loop
 *   B. Scope & Closures        G. Objects & References
 *   C. this keyword            H. Arrays
 *   D. Type coercion           I. Functions & Misc
 *   E. Operators
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

const Q = (n, fn) => {
    try {
        fn();
    } catch (e) {
        console.log(`Q${n} → throws ${e.name}: ${e.message}`);
    }
};


// ═════════════════════════════════════════════════════════════════════════════
//  A. HOISTING & TDZ
// ═════════════════════════════════════════════════════════════════════════════

Q(1, () => {
    console.log("Q1 →", typeof a1, a1);
    var a1 = 5;
});
// Answer: undefined undefined
// Why: var is hoisted & initialised with undefined.

Q(2, () => {
    console.log(b2);
    let b2 = 5;
});
// Answer: ReferenceError: Cannot access 'b2' before initialization
// Why: let is hoisted but in the TDZ.

Q(3, () => {
    console.log("Q3 →", foo3());
    function foo3() { return "declared"; }
});
// Answer: declared — function declarations are fully hoisted.

Q(4, () => {
    console.log("Q4 →", typeof bar4);
    var bar4 = function () {};
});
// Answer: undefined — only the var is hoisted, not the function value.

Q(5, () => {
    var x5 = 1;
    function test() {
        console.log("Q5 →", x5);
        var x5 = 2;
    }
    test();
});
// Answer: undefined — local x5 is hoisted inside test() & shadows outer.

Q(6, () => {
    function f6() { return 1; }
    var f6;
    console.log("Q6 →", typeof f6);
});
// Answer: function — var declaration without value doesn't override.


// ═════════════════════════════════════════════════════════════════════════════
//  B. SCOPE & CLOSURES
// ═════════════════════════════════════════════════════════════════════════════

Q(7, () => {
    const out = [];
    for (var i = 0; i < 3; i++) out.push(() => i);
    console.log("Q7 →", out.map((f) => f()));
});
// Answer: [3, 3, 3] — one shared var i. With let → [0, 1, 2].

Q(8, () => {
    function counter() {
        let c = 0;
        return () => ++c;
    }
    const c1 = counter(), c2 = counter();
    console.log("Q8 →", c1(), c1(), c2());
});
// Answer: 1 2 1 — each call to counter() creates a separate closure.

Q(9, () => {
    let x = 10;
    function show() { console.log("Q9 →", x); }
    function run() { let x = 20; show(); }
    run();
});
// Answer: 10 — lexical scope (where show is defined), not call site.

Q(10, () => {
    (function () {
        var a = (b = 5);
    })();
    console.log("Q10 →", typeof b, typeof a);
    delete globalThis.b;
});
// Answer: number undefined — `b = 5` creates an accidental global;
//         `a` is local to the IIFE.


// ═════════════════════════════════════════════════════════════════════════════
//  C. THE `this` KEYWORD
// ═════════════════════════════════════════════════════════════════════════════

Q(11, () => {
    const obj = {
        name: "JS",
        regular() { return this.name; },
        arrow: () => typeof this,
    };
    console.log("Q11 →", obj.regular(), obj.arrow());
});
// Answer: JS object — arrow takes `this` from the outer scope (module {}).

Q(12, () => {
    const obj = { name: "JS", getName() { return this?.name; } };
    const fn = obj.getName;
    console.log("Q12 →", fn());
});
// Answer: undefined — method detached, default binding.

Q(13, () => {
    const obj = {
        name: "Outer",
        inner: { name: "Inner", get() { return this.name; } },
    };
    console.log("Q13 →", obj.inner.get());
});
// Answer: Inner — `this` is the object immediately left of the dot.

Q(14, () => {
    const user = {
        name: "Ankit Singh",
        greet() {
            return [1].map(function () { return this?.name; })[0];
        },
    };
    console.log("Q14 →", user.greet());
});
// Answer: undefined — regular callback loses `this`. Arrow fixes it.

Q(15, () => {
    function Person() { this.age = 0; }
    const p = new Person();
    const bound = function () { return this.age; }.bind(p);
    console.log("Q15 →", bound.call({ age: 99 }));
});
// Answer: 0 — bind is permanent; call can't override it.


// ═════════════════════════════════════════════════════════════════════════════
//  D. TYPE COERCION
// ═════════════════════════════════════════════════════════════════════════════

Q(16, () => console.log("Q16 →", 1 + "2" + 3, 1 + 2 + "3", "3" - 1 + 2));
// Answer: "123" "33" 4

Q(17, () => console.log("Q17 →", [] + [], [] + {}, typeof ([] + [])));
// Answer: "" "[object Object]" string

Q(18, () => console.log("Q18 →", true + true, true + "1", null + 1, undefined + 1));
// Answer: 2 "true1" 1 NaN

Q(19, () => console.log("Q19 →", [] == false, [] == ![], null == 0, null >= 0));
// Answer: true true false true  (relational >= converts null → 0)

Q(20, () => console.log("Q20 →", NaN === NaN, Object.is(NaN, NaN), [NaN].includes(NaN), [NaN].indexOf(NaN)));
// Answer: false true true -1

Q(21, () => console.log("Q21 →", "b" + "a" + +"a" + "a"));
// Answer: "baNaNa" — +"a" is NaN.

Q(22, () => console.log("Q22 →", 0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2) === "0.30"));
// Answer: false true

Q(23, () => console.log("Q23 →", typeof NaN, typeof null, typeof [], typeof function () {}, typeof class {}));
// Answer: number object object function function


// ═════════════════════════════════════════════════════════════════════════════
//  E. OPERATORS
// ═════════════════════════════════════════════════════════════════════════════

Q(24, () => {
    let i = 1;
    const r = i++ + ++i;
    console.log("Q24 →", r, i);
});
// Answer: 4 3 — (1) + (3)

Q(25, () => console.log("Q25 →", 0 || "a", 0 ?? "a", "" && "b", null?.x ?? "safe"));
// Answer: a 0 "" safe

Q(26, () => console.log("Q26 →", 3 > 2 > 1, 1 < 2 < 3));
// Answer: false true — (3>2)=true → true>1 → 1>1 false.

Q(27, () => console.log("Q27 →", [1, 2, 3] + [4, 5], 10 / "2", "10" * "2"));
// Answer: "1,2,34,5" 5 20


// ═════════════════════════════════════════════════════════════════════════════
//  F. PROMISES & EVENT LOOP  (async answers appear at the end)
// ═════════════════════════════════════════════════════════════════════════════

Q(28, () => {
    const log = [];
    setTimeout(() => {
        log.push("timeout");
        console.log("Q28 →", log.join(" → "));
    }, 0);
    Promise.resolve().then(() => log.push("promise"));
    log.push("sync");
});
// Answer: sync → promise → timeout

Q(29, () => {
    const log = [];
    new Promise((res) => {
        log.push("A");
        res();
        log.push("B");
    }).then(() => {
        log.push("C");
        console.log("Q29 →", log.join(" "));
    });
    log.push("D");
});
// Answer: A B D C — executor is sync; code after res() still runs.

Q(30, () => {
    const log = [];
    (async () => {
        log.push(1);
        await null;
        log.push(3);
        console.log("Q30 →", log.join(" "));
    })();
    log.push(2);
});
// Answer: 1 2 3 — code after await is a microtask.

Q(31, () => {
    Promise.resolve(1)
        .then((x) => x + 1)
        .then((x) => { throw x * 10; })
        .catch((e) => e + 1)
        .then((v) => console.log("Q31 →", v));
});
// Answer: 21 — 1→2→throw 20→catch returns 21.

Q(32, () => {
    Promise.reject("err")
        .then(() => "skipped")
        .finally(() => "finally value ignored")
        .catch((e) => console.log("Q32 →", e));
});
// Answer: err — finally passes the original rejection through.

Q(33, () => {
    const p = new Promise((res, rej) => { res("first"); rej("second"); res("third"); });
    p.then((v) => console.log("Q33 →", v));
});
// Answer: first — a promise settles only once.


// ═════════════════════════════════════════════════════════════════════════════
//  G. OBJECTS & REFERENCES
// ═════════════════════════════════════════════════════════════════════════════

Q(34, () => {
    const a = { x: 1 };
    const b = a;
    b.x = 2;
    const c = { ...a };
    c.x = 3;
    console.log("Q34 →", a.x, b.x, c.x);
});
// Answer: 2 2 3 — b shares reference; c is a copy.

Q(35, () => {
    const obj = {};
    const k1 = { id: 1 }, k2 = { id: 2 };
    obj[k1] = "first";
    obj[k2] = "second";
    console.log("Q35 →", obj[k1]);
});
// Answer: second — both keys become "[object Object]".

// Q(36, () => console.log("Q36 →", {} === {}, [] === [], [1] == 1, [1, 2] == "1,2"));
// Answer: false false true true

Q(37, () => {
    function change(o) { o.name = "changed"; o = { name: "new object" }; }
    const user = { name: "original" };
    change(user);
    console.log("Q37 →", user.name);
});
// Answer: changed — mutation affects original; reassignment doesn't.

Q(38, () => {
    const frozen = Object.freeze({ inner: { v: 1 } });
    frozen.inner.v = 2;
    frozen.newProp = true;
    console.log("Q38 →", frozen.inner.v, frozen.newProp);
});
// Answer: 2 undefined — freeze is shallow.

Q(39, () => console.log("Q39 →", Object.keys({ b: 1, 10: 1, a: 1, 2: 1 })));
// Answer: ['2', '10', 'b', 'a'] — integer keys first (ascending).


// ═════════════════════════════════════════════════════════════════════════════
//  H. ARRAYS
// ═════════════════════════════════════════════════════════════════════════════

Q(40, () => console.log("Q40 →", [10, 1, 5, 100].sort()));
// Answer: [1, 10, 100, 5] — default sort is lexicographic.

Q(41, () => console.log("Q41 →", ["1", "2", "3"].map(parseInt)));
// Answer: [1, NaN, NaN] — index passed as radix.

Q(42, () => {
    const arr = [1, 2, 3];
    arr[10] = 11;
    console.log("Q42 →", arr.length, arr[5]);
});
// Answer: 11 undefined — holes created.

Q(43, () => {
    const arr = [1, 2, 3, 4, 5];
    arr.length = 2;
    console.log("Q43 →", arr);
});
// Answer: [1, 2] — setting length truncates.

Q(44, () => console.log("Q44 →", [1, 2, 3].indexOf("1"), [, 1].length, Array(3).join("-")));
// Answer: -1 2 "--"

Q(45, () => console.log("Q45 →", Math.max(), Math.min(), [].reduce((a, b) => a + b, "empty")));
// Answer: -Infinity Infinity empty


// ═════════════════════════════════════════════════════════════════════════════
//  I. FUNCTIONS & MISC
// ═════════════════════════════════════════════════════════════════════════════

Q(46, () => {
    function f(a, b = 2, ...rest) {}
    console.log("Q46 →", f.length);
});
// Answer: 1 — length counts params before the first default/rest.

Q(47, () => {
    function getAge() {
        return
        { age: 25 };
    }
    console.log("Q47 →", getAge());
});
// Answer: undefined — ASI inserts ; after return.

Q(48, () => {
    const fn = function named() { return typeof named; };
    console.log("Q48 →", fn(), typeof named);
});
// Answer: function undefined — name only visible inside itself.

Q(49, () => {
    const a = [1, 2, 3];
    const [x, ...y] = a;
    const { length } = y;
    console.log("Q49 →", x, y, length);
});
// Answer: 1 [2, 3] 2

Q(50, () => {
    console.log("Q50 →", (() => {
        try { return "try"; } finally { console.log("Q50 (finally runs first)"); }
    })());
});
// Answer: "Q50 (finally runs first)" then "Q50 → try"

Q(51, () => {
    const sym1 = Symbol("x"), sym2 = Symbol("x");
    const o = { [sym1]: 1, regular: 2 };
    console.log("Q51 →", sym1 === sym2, JSON.stringify(o), Object.keys(o));
});
// Answer: false {"regular":2} ['regular']

Q(52, () => {
    let count = 0;
    const once = (() => { let done = false; return () => (done ? count : (done = true, ++count)); })();
    once(); once(); once();
    console.log("Q52 →", count);
});
// Answer: 1


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ PATTERNS TO RECOGNISE QUICKLY
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. var + loop + async callback → final value repeated.
 *  2. Method passed as callback → `this` lost.
 *  3. Arrow function as object method → `this` is outer.
 *  4. "+" with a string → concatenation; other math → number.
 *  5. Sync → microtasks (promises/await) → macrotasks (timers).
 *  6. Object keys are strings; objects compared by reference.
 *  7. sort() without comparator → string sort.
 *  8. return on its own line → undefined (ASI).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
