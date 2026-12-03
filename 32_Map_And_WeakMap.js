/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                               MAP & WEAKMAP                               ║
 * ║                    Concepts + Every Method & Property                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A MAP?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A collection of KEY → VALUE pairs (ES6).
 *  • Keys can be of ANY type: objects, functions, numbers,
 *    NaN... (Object keys can only be strings/symbols).
 *  • Remembers INSERTION ORDER.
 *  • Has a .size property and is directly iterable.
 *
 *
 * WEAKMAP
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Keys MUST be objects (or non-registered symbols).
 *  • Keys are held WEAKLY → if no other reference exists, the
 *    entry is garbage-collected automatically.
 *  • NOT iterable, no size, no clear().
 *  • Methods: set, get, has, delete.
 *  • Use cases: private data, caching per object, DOM metadata.
 *
 *
 * METHODS & PROPERTIES INDEX
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * MAP
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * 0. CONSTRUCTOR & PROPERTY
 * ─────────────────────────────────────────────────────────────────────────────
 *   new Map(iterable?)  – Creates a Map (optionally from [key, value] pairs).
 *   size                – Number of entries (read-only).
 *
 * 1. CRUD METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   set(key, value)     – Adds / updates an entry; returns the MAP (chainable).
 *   get(key)            – Value for key, or undefined.
 *   has(key)            – true / false if key exists.
 *   delete(key)         – Removes entry; returns true / false.
 *   clear()             – Removes ALL entries; returns undefined.
 *
 * 2. ITERATION METHODS  (insertion order)
 * ─────────────────────────────────────────────────────────────────────────────
 *   keys()              – Iterator of keys.
 *   values()            – Iterator of values.
 *   entries()           – Iterator of [key, value] (default iterator).
 *   forEach(fn)         – Calls fn(value, key, map) for each entry.
 *   [Symbol.iterator]   – Makes Map work with for...of and spread.
 *
 * 3. STATIC METHOD
 * ─────────────────────────────────────────────────────────────────────────────
 *   Map.groupBy(iter, fn) – Groups items into a Map (ES2024).
 *
 *
 * WEAKMAP  (keys must be OBJECTS, held weakly, NOT iterable, no size)
 * ═════════════════════════════════════════════════════════════════════════════
 *   new WeakMap(iterable?)
 *   set(key, value)  – returns the WeakMap
 *   get(key)         – value or undefined
 *   has(key)         – true / false
 *   delete(key)      – true / false
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//  PART A — CONCEPTS & BASICS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A1: Any type as key
// ─────────────────────────────────────────────────────────────────────────────
{
    const objKey = { id: 1 };
    const fnKey = () => {};
    const weird = new Map();
    weird.set(objKey, "object as key");
    weird.set(fnKey, "function as key");
    weird.set(1, "number 1");
    weird.set("1", "string '1'");          // different from number 1
    weird.set(NaN, "NaN works too");
    console.log(weird.get(objKey), weird.get(1)); // object as key number 1
    console.log(weird.get("1"), weird.get(NaN));  // string '1' NaN works too
    console.log(weird.get({ id: 1 }));     // undefined  ← different reference

    // With a plain object, keys collide:
    const obj = {};
    obj[objKey] = "x";
    obj[{ other: true }] = "y";            // both become "[object Object]"
    console.log(Object.keys(obj));         // [ '[object Object]' ]
}


// ═════════════════════════════════════════════════════════════════════════════
//  PART B — METHODS & PROPERTIES (COMPLETE REFERENCE)
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 0. CONSTRUCTOR & PROPERTY
// ─────────────────────────────────────────────────────────────────────────────

// new Map() 🍁
// Syntax      : new Map()  /  new Map([[key1, value1], [key2, value2]])
// Returns     : a new Map
const empty = new Map();
const capitals = new Map([
    ["India", "New Delhi"],
    ["Japan", "Tokyo"],
]);
console.log(empty);                          // Map(0) {}
console.log(capitals);  // Map(2) { "India" => "New Delhi", "Japan" => "Tokyo" }
console.log(new Map(Object.entries({ a: 1 })));
// → Map(1) { "a" => 1 }  ← from object


// Map.prototype.size 🍁
// Syntax      : map.size
// Returns     : number of entries (read-only — NOT a method, no ())
console.log(capitals.size);                  // 2
console.log(empty.size);                     // 0


// ─────────────────────────────────────────────────────────────────────────────
// 1. CRUD METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Map.prototype.set() 🍁
// Syntax      : map.set(key, value)
// Returns     : the MAP itself → can chain
// Description : Adds a new entry or UPDATES an existing key.
//               Keys can be ANY type (objects, functions, NaN...).
const m = new Map();
m.set("name", "Ankit Singh").set("age", 22).set(1, "number one");
console.log(m);  // Map(3) { "name" => "Ankit Singh", "age" => 22, 1 => "number one" }
m.set("age", 23);                            // update existing key
console.log(m.get("age"));                   // 23
console.log(m.size);                         // 3  ← still 3

const objKey = { id: 1 };
const fnKey = () => {};
m.set(objKey, "object as key")
    .set(fnKey, "function as key")
    .set(NaN, "NaN key");
console.log(m.get(objKey));                  // "object as key"
console.log(m.get(NaN));                     // "NaN key"  ← NaN matches NaN


// Map.prototype.get() 🍁
// Syntax      : map.get(key)
// Returns     : value for key, or undefined
console.log(m.get("name"));                  // "Ankit Singh"
console.log(m.get("missing"));               // undefined
console.log(m.get(1));                       // "number one"
console.log(m.get("1"));  // undefined  ← "1" ≠ 1 (no coercion)
console.log(m.get({ id: 1 }));  // undefined  ← different object reference


// Map.prototype.has() 🍁
// Syntax      : map.has(key)
// Returns     : true / false
console.log(m.has("name"));                  // true
console.log(m.has(objKey));                  // true
console.log(m.has("salary"));                // false


// Map.prototype.delete() 🍁
// Syntax      : map.delete(key)
// Returns     : true if removed, false if key didn't exist
console.log(m.delete(fnKey));                // true
console.log(m.delete(fnKey));                // false
console.log(m.has(fnKey));                   // false


// Map.prototype.clear() 🍁
// Syntax      : map.clear()
// Returns     : undefined — removes everything
const temp = new Map([["a", 1], ["b", 2]]);
console.log(temp.clear());                   // undefined
console.log(temp.size);                      // 0


// ─────────────────────────────────────────────────────────────────────────────
// 2. ITERATION METHODS
// ─────────────────────────────────────────────────────────────────────────────

const scores = new Map([["Ankit Singh", 90], ["Nandini", 85], ["Dev", 78]]);

// Map.prototype.keys() 🍁
// Syntax      : map.keys()
// Returns     : MapIterator of keys (spread it to get an array)
console.log([...scores.keys()]);             // ["Ankit Singh", "Nandini", "Dev"]


// Map.prototype.values() 🍁
// Syntax      : map.values()
// Returns     : MapIterator of values
console.log([...scores.values()]);           // [90, 85, 78]
console.log(Math.max(...scores.values()));   // 90


// Map.prototype.entries() 🍁
// Syntax      : map.entries()
// Returns     : MapIterator of [key, value]  (same as map[Symbol.iterator])
console.log([...scores.entries()]);
// → [["Ankit Singh", 90], ["Nandini", 85], ["Dev", 78]]
console.log([...scores]);  // [["Ankit Singh", 90], ["Nandini", 85], ["Dev", 78]]


// Map.prototype.forEach() 🍁
// Syntax      : map.forEach((value, key, map) => {...})
// Returns     : undefined          ⚠ order is (VALUE, KEY), not (key, value)
const lines = [];
scores.forEach((value, key) => lines.push(`${key}: ${value}`));
console.log(lines);  // ["Ankit Singh: 90", "Nandini: 85", "Dev: 78"]


// for...of with destructuring 🍁  (most common way)
for (const [name, score] of scores) {
    if (score > 88) console.log(name);       // "Ankit Singh"
}


// Useful conversions 🍁
console.log(Object.fromEntries(scores));     // { 'Ankit Singh': 90, Nandini: 85, Dev: 78 }
console.log(JSON.stringify(scores));         // "{}"  ← Map is NOT JSON-friendly
console.log(JSON.stringify([...scores]));
// → "[["Ankit Singh",90],["Nandini",85],["Dev",78]]"
console.log(new Map([...scores].filter(([, s]) => s >= 80)));
// → Map(2) { "Ankit Singh" => 90, "Nandini" => 85 }
console.log(new Map([...scores].sort((a, b) => a[1] - b[1])));
// → Map(3) { "Dev" => 78, "Nandini" => 85, "Ankit Singh" => 90 }
console.log(new Map([...scores].map(([k, v]) => [k, v + 5])).get("Dev")); // 83


// ─────────────────────────────────────────────────────────────────────────────
// 3. STATIC METHOD
// ─────────────────────────────────────────────────────────────────────────────

// Map.groupBy() 🍁                                                    (ES2024)
// Syntax      : Map.groupBy(iterable, (item, index) => key)
// Returns     : Map { key => [items] }   (keys can be ANY type)
const items = [
    { name: "apple", type: "fruit" },
    { name: "carrot", type: "veg" },
    { name: "banana", type: "fruit" },
];
if (Map.groupBy) {
    const byType = Map.groupBy(items, (i) => i.type);
    console.log([...byType.keys()]);                     // ["fruit", "veg"]
    console.log(byType.get("fruit").map((i) => i.name)); // ["apple", "banana"]
}


// ─────────────────────────────────────────────────────────────────────────────
// 4. WEAKMAP
// ─────────────────────────────────────────────────────────────────────────────

// new WeakMap() 🍁
// Syntax      : new WeakMap()  /  new WeakMap([[objKey, value]])
// Description : Keys MUST be objects (or non-registered symbols). When a key
//               object has no other reference, its entry is garbage-collected.
const wm = new WeakMap();
let userObj = { name: "Ankit Singh" };


// WeakMap.prototype.set() 🍁
// Syntax      : weakMap.set(objectKey, value)  → returns the WeakMap
console.log(wm.set(userObj, { visits: 1 }) === wm);  // true
try {
    wm.set("text", 1);                       // ✘ primitive key
} catch (e) {
    console.log(e.constructor.name);         // "TypeError"
}


// WeakMap.prototype.get() 🍁
// Syntax      : weakMap.get(objectKey)  → value or undefined
console.log(wm.get(userObj));                // { visits: 1 }
console.log(wm.get({ name: "Ankit Singh" }));       // undefined


// WeakMap.prototype.has() 🍁
// Syntax      : weakMap.has(objectKey)  → true / false
console.log(wm.has(userObj));                // true


// WeakMap.prototype.delete() 🍁
// Syntax      : weakMap.delete(objectKey)  → true / false
console.log(wm.delete(userObj));             // true
console.log(wm.has(userObj));                // false


// What WeakMap does NOT have 🍁
console.log(wm.size);                        // undefined
console.log(typeof wm.keys);                 // "undefined"
console.log(typeof wm.forEach);              // "undefined"

userObj = null;   // entry (if any) can now be garbage collected automatically


// ═════════════════════════════════════════════════════════════════════════════
//  PART C — REAL-WORLD EXAMPLES & INTERVIEW PROGRAMS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C1: Frequency counter (classic interview)
// ─────────────────────────────────────────────────────────────────────────────
{
    function charFrequency(str) {
        const freq = new Map();
        for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
        return freq;
    }
    console.log(charFrequency("mississippi"));

    // First non-repeating character
    function firstUnique(str) {
        const freq = charFrequency(str);
        for (const [ch, count] of freq) if (count === 1) return ch;
        return null;
    }
    console.log(firstUnique("aabbcdd")); // "c"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C2: Two Sum using Map (O(n))
// ─────────────────────────────────────────────────────────────────────────────
{
    function twoSum(nums, target) {
        const seen = new Map();                 // value → index
        for (let i = 0; i < nums.length; i++) {
            const need = target - nums[i];
            if (seen.has(need)) return [seen.get(need), i];
            seen.set(nums[i], i);
        }
        return [];
    }
    console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C3: Simple LRU cache using Map order
// ─────────────────────────────────────────────────────────────────────────────
{
    class LRUCache {
        constructor(limit) { this.limit = limit; this.cache = new Map(); }
        get(key) {
            if (!this.cache.has(key)) return -1;
            const val = this.cache.get(key);
            this.cache.delete(key);             // move to most-recent
            this.cache.set(key, val);
            return val;
        }
        put(key, val) {
            this.cache.delete(key);
            this.cache.set(key, val);
            if (this.cache.size > this.limit) {
                const oldestKey = this.cache.keys().next().value;
                this.cache.delete(oldestKey);
            }
        }
    }
    const lru = new LRUCache(2);
    lru.put("a", 1);
    lru.put("b", 2);
    lru.get("a");                // "a" becomes most recent
    lru.put("c", 3);             // limit 2 → "b" is evicted
    console.log([...lru.cache.keys()]); // [ 'a', 'c' ]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C4: WeakMap — private data per instance
// ─────────────────────────────────────────────────────────────────────────────
{
    const privateData = new WeakMap();
    class Person {
        constructor(name, ssn) {
            this.name = name;
            privateData.set(this, { ssn });      // stored outside the object
        }
        getMaskedSSN() {
            return "XXX-XX-" + privateData.get(this).ssn.slice(-4);
        }
    }
    const p = new Person("Ankit Singh", "123-45-6789");
    console.log(p.getMaskedSSN(), p.ssn);       // XXX-XX-6789 undefined
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C5: WeakMap — caching computed results per object
// ─────────────────────────────────────────────────────────────────────────────
{
    const cache = new WeakMap();
    function expensiveCalc(obj) {
        if (cache.has(obj)) return cache.get(obj) + " (cached)";
        const result = Object.keys(obj).length * 100;
        cache.set(obj, result);
        return result;
    }
    let data = { a: 1, b: 2 };
    console.log(expensiveCalc(data), expensiveCalc(data));
    data = null;   // object & its cache entry can now be garbage collected ✔

    try {
        new WeakMap().set("string", 1);         // ✘ keys must be objects
    } catch (e) {
        console.log("WeakMap key error:", e.message);
    }
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  PART D — SUMMARY, IMPORTANT POINTS & INTERVIEW QUESTIONS
 * ═════════════════════════════════════════════════════════════════════════════
 *  📋 MAP vs WEAKMAP vs OBJECT
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌───────────────────┬──────────────┬──────────────┬──────────────────┐
 *  │                   │ Map          │ WeakMap      │ Object           │
 *  ├───────────────────┼──────────────┼──────────────┼──────────────────┤
 *  │ Key types         │ any          │ objects only │ string / symbol  │
 *  │ size              │ ✔ .size      │ ✘            │ keys().length    │
 *  │ Iterable          │ ✔            │ ✘            │ ✘ (use entries)  │
 *  │ clear()           │ ✔            │ ✘            │ ✘                │
 *  │ Garbage collected │ ✘ (strong)   │ ✔ (weak)     │ ✘                │
 *  │ Order             │ insertion    │ —            │ ints first       │
 *  │ JSON              │ convert first│ ✘            │ ✔                │
 *  └───────────────────┴──────────────┴──────────────┴──────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. size is a PROPERTY (map.size), not a method.
 *  2. set() returns the map → chainable; delete() returns a boolean.
 *  3. Keys are compared with SameValueZero: NaN = NaN, "1" ≠ 1,
 *     objects by reference.
 *  4. forEach callback order is (value, key).
 *  5. JSON.stringify(map) → "{}" — convert with [...map] or fromEntries.
 *  6. WeakMap: object keys only, no size, no iteration, auto GC.
 *  7. Map preserves insertion order — useful for LRU caches.
 *  8. Use Map for dynamic key-value collections; Object for
 *     fixed structured records.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Map vs Object?
 *   →  Map: any key type, ordered, .size, iterable, better for
 *      frequent add/remove. Object: string keys, JSON friendly.
 *
 *  Q2. Map vs WeakMap?
 *   →  WeakMap keys must be objects, held weakly (GC-able), not
 *      iterable and no size/clear.
 *
 *  Q3. Real use cases of WeakMap?
 *   →  Private class data, memoization keyed by objects,
 *      storing metadata for DOM nodes without leaks.
 *
 *  Q4. Implement an LRU cache.
 *   →  See Example 7 (Map + delete/re-insert for recency).
 *
 *  Q5. What does map.set() return?
 *   →  The Map itself, so calls can be chained.
 *
 *  Q6. Why does map.get({id: 1}) return undefined after set({id: 1}, x)?
 *   →  Object keys match by reference; a new literal is a new object.
 *
 *  Q7. How to convert a Map to an object / array / JSON?
 *   →  Object.fromEntries(map) / [...map] / JSON.stringify([...map]).
 *
 *  Q8. Why doesn't WeakMap have size or keys()?
 *   →  Entries can disappear at any time through garbage collection.
 *
 *  Q9. How to sort a Map by value?
 *   →  new Map([...map].sort((a, b) => a[1] - b[1]))
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
