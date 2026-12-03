/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                           STRINGS IN JAVASCRIPT                           ║
 * ║                    Concepts + Every Method & Property                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A STRING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A sequence of characters used to represent text.
 *  • Created with 'single', "double" or `backtick` quotes.
 *  • Strings are IMMUTABLE → every method returns a NEW string.
 *  • Strings are zero-indexed:
 *
 *        "H  e  l  l  o"
 *         0  1  2  3  4      length = 5
 *        -5 -4 -3 -2 -1      (negative index with at())
 *
 *
 * slice vs substring
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────────┬──────────────────┬────────────────────┐
 *  │                    │ slice(s, e)      │ substring(s, e)    │
 *  ├────────────────────┼──────────────────┼────────────────────┤
 *  │ Negative index     │ ✔ counts from end│ ✘ treated as 0     │
 *  │ start > end        │ returns ""       │ swaps the args     │
 *  └────────────────────┴──────────────────┴────────────────────┘
 *
 *
 * METHODS & PROPERTIES INDEX
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * 0. PROPERTY
 * ─────────────────────────────────────────────────────────────────────────────
 *   length            – Number of UTF-16 code units (read-only).
 *
 * 1. ACCESS METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   at()              – Character at index (negative allowed).
 *   charAt()          – Character at index ("" if out of range).
 *   charCodeAt()      – UTF-16 code (0–65535) at index.
 *   codePointAt()     – Full Unicode code point at index (emoji safe).
 *
 * 2. SEARCHING METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   indexOf()         – First index of a substring, or -1.
 *   lastIndexOf()     – Last index of a substring, or -1.
 *   includes()        – true / false if substring exists.
 *   startsWith()      – true if string begins with substring.
 *   endsWith()        – true if string ends with substring.
 *   search()          – Index of first REGEX match, or -1.
 *   match()           – Regex match details / all matches (with g).
 *   matchAll()        – Iterator of all regex matches with groups.
 *
 * 3. EXTRACTION METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   slice()           – Part of string [start, end), negatives allowed.
 *   substring()       – Part of string [start, end), no negatives.
 *   substr()          – ✘ DEPRECATED (start, length).
 *   split()           – Splits into an ARRAY by a separator.
 *
 * 4. TRANSFORMATION METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *   toUpperCase()     – All uppercase.
 *   toLowerCase()     – All lowercase.
 *   toLocaleUpperCase() / toLocaleLowerCase() – Locale-aware case.
 *   trim()            – Removes whitespace from both ends.
 *   trimStart()       – Removes whitespace from the start.
 *   trimEnd()         – Removes whitespace from the end.
 *   padStart()        – Pads at the start to a target length.
 *   padEnd()          – Pads at the end to a target length.
 *   repeat()          – Repeats the string n times.
 *   concat()          – Joins strings together.
 *   replace()         – Replaces FIRST match (or all with /g regex).
 *   replaceAll()      – Replaces ALL matches.
 *   normalize()       – Unicode normalization (é vs e + ´).
 *
 * 5. COMPARISON & UNICODE
 * ─────────────────────────────────────────────────────────────────────────────
 *   localeCompare()   – Compares strings for sorting (-1 / 0 / 1).
 *   isWellFormed()    – true if no lone surrogates (ES2024).
 *   toWellFormed()    – Replaces lone surrogates with � (ES2024).
 *
 * 6. CONVERSION
 * ─────────────────────────────────────────────────────────────────────────────
 *   toString()        – String value of a String object.
 *   valueOf()         – Primitive value of a String object.
 *
 * 7. STATIC METHODS  (called on String itself)
 * ─────────────────────────────────────────────────────────────────────────────
 *   String()          – Converts any value to a string.
 *   String.fromCharCode()  – String from UTF-16 codes.
 *   String.fromCodePoint() – String from Unicode code points.
 *   String.raw``      – Raw template string (backslashes kept).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//  PART A — CONCEPTS & BASICS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A1: Creating strings & template literals
// ─────────────────────────────────────────────────────────────────────────────
{
    const s1 = 'Hello';
    const s2 = "World";
    const name = "Khushi", age = 24;
    const intro = `My name is ${name} and next year I'll be ${age + 1}`;
    console.log(s1 + " " + s2);
    console.log(intro);

    // Multi-line string with backticks
    const poem = `Roses are red,
    JS is awesome.`;
    console.log(poem);

    // String object (avoid)
    const strObj = new String("hi");
    console.log(typeof strObj, typeof "hi"); // object string
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A2: Escape characters
// ─────────────────────────────────────────────────────────────────────────────
{
    console.log("He said \"Hi\"");   // He said "Hi"   ← \" double quote
    console.log('It\'s fine');       // It's fine      ← \' single quote
    console.log("Line1\nLine2");     // ← \n new line (prints 2 lines)
    console.log("Tab\there");        // ← \t tab
    console.log("Back\\slash");      // Back\slash     ← \\ backslash
    console.log("\u0041");           // "A"            ← \u unicode escape
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A3: Immutability
// ─────────────────────────────────────────────────────────────────────────────
{
    let word = "hello";
    word.toUpperCase();      // returns new string, doesn't change word
    console.log(word);       // "hello"
    word = word.toUpperCase();
    console.log(word);       // "HELLO"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A4: Tagged template literals
// ─────────────────────────────────────────────────────────────────────────────
{
    function highlight(strings, ...values) {
        return strings.reduce((out, str, i) => {
            const value = values[i] !== undefined ? `[${values[i]}]` : "";
            return out + str + value;
        }, "");
    }
    const item = "Laptop", price = 50000;
    console.log(highlight`Item: ${item}, Price: ${price}`);
    // → Item: [Laptop], Price: [50000]

    console.log(String.raw`C:\new\folder`); // C:\new\folder  ← kept as-is
}


// ═════════════════════════════════════════════════════════════════════════════
//  PART B — METHODS & PROPERTIES (COMPLETE REFERENCE)
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 0. PROPERTY
// ─────────────────────────────────────────────────────────────────────────────

// String.prototype.length 🍁
// Syntax      : str.length
// Returns     : number of UTF-16 code units
// Description : Read-only. Emojis often count as 2!
const lang = "JavaScript";
console.log(lang.length);                // 10
console.log("".length);                  // 0
console.log("😀".length);                // 2  ← emoji = 2 code units
console.log([..."😀"].length);           // 1  ← real character count
lang.length = 99;                        // ignored (read-only)
console.log(lang.length);                // 10


// ─────────────────────────────────────────────────────────────────────────────
// 1. ACCESS METHODS
// ─────────────────────────────────────────────────────────────────────────────

// String.prototype.at() 🍁                                            (ES2022)
// Syntax      : str.at(index)
// Returns     : character, or undefined
// Description : Supports negative indexes (-1 = last char).
console.log(lang.at(0));                 // "J"
console.log(lang.at(-1));                // "t"
console.log(lang.at(99));                // undefined


// String.prototype.charAt() 🍁
// Syntax      : str.charAt(index = 0)
// Returns     : character, or "" when out of range
console.log(lang.charAt(4));             // "S"
console.log(lang.charAt(99));            // ""
console.log(lang[99]);                   // undefined  ← bracket gives undefined


// String.prototype.charCodeAt() 🍁
// Syntax      : str.charCodeAt(index = 0)
// Returns     : UTF-16 code unit (0–65535), or NaN
console.log("A".charCodeAt(0));          // 65
console.log("a".charCodeAt());           // 97
console.log("abc".charCodeAt(9));        // NaN


// String.prototype.codePointAt() 🍁
// Syntax      : str.codePointAt(index)
// Returns     : full Unicode code point (works for emojis)
console.log("😀".charCodeAt(0));         // 55357  ← only half of the emoji
console.log("😀".codePointAt(0));        // 128512 ← full code point


// ─────────────────────────────────────────────────────────────────────────────
// 2. SEARCHING METHODS  (all are CASE-SENSITIVE)
// ─────────────────────────────────────────────────────────────────────────────

const msg = "I love JavaScript. JavaScript is fun!";

// String.prototype.indexOf() 🍁
// Syntax      : str.indexOf(searchString, position = 0)
// Returns     : first index, or -1
console.log(msg.indexOf("JavaScript"));      // 7
console.log(msg.indexOf("JavaScript", 8));   // 19
console.log(msg.indexOf("javascript"));      // -1  ← case-sensitive
console.log(msg.indexOf(""));                // 0


// String.prototype.lastIndexOf() 🍁
// Syntax      : str.lastIndexOf(searchString, position = +Infinity)
// Returns     : last index, or -1 (searches backwards)
console.log(msg.lastIndexOf("JavaScript"));  // 19
console.log(msg.lastIndexOf("o"));           // 3


// String.prototype.includes() 🍁                                      (ES2015)
// Syntax      : str.includes(searchString, position = 0)
// Returns     : true / false
console.log(msg.includes("fun"));            // true
console.log(msg.includes("Fun"));            // false
console.log(msg.toLowerCase().includes("i LOVE".toLowerCase()));
// → true  ← case-insensitive trick


// String.prototype.startsWith() 🍁
// Syntax      : str.startsWith(searchString, position = 0)
// Returns     : true / false
console.log(msg.startsWith("I love"));       // true
console.log(msg.startsWith("love", 2));      // true  ← check from index 2
console.log("https://site.com".startsWith("https")); // true


// String.prototype.endsWith() 🍁
// Syntax      : str.endsWith(searchString, endPosition = length)
// Returns     : true / false
console.log(msg.endsWith("fun!"));           // true
console.log("photo.png".endsWith(".png"));   // true
console.log("I love".endsWith("I", 1));      // true  ← treat string as length 1


// String.prototype.search() 🍁
// Syntax      : str.search(regexp)
// Returns     : index of the first REGEX match, or -1
console.log(msg.search(/java/i));            // 7
console.log("abc123".search(/\d/));          // 3
console.log("abc".search(/\d/));             // -1


// String.prototype.match() 🍁
// Syntax      : str.match(regexp)
// Returns     : WITHOUT g → first match + details (index, groups)
//               WITH g    → array of all matched strings
//               No match  → null
const order = "Order 66 shipped on 2025-08-15";
console.log(order.match(/\d+/g));            // ["66", "2025", "08", "15"]
console.log(order.match(/\d+/)[0]);          // "66"
console.log(order.match(/\d+/).index);       // 6
console.log(order.match(/xyz/));             // null
console.log(order.match(/(?<y>\d{4})-(?<m>\d{2})/).groups.y); // "2025"


// String.prototype.matchAll() 🍁                                      (ES2020)
// Syntax      : str.matchAll(regexpWithG)
// Returns     : iterator of ALL matches, each with groups & index
const prices = "Pen ₹20, Book ₹250";
const all = [...prices.matchAll(/(\w+) ₹(\d+)/g)];
console.log(all.map((m) => `${m[1]}=${m[2]}`)); // ["Pen=20", "Book=250"]
console.log(all.map((m) => m.index));           // [0, 9]


// ─────────────────────────────────────────────────────────────────────────────
// 3. EXTRACTION METHODS
// ─────────────────────────────────────────────────────────────────────────────

// String.prototype.slice() 🍁
// Syntax      : str.slice(start, end = length)
// Returns     : substring [start, end)  — end NOT included
// Description : Negative values count from the end. start > end → "".
console.log(lang.slice(0, 4));           // "Java"
console.log(lang.slice(4));              // "Script"
console.log(lang.slice(-6));             // "Script"
console.log(lang.slice(-6, -3));         // "Scr"
console.log(lang.slice(4, 0));           // ""


// String.prototype.substring() 🍁
// Syntax      : str.substring(start, end = length)
// Returns     : substring [start, end)
// Description : Negatives / NaN become 0. If start > end they are SWAPPED.
console.log(lang.substring(0, 4));       // "Java"
console.log(lang.substring(4, 0));       // "Java"  ← swapped
console.log(lang.substring(-3));         // "JavaScript"  ← -3 treated as 0


// String.prototype.substr() 🍁                                  ✘ DEPRECATED
// Syntax      : str.substr(start, length)
// Description : Legacy — use slice() instead.
console.log(lang.substr(4, 3));          // "Scr"


// String.prototype.split() 🍁
// Syntax      : str.split(separator?, limit?)
// Returns     : ARRAY of substrings
console.log("red,green,blue".split(","));        // ["red", "green", "blue"]
console.log("red,green,blue".split(",", 2));     // ["red", "green"]
console.log("hello".split(""));                  // ["h", "e", "l", "l", "o"]
console.log("hello".split());                    // ["hello"]
console.log("a1b2c3".split(/\d/));               // ["a", "b", "c", ""]
console.log("one  two   three".split(/\s+/));    // ["one", "two", "three"]
console.log("2025-08-15".split("-").map(Number)); // [2025, 8, 15]


// ─────────────────────────────────────────────────────────────────────────────
// 4. TRANSFORMATION METHODS
// ─────────────────────────────────────────────────────────────────────────────

// String.prototype.toUpperCase() / toLowerCase() 🍁
// Syntax      : str.toUpperCase()  /  str.toLowerCase()
// Returns     : NEW string in upper / lower case
console.log("Hello World".toUpperCase());  // "HELLO WORLD"
console.log("Hello World".toLowerCase());  // "hello world"


// String.prototype.toLocaleUpperCase() / toLocaleLowerCase() 🍁
// Syntax      : str.toLocaleUpperCase(locale?)
// Description : Respects language rules (e.g. Turkish dotted i).
console.log("istanbul".toLocaleUpperCase("tr-TR")); // "İSTANBUL"
console.log("istanbul".toUpperCase());              // "ISTANBUL"


// String.prototype.trim() / trimStart() / trimEnd() 🍁
// Syntax      : str.trim()
// Returns     : NEW string without whitespace (spaces, tabs, newlines)
const padded = "   hello   ";
console.log(padded.trim());              // "hello"
console.log(padded.trimStart());         // "hello   "
console.log(padded.trimEnd());           // "   hello"
console.log("\n\t data \n".trim());      // "data"


// String.prototype.padStart() 🍁                                      (ES2017)
// Syntax      : str.padStart(targetLength, padString = " ")
// Returns     : NEW string padded at the START up to targetLength
console.log("5".padStart(3, "0"));       // "005"
console.log("abc".padStart(6));          // "   abc"
console.log("abc".padStart(2));          // "abc"  ← already long enough
console.log("5678".padStart(16, "*"));   // "************5678"  ← mask card


// String.prototype.padEnd() 🍁                                        (ES2017)
// Syntax      : str.padEnd(targetLength, padString = " ")
// Returns     : NEW string padded at the END
console.log("Name".padEnd(10, ".") + "Ankit Singh"); // "Name......Ankit Singh"
console.log("ab".padEnd(5, "xyz"));           // "abxyz"


// String.prototype.repeat() 🍁                                        (ES2015)
// Syntax      : str.repeat(count)
// Returns     : NEW string repeated count times (negative → RangeError)
console.log("ha".repeat(3));             // "hahaha"
console.log("-".repeat(10));             // "----------"
console.log("x".repeat(0));              // ""


// String.prototype.concat() 🍁
// Syntax      : str.concat(str1, ..., strN)
// Returns     : NEW joined string (+ or template literals are preferred)
console.log("Hello".concat(" ", "World", "!")); // "Hello World!"
console.log("Score: ".concat(99));              // "Score: 99"


// String.prototype.replace() 🍁
// Syntax      : str.replace(pattern, replacement | fn)
// Returns     : NEW string — replaces only the FIRST match
//               (all matches if pattern is a regex with g)
// Special replacement patterns: $1 $2 (groups), $& (whole match)
const pets = "cat and cat and cat";
console.log(pets.replace("cat", "dog"));            // "dog and cat and cat"
console.log(pets.replace(/cat/g, "dog"));           // "dog and dog and dog"
console.log(pets.replace(/CAT/gi, "🐱"));           // "🐱 and 🐱 and 🐱"
console.log("2025-08-15".replace(/(\d+)-(\d+)-(\d+)/, "$3/$2/$1"));
// → "15/08/2025"
console.log("hello world".replace(/\b\w/g, (c) => c.toUpperCase()));
// → "Hello World"


// String.prototype.replaceAll() 🍁                                    (ES2021)
// Syntax      : str.replaceAll(pattern, replacement | fn)
// Returns     : NEW string with ALL matches replaced
//               (regex pattern MUST have the g flag)
console.log(pets.replaceAll("cat", "dog"));   // "dog and dog and dog"
console.log("a-b-c".replaceAll("-", ""));     // "abc"
console.log("1.2.3".replaceAll(".", ","));    // "1,2,3"


// String.prototype.normalize() 🍁
// Syntax      : str.normalize(form = "NFC")
// Description : Same-looking text can have different code units.
const e1 = "café";                       // é as one character
const e2 = "cafe\u0301";                 // e + combining accent
console.log(e1 === e2);                  // false
console.log(e1.normalize() === e2.normalize()); // true


// ─────────────────────────────────────────────────────────────────────────────
// 5. COMPARISON & UNICODE
// ─────────────────────────────────────────────────────────────────────────────

// String.prototype.localeCompare() 🍁
// Syntax      : a.localeCompare(b, locales?, options?)
// Returns     : negative (a first) / 0 (equal) / positive (b first)
console.log("apple".localeCompare("banana"));    // -1
console.log("banana".localeCompare("apple"));    // 1
console.log("a".localeCompare("A", undefined, { sensitivity: "base" }));
// → 0  ← ignore case
console.log(["b", "a", "C"].sort((x, y) => x.localeCompare(y)));
// → ["a", "b", "C"]
const numericSort = (x, y) => x.localeCompare(y, undefined, { numeric: true });
console.log(["10", "9", "2"].sort(numericSort));
// → ["2", "9", "10"]


// String.prototype.isWellFormed() / toWellFormed() 🍁                 (ES2024)
// Description : Detects / fixes broken (lone surrogate) characters.
const broken = "ab\uD800";
if (broken.isWellFormed) {
    console.log(broken.isWellFormed());  // false
    console.log("ab".isWellFormed());    // true
}


// ─────────────────────────────────────────────────────────────────────────────
// 6. CONVERSION
// ─────────────────────────────────────────────────────────────────────────────

// String.prototype.toString() / valueOf() 🍁
// Returns     : the primitive string from a String object
const strObj = new String("hi");
console.log(typeof strObj);              // "object"
console.log(typeof strObj.valueOf());    // "string"
console.log(strObj.toString());          // "hi"


// ─────────────────────────────────────────────────────────────────────────────
// 7. STATIC METHODS
// ─────────────────────────────────────────────────────────────────────────────

// String() 🍁
// Syntax      : String(value)
// Returns     : string version of ANY value (safe for null/undefined)
console.log(String(123));                // "123"
console.log(String(null));               // "null"
console.log(String([1, 2]));             // "1,2"
console.log(String({}));                 // "[object Object]"


// String.fromCharCode() 🍁
// Syntax      : String.fromCharCode(code1, ..., codeN)
console.log(String.fromCharCode(74, 83)); // "JS"


// String.fromCodePoint() 🍁
// Syntax      : String.fromCodePoint(cp1, ..., cpN)
console.log(String.fromCodePoint(128512)); // "😀"


// String.raw 🍁
// Syntax      : String.raw`template`
// Returns     : string with escape sequences NOT processed
console.log(String.raw`C:\new\folder`);  // "C:\new\folder"
console.log(`C:\\new`);                  // "C:\new"


// ═════════════════════════════════════════════════════════════════════════════
//  PART C — REAL-WORLD EXAMPLES & INTERVIEW PROGRAMS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C1: Classic string programs
// ─────────────────────────────────────────────────────────────────────────────
{
    const reverse = (str) => str.split("").reverse().join("");
    console.log(reverse("hello")); // "olleh"

    const isPalindrome = (str) => {
        const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
        return clean === reverse(clean);
    };
    console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

    const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
    const titled = "hello world".split(" ").map(capitalize).join(" ");
    console.log(titled); // "Hello World"

    const countVowels = (str) => (str.match(/[aeiou]/gi) || []).length;
    console.log(countVowels("JavaScript")); // 3

    const charFrequency = (str) =>
        [...str].reduce((acc, ch) => ((acc[ch] = (acc[ch] || 0) + 1), acc), {});
    console.log(charFrequency("banana")); // { b: 1, a: 3, n: 2 }

    const isAnagram = (a, b) =>
        [...a].sort().join("") === [...b].sort().join("");
    console.log(isAnagram("listen", "silent")); // true
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  PART D — SUMMARY, IMPORTANT POINTS & INTERVIEW QUESTIONS
 * ═════════════════════════════════════════════════════════════════════════════
 *  📋 QUICK SUMMARY TABLE
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────┬──────────────────────────────────────┐
 *  │ Need to...           │ Use                                  │
 *  ├──────────────────────┼──────────────────────────────────────┤
 *  │ get a character      │ at(i) / charAt(i) / str[i]           │
 *  │ check if contains    │ includes / startsWith / endsWith     │
 *  │ find position        │ indexOf / lastIndexOf / search       │
 *  │ cut a part           │ slice (✔) / substring                │
 *  │ string → array       │ split / [...str] / Array.from(str)   │
 *  │ array → string       │ arr.join()                           │
 *  │ change case          │ toUpperCase / toLowerCase            │
 *  │ remove spaces        │ trim / trimStart / trimEnd           │
 *  │ fixed width          │ padStart / padEnd                    │
 *  │ replace text         │ replace (first) / replaceAll (all)   │
 *  │ regex matches        │ match / matchAll                     │
 *  │ sort alphabetically  │ localeCompare                        │
 *  └──────────────────────┴──────────────────────────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. No string method changes the original — strings are immutable.
 *  2. All search methods are case-sensitive.
 *  3. replace() changes only the first match unless you use /g.
 *  4. slice supports negatives; substring swaps args & treats negatives as 0.
 *  5. charAt(99) → "" but str[99] → undefined.
 *  6. length counts UTF-16 units — emojis can count as 2.
 *  7. match() returns null when nothing matches — guard with ?? [].
 *  8. substr() is deprecated.
 *  9. Prefer template literals for interpolation & multiline.
 *  10. str.at(-1) is the cleanest way to get the last char.
 *  11. Use localeCompare() for correct alphabetical sorting.
 *  12. [...str] handles emojis better than str.split("").
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Are strings mutable in JS?
 *   →  No. Any "change" creates a new string.
 *
 *  Q2. How to reverse a string?
 *   →  str.split("").reverse().join("") or [...str].reverse().join("")
 *
 *  Q3. What are template literals?
 *   →  Backtick strings supporting ${expression}, multiline and
 *      tagged templates.
 *
 *  Q4. String primitive vs String object?
 *   →  "hi" is primitive (typeof string); new String("hi") is an
 *      object. JS auto-boxes primitives to use methods.
 *
 *  Q5. How can a primitive string have methods?
 *   →  Auto-boxing: JS temporarily wraps it in a String object,
 *      calls the method, then discards the wrapper.
 *
 *  Q6. slice vs substring vs substr?
 *   →  slice(start, end) allows negatives; substring(start, end) swaps &
 *      no negatives; substr(start, length) is deprecated.
 *
 *  Q7. replace vs replaceAll?
 *   →  replace changes the first match (all with /g); replaceAll changes
 *      every match.
 *
 *  Q8. How to do a case-insensitive includes?
 *   →  str.toLowerCase().includes(sub.toLowerCase())  or  /sub/i.test(str)
 *
 *  Q9. Why is "😀".length 2?
 *   →  JS strings are UTF-16; emojis use 2 code units (a surrogate pair).
 *
 *  Q10. charAt vs at vs []?
 *   →  at supports negative indexes; charAt returns "" when out of range;
 *      [] returns undefined.
 *
 *  Q11. match vs matchAll?
 *   →  match with g gives only strings; matchAll gives every match with
 *      groups and index.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
