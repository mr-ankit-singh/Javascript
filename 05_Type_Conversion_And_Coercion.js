/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                      TYPE CONVERSION & TYPE COERCION                      ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS IT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Changing a value from one type to another.
 *
 *     EXPLICIT (Type Conversion / Casting)
 *       → YOU convert it manually:  Number("5"), String(5)
 *
 *     IMPLICIT (Type Coercion)
 *       → JS converts it AUTOMATICALLY:  "5" * 2  → 10
 *
 *  • JS only converts to 3 types: String, Number, Boolean.
 *
 *
 * COERCION RULES FOR OPERATORS
 * ─────────────────────────────────────────────────────────────────────────────
 *    +   with a string  →  STRING concatenation
 *          "5" + 2   → "52"
 *    - * / %          →  always NUMBER
 *          "5" - 2   → 3
 *    ==               →  converts types, then compares
 *    ===              →  NO conversion (strict)
 *    if / && / || / ! →  converts to BOOLEAN
 *
 *
 * FALSY VALUES  (only 8 — memorise them!)
 * ─────────────────────────────────────────────────────────────────────────────
 *     false   0   -0   0n   ""   null   undefined   NaN
 *
 *  EVERYTHING else is TRUTHY, including:
 *     "0"   "false"   " "   []   {}   function(){}   -1   Infinity
 *
 *
 * CONVERSION TABLE
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌─────────────┬──────────┬───────────┬──────────┐
 *  │ Value       │ Number() │ String()  │ Boolean()│
 *  ├─────────────┼──────────┼───────────┼──────────┤
 *  │ ""          │ 0        │ ""        │ false    │
 *  │ "  12  "    │ 12       │ "  12  "  │ true     │
 *  │ "12px"      │ NaN      │ "12px"    │ true     │
 *  │ true        │ 1        │ "true"    │ true     │
 *  │ false       │ 0        │ "false"   │ false    │
 *  │ null        │ 0        │ "null"    │ false    │
 *  │ undefined   │ NaN      │"undefined"│ false    │
 *  │ []          │ 0        │ ""        │ true     │
 *  │ [5]         │ 5        │ "5"       │ true     │
 *  │ [1,2]       │ NaN      │ "1,2"     │ true     │
 *  │ {}          │ NaN      │"[object   │ true     │
 *  │             │          │ Object]"  │          │
 *  └─────────────┴──────────┴───────────┴──────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Explicit conversion → Number
// ─────────────────────────────────────────────────────────────────────────────
console.log(Number("42"));        // 42
console.log(Number("42abc"));     // NaN
console.log(parseInt("42px"));    // 42   (reads until invalid char)
console.log(parseFloat("3.14m")); // 3.14
console.log(parseInt("101", 2));  // 5    (radix/base 2)
console.log(+"7");                // 7    (unary plus — shortcut)
console.log(Number(true));        // 1
console.log(Number(null));        // 0
console.log(Number(undefined));   // NaN


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Explicit conversion → String
// ─────────────────────────────────────────────────────────────────────────────
console.log(String(123));         // "123"
console.log((123).toString());    // "123"
console.log((255).toString(16));  // "ff"  (hex)
console.log(String(null));        // "null"
// null.toString();               // ✘ TypeError
console.log(123 + "");            // "123" (shortcut)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Explicit conversion → Boolean
// ─────────────────────────────────────────────────────────────────────────────
console.log(Boolean(0));          // false
console.log(Boolean("0"));        // true  ⚠ non-empty string
console.log(Boolean([]));         // true  ⚠ empty array is truthy
console.log(!!"hello");           // true  (double NOT shortcut)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Implicit coercion with operators
// ─────────────────────────────────────────────────────────────────────────────
console.log("5" + 2);             // "52"
console.log(2 + "5");             // "25"
console.log(1 + 2 + "3");         // "33"  (left to right: 3 + "3")
console.log("1" + 2 + 3);         // "123"
console.log("5" - 2);             // 3
console.log("5" * "2");           // 10
console.log("10" / "2");          // 5
console.log("a" - 1);             // NaN
console.log(true + 1);            // 2
console.log(null + 1);            // 1
console.log(undefined + 1);       // NaN
console.log([] + []);             // ""   (both become "")
console.log([] + {});             // "[object Object]"
console.log([1, 2] + [3]);        // "1,23"


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: == (loose) vs === (strict)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   ==   compares AFTER type coercion
 *   ===  compares value AND type (no coercion)  ✔ use this
 */
console.log(5 == "5");            // true
console.log(5 === "5");           // false
console.log(0 == false);          // true
console.log("" == 0);             // true
console.log(null == undefined);   // true
console.log(null == 0);           // false ⚠ special rule
console.log(NaN == NaN);          // false ⚠ NaN equals nothing
console.log([] == false);         // true  ([] → "" → 0)
console.log([] == ![]);           // true  🤯 (![] is false)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Object.is()  → even stricter than ===
// ─────────────────────────────────────────────────────────────────────────────
console.log(NaN === NaN);         // false
console.log(Object.is(NaN, NaN)); // true
console.log(0 === -0);            // true
console.log(Object.is(0, -0));    // false


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Checking NaN correctly
// ─────────────────────────────────────────────────────────────────────────────
console.log(isNaN("hello"));        // true  (coerces first — misleading)
console.log(Number.isNaN("hello")); // false ✔ (no coercion)
console.log(Number.isNaN(NaN));     // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Truthy / Falsy in real code
// ─────────────────────────────────────────────────────────────────────────────
const inputs = [0, "", null, undefined, NaN, false, "0", [], {}, " "];
inputs.forEach((v) => console.log(JSON.stringify(v) ?? String(v), "→", v ? "truthy" : "falsy"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: How objects convert (ToPrimitive)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  When an object is used with + or ==, JS calls:
 *    1. Symbol.toPrimitive (if defined)
 *    2. valueOf()   (for number hint)
 *    3. toString()  (for string hint)
 */
const price = {
    valueOf() { return 100; },
    toString() { return "₹100"; },
};
console.log(price + 50);          // 150    (valueOf used)
console.log(`${price}`);          // ₹100   (toString used)


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Always use === and !== (avoid == except `x == null`).
 *  2. Memorise the 8 falsy values.
 *  3. "+" prefers strings; other arithmetic prefers numbers.
 *  4. Use Number.isNaN() instead of global isNaN().
 *  5. parseInt reads until it hits an invalid char; Number()
 *     needs the whole string to be valid.
 *  6. Always pass radix: parseInt("08", 10).
 *  7. `x == null` is a handy check for null OR undefined.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between type conversion and coercion?
 *   →  Conversion is explicit (Number("5")). Coercion is
 *      implicit, done automatically by JS ("5" * 1).
 *
 *  Q2. Difference between == and ===?
 *   →  == converts types before comparing; === compares both
 *      value and type without conversion.
 *
 *  Q3. List all falsy values.
 *   →  false, 0, -0, 0n, "", null, undefined, NaN.
 *
 *  Q4. Output of: "1" + 2 + 3  and  1 + 2 + "3"?
 *   →  "123" and "33".
 *
 *  Q5. Output of [] == ![]?
 *   →  true. ![] → false → 0; [] → "" → 0; 0 == 0.
 *
 *  Q6. parseInt vs Number?
 *   →  parseInt("12px") = 12, Number("12px") = NaN.
 *      parseInt drops decimals; Number keeps them.
 *
 *  Q7. Object.is vs ===?
 *   →  Same except Object.is(NaN, NaN) is true and
 *      Object.is(0, -0) is false.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
