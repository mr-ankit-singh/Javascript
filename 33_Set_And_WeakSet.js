/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                               SET & WEAKSET                               ║
 * ║                    Concepts + Every Method & Property                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 * 
 * WHAT IS A SET?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A collection of UNIQUE values (ES6) — no duplicates.
 *  • Values can be any type.
 *  • Maintains insertion order & is iterable.
 *  • has() is O(1) → much faster than array.includes() O(n).
 *
 *
 * WEAKSET
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Stores only OBJECTS, weakly held (GC-able).
 *  • Not iterable, no size. Methods: add, has, delete.
 *  • Use: tagging objects ("already visited", "is valid").
 *
 *
 * METHODS & PROPERTIES INDEX
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * SET  (collection of UNIQUE values)
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * 0. CONSTRUCTOR & PROPERTY
 * ─────────────────────────────────────────────────────────────────────────────
 *   new Set(iterable?)   – Creates a Set (duplicates removed automatically).
 *   size                 – Number of values (read-only).
 *
 * 1. CRUD METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   add(value)           – Adds a value; returns the SET (chainable).
 *   has(value)           – true / false  (O(1) — very fast).
 *   delete(value)        – Removes value; returns true / false.
 *   clear()              – Removes everything; returns undefined.
 *
 * 2. ITERATION METHODS  (insertion order)
 * ─────────────────────────────────────────────────────────────────────────────
 *   values()             – Iterator of values (default iterator).
 *   keys()               – Same as values() (exists for Map compatibility).
 *   entries()            – Iterator of [value, value] pairs.
 *   forEach(fn)          – Calls fn(value, value, set).
 *
 * 3. SET ALGEBRA METHODS  (ES2025 — return NEW sets / booleans)
 * ─────────────────────────────────────────────────────────────────────────────
 *   union(other)               – A ∪ B : all values from both.
 *   intersection(other)        – A ∩ B : values in both.
 *   difference(other)          – A − B : values in A but not in B.
 *   symmetricDifference(other) – A △ B : values in exactly one.
 *   isSubsetOf(other)          – Is every value of A in B?
 *   isSupersetOf(other)        – Is every value of B in A?
 *   isDisjointFrom(other)      – No common values?
 *
 *
 * WEAKSET  (OBJECTS only, held weakly, NOT iterable, no size)
 * ═════════════════════════════════════════════════════════════════════════════
 *   new WeakSet(iterable?)
 *   add(obj)     – returns the WeakSet
 *   has(obj)     – true / false
 *   delete(obj)  – true / false
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//  PART A — CONCEPTS & BASICS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A1: Remove duplicates from an array ★
// ─────────────────────────────────────────────────────────────────────────────
{
    const nums = [1, 2, 2, 3, 4, 4, 5];
    const unique = [...new Set(nums)];
    console.log(unique);                   // [1, 2, 3, 4, 5]
    console.log(Array.from(new Set(["a", "b", "a"]))); // [ 'a', 'b' ]

    // Count unique words
    const sentence = "the cat and the hat and the bat";
    console.log(new Set(sentence.split(" ")).size); // 5
}


// ═════════════════════════════════════════════════════════════════════════════
//  PART B — METHODS & PROPERTIES (COMPLETE REFERENCE)
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 0. CONSTRUCTOR & PROPERTY
// ─────────────────────────────────────────────────────────────────────────────

// new Set() 🍁
// Syntax      : new Set()  /  new Set(iterable)
// Returns     : a new Set — duplicates are dropped
console.log(new Set());                      // Set(0) {}
console.log(new Set([1, 2, 2, 3, 3, 3]));    // Set(3) { 1, 2, 3 }
console.log(new Set("hello"));               // Set(4) { "h", "e", "l", "o" }
console.log([...new Set([1, 1, 2])]);        // [1, 2]  ← dedupe an array


// Set.prototype.size 🍁
// Syntax      : set.size
// Returns     : number of unique values (property, no ())
console.log(new Set(["a", "b", "a"]).size);  // 2
console.log(new Set("mississippi").size);    // 4  ← unique letters


// ─────────────────────────────────────────────────────────────────────────────
// 1. CRUD METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Set.prototype.add() 🍁
// Syntax      : set.add(value)
// Returns     : the SET itself → chainable
// Description : Adding an existing value does nothing.
const tags = new Set();
tags.add("js").add("css").add("js");
console.log(tags);                           // Set(2) { "js", "css" }
console.log(tags.add("html") === tags);      // true

// Equality rules (SameValueZero)
const eq = new Set([NaN, NaN, 0, -0, 1, "1"]);
console.log(eq);                             // Set(4) { NaN, 0, 1, "1" }
console.log(new Set([{ a: 1 }, { a: 1 }]).size); // 2  ← objects by reference


// Set.prototype.has() 🍁
// Syntax      : set.has(value)
// Returns     : true / false  — O(1), much faster than array.includes
console.log(tags.has("css"));                // true
console.log(tags.has("CSS"));                // false
console.log(new Set([NaN]).has(NaN));        // true


// Set.prototype.delete() 🍁
// Syntax      : set.delete(value)
// Returns     : true if removed, false if it wasn't there
console.log(tags.delete("css"));             // true
console.log(tags.delete("css"));             // false
console.log(tags);                           // Set(2) { "js", "html" }


// Set.prototype.clear() 🍁
// Syntax      : set.clear()
// Returns     : undefined
const tmp = new Set([1, 2, 3]);
console.log(tmp.clear());                    // undefined
console.log(tmp.size);                       // 0


// ─────────────────────────────────────────────────────────────────────────────
// 2. ITERATION METHODS
// ─────────────────────────────────────────────────────────────────────────────

const colors = new Set(["red", "green", "blue"]);

// Set.prototype.values() 🍁
// Syntax      : set.values()  → SetIterator of values
console.log([...colors.values()]);           // ["red", "green", "blue"]


// Set.prototype.keys() 🍁
// Syntax      : set.keys()  → same as values() (Set has no separate keys)
console.log([...colors.keys()]);             // ["red", "green", "blue"]


// Set.prototype.entries() 🍁
// Syntax      : set.entries()  → SetIterator of [value, value]
console.log([...colors.entries()][0]);       // ["red", "red"]


// Set.prototype.forEach() 🍁
// Syntax      : set.forEach((value, sameValue, set) => {...})
// Returns     : undefined
const upper = [];
colors.forEach((value) => upper.push(value.toUpperCase()));
console.log(upper);                          // ["RED", "GREEN", "BLUE"]


// for...of 🍁 (most common)
for (const c of colors) {
    if (c.startsWith("g")) console.log(c);   // "green"
}

// Sets have no index & no map/filter → convert to array first
console.log([...colors].filter((c) => c.length > 3));  // ["green", "blue"]
console.log(new Set([...colors].map((c) => c[0])));  // Set(3) { "r", "g", "b" }
console.log([...colors][0]);                                 // "red"


// ─────────────────────────────────────────────────────────────────────────────
// 3. SET ALGEBRA METHODS (ES2025)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *        A = {1, 2, 3}          B = {3, 4, 5}
 *       ┌─────────┬─────┬─────────┐
 *       │  1   2  │  3  │  4   5  │
 *       └─────────┴─────┴─────────┘
 *         A only   A∩B    B only
 */
const A = new Set([1, 2, 3]);
const B = new Set([3, 4, 5]);

if (A.union) {
    // Set.prototype.union() 🍁
    // Syntax  : a.union(b)  → NEW Set with values from both
    console.log(A.union(B));                     // Set(5) { 1, 2, 3, 4, 5 }

    // Set.prototype.intersection() 🍁
    // Syntax  : a.intersection(b)  → NEW Set with common values
    console.log(A.intersection(B));              // Set(1) { 3 }

    // Set.prototype.difference() 🍁
    // Syntax  : a.difference(b)  → NEW Set: in A but NOT in B
    console.log(A.difference(B));                // Set(2) { 1, 2 }
    console.log(B.difference(A));                // Set(2) { 4, 5 }

    // Set.prototype.symmetricDifference() 🍁
    // Syntax  : a.symmetricDifference(b)  → in A or B, but NOT both
    console.log(A.symmetricDifference(B));       // Set(4) { 1, 2, 4, 5 }

    // Set.prototype.isSubsetOf() 🍁
    // Syntax  : a.isSubsetOf(b)  → is every value of a inside b?
    console.log(new Set([1, 2]).isSubsetOf(A));  // true
    console.log(A.isSubsetOf(B));                // false

    // Set.prototype.isSupersetOf() 🍁
    // Syntax  : a.isSupersetOf(b)  → does a contain every value of b?
    console.log(A.isSupersetOf(new Set([1])));   // true

    // Set.prototype.isDisjointFrom() 🍁
    // Syntax  : a.isDisjointFrom(b)  → no values in common?
    console.log(A.isDisjointFrom(new Set([7, 8]))); // true
    console.log(A.isDisjointFrom(B));            // false
}

// Classic versions (work in every environment) 🍁
console.log(new Set([...A, ...B]));  // Set(5) { 1, 2, 3, 4, 5 }
console.log(new Set([...A].filter((x) => B.has(x))));        // Set(1) { 3 }
console.log(new Set([...A].filter((x) => !B.has(x))));       // Set(2) { 1, 2 }


// ─────────────────────────────────────────────────────────────────────────────
// 4. WEAKSET
// ─────────────────────────────────────────────────────────────────────────────

// new WeakSet() 🍁
// Syntax      : new WeakSet()  /  new WeakSet([obj1, obj2])
// Description : Only OBJECTS. Entries vanish when the object is unreachable.
const visited = new WeakSet();
let page = { url: "/home" };


// WeakSet.prototype.add() 🍁
// Syntax      : weakSet.add(object)  → returns the WeakSet
console.log(visited.add(page) === visited);  // true
try {
    visited.add("text");                     // ✘ primitive
} catch (e) {
    console.log(e.constructor.name);         // "TypeError"
}


// WeakSet.prototype.has() 🍁
// Syntax      : weakSet.has(object)  → true / false
console.log(visited.has(page));              // true
console.log(visited.has({ url: "/home" }));  // false  ← different object


// WeakSet.prototype.delete() 🍁
// Syntax      : weakSet.delete(object)  → true / false
console.log(visited.delete(page));           // true
console.log(visited.has(page));              // false


// What WeakSet does NOT have 🍁
console.log(visited.size);                   // undefined
console.log(typeof visited.forEach);         // "undefined"

page = null;      // object can be garbage collected; WeakSet won't keep it


// ═════════════════════════════════════════════════════════════════════════════
//  PART C — REAL-WORLD EXAMPLES & INTERVIEW PROGRAMS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C1: Performance — Set.has vs Array.includes
// ─────────────────────────────────────────────────────────────────────────────
{
    const bigArr = Array.from({ length: 100000 }, (_, i) => i);
    const bigSet = new Set(bigArr);
    console.time("array.includes");
    for (let i = 0; i < 1000; i++) bigArr.includes(99999);
    console.timeEnd("array.includes");
    console.time("set.has");
    for (let i = 0; i < 1000; i++) bigSet.has(99999);
    console.timeEnd("set.has");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C2: Practical uses
// ─────────────────────────────────────────────────────────────────────────────
{
    // Find duplicates
    function findDuplicates(arr) {
        const seen = new Set(), dupes = new Set();
        for (const x of arr) (seen.has(x) ? dupes : seen).add(x);
        return [...dupes];
    }
    console.log(findDuplicates([1, 2, 3, 2, 4, 3, 3])); // [2, 3]

    // Contains duplicate?
    const hasDuplicate = (arr) => new Set(arr).size !== arr.length;
    console.log(hasDuplicate([1, 2, 3]), hasDuplicate([1, 1])); // false true

    // Toggle selection (like checkboxes)
    const selected = new Set();
    const toggle = (id) =>
        selected.has(id) ? selected.delete(id) : selected.add(id);
    toggle(1); toggle(2); toggle(1);
    console.log([...selected]); // [2]

    // Longest substring without repeating characters (sliding window)
    function longestUnique(str) {
        const window = new Set();
        let left = 0, best = 0;
        for (let right = 0; right < str.length; right++) {
            while (window.has(str[right])) window.delete(str[left++]);
            window.add(str[right]);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
    console.log(longestUnique("abcabcbb")); // 3
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C3: WeakSet — tracking objects without leaks
// ─────────────────────────────────────────────────────────────────────────────
{
    const visited = new WeakSet();
    function visit(node) {
        if (visited.has(node)) return `${node.id} already visited`;
        visited.add(node);
        return `visiting ${node.id}`;
    }
    let page = { id: "home" };
    console.log(visit(page), "|", visit(page));
    page = null;    // entry disappears automatically when GC runs

    // Detect circular references while traversing
    function hasCycle(obj, seen = new WeakSet()) {
        if (obj && typeof obj === "object") {
            if (seen.has(obj)) return true;
            seen.add(obj);
            return Object.values(obj).some((v) => hasCycle(v, seen));
        }
        return false;
    }
    const circular = { name: "loop" };
    circular.self = circular;
    console.log(hasCycle(circular), hasCycle({ a: { b: 1 } })); // true false
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  PART D — SUMMARY, IMPORTANT POINTS & INTERVIEW QUESTIONS
 * ═════════════════════════════════════════════════════════════════════════════
 *  📋 SET vs WEAKSET vs ARRAY
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌───────────────────┬──────────────┬──────────────┬──────────────────┐
 *  │                   │ Set          │ WeakSet      │ Array            │
 *  ├───────────────────┼──────────────┼──────────────┼──────────────────┤
 *  │ Duplicates        │ ✘ unique     │ ✘ unique     │ ✔ allowed        │
 *  │ Value types       │ any          │ objects only │ any              │
 *  │ Lookup            │ has() O(1)   │ has() O(1)   │ includes() O(n)  │
 *  │ Index access      │ ✘            │ ✘            │ ✔ arr[i]         │
 *  │ size / length     │ ✔ .size      │ ✘            │ ✔ .length        │
 *  │ Iterable          │ ✔            │ ✘            │ ✔                │
 *  │ Garbage collected │ ✘ (strong)   │ ✔ (weak)     │ ✘                │
 *  └───────────────────┴──────────────┴──────────────┴──────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. size is a property; add() returns the set; delete() returns boolean.
 *  2. Uniqueness uses SameValueZero (NaN once, 0 === -0, objects by ref).
 *  3. keys() and values() are identical for Set.
 *  4. No index / map / filter → spread into an array first.
 *  5. ES2025 adds union / intersection / difference natively.
 *  6. WeakSet: objects only, not iterable, no size, auto GC.
 *  7. [...new Set(arr)] is the fastest way to dedupe.
 *  8. Set.has is O(1) vs Array.includes O(n).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Set vs Array?
 *   →  Set: unique values, O(1) lookup, no index.
 *      Array: duplicates allowed, indexed, many methods.
 *
 *  Q2. Set vs WeakSet?
 *   →  WeakSet holds only objects weakly, not iterable,
 *      no size; Set holds any values strongly.
 *
 *  Q3. Does Set treat NaN as duplicate?
 *   →  Yes — only one NaN is stored (SameValueZero).
 *
 *  Q4. Fastest way to remove duplicates from an array?
 *   →  [...new Set(arr)]
 *
 *  Q5. Why is set.has() faster than array.includes()?
 *   →  Set uses a hash table (O(1)); includes scans every element (O(n)).
 *
 *  Q6. How to find the intersection of two arrays?
 *   →  const s = new Set(b); a.filter(x => s.has(x))
 *      or new Set(a).intersection(new Set(b)) (ES2025)
 *
 *  Q7. What does set.entries() return?
 *   →  [value, value] pairs — to match Map's API.
 *
 *  Q8. Use case of WeakSet?
 *   →  Tagging objects (visited nodes, already-processed items) without
 *      preventing garbage collection.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
