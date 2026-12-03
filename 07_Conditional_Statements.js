/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                          CONDITIONAL STATEMENTS                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT ARE CONDITIONAL STATEMENTS?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • They let a program make DECISIONS — run different code
 *    depending on whether a condition is true or false.
 *
 *  TYPES
 *   1. if
 *   2. if...else
 *   3. if...else if...else (ladder)
 *   4. nested if
 *   5. switch
 *   6. ternary operator  ( ? : )
 *   7. logical operators ( &&, ||, ?? ) as short conditions
 *
 *
 * FLOW OF if...else
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *              ┌─────────────┐
 *              │  condition? │
 *              └──────┬──────┘
 *            true     │     false
 *          ┌──────────┴──────────┐
 *          ▼                     ▼
 *    ┌──────────┐          ┌──────────┐
 *    │ if block │          │else block│
 *    └────┬─────┘          └────┬─────┘
 *         └──────────┬──────────┘
 *                    ▼
 *               next statement
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: if
// ─────────────────────────────────────────────────────────────────────────────
const temperature = 35;
if (temperature > 30) {
    console.log("It's hot outside ☀️");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: if...else
// ─────────────────────────────────────────────────────────────────────────────
const num = 7;
if (num % 2 === 0) {
    console.log(`${num} is even`);
} else {
    console.log(`${num} is odd`);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: else-if ladder (grading system)
// ─────────────────────────────────────────────────────────────────────────────
function getGrade(marks) {
    if (marks < 0 || marks > 100) {
        return "Invalid marks";
    } else if (marks >= 90) {
        return "A+";
    } else if (marks >= 75) {
        return "A";
    } else if (marks >= 60) {
        return "B";
    } else if (marks >= 33) {
        return "C";
    } else {
        return "Fail";
    }
}
console.log(getGrade(95), getGrade(62), getGrade(20)); // A+ B Fail


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Nested if
// ─────────────────────────────────────────────────────────────────────────────
const age = 22, hasLicense = true;
if (age >= 18) {
    if (hasLicense) {
        console.log("You can drive 🚗");
    } else {
        console.log("Get a license first");
    }
} else {
    console.log("Too young to drive");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Guard clauses (clean code — early return)
// ─────────────────────────────────────────────────────────────────────────────
/*  Instead of deep nesting, exit early for invalid cases. */
function withdraw(balance, amount) {
    if (amount <= 0) return "Invalid amount";
    if (amount > balance) return "Insufficient balance";
    return `Withdrawn ₹${amount}. Remaining ₹${balance - amount}`;
}
console.log(withdraw(1000, 300));
console.log(withdraw(1000, 3000));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: switch statement
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  • Compares a value against many cases using STRICT (===).
 *  • break stops falling into the next case.
 *  • default runs when no case matches.
 */
function getDayName(day) {
    switch (day) {
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6:
        case 7: return "Weekend 🎉";   // grouped cases
        default: return "Invalid day";
    }
}
console.log(getDayName(3), getDayName(7), getDayName(9));

// Fall-through when break is missing
const level = 1;
switch (level) {
    case 1:
        console.log("Level 1");
    case 2:
        console.log("Level 2 (fell through!)");
        break;
    case 3:
        console.log("Level 3");
}

// switch uses === → "1" does not match 1
switch ("1") {
    case 1: console.log("number one"); break;
    default: console.log("no match — switch is strict");
}

// switch(true) pattern for ranges
const score = 82;
switch (true) {
    case score >= 90: console.log("Excellent"); break;
    case score >= 75: console.log("Very good"); break;
    default: console.log("Keep going");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Ternary operator
// ─────────────────────────────────────────────────────────────────────────────
const isMember = true;
const discount = isMember ? 20 : 0;
console.log(`Discount: ${discount}%`);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Short-circuit conditions
// ─────────────────────────────────────────────────────────────────────────────
const loggedIn = true;
loggedIn && console.log("Show dashboard");

const username = "";
console.log(`Hello ${username || "Guest"}`);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Object lookup instead of long if/switch
// ─────────────────────────────────────────────────────────────────────────────
const fruitColors = { apple: "red", banana: "yellow", grape: "purple" };
const getColor = (fruit) => fruitColors[fruit] ?? "unknown";
console.log(getColor("banana"), getColor("kiwi")); // yellow unknown


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Leap year (classic program)
// ─────────────────────────────────────────────────────────────────────────────
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
console.log(2024, isLeapYear(2024)); // true
console.log(1900, isLeapYear(1900)); // false
console.log(2000, isLeapYear(2000)); // true


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. if converts the condition to boolean (truthy/falsy).
 *  2. switch uses strict equality (===).
 *  3. Forgetting break in switch causes fall-through.
 *  4. Prefer guard clauses over deep nesting.
 *  5. Use ternary only for simple expressions — not for
 *     long logic.
 *  6. Object/Map lookup is cleaner than huge switch blocks.
 *  7. Always use curly braces {} even for one-line ifs.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. switch vs if-else — when to use which?
 *   →  switch for one value compared against many fixed
 *      cases; if-else for ranges & complex conditions.
 *
 *  Q2. What happens if break is missing in switch?
 *   →  Execution "falls through" into the next case(s) until
 *      a break or the end of switch.
 *
 *  Q3. Does switch use == or ===?
 *   →  Strict equality (===).
 *
 *  Q4. Is `if ([])` true or false?
 *   →  true — an empty array is truthy.
 *
 *  Q5. Can default be placed anywhere in switch?
 *   →  Yes, but it only runs if no case matches; keep it last
 *      for readability.
 *
 *  Q6. What is a guard clause?
 *   →  An early return for invalid conditions that removes
 *      nesting and makes code readable.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
