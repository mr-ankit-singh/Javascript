/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                           NUMBERS & MATH OBJECT                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * NUMBERS IN JAVASCRIPT
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Only ONE number type → 64-bit floating point (IEEE-754).
 *  • Integers are precise up to ±(2^53 − 1).
 *  • Beyond that → use BigInt.
 *  • Special values: Infinity, -Infinity, NaN.
 *
 *
 * NUMBER PROPERTIES & METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *  STATIC (Number.xxx)
 *    Number.MAX_SAFE_INTEGER →  9007199254740991
 *    Number.MIN_SAFE_INTEGER → -9007199254740991
 *    Number.MAX_VALUE        →  largest number
 *    Number.EPSILON          →  smallest difference (2^-52)
 *    Number.isInteger()      →  is it a whole number?
 *    Number.isSafeInteger()  →  within safe range?
 *    Number.isNaN()          →  strict NaN check
 *    Number.isFinite()       →  not Infinity / NaN?
 *    Number.parseInt()       →  same as parseInt()
 *    Number.parseFloat()     →  same as parseFloat()
 *
 *  INSTANCE (num.xxx)
 *    toFixed(n)       → string with n decimals
 *    toPrecision(n)   → string with n significant digits
 *    toString(base)   → convert to base 2/8/16...
 *    toLocaleString() → formatted (1,00,000 / 100,000)
 *
 *
 * MATH OBJECT
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Built-in object with math constants & functions.
 *  • NOT a constructor → never use new Math().
 *
 *    CONSTANTS : Math.PI, Math.E, Math.SQRT2, Math.LN2
 *    ROUNDING  : round, floor, ceil, trunc
 *    SIGN/ABS  : abs, sign
 *    POWER     : pow, sqrt, cbrt, exp, log, log10, log2
 *    MIN/MAX   : min, max
 *    RANDOM    : random  → [0, 1)
 *    TRIG      : sin, cos, tan, atan2, hypot
 *
 *
 * ROUNDING COMPARISON
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────┬────────┬────────┬────────┬────────┐
 *  │ Value  │ round  │ floor  │ ceil   │ trunc  │
 *  ├────────┼────────┼────────┼────────┼────────┤
 *  │  4.3   │   4    │   4    │   5    │   4    │
 *  │  4.5   │   5    │   4    │   5    │   4    │
 *  │ -4.3   │  -4    │  -5    │  -4    │  -4    │
 *  │ -4.5   │  -4    │  -5    │  -4    │  -4    │
 *  └────────┴────────┴────────┴────────┴────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Number basics & special values
// ─────────────────────────────────────────────────────────────────────────────
console.log(10 / 3);              // 3.3333333333333335
console.log(10 / 0);              // Infinity
console.log(-10 / 0);             // -Infinity
console.log(0 / 0);               // NaN
console.log(Math.sqrt(-1));       // NaN
console.log(typeof Infinity);     // number


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Number static methods
// ─────────────────────────────────────────────────────────────────────────────
console.log(Number.isInteger(5.0));     // true
console.log(Number.isInteger(5.5));     // false
console.log(Number.isSafeInteger(2 ** 53)); // false
console.log(Number.isFinite("10"));     // false (no coercion)
console.log(isFinite("10"));            // true  (coerces)
console.log(Number.parseFloat("3.99kg")); // 3.99


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Instance methods
// ─────────────────────────────────────────────────────────────────────────────
const price = 1234.5678;
console.log(price.toFixed(2));        // "1234.57"  (string!)
console.log(price.toPrecision(3));    // "1.23e+3"
console.log((255).toString(2));       // "11111111"
console.log((1234567.891).toLocaleString("en-IN")); // 12,34,567.891
console.log((1234567.891).toLocaleString("en-US", { style: "currency", currency: "USD" })); // $1,234,567.89
console.log(new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(250000)); // ₹2,50,000.00


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Floating point problem & fix
// ─────────────────────────────────────────────────────────────────────────────
console.log(0.1 + 0.2);                       // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);               // false
const almostEqual = (a, b) => Math.abs(a - b) < Number.EPSILON;
console.log(almostEqual(0.1 + 0.2, 0.3));     // true
console.log(+(0.1 + 0.2).toFixed(2));         // 0.3
// For money, store paise/cents as integers: 1999 instead of 19.99


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Math constants & rounding
// ─────────────────────────────────────────────────────────────────────────────
console.log(Math.PI);          // 3.141592653589793
console.log(Math.round(4.5));  // 5
console.log(Math.round(-4.5)); // -4  ⚠ rounds toward +∞ at .5
console.log(Math.floor(4.9));  // 4
console.log(Math.ceil(4.1));   // 5
console.log(Math.trunc(-4.9)); // -4  (just removes decimals)

// Round to 2 decimal places (returns number)
const round2 = (n) => Math.round(n * 100) / 100;
console.log(round2(3.14159));  // 3.14


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: abs, sign, pow, sqrt, cbrt
// ─────────────────────────────────────────────────────────────────────────────
console.log(Math.abs(-15));    // 15
console.log(Math.sign(-3));    // -1
console.log(Math.pow(2, 10));  // 1024 (same as 2 ** 10)
console.log(Math.sqrt(81));    // 9
console.log(Math.cbrt(27));    // 3
console.log(Math.hypot(3, 4)); // 5   (√(3²+4²))


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: min / max
// ─────────────────────────────────────────────────────────────────────────────
const scores = [45, 89, 12, 77];
console.log(Math.max(...scores));  // 89
console.log(Math.min(...scores));  // 12
console.log(Math.max());           // -Infinity ⚠
console.log(Math.min());           // Infinity  ⚠


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Math.random() — very common in interviews
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Math.random()  → decimal in [0, 1)   (0 included, 1 excluded)
 *
 *   Random integer between min and max (both inclusive):
 *   Math.floor(Math.random() * (max - min + 1)) + min
 */
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
console.log("Dice:", randomInt(1, 6));

// Random OTP of 6 digits
const otp = randomInt(100000, 999999);
console.log("OTP:", otp);

// Random element from array
const colors = ["red", "green", "blue"];
console.log("Random color:", colors[Math.floor(Math.random() * colors.length)]);

// Random hex color
const randomHex = "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
console.log("Hex:", randomHex);

// Shuffle (Fisher–Yates)
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
console.log(shuffle([1, 2, 3, 4, 5]));

// For security tokens use crypto, NOT Math.random()
console.log(globalThis.crypto?.randomUUID?.());


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JS has only one number type (64-bit float) + BigInt.
 *  2. toFixed() returns a STRING, not a number.
 *  3. Math.round(-4.5) → -4 (rounds half toward +∞).
 *  4. Math.trunc removes decimals; floor goes down for
 *     negatives.
 *  5. Math.max() with no args → -Infinity.
 *  6. Math.random() is NOT cryptographically secure.
 *  7. Use Number.isNaN / Number.isFinite (no coercion).
 *  8. Use integers (paise/cents) for money calculations.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. How to generate a random number between 10 and 20?
 *   →  Math.floor(Math.random() * 11) + 10
 *
 *  Q2. Math.floor vs Math.trunc?
 *   →  Same for positives. For negatives floor(-4.3) = -5,
 *      trunc(-4.3) = -4.
 *
 *  Q3. What does toFixed return?
 *   →  A string. Wrap with Number() or + to get a number.
 *
 *  Q4. How to find max in an array?
 *   →  Math.max(...arr) or arr.reduce((a,b)=>Math.max(a,b)).
 *      (Spread can fail for huge arrays — use reduce.)
 *
 *  Q5. isNaN vs Number.isNaN?
 *   →  isNaN coerces ("abc" → true). Number.isNaN only returns
 *      true for actual NaN.
 *
 *  Q6. What is Number.EPSILON?
 *   →  The smallest difference between 1 and the next float;
 *      used for float comparisons.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
