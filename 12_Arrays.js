/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                           ARRAYS IN JAVASCRIPT                            ║
 * ║                    Concepts + Every Method & Property                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS AN ARRAY?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • An ordered list of values stored in ONE variable.
 *  • Zero-indexed, dynamic size, can hold mixed types.
 *  • Arrays are special OBJECTS (typeof [] → "object").
 *
 *      const fruits = [ "apple", "mango", "kiwi" ];
 *      index    →        0        1        2
 *      fruits.length = 3
 *
 *
 * map vs filter vs reduce vs forEach
 * ─────────────────────────────────────────────────────────────────────────────
 *   [🍎, 🍌, 🍇].map(x => cook(x))     → [🥧, 🍌🍞, 🍷]  same length
 *   [🍎, 🍌, 🍇].filter(isRed)         → [🍎]            ≤ length
 *   [🍎, 🍌, 🍇].reduce(eat, 😐)       → 😋              one value
 *   [🍎, 🍌, 🍇].forEach(print)        → undefined       side-effects
 *
 *
 * METHODS & PROPERTIES INDEX
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * 0. PROPERTY
 * ─────────────────────────────────────────────────────────────────────────────
 *   length          – Number of elements (writable → can truncate / extend).
 *
 * 1. MUTATION / MODIFICATION METHODS  (change the original array ✘)
 * ─────────────────────────────────────────────────────────────────────────────
 *   push()          – Adds element(s) to the END; returns new length.
 *   unshift()       – Adds element(s) to the START; returns new length.
 *   pop()           – Removes the LAST element; returns it.
 *   shift()         – Removes the FIRST element; returns it.
 *   splice()        – Removes / replaces / inserts anywhere; returns removed.
 *   fill()          – Fills a range with a static value.
 *   copyWithin()    – Copies part of the array to another index (in place).
 *   reverse()       – Reverses the order in place.
 *   sort()          – Sorts in place (default: as strings!).
 *
 * 2. ACCESS METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   at()            – Element at index (negative index allowed).
 *   keys()          – Iterator of indexes.
 *   values()        – Iterator of values.
 *   entries()       – Iterator of [index, value] pairs.
 *
 * 3. ITERATION METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   forEach()       – Runs a function for each element; returns undefined.
 *   map()           – New array with the result of a function on each item.
 *   filter()        – New array with items that pass a test.
 *   some()          – true if AT LEAST ONE item passes the test.
 *   every()         – true if ALL items pass the test.
 *
 * 4. SEARCHING METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   includes()      – true / false if a value exists (finds NaN).
 *   indexOf()       – First index of a value, or -1.
 *   lastIndexOf()   – Last index of a value, or -1.
 *   find()          – First ELEMENT that passes a test, or undefined.
 *   findIndex()     – Index of first element that passes, or -1.
 *   findLast()      – Last ELEMENT that passes a test, or undefined.
 *   findLastIndex() – Index of last element that passes, or -1.
 *
 * 5. TRANSFORMATION METHODS  (return new value ✔)
 * ─────────────────────────────────────────────────────────────────────────────
 *   concat()        – Merges arrays/values into a new array.
 *   slice()         – Shallow copy of a portion.
 *   flat()          – Flattens nested arrays up to a depth.
 *   flatMap()       – map() then flat(1).
 *   join()          – Joins elements into a string.
 *   toString()      – Comma-separated string.
 *   toLocaleString()– Locale-formatted string.
 *   toReversed()    – Reversed COPY (ES2023).
 *   toSorted()      – Sorted COPY (ES2023).
 *   toSpliced()     – Spliced COPY (ES2023).
 *   with()          – COPY with one index replaced (ES2023).
 *
 * 6. REDUCTION / ACCUMULATION METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   reduce()        – Reduces to a single value (left → right).
 *   reduceRight()   – Reduces to a single value (right → left).
 *
 * 7. STATIC METHODS  (called on Array itself)
 * ─────────────────────────────────────────────────────────────────────────────
 *   Array.isArray() – true if the value is an array.
 *   Array.of()      – Creates an array from its arguments.
 *   Array.from()    – Creates an array from an iterable / array-like.
 *   Array.fromAsync()– Like from(), for async iterables (ES2024).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//  PART A — CONCEPTS & BASICS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A1: Creating arrays
// ─────────────────────────────────────────────────────────────────────────────
{
    const a1 = [1, 2, 3];                     // literal ✔
    const a2 = new Array(3);                  // [ <3 empty items> ] ⚠
    const a3 = new Array(1, 2, 3);            // [1, 2, 3]
    const a4 = Array.of(3);                   // [3]
    const a5 = Array.from("abc");             // ['a','b','c']
    const a6 = Array.from({ length: 5 }, (_, i) => i * 2); // [0,2,4,6,8]
    const a7 = new Array(3).fill(0);          // [0,0,0]
    const mixed = [1, "two", true, null, { a: 1 }, [5]];
    console.log(a1, a2, a3, a4, a5, a6, a7, mixed);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A2: Access & update
// ─────────────────────────────────────────────────────────────────────────────
{
    const fruits = ["apple", "mango", "kiwi"];
    console.log(fruits[0]);                 // "apple"
    console.log(fruits.at(-1));             // "kiwi"
    console.log(fruits[10]);                // undefined
    fruits[1] = "banana";
    console.log(fruits);                    // [ 'apple', 'banana', 'kiwi' ]
    console.log(fruits.length);             // 3

    const nums = [1, 2, 3, 4, 5];
    nums.length = 2;                        // truncates!
    console.log(nums);                      // [ 1, 2 ]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A3: Copying arrays (shallow)
// ─────────────────────────────────────────────────────────────────────────────
{
    const original = [1, 2, { x: 1 }];
    const copy1 = [...original];
    const copy2 = original.slice();
    const copy3 = Array.from(original);
    copy1[0] = 99;
    copy1[2].x = 100;             // nested object is SHARED (shallow copy)
    console.log(original);        // [ 1, 2, { x: 100 } ]
    const deep = structuredClone(original);   // deep copy ✔
    deep[2].x = 0;
    console.log(original[2].x, deep[2].x);    // 100 0
}


// ═════════════════════════════════════════════════════════════════════════════
//  PART B — METHODS & PROPERTIES (COMPLETE REFERENCE)
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 0. PROPERTY
// ─────────────────────────────────────────────────────────────────────────────

// Array.prototype.length 🍁
// Syntax      : arr.length
// Returns     : number of elements (last index + 1)
// Description : Reading gives the size. Writing a smaller value TRUNCATES the
//               array; a bigger value adds empty slots.
const len = ["a", "b", "c"];
console.log(len.length);                 // 3
len.length = 1;
console.log(len);                        // ["a"]
len.length = 3;
console.log(len);                        // ["a", empty, empty]
len.length = 0;                          // quick way to empty an array
console.log(len);                        // []


// ─────────────────────────────────────────────────────────────────────────────
// 1. MUTATION / MODIFICATION METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Array.prototype.push() 🍁
// Syntax      : arr.push(el1, ..., elN)
// Returns     : NEW LENGTH of the array
// Mutates     : ✘ Yes
// Description : Adds one or more elements to the END of the array.
const fruits = ["Apple", "Banana"];
console.log(fruits.push("Mango"));                  // 3
console.log(fruits.push("Orange", "Papaya"));       // 5
console.log(fruits.push(...["Grapes", "Kiwi"]));    // 7
console.log(fruits);
// → ["Apple", "Banana", "Mango", "Orange", "Papaya", "Grapes", "Kiwi"]


// Array.prototype.unshift() 🍁
// Syntax      : arr.unshift(el1, ..., elN)
// Returns     : NEW LENGTH of the array
// Mutates     : ✘ Yes
// Description : Adds one or more elements to the BEGINNING of the array.
//               (Slower than push — every index has to shift.)
const flowers = ["Rose", "Lily"];
console.log(flowers.unshift("Tulip"));              // 3
console.log(flowers.unshift("Lotus", "Daisy"));     // 5
console.log(flowers);  // ["Lotus", "Daisy", "Tulip", "Rose", "Lily"]


// Array.prototype.pop() 🍁
// Syntax      : arr.pop()
// Returns     : the REMOVED last element (undefined if empty)
// Mutates     : ✘ Yes
// Description : Removes the LAST element from the array.
const stack = ["Apple", "Banana", "Mango"];
console.log(stack.pop());                // "Mango"
console.log(stack.pop());                // "Banana"
console.log(stack.pop());                // "Apple"
console.log(stack.pop());                // undefined
console.log(stack);                      // []


// Array.prototype.shift() 🍁
// Syntax      : arr.shift()
// Returns     : the REMOVED first element (undefined if empty)
// Mutates     : ✘ Yes
// Description : Removes the FIRST element from the array.
const queue = ["Rose", "Lily", "Tulip"];
console.log(queue.shift());              // "Rose"
console.log(queue.shift());              // "Lily"
console.log(queue);                      // ["Tulip"]
/*
 *   STACK (LIFO) → push + pop        QUEUE (FIFO) → push + shift
 */


// Array.prototype.splice() 🍁
// Syntax      : arr.splice(start, deleteCount, item1, ..., itemN)
// Returns     : array of REMOVED elements ([] if none)
// Mutates     : ✘ Yes
// Description : Swiss-army knife — remove, replace or insert at ANY index.
//               Negative start counts from the end.
const months = ["Jan", "Feb", "Apr", "May", "Jun"];
console.log(months.splice(2, 0, "Mar"));     // []  ← insert at 2, remove 0
console.log(months);  // ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
console.log(months.splice(3, 2));  // ["Apr", "May"]  ← remove 2 from index 3
console.log(months);                         // ["Jan", "Feb", "Mar", "Jun"]
console.log(months.splice(1, 1, "FEB"));     // ["Feb"]  ← replace
console.log(months);                         // ["Jan", "FEB", "Mar", "Jun"]
console.log(months.splice(-1));              // ["Jun"]  ← remove last
console.log(months.splice(1));  // ["FEB", "Mar"]  ← remove from 1 to end
console.log(months);                         // ["Jan"]


// Array.prototype.fill() 🍁
// Syntax      : arr.fill(value, start = 0, end = length)
// Returns     : the SAME (modified) array
// Mutates     : ✘ Yes
// Description : Fills indexes from start up to (not incl.) end with value.
const nums = [1, 2, 3, 4, 5];
console.log(nums.fill(0));               // [0, 0, 0, 0, 0]
console.log(nums.fill(9, 2));            // [0, 0, 9, 9, 9]
console.log(nums.fill(7, 1, 4));         // [0, 7, 7, 7, 9]
console.log(nums.fill(5, -2));           // [0, 7, 7, 5, 5]
console.log(new Array(3).fill("Lily"));  // ["Lily", "Lily", "Lily"]

// ⚠ fill() with an object puts the SAME reference in every slot
const grid = new Array(2).fill([]);
grid[0].push("x");
console.log(grid);                       // [["x"], ["x"]]  ← both changed!
const grid2 = Array.from({ length: 2 }, () => []);
grid2[0].push("x");
console.log(grid2);                      // [["x"], []]  ← correct way


// Array.prototype.copyWithin() 🍁
// Syntax      : arr.copyWithin(target, start = 0, end = length)
// Returns     : the SAME (modified) array
// Mutates     : ✘ Yes
// Description : Copies elements [start, end) and pastes them at target.
//               Length never changes.
console.log([1, 2, 3, 4, 5].copyWithin(0, 3));     // [4, 5, 3, 4, 5]
console.log([1, 2, 3, 4, 5].copyWithin(1, 0, 2));  // [1, 1, 2, 4, 5]
console.log([1, 2, 3, 4, 5].copyWithin(-2, 0));    // [1, 2, 3, 1, 2]


// Array.prototype.reverse() 🍁
// Syntax      : arr.reverse()
// Returns     : the SAME (reversed) array
// Mutates     : ✘ Yes
// Description : Reverses the order of elements in place.
const rev = ["Apple", "Banana", "Mango"];
console.log(rev.reverse());              // ["Mango", "Banana", "Apple"]
console.log(rev);  // ["Mango", "Banana", "Apple"]  ← changed


// Array.prototype.sort() 🍁
// Syntax      : arr.sort(compareFn?)
// Returns     : the SAME (sorted) array
// Mutates     : ✘ Yes
// Description : Sorts in place. WITHOUT compareFn, elements are converted to
//               STRINGS and compared by Unicode → numbers sort wrongly!
//
//     compareFn(a, b) returns:   < 0 → a first   > 0 → b first   0 → keep
console.log([200, 121, 4, 58].sort());  // [121, 200, 4, 58]  ← string sort ✘
console.log([200, 121, 4, 58].sort((a, b) => a - b));
// → [4, 58, 121, 200]  ← ascending
console.log([200, 121, 4, 58].sort((a, b) => b - a));
// → [200, 121, 58, 4]  ← descending

const words = ["banana", "apple", "cherry", "fig"];
console.log([...words].sort());  // ["apple", "banana", "cherry", "fig"]
console.log([...words].sort((a, b) => a.length - b.length));
// → ["fig", "apple", "banana", "cherry"]
console.log([...words].sort((a, b) => b.localeCompare(a)));
// → ["fig", "cherry", "banana", "apple"]
console.log(["b", "A", "a", "B"].sort());
// → ["A", "B", "a", "b"]  ← uppercase first
console.log(["b", "A", "a", "B"].sort((x, y) => x.localeCompare(y)));
// → ["a", "A", "b", "B"]

const people = [
    { name: "Ankit Singh", age: 30 },
    { name: "Nandini", age: 22 },
    { name: "Dev", age: 25 },
];
console.log(people.sort((a, b) => a.age - b.age).map((p) => p.name));
// → ["Nandini", "Dev", "Ankit Singh"]
const byName = (a, b) => a.name.localeCompare(b.name);
console.log(people.sort(byName).map((p) => p.name));
// → ["Ankit Singh", "Dev", "Nandini"]


// ─────────────────────────────────────────────────────────────────────────────
// 2. ACCESS METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Array.prototype.at() 🍁                                             (ES2022)
// Syntax      : arr.at(index)
// Returns     : element at index, or undefined
// Mutates     : ✔ No
// Description : Like arr[i] but supports NEGATIVE indexes (-1 = last).
const colors = ["red", "green", "blue"];
console.log(colors.at(0));               // "red"
console.log(colors.at(-1));              // "blue"
console.log(colors.at(-2));              // "green"
console.log(colors[-1]);  // undefined  ← brackets don't support negatives
console.log(colors.at(10));              // undefined


// Array.prototype.keys() 🍁
// Syntax      : arr.keys()
// Returns     : an Array Iterator of INDEXES
// Description : Includes indexes of empty slots too.
console.log([...["a", "b", "c"].keys()]);    // [0, 1, 2]


// Array.prototype.values() 🍁
// Syntax      : arr.values()
// Returns     : an Array Iterator of VALUES (same as arr[Symbol.iterator])
console.log([...["a", "b"].values()]);       // ["a", "b"]


// Array.prototype.entries() 🍁
// Syntax      : arr.entries()
// Returns     : an Array Iterator of [index, value] pairs
console.log([...["a", "b"].entries()]);      // [[0, "a"], [1, "b"]]
// logs: "0 → red", "1 → green", "2 → blue"
for (const [i, color] of colors.entries()) {
    console.log(`${i} → ${color}`);
}


// ─────────────────────────────────────────────────────────────────────────────
// 3. ITERATION METHODS
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   All of these call:  callback(element, index, array)
 *   and accept an optional second argument: thisArg
 */

// Array.prototype.forEach() 🍁
// Syntax      : arr.forEach((el, i, arr) => {...}, thisArg?)
// Returns     : undefined
// Mutates     : ✔ No (but your callback can)
// Description : Runs a function once per element. Cannot break/return early.
//               Skips empty slots. Does NOT wait for async callbacks.
let total = 0;
const fe = [10, 20, 30].forEach((n) => (total += n));
console.log(total);                      // 60
console.log(fe);                         // undefined


// Array.prototype.map() 🍁
// Syntax      : arr.map((el, i, arr) => newValue, thisArg?)
// Returns     : NEW array of the SAME length
// Mutates     : ✔ No
// Description : Transforms every element.
console.log([1, 2, 3].map((n) => n * 2));                    // [2, 4, 6]
console.log(["a", "b"].map((ch, i) => ch + i));              // ["a0", "b1"]
console.log([{ n: "Ankit Singh" }, { n: "Nandini" }].map((u) => u.n)); // ["Ankit Singh", "Nandini"]
console.log(["1", "2", "3"].map(Number));                    // [1, 2, 3]
console.log(["1", "2", "3"].map(parseInt));
// → [1, NaN, NaN]  ← index used as radix!


// Array.prototype.filter() 🍁
// Syntax      : arr.filter((el, i, arr) => boolean, thisArg?)
// Returns     : NEW array with elements whose callback returned truthy
// Mutates     : ✔ No
// Description : Keeps matching elements (result length ≤ original).
console.log([1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0));     // [2, 4, 6]
console.log([0, "", "hi", null, 5, undefined].filter(Boolean)); // ["hi", 5]
console.log([1, 2, 2, 3, 3].filter((v, i, a) => a.indexOf(v) === i));
// → [1, 2, 3]


// Array.prototype.some() 🍁
// Syntax      : arr.some((el, i, arr) => boolean)
// Returns     : true if AT LEAST ONE element passes (stops at first true)
console.log([1, 5, 10].some((n) => n > 8));  // true
console.log([1, 5, 10].some((n) => n > 50)); // false
console.log([].some((n) => n > 0));          // false


// Array.prototype.every() 🍁
// Syntax      : arr.every((el, i, arr) => boolean)
// Returns     : true if ALL elements pass (stops at first false)
console.log([2, 4, 6].every((n) => n % 2 === 0));  // true
console.log([2, 4, 7].every((n) => n % 2 === 0));  // false
console.log([].every((n) => n > 100));  // true  ← empty array = vacuous truth


// ─────────────────────────────────────────────────────────────────────────────
// 4. SEARCHING METHODS
// ─────────────────────────────────────────────────────────────────────────────

const data = [5, 12, 8, 130, 44, 8, NaN];

// Array.prototype.includes() 🍁                                       (ES2016)
// Syntax      : arr.includes(value, fromIndex = 0)
// Returns     : true / false
// Description : Uses SameValueZero → can find NaN.
console.log(data.includes(130));         // true
console.log(data.includes("130"));       // false  ← strict, no coercion
console.log(data.includes(NaN));         // true
console.log(data.includes(5, 1));        // false  ← search starts at index 1


// Array.prototype.indexOf() 🍁
// Syntax      : arr.indexOf(value, fromIndex = 0)
// Returns     : first index of value, or -1
// Description : Uses === → can NOT find NaN.
console.log(data.indexOf(8));            // 2
console.log(data.indexOf(8, 3));         // 5
console.log(data.indexOf(999));          // -1
console.log(data.indexOf(NaN));          // -1  ← NaN !== NaN


// Array.prototype.lastIndexOf() 🍁
// Syntax      : arr.lastIndexOf(value, fromIndex = length - 1)
// Returns     : last index of value, or -1 (searches backwards)
console.log(data.lastIndexOf(8));        // 5
console.log(data.lastIndexOf(5));        // 0


// Array.prototype.find() 🍁
// Syntax      : arr.find((el, i, arr) => boolean)
// Returns     : FIRST matching ELEMENT, or undefined
const users = [
    { id: 1, name: "Ankit Singh", age: 17 },
    { id: 2, name: "Nandini", age: 25 },
    { id: 3, name: "Dev", age: 31 },
];
console.log(data.find((n) => n > 10));               // 12
console.log(users.find((u) => u.id === 2));  // { id: 2, name: "Nandini", age: 25 }
console.log(users.find((u) => u.age > 100));         // undefined


// Array.prototype.findIndex() 🍁
// Syntax      : arr.findIndex((el, i, arr) => boolean)
// Returns     : index of FIRST match, or -1
console.log(users.findIndex((u) => u.age >= 18));    // 1
console.log(users.findIndex((u) => u.name === "X")); // -1


// Array.prototype.findLast() 🍁                                       (ES2023)
// Syntax      : arr.findLast((el, i, arr) => boolean)
// Returns     : LAST matching ELEMENT, or undefined (searches from the end)
console.log(data.findLast((n) => n > 10));           // 44
console.log(users.findLast((u) => u.age >= 18).name); // "Dev"


// Array.prototype.findLastIndex() 🍁                                  (ES2023)
// Syntax      : arr.findLastIndex((el, i, arr) => boolean)
// Returns     : index of LAST match, or -1
console.log(data.findLastIndex((n) => n > 10));      // 4


// ─────────────────────────────────────────────────────────────────────────────
// 5. TRANSFORMATION METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Array.prototype.concat() 🍁
// Syntax      : arr.concat(value1, ..., valueN)
// Returns     : NEW merged array (arrays are flattened ONE level)
// Mutates     : ✔ No
const a1 = [1, 2], a2 = [3, 4];
console.log(a1.concat(a2));                  // [1, 2, 3, 4]
console.log(a1.concat(a2, 5, [6, [7]]));     // [1, 2, 3, 4, 5, 6, [7]]
console.log(a1);                             // [1, 2]  ← unchanged
console.log([...a1, ...a2]);  // [1, 2, 3, 4]  ← spread alternative


// Array.prototype.slice() 🍁
// Syntax      : arr.slice(start = 0, end = length)
// Returns     : NEW array with elements [start, end)  (end excluded)
// Mutates     : ✔ No
// Description : Negative indexes count from the end. slice() = shallow copy.
const letters = ["a", "b", "c", "d", "e"];
console.log(letters.slice(1, 3));        // ["b", "c"]
console.log(letters.slice(2));           // ["c", "d", "e"]
console.log(letters.slice(-2));          // ["d", "e"]
console.log(letters.slice(1, -1));       // ["b", "c", "d"]
console.log(letters.slice());            // ["a", "b", "c", "d", "e"]  ← copy
console.log(letters.slice(3, 1));        // []


// Array.prototype.flat() 🍁                                           (ES2019)
// Syntax      : arr.flat(depth = 1)
// Returns     : NEW flattened array (also removes empty slots)
const nested = [1, [2, [3, [4]]]];
console.log(nested.flat());              // [1, 2, [3, [4]]]
console.log(nested.flat(2));             // [1, 2, 3, [4]]
console.log(nested.flat(Infinity));      // [1, 2, 3, 4]
console.log([1, , 3].flat());            // [1, 3]


// Array.prototype.flatMap() 🍁                                        (ES2019)
// Syntax      : arr.flatMap((el, i, arr) => value | array)
// Returns     : NEW array = map() followed by flat(1)
console.log(["hi there", "bye"].flatMap((s) => s.split(" ")));
// → ["hi", "there", "bye"]
console.log([1, 2, 3].flatMap((n) => [n, n * 10]));  // [1, 10, 2, 20, 3, 30]
console.log([1, 2, 3, 4].flatMap((n) => (n % 2 ? [] : n)));
// → [2, 4]  ← filter + map


// Array.prototype.join() 🍁
// Syntax      : arr.join(separator = ",")
// Returns     : STRING
// Description : null / undefined become empty strings.
console.log(["a", "b", "c"].join());         // "a,b,c"
console.log(["a", "b", "c"].join(""));       // "abc"
console.log(["a", "b", "c"].join(" - "));    // "a - b - c"
console.log([1, null, undefined, 2].join("|")); // "1|||2"


// Array.prototype.toString() 🍁
// Syntax      : arr.toString()
// Returns     : STRING (same as join(","))
console.log([1, [2, 3], "x"].toString());    // "1,2,3,x"


// Array.prototype.toLocaleString() 🍁
// Syntax      : arr.toLocaleString(locales?, options?)
// Returns     : STRING with each element locale-formatted
console.log([1234567.89, 5000].toLocaleString("en-IN"));
// → "12,34,567.89,5,000"
const usd = { style: "currency", currency: "USD" };
console.log([1500].toLocaleString("en-US", usd));
// → "$1,500.00"


// Array.prototype.toReversed() 🍁                                     (ES2023)
// Syntax      : arr.toReversed()
// Returns     : NEW reversed array — original untouched
const orig = [1, 2, 3];
console.log(orig.toReversed());          // [3, 2, 1]
console.log(orig);                       // [1, 2, 3]


// Array.prototype.toSorted() 🍁                                       (ES2023)
// Syntax      : arr.toSorted(compareFn?)
// Returns     : NEW sorted array — original untouched
const unsorted = [3, 1, 10, 2];
console.log(unsorted.toSorted());  // [1, 10, 2, 3]  ← still string sort
console.log(unsorted.toSorted((a, b) => a - b)); // [1, 2, 3, 10]
console.log(unsorted);                           // [3, 1, 10, 2]


// Array.prototype.toSpliced() 🍁                                      (ES2023)
// Syntax      : arr.toSpliced(start, deleteCount, ...items)
// Returns     : NEW array with the splice applied (NOT the removed items!)
const week = ["Mon", "Wed", "Thu"];
console.log(week.toSpliced(1, 0, "Tue"));    // ["Mon", "Tue", "Wed", "Thu"]
console.log(week.toSpliced(0, 1));           // ["Wed", "Thu"]
console.log(week);                           // ["Mon", "Wed", "Thu"]


// Array.prototype.with() 🍁                                           (ES2023)
// Syntax      : arr.with(index, value)
// Returns     : NEW array with arr[index] replaced (negative index allowed)
const scores = [10, 20, 30];
console.log(scores.with(1, 99));             // [10, 99, 30]
console.log(scores.with(-1, 0));             // [10, 20, 0]
console.log(scores);                         // [10, 20, 30]


// ─────────────────────────────────────────────────────────────────────────────
// 6. REDUCTION / ACCUMULATION METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Array.prototype.reduce() 🍁
// Syntax      : arr.reduce((acc, el, i, arr) => newAcc, initialValue?)
// Returns     : the final accumulator (ANY type)
// Description : Without initialValue, first element is used as acc.
//               Empty array + no initialValue → TypeError.
//
//     [1, 2, 3, 4].reduce((acc, cur) => acc + cur, 0)
//       acc 0 + 1 = 1 → 1 + 2 = 3 → 3 + 3 = 6 → 6 + 4 = 10
console.log([1, 2, 3, 4].reduce((acc, cur) => acc + cur, 0));        // 10
console.log([3, 9, 2].reduce((max, n) => (n > max ? n : max)));      // 9
const countUp = (cnt, ch) => ({ ...cnt, [ch]: (cnt[ch] || 0) + 1 });
console.log(["a", "b", "a"].reduce(countUp, {}));
// → { a: 2, b: 1 }
console.log([[1, 2], [3]].reduce((flat, x) => flat.concat(x), []));
// → [1, 2, 3]
console.log(users.reduce((sum, u) => sum + u.age, 0) / users.length);
// → 24.333333333333332
console.log([].reduce((a, b) => a + b, 0));                          // 0


// Array.prototype.reduceRight() 🍁
// Syntax      : arr.reduceRight((acc, el, i, arr) => newAcc, initialValue?)
// Returns     : final accumulator — processes RIGHT → LEFT
console.log(["a", "b", "c"].reduceRight((acc, ch) => acc + ch, "")); // "cba"
console.log([[1, 2], [3, 4]].reduceRight((acc, x) => acc.concat(x), []));
// → [3, 4, 1, 2]


// ─────────────────────────────────────────────────────────────────────────────
// 7. STATIC METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Array.isArray() 🍁
// Syntax      : Array.isArray(value)
// Returns     : true / false  — the ONLY reliable array check
console.log(Array.isArray([1, 2]));      // true
console.log(Array.isArray({ 0: "a", length: 1 })); // false
console.log(typeof []);  // "object"  ← why typeof is useless here


// Array.of() 🍁
// Syntax      : Array.of(el1, ..., elN)
// Returns     : NEW array of the arguments
// Description : Fixes the weird new Array(3) behaviour.
console.log(Array.of(3));                // [3]
console.log(new Array(3));               // [empty, empty, empty]
console.log(Array.of(1, 2, 3));          // [1, 2, 3]


// Array.from() 🍁
// Syntax      : Array.from(iterableOrArrayLike, mapFn?, thisArg?)
// Returns     : NEW array
// Description : Converts strings, Sets, Maps, NodeLists, arguments,
//               {length: n} objects... into real arrays.
console.log(Array.from("hello"));  // ["h", "e", "l", "l", "o"]
console.log(Array.from(new Set([1, 1, 2])));              // [1, 2]
console.log(Array.from(new Map([["a", 1]])));             // [["a", 1]]
console.log(Array.from({ length: 3 }));  // [undefined, undefined, undefined]
console.log(Array.from({ length: 5 }, (_, i) => i * 2));  // [0, 2, 4, 6, 8]
console.log(Array.from({ 0: "x", 1: "y", length: 2 }));   // ["x", "y"]


// Array.fromAsync() 🍁                                                (ES2024)
// Syntax      : await Array.fromAsync(asyncIterable, mapFn?)
// Returns     : Promise<array>
async function* gen() { yield 1; yield 2; }
if (Array.fromAsync) {
    Array.fromAsync(gen()).then((r) => console.log("fromAsync:", r));
}
// → fromAsync: [1, 2]


// ═════════════════════════════════════════════════════════════════════════════
//  PART C — REAL-WORLD EXAMPLES & INTERVIEW PROGRAMS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C1: reduce — boil down to ONE value
// ─────────────────────────────────────────────────────────────────────────────
{
    /*
     *   arr.reduce((accumulator, current, index, array) => {...}, initialValue)
     *
     *   [1, 2, 3, 4].reduce((acc, cur) => acc + cur, 0)
     *     acc=0  cur=1 → 1
     *     acc=1  cur=2 → 3
     *     acc=3  cur=3 → 6
     *     acc=6  cur=4 → 10  ✔
     */
    const total = [1, 2, 3, 4].reduce((acc, cur) => acc + cur, 0);
    console.log(total); // 10

    const maxVal = [3, 9, 2].reduce((a, b) => (a > b ? a : b));
    console.log(maxVal); // 9

    // Group by city
    const users = [
        { name: "Ankit Singh", city: "Delhi", age: 22 },
        { name: "Nandini", city: "Pune", age: 17 },
        { name: "Dev", city: "Delhi", age: 30 },
    ];
    const byCity = users.reduce((acc, u) => {
        (acc[u.city] ||= []).push(u.name);
        return acc;
    }, {});
    console.log(byCity); // { Delhi: ["Ankit Singh", "Dev"], Pune: ["Nandini"] }

    // Count occurrences
    const votes = ["yes", "no", "yes", "yes"];
    const tally = (acc, v) => ({ ...acc, [v]: (acc[v] || 0) + 1 });
    console.log(votes.reduce(tally, {})); // { yes: 3, no: 1 }

    // Object.groupBy (ES2024)
    if (Object.groupBy) {
        const ageGroup = (u) => (u.age >= 18 ? "adult" : "minor");
        console.log(Object.groupBy(users, ageGroup));
    }

    // ⚠ reduce on empty array WITHOUT initial value → TypeError
    // [].reduce((a, b) => a + b);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C2: Method chaining (real-world)
// ─────────────────────────────────────────────────────────────────────────────
{
    const orders = [
        { item: "Pen", price: 20, qty: 5, paid: true },
        { item: "Book", price: 250, qty: 2, paid: false },
        { item: "Bag", price: 900, qty: 1, paid: true },
    ];
    const paidRevenue = orders
        .filter((o) => o.paid)
        .map((o) => o.price * o.qty)
        .reduce((sum, amt) => sum + amt, 0);
    console.log("Paid revenue:", paidRevenue); // Paid revenue: 1000
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C3: Common array programs
// ─────────────────────────────────────────────────────────────────────────────
{
    const dupes = [1, 2, 2, 3, 3, 3];
    console.log([...new Set(dupes)]);  // [1, 2, 3]  ← remove duplicates
    console.log(dupes.filter((v, i, arr) => arr.indexOf(v) !== i));
    // → find duplicates
    console.log([3, 1, 2].sort((a, b) => b - a)[1]);  // 2  ← 2nd largest
    const chunk = (arr, size) =>
        Array.from(
            { length: Math.ceil(arr.length / size) },
            (_, i) => arr.slice(i * size, i * size + size)
        );
    console.log(chunk([1, 2, 3, 4, 5], 2));  // [[1,2],[3,4],[5]]
    const intersection = [1, 2, 3].filter((x) => [2, 3, 4].includes(x));
    console.log(intersection);                                     // [2, 3]
    const missing = (arr, n) =>
        (n * (n + 1)) / 2 - arr.reduce((a, b) => a + b, 0);
    console.log(missing([1, 2, 4, 5], 5));                         // 3
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  PART D — SUMMARY, IMPORTANT POINTS & INTERVIEW QUESTIONS
 * ═════════════════════════════════════════════════════════════════════════════
 *  📋 QUICK SUMMARY TABLE
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────┬──────────────────────────────┬─────────┐
 *  │ Method           │ Returns                      │ Mutates │
 *  ├──────────────────┼──────────────────────────────┼─────────┤
 *  │ push / unshift   │ new length                   │ ✘ yes   │
 *  │ pop / shift      │ removed element              │ ✘ yes   │
 *  │ splice           │ array of removed elements    │ ✘ yes   │
 *  │ sort / reverse   │ same array                   │ ✘ yes   │
 *  │ fill / copyWithin│ same array                   │ ✘ yes   │
 *  │ map              │ new array (same length)      │ ✔ no    │
 *  │ filter           │ new array (≤ length)         │ ✔ no    │
 *  │ slice / concat   │ new array                    │ ✔ no    │
 *  │ flat / flatMap   │ new array                    │ ✔ no    │
 *  │ toSorted / ...   │ new array                    │ ✔ no    │
 *  │ reduce           │ any single value             │ ✔ no    │
 *  │ find / findLast  │ element or undefined         │ ✔ no    │
 *  │ findIndex / ...  │ index or -1                  │ ✔ no    │
 *  │ indexOf          │ index or -1                  │ ✔ no    │
 *  │ includes/some/   │ boolean                      │ ✔ no    │
 *  │ every            │                              │         │
 *  │ forEach          │ undefined                    │ ✔ no    │
 *  │ join / toString  │ string                       │ ✔ no    │
 *  └──────────────────┴──────────────────────────────┴─────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. push/unshift return the NEW LENGTH, not the array.
 *  2. sort() without a compare function sorts as strings.
 *  3. splice mutates & returns removed items; toSpliced returns a new array.
 *  4. find → element, findIndex → index, filter → array of all matches.
 *  5. includes finds NaN, indexOf doesn't.
 *  6. forEach always returns undefined and can't be stopped.
 *  7. Always pass an initial value to reduce().
 *  8. fill([]) shares ONE object — use Array.from({length}, () => []).
 *  9. Use Array.isArray() to check arrays (typeof gives "object").
 *  10. map returns same-length array; filter may be shorter;
 *      reduce returns any single value.
 *  11. Spread/slice/Array.from = SHALLOW copy.
 *      structuredClone = DEEP copy.
 *  12. new Array(3) creates empty slots, not undefined values.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. map vs forEach?
 *   →  map returns a new array of results; forEach returns
 *      undefined and is used for side effects.
 *
 *  Q2. Output of [10, 1, 3].sort()?
 *   →  [1, 10, 3] — sorted as strings.
 *
 *  Q3. How to remove duplicates?
 *   →  [...new Set(arr)]  or  arr.filter((v,i)=>arr.indexOf(v)===i)
 *
 *  Q4. How to flatten a nested array?
 *   →  arr.flat(Infinity) or recursive reduce.
 *
 *  Q5. How to empty an array?
 *   →  arr.length = 0  (affects all references) or arr = [].
 *
 *  Q6. Is an array an object?
 *   →  Yes. typeof [] === "object". Check with Array.isArray().
 *
 *  Q7. Which array methods mutate the original array?
 *   →  push, pop, shift, unshift, splice, sort, reverse, fill, copyWithin.
 *
 *  Q8. What does push() return?
 *   →  The new length of the array.
 *
 *  Q9. slice vs splice vs toSpliced?
 *   →  slice copies a portion; splice mutates & returns removed items;
 *      toSpliced returns a new array with the change applied.
 *
 *  Q10. find vs filter vs findIndex?
 *   →  find: first element; filter: all matches (array); findIndex: index.
 *
 *  Q11. Output of [1, 2, 3].map(parseInt)?
 *   →  [1, NaN, NaN] — index is passed as the radix argument.
 *
 *  Q12. How to create [0, 1, 2, ..., 9]?
 *   →  Array.from({ length: 10 }, (_, i) => i)  or  [...Array(10).keys()]
 *
 *  Q13. Array.of(3) vs new Array(3)?
 *   →  Array.of(3) → [3]; new Array(3) → 3 empty slots.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
