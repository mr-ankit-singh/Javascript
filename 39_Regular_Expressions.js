/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                        REGULAR EXPRESSIONS (REGEX)                        ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A REGULAR EXPRESSION?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A PATTERN used to match, search, validate and replace
 *    text.
 *  • Created in 2 ways:
 *        const re = /pattern/flags;           ← literal ✔
 *        const re = new RegExp("pattern", "flags"); ← dynamic
 *
 *
 * FLAGS
 * ─────────────────────────────────────────────────────────────────────────────
 *   g  global       → find ALL matches
 *   i  ignore case  → case-insensitive
 *   m  multiline    → ^ and $ match each line
 *   s  dotAll       → . matches newline too
 *   u  unicode      → full unicode support
 *   y  sticky       → match from lastIndex only
 *   d  indices      → return start/end indices
 *   v  unicodeSets  → advanced sets (ES2024)
 *
 *
 * CHEAT SHEET
 * ─────────────────────────────────────────────────────────────────────────────
 *  CHARACTER CLASSES        QUANTIFIERS
 *   .   any char (no \n)     *      0 or more
 *   \d  digit [0-9]          +      1 or more
 *   \D  non-digit            ?      0 or 1 (optional)
 *   \w  word [A-Za-z0-9_]    {n}    exactly n
 *   \W  non-word             {n,}   n or more
 *   \s  whitespace           {n,m}  between n and m
 *   \S  non-whitespace       *? +?  lazy (as few as possible)
 *
 *  SETS & GROUPS            ANCHORS
 *   [abc]   a, b or c        ^   start of string/line
 *   [^abc]  not a, b, c      $   end of string/line
 *   [a-z]   range            \b  word boundary
 *   (abc)   capture group    \B  non-word boundary
 *   (?:abc) non-capturing
 *   (?<name>abc) named group LOOKAROUND
 *   a|b     a OR b           (?=x)   followed by x
 *   \1      backreference    (?!x)   NOT followed by x
 *                            (?<=x)  preceded by x
 *                            (?<!x)  NOT preceded by x
 *
 *  Escape special chars with \ :  . * + ? ^ $ { } ( ) | [ ] \ /
 *
 *
 * METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   regex.test(str)          → true / false
 *   regex.exec(str)          → match details / null
 *   str.match(regex)         → array of matches / null
 *   str.matchAll(regex)      → iterator of all matches (needs g)
 *   str.search(regex)        → index of first match / -1
 *   str.replace(regex, x)    → replaced string
 *   str.replaceAll(regex, x) → (regex needs g)
 *   str.split(regex)         → array
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Creating regex & test()
// ─────────────────────────────────────────────────────────────────────────────
const re1 = /hello/;
const re2 = new RegExp("hello", "i");
console.log(re1.test("say hello"));   // true
console.log(re1.test("say HELLO"));   // false
console.log(re2.test("say HELLO"));   // true (i flag)

const word = "cat";
const dynamic = new RegExp(`\\b${word}\\b`, "g"); // note double \\ in strings
console.log("cat catalog cat".match(dynamic));    // [ 'cat', 'cat' ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: match() with and without g
// ─────────────────────────────────────────────────────────────────────────────
const text = "Order 66 shipped on 2025-08-15, order 12 pending";
console.log(text.match(/\d+/));      // first match with details (index, input)
console.log(text.match(/\d+/g));     // [ '66', '2025', '08', '15', '12' ]
console.log(text.match(/xyz/g));     // null ⚠ (use ?? [])
console.log(text.search(/order/i));  // 0


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Character classes & quantifiers
// ─────────────────────────────────────────────────────────────────────────────
console.log("a1b22c333".match(/\d+/g));        // [ '1', '22', '333' ]
console.log("hello world".match(/\w+/g));      // [ 'hello', 'world' ]
console.log("color colour".match(/colou?r/g)); // [ 'color', 'colour' ]
console.log("aaa".match(/a{2}/g));             // [ 'aa' ]
console.log("<b>bold</b>".match(/<.+>/)[0]);   // <b>bold</b>  (greedy)
console.log("<b>bold</b>".match(/<.+?>/)[0]);  // <b>          (lazy)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Anchors & word boundaries
// ─────────────────────────────────────────────────────────────────────────────
console.log(/^JS/.test("JS is fun"));   // true (starts with)
console.log(/fun$/.test("JS is fun"));  // true (ends with)
console.log(/^\d{6}$/.test("110001"));  // true (exact 6-digit PIN)
console.log("is this island".match(/\bis\b/g)); // [ 'is' ] (whole word only)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Groups — capture, named, non-capturing
// ─────────────────────────────────────────────────────────────────────────────
const date = "2025-08-15";
const [, y, m, d] = date.match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(y, m, d);                         // 2025 08 15

const named = date.match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/);
console.log(named.groups);                    // { year, month, day }

console.log("hahaha".match(/(?:ha)+/)[0]);    // hahaha (group without capture)

// Backreference — find repeated words
console.log("this is is a test test".match(/\b(\w+)\s+\1\b/g)); // [ 'is is', 'test test' ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: replace with regex
// ─────────────────────────────────────────────────────────────────────────────
console.log("2025-08-15".replace(/(\d+)-(\d+)-(\d+)/, "$3/$2/$1")); // 15/08/2025
console.log("hello world".replace(/\b\w/g, (ch) => ch.toUpperCase())); // Hello World
console.log("  too    many   spaces ".replace(/\s+/g, " ").trim());   // too many spaces
console.log("camelCaseString".replace(/([A-Z])/g, "_$1").toLowerCase()); // camel_case_string
console.log("snake_case_here".replace(/_(\w)/g, (_, c) => c.toUpperCase())); // snakeCaseHere
console.log("1234567".replace(/\B(?=(\d{3})+(?!\d))/g, ","));       // 1,234,567


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: matchAll & exec loop
// ─────────────────────────────────────────────────────────────────────────────
const prices = "Pen ₹20, Book ₹250, Bag ₹999";
for (const match of prices.matchAll(/(\w+) ₹(\d+)/g)) {
    console.log(`${match[1]} costs ${match[2]} (at index ${match.index})`);
}

const re = /\d+/g;
let result;
while ((result = re.exec("a1 b22 c333")) !== null) {
    console.log("exec found", result[0], "next search from", re.lastIndex);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Lookahead & lookbehind
// ─────────────────────────────────────────────────────────────────────────────
console.log("100px 200em 300px".match(/\d+(?=px)/g)); // [ '100', '300' ]
console.log("100px 200em".match(/\d+(?!px|\d)/g));    // [ '200' ]
console.log("$50 €30 $20".match(/(?<=\$)\d+/g));      // [ '50', '20' ]
console.log("$50 €30".match(/(?<!\$)\b\d+/g));        // [ '30' ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Common validation patterns ★
// ─────────────────────────────────────────────────────────────────────────────
const patterns = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    indianMobile: /^[6-9]\d{9}$/,
    pinCode: /^[1-9]\d{5}$/,
    // 8+ chars, 1 upper, 1 lower, 1 digit, 1 special
    strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/,
    url: /^https?:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i,
    hexColor: /^#([0-9a-f]{3}|[0-9a-f]{6})$/i,
    username: /^[a-zA-Z][\w]{2,15}$/,
    pan: /^[A-Z]{5}\d{4}[A-Z]$/,
};
const samples = {
    email: ["ankit@mail.com", "bad@mail"],
    indianMobile: ["9876543210", "1234567890"],
    pinCode: ["110001", "011000"],
    strongPassword: ["Passw0rd!", "password"],
    url: ["https://example.com/path", "ftp://x"],
    hexColor: ["#fff", "#ggg"],
    username: ["ankit_99", "9ankit"],
    pan: ["ABCDE1234F", "abcde1234f"],
};
for (const [name, list] of Object.entries(samples)) {
    console.log(name.padEnd(15), list.map((s) => `${s} → ${patterns[name].test(s)}`).join(" | "));
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: split with regex & the lastIndex trap
// ─────────────────────────────────────────────────────────────────────────────
console.log("a, b;c  d".split(/[,;\s]+/));   // [ 'a', 'b', 'c', 'd' ]

const globalRe = /a/g;
console.log(globalRe.test("a"), globalRe.test("a")); // true false ⚠ (lastIndex moved)
// Fix: don't reuse g-regex with test(), or reset globalRe.lastIndex = 0


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Use literals /.../ for fixed patterns, RegExp() for
 *     dynamic ones (escape backslashes: "\\d").
 *  2. match() without g gives details; with g gives all
 *     matches only.
 *  3. Quantifiers are greedy by default; add ? for lazy.
 *  4. ^ and $ anchor the whole string — essential for
 *     validation.
 *  5. A g-flag regex keeps lastIndex → test()/exec() results
 *     can alternate.
 *  6. matchAll requires the g flag.
 *  7. Escape user input before building a RegExp
 *     (RegExp.escape in ES2025).
 *  8. Don't over-engineer email regex; validate server-side.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. test() vs match()?
 *   →  test returns boolean (regex method); match returns
 *      matches array or null (string method).
 *
 *  Q2. What does the g flag do?
 *   →  Finds all matches instead of stopping at the first.
 *
 *  Q3. Greedy vs lazy quantifiers?
 *   →  Greedy (.*) matches as much as possible; lazy (.*?)
 *      matches as little as possible.
 *
 *  Q4. Write regex to validate a 10-digit mobile number.
 *   →  /^[6-9]\d{9}$/  (Indian) or /^\d{10}$/.
 *
 *  Q5. What are lookaheads?
 *   →  Assertions that check what follows without consuming:
 *      (?=x) positive, (?!x) negative.
 *
 *  Q6. How to format 1234567 as 1,234,567?
 *   →  str.replace(/\B(?=(\d{3})+(?!\d))/g, ",") or
 *      num.toLocaleString("en-US").
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
