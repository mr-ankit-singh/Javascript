/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                CODING INTERVIEW PROBLEMS (WITH SOLUTIONS)                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * HOW TO PRACTISE
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Read the problem, TRY it yourself first (10–15 min).
 *  2. Think aloud: brute force → optimise → edge cases.
 *  3. Compare with the solution & its Big-O.
 *  4. Run:  node 70_Coding_Questions.js
 *
 *
 * PROBLEM LIST
 * ─────────────────────────────────────────────────────────────────────────────
 *  STRINGS                          ARRAYS
 *   01 Reverse a string              11 Remove duplicates
 *   02 Palindrome                    12 Second largest
 *   03 Anagram                       13 Flatten (deep)
 *   04 Max-occurring character       14 Chunk array
 *   05 Reverse words                 15 Rotate array by k
 *   06 Capitalize each word          16 Missing number 1..n
 *   07 First non-repeating char      17 Two Sum
 *   08 Count vowels                  18 Move zeros to end
 *   09 Longest unique substring      19 Max subarray (Kadane)
 *   10 String compression            20 Merge sorted arrays
 *
 *  OBJECTS / LOGIC                  JS-SPECIFIC
 *   21 Deep clone                    26 debounce
 *   22 Deep equal                    27 throttle
 *   23 Flatten object keys           28 curry
 *   24 Group by                      29 Promise.all
 *   25 FizzBuzz                      30 memoize
 *                                    31 Event emitter
 *                                    32 Retry async with limit
 *                                    33 Run promises in sequence
 *                                    34 Concurrency limiter
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */

const test = (name, actual, expected) => {
    const pass = JSON.stringify(actual) === JSON.stringify(expected);
    console.log(`${pass ? "✅" : "❌"} ${name}:`, JSON.stringify(actual));
};


// ═════════════════════════════════════════════════════════════════════════════
//  STRINGS
// ═════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// 📌 01. Reverse a string           O(n)
// ─────────────────────────────────────────────────────────────────────────────
const reverse = (s) => [...s].reverse().join("");
const reverseLoop = (s) => { let r = ""; for (let i = s.length - 1; i >= 0; i--) r += s[i]; return r; };
test("01 reverse", [reverse("hello"), reverseLoop("abc")], ["olleh", "cba"]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 02. Palindrome (ignore case & non-alphanumerics)   O(n)
// ─────────────────────────────────────────────────────────────────────────────
function isPalindrome(s) {
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    let l = 0, r = clean.length - 1;            // two pointers
    while (l < r) if (clean[l++] !== clean[r--]) return false;
    return true;
}
test("02 palindrome", [isPalindrome("A man, a plan, a canal: Panama"), isPalindrome("hello")], [true, false]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 03. Anagram                    O(n)
// ─────────────────────────────────────────────────────────────────────────────
function isAnagram(a, b) {
    if (a.length !== b.length) return false;
    const count = {};
    for (const ch of a) count[ch] = (count[ch] || 0) + 1;
    for (const ch of b) {
        if (!count[ch]) return false;
        count[ch]--;
    }
    return true;
}
test("03 anagram", [isAnagram("listen", "silent"), isAnagram("rat", "car")], [true, false]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 04. Max occurring character    O(n)
// ─────────────────────────────────────────────────────────────────────────────
function maxChar(s) {
    const freq = {};
    let best = "", max = 0;
    for (const ch of s) {
        freq[ch] = (freq[ch] || 0) + 1;
        if (freq[ch] > max) [max, best] = [freq[ch], ch];
    }
    return best;
}
test("04 maxChar", maxChar("javascript"), "a");

// ─────────────────────────────────────────────────────────────────────────────
// 📌 05. Reverse words in a sentence
// ─────────────────────────────────────────────────────────────────────────────
const reverseWords = (s) => s.trim().split(/\s+/).reverse().join(" ");
const reverseEachWord = (s) => s.split(" ").map(reverse).join(" ");
test("05 reverseWords", [reverseWords("  I love   JS "), reverseEachWord("I love JS")], ["JS love I", "I evol SJ"]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 06. Capitalize each word
// ─────────────────────────────────────────────────────────────────────────────
const titleCase = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
test("06 titleCase", titleCase("hello wORLD from js"), "Hello World From Js");

// ─────────────────────────────────────────────────────────────────────────────
// 📌 07. First non-repeating character   O(n)
// ─────────────────────────────────────────────────────────────────────────────
function firstUnique(s) {
    const freq = new Map();
    for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);
    for (const [ch, c] of freq) if (c === 1) return ch;
    return null;
}
test("07 firstUnique", [firstUnique("aabbcdd"), firstUnique("aabb")], ["c", null]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 08. Count vowels
// ─────────────────────────────────────────────────────────────────────────────
const countVowels = (s) => (s.match(/[aeiou]/gi) || []).length;
test("08 vowels", countVowels("Interview Prep"), 5);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 09. Longest substring without repeating chars  O(n) sliding window
// ─────────────────────────────────────────────────────────────────────────────
function longestUnique(s) {
    const lastSeen = new Map();
    let start = 0, best = 0;
    for (let i = 0; i < s.length; i++) {
        if (lastSeen.has(s[i]) && lastSeen.get(s[i]) >= start) start = lastSeen.get(s[i]) + 1;
        lastSeen.set(s[i], i);
        best = Math.max(best, i - start + 1);
    }
    return best;
}
test("09 longestUnique", [longestUnique("abcabcbb"), longestUnique("bbbbb"), longestUnique("pwwkew")], [3, 1, 3]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 10. String compression  "aaabbc" → "a3b2c1"
// ─────────────────────────────────────────────────────────────────────────────
function compress(s) {
    let out = "";
    for (let i = 0, count = 1; i < s.length; i++, count++) {
        if (s[i] !== s[i + 1]) { out += s[i] + count; count = 0; }
    }
    return out;
}
test("10 compress", compress("aaabbc"), "a3b2c1");


// ═════════════════════════════════════════════════════════════════════════════
//  ARRAYS
// ═════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// 📌 11. Remove duplicates
// ─────────────────────────────────────────────────────────────────────────────
const unique1 = (arr) => [...new Set(arr)];
const unique2 = (arr) => arr.filter((v, i) => arr.indexOf(v) === i);       // O(n²)
const unique3 = (arr) => arr.reduce((acc, v) => (acc.includes(v) ? acc : [...acc, v]), []);
test("11 unique", [unique1([1, 2, 2, 3]), unique2(["a", "a", "b"]), unique3([1, 1])], [[1, 2, 3], ["a", "b"], [1]]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 12. Second largest (single pass)   O(n)
// ─────────────────────────────────────────────────────────────────────────────
function secondLargest(arr) {
    let first = -Infinity, second = -Infinity;
    for (const n of arr) {
        if (n > first) [first, second] = [n, first];
        else if (n > second && n !== first) second = n;
    }
    return second === -Infinity ? null : second;
}
test("12 secondLargest", [secondLargest([10, 5, 20, 20, 8]), secondLargest([5, 5])], [10, null]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 13. Flatten deeply nested array (without .flat)
// ─────────────────────────────────────────────────────────────────────────────
const flatten = (arr) => arr.reduce((acc, v) => acc.concat(Array.isArray(v) ? flatten(v) : v), []);
function flattenIterative(arr) {
    const stack = [...arr], out = [];
    while (stack.length) {
        const item = stack.pop();
        Array.isArray(item) ? stack.push(...item) : out.push(item);
    }
    return out.reverse();
}
test("13 flatten", [flatten([1, [2, [3, [4]]]]), flattenIterative([1, [2, [3]], 4])], [[1, 2, 3, 4], [1, 2, 3, 4]]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 14. Chunk array
// ─────────────────────────────────────────────────────────────────────────────
function chunk(arr, size) {
    const out = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
}
test("14 chunk", chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 15. Rotate array right by k
// ─────────────────────────────────────────────────────────────────────────────
function rotate(arr, k) {
    k %= arr.length;
    return [...arr.slice(-k), ...arr.slice(0, -k)];
}
test("15 rotate", rotate([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 16. Missing number in 1..n   O(n) math
// ─────────────────────────────────────────────────────────────────────────────
const missingNumber = (arr, n) => (n * (n + 1)) / 2 - arr.reduce((a, b) => a + b, 0);
test("16 missing", missingNumber([1, 2, 4, 5, 6], 6), 3);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 17. Two Sum (return indices)   O(n) with Map
// ─────────────────────────────────────────────────────────────────────────────
function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
        seen.set(nums[i], i);
    }
    return [];
}
test("17 twoSum", twoSum([2, 7, 11, 15], 9), [0, 1]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 18. Move zeros to end (keep order, in place)   O(n)
// ─────────────────────────────────────────────────────────────────────────────
function moveZeros(arr) {
    let insert = 0;
    for (const n of arr) if (n !== 0) arr[insert++] = n;
    while (insert < arr.length) arr[insert++] = 0;
    return arr;
}
test("18 moveZeros", moveZeros([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 19. Maximum subarray sum (Kadane's algorithm)   O(n)
// ─────────────────────────────────────────────────────────────────────────────
function maxSubArray(nums) {
    let best = nums[0], current = nums[0];
    for (let i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);
        best = Math.max(best, current);
    }
    return best;
}
test("19 kadane", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 20. Merge two sorted arrays   O(n + m)
// ─────────────────────────────────────────────────────────────────────────────
function mergeSorted(a, b) {
    const out = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
    return [...out, ...a.slice(i), ...b.slice(j)];
}
test("20 mergeSorted", mergeSorted([1, 3, 5], [2, 4, 6, 8]), [1, 2, 3, 4, 5, 6, 8]);


// ═════════════════════════════════════════════════════════════════════════════
//  OBJECTS / LOGIC
// ═════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// 📌 21. Deep clone (handles arrays, dates, maps, sets, cycles)
// ─────────────────────────────────────────────────────────────────────────────
function deepClone(value, seen = new WeakMap()) {
    if (value === null || typeof value !== "object") return value;
    if (seen.has(value)) return seen.get(value);              // circular refs
    if (value instanceof Date) return new Date(value);
    if (value instanceof RegExp) return new RegExp(value);
    if (value instanceof Map) {
        const m = new Map(); seen.set(value, m);
        value.forEach((v, k) => m.set(deepClone(k, seen), deepClone(v, seen)));
        return m;
    }
    if (value instanceof Set) {
        const s = new Set(); seen.set(value, s);
        value.forEach((v) => s.add(deepClone(v, seen)));
        return s;
    }
    const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
    seen.set(value, copy);
    for (const key of Reflect.ownKeys(value)) copy[key] = deepClone(value[key], seen);
    return copy;
}
const original = { a: [1, { b: 2 }], d: new Date(0), m: new Map([["k", { v: 1 }]]) };
original.self = original;
const cloned = deepClone(original);
cloned.a[1].b = 99;
test("21 deepClone", [original.a[1].b, cloned.self === cloned, cloned.d instanceof Date, cloned.m.get("k").v], [2, true, true, 1]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 22. Deep equal
// ─────────────────────────────────────────────────────────────────────────────
function deepEqual(a, b) {
    if (Object.is(a, b)) return true;
    if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const keysA = Object.keys(a), keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((k) => deepEqual(a[k], b[k]));
}
test("22 deepEqual", [deepEqual({ x: [1, { y: 2 }] }, { x: [1, { y: 2 }] }), deepEqual({ a: 1 }, { a: "1" })], [true, false]);

// ─────────────────────────────────────────────────────────────────────────────
// 📌 23. Flatten nested object keys  {a:{b:1}} → {"a.b":1}
// ─────────────────────────────────────────────────────────────────────────────
function flattenObject(obj, prefix = "", out = {}) {
    for (const [k, v] of Object.entries(obj)) {
        const key = prefix ? `${prefix}.${k}` : k;
        if (v && typeof v === "object" && !Array.isArray(v)) flattenObject(v, key, out);
        else out[key] = v;
    }
    return out;
}
test("23 flattenObject", flattenObject({ user: { name: "Ankit Singh", address: { city: "Delhi" } }, active: true }),
    { "user.name": "Ankit Singh", "user.address.city": "Delhi", active: true });

// ─────────────────────────────────────────────────────────────────────────────
// 📌 24. Group by
// ─────────────────────────────────────────────────────────────────────────────
const groupBy = (arr, fn) =>
    arr.reduce((acc, item) => {
        const key = typeof fn === "function" ? fn(item) : item[fn];
        (acc[key] ||= []).push(item);
        return acc;
    }, {});
test("24 groupBy", groupBy([6.1, 4.2, 6.3], Math.floor), { 4: [4.2], 6: [6.1, 6.3] });

// ─────────────────────────────────────────────────────────────────────────────
// 📌 25. FizzBuzz
// ─────────────────────────────────────────────────────────────────────────────
const fizzBuzz = (n) =>
    Array.from({ length: n }, (_, i) => {
        const x = i + 1;
        return (x % 3 === 0 ? "Fizz" : "") + (x % 5 === 0 ? "Buzz" : "") || x;
    });
test("25 fizzBuzz", fizzBuzz(15).slice(-5), [11, "Fizz", 13, 14, "FizzBuzz"]);


// ═════════════════════════════════════════════════════════════════════════════
//  JS-SPECIFIC IMPLEMENTATIONS
// ═════════════════════════════════════════════════════════════════════════════

// 📌 26. debounce
function debounce(fn, ms) {
    let t;
    return function (...args) { clearTimeout(t); t = setTimeout(() => fn.apply(this, args), ms); };
}

// 📌 27. throttle
function throttle(fn, ms) {
    let last = 0;
    return function (...args) {
        const now = Date.now();
        if (now - last >= ms) { last = now; fn.apply(this, args); }
    };
}

// 📌 28. curry
const curry = (fn) => function curried(...args) {
    return args.length >= fn.length ? fn.apply(this, args) : (...more) => curried.apply(this, [...args, ...more]);
};
test("28 curry", curry((a, b, c) => a + b + c)(1)(2)(3), 6);

// 📌 29. Promise.all
const promiseAll = (ps) => new Promise((resolve, reject) => {
    const out = []; let done = 0;
    if (!ps.length) resolve(out);
    ps.forEach((p, i) => Promise.resolve(p).then((v) => { out[i] = v; if (++done === ps.length) resolve(out); }, reject));
});

// 📌 30. memoize
const memoize = (fn) => {
    const cache = new Map();
    return (...args) => {
        const key = JSON.stringify(args);
        if (!cache.has(key)) cache.set(key, fn(...args));
        return cache.get(key);
    };
};
let squareCalls = 0;
const mSquare = memoize((n) => (squareCalls++, n * n));
mSquare(4); mSquare(4);
test("30 memoize (1 real call)", [mSquare(4), squareCalls], [16, 1]);

// 📌 31. Event emitter
class Emitter {
    #e = {};
    on(n, f) { (this.#e[n] ||= []).push(f); return () => this.off(n, f); }
    off(n, f) { this.#e[n] = (this.#e[n] || []).filter((x) => x !== f); }
    emit(n, ...a) { (this.#e[n] || []).forEach((f) => f(...a)); }
}
const em = new Emitter();
const got = [];
const unsub = em.on("msg", (m) => got.push(m));
em.emit("msg", "hi"); unsub(); em.emit("msg", "ignored");
test("31 emitter", got, ["hi"]);

// 📌 32. Retry async function
async function retry(fn, retries = 3) {
    try { return await fn(); }
    catch (e) { if (retries <= 1) throw e; return retry(fn, retries - 1); }
}

// 📌 33. Run promise-returning tasks in sequence
const runSequential = (tasks) => tasks.reduce((p, task) => p.then((acc) => task().then((r) => [...acc, r])), Promise.resolve([]));

// 📌 34. Concurrency limiter — run at most `limit` tasks at once ★
async function runWithLimit(tasks, limit) {
    const results = [];
    let next = 0;
    async function worker() {
        while (next < tasks.length) {
            const i = next++;
            results[i] = await tasks[i]();
        }
    }
    await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
    return results;
}

// Async tests
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
(async () => {
    test("29 promiseAll", await promiseAll([sleep(20, "a"), "b", sleep(5, "c")]), ["a", "b", "c"]);

    let attempts = 0;
    const flaky = () => (++attempts < 3 ? Promise.reject(new Error("fail")) : Promise.resolve("ok"));
    test("32 retry", [await retry(flaky, 5), attempts], ["ok", 3]);

    test("33 sequential", await runSequential([() => sleep(10, 1), () => sleep(5, 2), () => sleep(1, 3)]), [1, 2, 3]);

    let running = 0, maxRunning = 0;
    const tasks = Array.from({ length: 6 }, (_, i) => async () => {
        running++; maxRunning = Math.max(maxRunning, running);
        await sleep(20);
        running--;
        return i;
    });
    const res = await runWithLimit(tasks, 2);
    test("34 concurrency limit", [res, maxRunning], [[0, 1, 2, 3, 4, 5], 2]);

    // debounce & throttle quick checks
    let dCount = 0;
    const d = debounce(() => dCount++, 30);
    d(); d(); d();
    await sleep(60);
    let tCount = 0;
    const t = throttle(() => tCount++, 1000);
    t(); t(); t();
    test("26/27 debounce & throttle", [dCount, tCount], [1, 1]);
})();


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ PROBLEM-SOLVING TIPS
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Clarify input/output & edge cases (empty, duplicates,
 *     negatives, huge input) BEFORE coding.
 *  2. Brute force first, then optimise; state the Big-O.
 *  3. Common techniques:
 *       • Hash map / Set for O(1) lookups (two sum, frequency)
 *       • Two pointers (palindrome, merge, move zeros)
 *       • Sliding window (substrings, subarrays)
 *       • Recursion / stack (flatten, deep clone)
 *       • Prefix sums / Kadane (subarray sums)
 *  4. Prefer readable code with good names over clever
 *     one-liners in interviews.
 *  5. Test with examples out loud after writing.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
