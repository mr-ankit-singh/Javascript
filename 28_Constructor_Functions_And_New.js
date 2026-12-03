/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                CONSTRUCTOR FUNCTIONS & THE "new" OPERATOR                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A CONSTRUCTOR FUNCTION?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A normal function used as a BLUEPRINT to create many
 *    similar objects.
 *  • Called with the `new` keyword.
 *  • Convention: name starts with a CAPITAL letter (Person).
 *  • The pre-ES6 way of doing classes.
 *
 *
 * WHAT DOES "new" DO?  (4 steps — very important!)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *     const p = new Person("Ankit Singh");
 *
 *     ① Creates a brand-new empty object         {}
 *     ② Links it to Person.prototype    {}.__proto__ = Person.prototype
 *     ③ Calls Person with `this` = that object   this.name = "Ankit Singh"
 *     ④ Returns the object automatically
 *        (unless the function returns another OBJECT)
 *
 *
 * WHERE TO PUT METHODS?
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   Inside constructor             On prototype  ✔
 *   ───────────────────            ─────────────────────
 *   p1 { name, greet ƒ }           p1 { name } ─┐
 *   p2 { name, greet ƒ }           p2 { name } ─┼──► Person.prototype
 *   p3 { name, greet ƒ }           p3 { name } ─┘      { greet ƒ }
 *   ✘ new copy for each object      ✔ ONE shared copy (memory efficient)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Why constructors? (repetition problem)
// ─────────────────────────────────────────────────────────────────────────────
const user1 = { name: "Ankit Singh", age: 22, greet() { return "Hi " + this.name; } };
const user2 = { name: "Nandini", age: 25, greet() { return "Hi " + this.name; } };
// Imagine 100 users → lots of duplicate code ✘


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Basic constructor function
// ─────────────────────────────────────────────────────────────────────────────
function Person(name, age) {
    this.name = name;
    this.age = age;
}
Person.prototype.greet = function () {      // shared method ✔
    return `Hi, I'm ${this.name} (${this.age})`;
};

const p1 = new Person("Ankit Singh", 22);
const p2 = new Person("Nandini", 25);
console.log(p1.greet(), "|", p2.greet());
console.log(p1.greet === p2.greet);         // true → shared on prototype
console.log(p1 instanceof Person);          // true
console.log(p1.constructor === Person);     // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Methods inside constructor (not recommended)
// ─────────────────────────────────────────────────────────────────────────────
function Car(brand) {
    this.brand = brand;
    this.drive = function () { return `${this.brand} is driving`; };
}
const c1 = new Car("Tata"), c2 = new Car("Mahindra");
console.log(c1.drive === c2.drive); // false → each object has own copy ✘


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Forgetting `new`  ⚠
// ─────────────────────────────────────────────────────────────────────────────
function Laptop(model) {
    this.model = model;
}
const oops = Laptop("Dell");          // `this` = globalThis (sloppy mode)
console.log(oops);                    // undefined
console.log(globalThis.model);        // Dell → leaked to global!
delete globalThis.model;

// Safe-guard: new.target (ES6)
function SafeLaptop(model) {
    if (!new.target) return new SafeLaptop(model);
    this.model = model;
}
console.log(SafeLaptop("HP"));        // SafeLaptop { model: 'HP' }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Return value rules of constructors
// ─────────────────────────────────────────────────────────────────────────────
function ReturnsPrimitive() {
    this.a = 1;
    return 42;                // primitive → IGNORED
}
function ReturnsObject() {
    this.a = 1;
    return { b: 2 };          // object → REPLACES `this`
}
console.log(new ReturnsPrimitive()); // { a: 1 }
console.log(new ReturnsObject());    // { b: 2 }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Implement `new` yourself ★ (interview)
// ─────────────────────────────────────────────────────────────────────────────
function myNew(Constructor, ...args) {
    const obj = Object.create(Constructor.prototype);   // steps ① + ②
    const result = Constructor.apply(obj, args);        // step ③
    return result !== null && (typeof result === "object" || typeof result === "function")
        ? result
        : obj;                                          // step ④
}
const p3 = myNew(Person, "Dev", 30);
console.log(p3.greet(), p3 instanceof Person); // Hi, I'm Dev (30) true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Static members on constructor
// ─────────────────────────────────────────────────────────────────────────────
function Counter() {
    Counter.total++;          // shared across all instances
    this.id = Counter.total;
}
Counter.total = 0;            // "static" property
Counter.reset = function () { Counter.total = 0; };
new Counter(); new Counter();
const last = new Counter();
console.log(last.id, Counter.total); // 3 3


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Private data with closures in constructors
// ─────────────────────────────────────────────────────────────────────────────
function Wallet(owner) {
    let balance = 0;                         // private
    this.owner = owner;
    this.add = (amt) => (balance += amt);
    this.getBalance = () => balance;
}
const w = new Wallet("Ankit Singh");
w.add(500);
console.log(w.getBalance(), w.balance);     // 500 undefined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Built-in constructors
// ─────────────────────────────────────────────────────────────────────────────
console.log(new Date(0).getFullYear());     // 1970
console.log(new Array(3).length);           // 3
console.log(new Map().size);                // 0
console.log(typeof new Number(5), typeof Number("5")); // object number
/*  Prefer literals: {}, [], "", 0, /re/ instead of new Object(),
 *  new Array(), new String() ... (wrappers create objects!) */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Constructor = normal function called with `new`.
 *  2. `new` → create obj, link prototype, bind this, return.
 *  3. Put methods on Constructor.prototype (shared memory).
 *  4. Returning an object from a constructor overrides `this`;
 *     returning a primitive is ignored.
 *  5. Arrow functions CANNOT be constructors (no prototype,
 *     no own this).
 *  6. Use new.target to detect missing `new`.
 *  7. ES6 classes (file 30) do all this with cleaner syntax.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What happens when you call a function with `new`?
 *   →  New object is created, linked to prototype, the
 *      function runs with this = object, object is returned.
 *
 *  Q2. Why add methods to the prototype?
 *   →  One shared copy for all instances → saves memory.
 *
 *  Q3. What if you forget `new`?
 *   →  `this` becomes global (sloppy) or undefined (strict);
 *      properties leak or a TypeError occurs; returns undefined.
 *
 *  Q4. Can an arrow function be used as a constructor?
 *   →  No — TypeError: is not a constructor.
 *
 *  Q5. Implement the `new` operator.
 *   →  See myNew() in Example 6.
 *
 *  Q6. What is new.target?
 *   →  Refers to the constructor called with new; undefined
 *      when called normally.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
