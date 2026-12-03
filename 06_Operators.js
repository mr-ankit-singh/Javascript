/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          OPERATORS & EXPRESSIONS                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS AN OPERATOR?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A symbol that performs an operation on values (operands).
 *
 *          10   +   5
 *          │    │   │
 *     operand  operator  operand      → together = EXPRESSION
 *
 *  • Expression → any code that produces a value  (2 + 3)
 *  • Statement  → an instruction                  (let x = 5;)
 *
 *  By number of operands:
 *    Unary   → one operand     (!x, -x, typeof x, ++x)
 *    Binary  → two operands    (a + b)
 *    Ternary → three operands  (cond ? a : b)
 *
 *
 * TYPES OF OPERATORS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Arithmetic     +  -  *  /  %  **  ++  --
 *   2. Assignment     =  +=  -=  *=  /=  %=  **=  &&=  ||=  ??=
 *   3. Comparison     ==  ===  !=  !==  >  <  >=  <=
 *   4. Logical        &&  ||  !
 *   5. Nullish        ??
 *   6. Optional chain ?.
 *   7. Ternary        condition ? a : b
 *   8. Bitwise        &  |  ^  ~  <<  >>  >>>
 *   9. Type           typeof   instanceof
 *  10. Others         ,  delete  in  void  spread(...)
 *
 *
 * OPERATOR PRECEDENCE (high → low, simplified)
 * ─────────────────────────────────────────────────────────────────────────────
 *     ( )  grouping
 *     .  []  ()  ?.        member / call
 *     new
 *     ++  --  !  typeof    unary
 *     **                   (right-to-left)
 *     *  /  %
 *     +  -
 *     <  >  <=  >=  in  instanceof
 *     ==  !=  ===  !==
 *     &&
 *     ||  ??
 *     ? :                  ternary
 *     =  +=  ...           assignment (right-to-left)
 *     ,                    comma
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Arithmetic operators
// ─────────────────────────────────────────────────────────────────────────────
let a = 17, b = 5;
console.log(a + b);     // 22
console.log(a - b);     // 12
console.log(a * b);     // 85
console.log(a / b);     // 3.4
console.log(a % b);     // 2   (remainder)
console.log(a ** 2);    // 289 (exponent, ES2016)
console.log(-7 % 3);    // -1  (sign follows the dividend)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Increment / Decrement — prefix vs postfix
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   x++  → use the value FIRST, then increase  (post)
 *   ++x  → increase FIRST, then use the value  (pre)
 */
let x = 5;
console.log(x++);   // 5  (prints old value)
console.log(x);     // 6
console.log(++x);   // 7  (increments then prints)

let i = 1;
let result = i++ + ++i; // 1 + 3
console.log(result);    // 4


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Assignment operators
// ─────────────────────────────────────────────────────────────────────────────
let n = 10;
n += 5;   // n = n + 5  → 15
n -= 3;   // 12
n *= 2;   // 24
n /= 4;   // 6
n %= 4;   // 2
n **= 3;  // 8
console.log(n);

// Logical assignment (ES2021)
let user = { name: "", theme: null, count: 0 };
user.name ||= "Guest";     // assign if falsy
user.theme ??= "dark";     // assign if null/undefined
user.count &&= user.count + 1; // assign if truthy (0 is falsy → stays 0)
console.log(user);         // { name: 'Guest', theme: 'dark', count: 0 }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Comparison operators
// ─────────────────────────────────────────────────────────────────────────────
console.log(10 > 5);        // true
console.log(10 >= 10);      // true
console.log("10" == 10);    // true  (loose)
console.log("10" === 10);   // false (strict) ✔
console.log("apple" < "banana"); // true (compared by Unicode)
console.log("Z" < "a");     // true  (uppercase codes are smaller)
console.log("10" < "9");    // true  ⚠ string comparison char by char


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Logical operators & SHORT-CIRCUITING
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   &&  → returns FIRST FALSY value, or the last value
 *   ||  → returns FIRST TRUTHY value, or the last value
 *   !   → converts to boolean and inverts
 *
 *   They return actual VALUES, not just true/false!
 */
console.log(true && "Hello");   // Hello
console.log(0 && "Hello");      // 0
console.log("" || "Default");   // Default
console.log("Ankit Singh" || "Guest"); // Ankit Singh
console.log(!true, !!"text");   // false true

const isAdmin = true;
isAdmin && console.log("Welcome Admin!"); // runs only if truthy


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Nullish Coalescing ??  (ES2020)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   ??  returns right side ONLY when left is null/undefined
 *   ||  returns right side when left is ANY falsy value
 */
const volume = 0;
console.log(volume || 50);  // 50  ✘ (0 treated as missing)
console.log(volume ?? 50);  // 0   ✔ (0 is a valid value)
console.log(null ?? "N/A"); // N/A


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Optional Chaining ?.  (ES2020)
// ─────────────────────────────────────────────────────────────────────────────
const profile = { info: { city: "Pune" }, greet() { return "Hi"; } };
console.log(profile.info?.city);          // Pune
console.log(profile.address?.pin);        // undefined (no error)
console.log(profile.greet?.());           // Hi
console.log(profile.bye?.());             // undefined
console.log(profile.tags?.[0]);           // undefined
// console.log(profile.address.pin);      // ✘ TypeError


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Ternary operator
// ─────────────────────────────────────────────────────────────────────────────
const age = 20;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status); // Adult

const marks = 75;
const grade = marks >= 90 ? "A" : marks >= 70 ? "B" : "C"; // chained
console.log(grade);  // B


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Bitwise operators (work on 32-bit integers)
// ─────────────────────────────────────────────────────────────────────────────
console.log(5 & 3);   // 1   (0101 & 0011 = 0001)
console.log(5 | 3);   // 7   (0111)
console.log(5 ^ 3);   // 6   (0110)  XOR
console.log(~5);      // -6  (-(n+1))
console.log(5 << 1);  // 10  (multiply by 2)
console.log(5 >> 1);  // 2   (divide by 2)
console.log(7 & 1 ? "odd" : "even"); // odd (fast odd check)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: typeof, instanceof, in, delete, comma, void
// ─────────────────────────────────────────────────────────────────────────────
console.log(typeof 42);                       // number
console.log([] instanceof Array);             // true
console.log("name" in { name: "A" });         // true
const car = { brand: "Tata", model: "Nexon" };
delete car.model;
console.log(car);                             // { brand: 'Tata' }
let c = (1, 2, 3);                            // comma → last value
console.log(c);                               // 3
console.log(void 0);                          // undefined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Precedence in action
// ─────────────────────────────────────────────────────────────────────────────
console.log(2 + 3 * 4);       // 14
console.log((2 + 3) * 4);     // 20
console.log(2 ** 3 ** 2);     // 512 (right-to-left: 3**2 = 9)
// console.log(null || undefined ?? "x"); // ✘ SyntaxError: needs ()
console.log((null || undefined) ?? "x");  // x


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. && and || return a VALUE (not always boolean).
 *  2. Use ?? for defaults when 0 / "" / false are valid.
 *  3. ?. stops evaluation and returns undefined safely.
 *  4. x++ returns old value; ++x returns new value.
 *  5. ** is right-associative.
 *  6. ?? cannot be mixed with || / && without parentheses.
 *  7. String comparison is lexicographic ("10" < "9").
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between || and ??
 *   →  || falls back for any falsy value; ?? only for null or
 *      undefined.
 *
 *  Q2. What is short-circuit evaluation?
 *   →  && stops at the first falsy, || stops at the first
 *      truthy operand; the rest isn't evaluated.
 *
 *  Q3. What is optional chaining?
 *   →  ?. safely accesses nested properties/methods; returns
 *      undefined instead of throwing when a link is null/undef.
 *
 *  Q4. Output: let i = 1; i++ + ++i ?
 *   →  4  (1 + 3).
 *
 *  Q5. What does the `in` operator do?
 *   →  Checks if a property exists in an object (including
 *      the prototype chain).  "push" in [] → true
 *
 *  Q6. What does `delete` do?
 *   →  Removes a property from an object; returns true.
 *      It can't delete variables.
 *
 *  Q7. Expression vs statement?
 *   →  Expression produces a value; statement performs an
 *      action. Expressions can be used where values are expected.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
