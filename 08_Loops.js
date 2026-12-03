/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                            LOOPS IN JAVASCRIPT                            ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A LOOP?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A loop repeats a block of code while a condition is true.
 *  • Avoids writing the same code again and again.
 *
 *  TYPES OF LOOPS
 *   1. for           → when number of iterations is known
 *   2. while         → when iterations are unknown (entry check)
 *   3. do...while    → runs AT LEAST once (exit check)
 *   4. for...of      → iterate VALUES of iterables (array, string,
 *                      Map, Set)          ES6
 *   5. for...in      → iterate KEYS of an object
 *   6. forEach()     → array method (covered in Arrays)
 *
 *
 * ANATOMY OF A for LOOP
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *     for ( let i = 0 ;  i < 5  ;  i++ ) { body }
 *              ①          ②        ④      ③
 *
 *     ① initialization  → runs once
 *     ② condition       → checked before every iteration
 *     ③ body            → runs if condition is true
 *     ④ update          → runs after each body execution
 *
 *     ① → ② → ③ → ④ → ② → ③ → ④ → ... → ② false → exit
 *
 *
 * for...of  vs  for...in
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────┬───────────────────┬──────────────────────┐
 *  │              │ for...of          │ for...in             │
 *  ├──────────────┼───────────────────┼──────────────────────┤
 *  │ Gives        │ VALUES            │ KEYS (as strings)    │
 *  │ Works on     │ Iterables (Array, │ Objects (any enumer- │
 *  │              │ String, Map, Set) │ able properties)     │
 *  │ Plain object │ ✘ TypeError       │ ✔                   │
 *  │ Proto props  │ ✘                 │ ✔ includes inherited│
 *  └──────────────┴───────────────────┴──────────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: for loop
// ─────────────────────────────────────────────────────────────────────────────
for (let i = 1; i <= 5; i++) {
    console.log("for:", i);
}

// Reverse loop
let countdown = "";
for (let i = 5; i >= 1; i--) countdown += i + " ";
console.log("reverse:", countdown); // 5 4 3 2 1

// Multiplication table
const n = 7;
for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: while loop
// ─────────────────────────────────────────────────────────────────────────────
let count = 1;
while (count <= 3) {
    console.log("while:", count);
    count++;            // ⚠ forgetting this = infinite loop
}

// Sum of digits
let number = 12345, sum = 0;
while (number > 0) {
    sum += number % 10;
    number = Math.floor(number / 10);
}
console.log("Sum of digits:", sum); // 15


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: do...while (runs at least once)
// ─────────────────────────────────────────────────────────────────────────────
let k = 10;
do {
    console.log("do-while runs once even though k =", k);
    k++;
} while (k < 5);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: for...of → values
// ─────────────────────────────────────────────────────────────────────────────
const fruits = ["apple", "mango", "kiwi"];
for (const fruit of fruits) {
    console.log("fruit:", fruit);
}

for (const ch of "JS") {
    console.log("char:", ch);
}

// with index → entries()
for (const [index, fruit] of fruits.entries()) {
    console.log(index, fruit);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: for...in → keys
// ─────────────────────────────────────────────────────────────────────────────
const student = { name: "Ankit Singh", age: 21, course: "BCA" };
for (const key in student) {
    console.log(`${key}: ${student[key]}`);
}

// ⚠ for...in on arrays gives string indexes — avoid it
for (const idx in fruits) {
    console.log(typeof idx, idx); // string 0, string 1 ...
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: break & continue
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   break    → exit the loop completely
 *   continue → skip the current iteration, go to next
 */
for (let i = 1; i <= 10; i++) {
    if (i === 6) break;          // stop at 6
    if (i % 2 === 0) continue;   // skip even numbers
    console.log("odd:", i);      // 1 3 5
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Labeled statements (break outer loop)
// ─────────────────────────────────────────────────────────────────────────────
outer: for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (i === 2 && j === 2) break outer;
        console.log(`i=${i}, j=${j}`);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Nested loops — pattern printing
// ─────────────────────────────────────────────────────────────────────────────
/*
 *      *
 *      * *
 *      * * *
 *      * * * *
 */
for (let row = 1; row <= 4; row++) {
    let line = "";
    for (let col = 1; col <= row; col++) line += "* ";
    console.log(line);
}

// Pyramid
const rows = 4;
for (let i = 1; i <= rows; i++) {
    console.log(" ".repeat(rows - i) + "*".repeat(2 * i - 1));
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Common loop programs
// ─────────────────────────────────────────────────────────────────────────────
// Factorial
let fact = 1;
for (let i = 1; i <= 5; i++) fact *= i;
console.log("5! =", fact); // 120

// Fibonacci series
let [f1, f2] = [0, 1];
const fib = [];
for (let i = 0; i < 10; i++) {
    fib.push(f1);
    [f1, f2] = [f2, f1 + f2];
}
console.log("Fibonacci:", fib.join(", "));

// Prime check
function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}
console.log("Primes < 30:", Array.from({ length: 30 }, (_, i) => i).filter(isPrime));

// Reverse a number
let original = 1234, reversed = 0;
while (original > 0) {
    reversed = reversed * 10 + (original % 10);
    original = Math.floor(original / 10);
}
console.log("Reversed:", reversed); // 4321


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Use let (not var) in loops → each iteration gets its own
 *     binding.
 *  2. for...of → arrays/strings/Map/Set (values).
 *     for...in → objects (keys). Avoid for...in on arrays.
 *  3. do...while executes at least once.
 *  4. forEach cannot be stopped with break — use for...of,
 *     some() or every() if you need to stop early.
 *  5. Always make sure the loop condition becomes false
 *     → otherwise infinite loop.
 *  6. Loop till √n for prime checks (performance).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between for...of and for...in?
 *   →  for...of iterates values of iterables; for...in
 *      iterates enumerable keys of objects (incl. inherited).
 *
 *  Q2. Difference between while and do...while?
 *   →  while checks before running (may run 0 times);
 *      do...while checks after (runs at least once).
 *
 *  Q3. Can you break out of forEach?
 *   →  No. Throwing an error works but is hacky. Use a for /
 *      for...of loop or some()/every().
 *
 *  Q4. break vs continue?
 *   →  break exits the loop; continue skips to the next
 *      iteration.
 *
 *  Q5. Why can't for...of be used on a plain object?
 *   →  Plain objects aren't iterable (no Symbol.iterator).
 *      Use Object.keys/values/entries(obj).
 *
 *  Q6. What is a labeled statement?
 *   →  A name before a loop so break/continue can target an
 *      outer loop:  outer: for(...) { break outer; }
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
