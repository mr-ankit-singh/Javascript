/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                    DESTRUCTURING, SPREAD & REST (ES6)                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * DESTRUCTURING
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Unpack values from arrays or properties from objects
 *    into separate variables in ONE line.
 *
 *     ARRAY  → by POSITION     const [a, b] = [1, 2];
 *     OBJECT → by KEY NAME     const { name, age } = user;
 *
 *
 * SPREAD  vs  REST   (same syntax "...", opposite job)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *    SPREAD  → EXPANDS an iterable into individual items
 *              (used on the RIGHT side / in calls / literals)
 *
 *                [...arr]   {...obj}   fn(...args)
 *
 *                 [1,2,3]  ──►  1, 2, 3
 *
 *    REST    → COLLECTS many items into one array/object
 *              (used on the LEFT side / in parameters)
 *
 *                const [first, ...rest] = arr
 *                function f(...args) {}
 *
 *                 1, 2, 3  ──►  [1,2,3]
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Array destructuring
// ─────────────────────────────────────────────────────────────────────────────
const colors = ["red", "green", "blue", "yellow"];

const [first, second] = colors;
console.log(first, second);                 // red green

const [, , third] = colors;                 // skip items
console.log(third);                         // blue

const [primary, ...others] = colors;        // rest
console.log(primary, others);               // red [ 'green','blue','yellow' ]

const [x = 10, y = 20] = [5];               // default values
console.log(x, y);                          // 5 20

let a = 1, b = 2;
[a, b] = [b, a];                            // swap
console.log(a, b);                          // 2 1

const [[n1, n2], [n3]] = [[1, 2], [3]];     // nested
console.log(n1, n2, n3);                    // 1 2 3

const [c1, c2] = "Hi";                      // works on any iterable
console.log(c1, c2);                        // H i


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Object destructuring
// ─────────────────────────────────────────────────────────────────────────────
const user = {
    id: 7,
    name: "Ankit Singh",
    age: 22,
    address: { city: "Delhi", pin: 110001 },
};

const { name, age } = user;
console.log(name, age);                      // Ankit Singh 22

const { name: fullName } = user;             // rename
console.log(fullName);                       // Ankit Singh

const { country = "India" } = user;          // default
console.log(country);                        // India

const { role: userRole = "member" } = user;  // rename + default
console.log(userRole);                       // member

const { address: { city, pin } } = user;     // nested
console.log(city, pin);                      // Delhi 110001

const { id, ...restProps } = user;           // rest in objects
console.log(id, restProps);                  // 7 { name, age, address }

const key = "age";
const { [key]: dynamicValue } = user;        // computed key
console.log(dynamicValue);                   // 22

let title;
({ title = "Untitled" } = {});               // assign to existing var → wrap in ()
console.log(title);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Destructuring in function parameters
// ─────────────────────────────────────────────────────────────────────────────
function printUser({ name, age = 18, address: { city } = {} }) {
    console.log(`${name} (${age}) from ${city ?? "unknown"}`);
}
printUser(user);                         // Ankit Singh (22) from Delhi
printUser({ name: "Nandini" });             // Nandini (18) from unknown

// Options object pattern (named parameters)
function createButton({ text = "Click", color = "blue", size = "md" } = {}) {
    return `<button class="${color} ${size}">${text}</button>`;
}
console.log(createButton({ text: "Save", color: "green" }));
console.log(createButton());             // works due to = {}

// Destructuring in loops
const people = [{ n: "A", s: 90 }, { n: "B", s: 75 }];
for (const { n, s } of people) console.log(n, s);

Object.entries({ x: 1, y: 2 }).forEach(([k, v]) => console.log(k, v));

// Returning multiple values
const getCoords = () => ({ lat: 28.6, lng: 77.2 });
const { lat, lng } = getCoords();
console.log(lat, lng);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Spread with arrays
// ─────────────────────────────────────────────────────────────────────────────
const arr1 = [1, 2], arr2 = [3, 4];
console.log([...arr1, ...arr2]);        // merge  [1,2,3,4]
console.log([0, ...arr1, 2.5, ...arr2]); // insert anywhere
const copy = [...arr1];                 // shallow copy
copy.push(99);
console.log(arr1, copy);                // [1,2] [1,2,99]
console.log(Math.max(...[4, 8, 1]));    // spread as arguments → 8
console.log([..."hello"]);              // string → array of chars
console.log([...new Set([1, 1, 2])]);   // Set → array (unique)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Spread with objects (ES2018)
// ─────────────────────────────────────────────────────────────────────────────
const base = { a: 1, b: 2 };
const extended = { ...base, c: 3 };         // add
const overridden = { ...base, b: 20 };      // override (later wins)
console.log(extended, overridden);

// Immutable update (React/Redux style)
const state = { user: { name: "Ankit Singh", age: 22 }, loggedIn: false };
const newState = {
    ...state,
    loggedIn: true,
    user: { ...state.user, age: 23 },
};
console.log(state.user.age, newState.user.age); // 22 23

// Conditional properties
const isAdmin = true;
const account = { name: "X", ...(isAdmin && { role: "admin" }) };
console.log(account); // { name: 'X', role: 'admin' }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Rest parameters
// ─────────────────────────────────────────────────────────────────────────────
function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

function logMessage(level, ...messages) {
    console.log(`[${level.toUpperCase()}]`, messages.join(" "));
}
logMessage("info", "Server", "started", "on", "3000");

// function wrong(...rest, last) {}  ✘ SyntaxError: rest must be last


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Array destructuring is by position; object by name.
 *  2. Defaults apply only when the value is undefined.
 *  3. Rest element must be the LAST in destructuring/params.
 *  4. Spread makes a SHALLOW copy.
 *  5. In object spread, later properties override earlier.
 *  6. Destructuring null/undefined throws TypeError → give a
 *     default ( = {} ) in function params.
 *  7. Spread works on any iterable (array, string, Set, Map);
 *     object spread copies own enumerable properties.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Difference between spread and rest?
 *   →  Spread expands an iterable into elements; rest gathers
 *      multiple elements into one array/object.
 *
 *  Q2. How to swap two variables without a temp?
 *   →  [a, b] = [b, a];
 *
 *  Q3. How to rename while destructuring?
 *   →  const { name: userName } = obj;
 *
 *  Q4. Output:  const { a = 5 } = { a: null };
 *   →  a is null. Defaults only trigger on undefined.
 *
 *  Q5. Is spread a deep copy?
 *   →  No, it is shallow. Nested objects remain shared.
 *
 *  Q6. How to remove a property immutably?
 *   →  const { password, ...safeUser } = user;
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
