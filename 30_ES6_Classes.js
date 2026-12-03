/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                                ES6 CLASSES                                ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A CLASS?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A class is a BLUEPRINT for creating objects (ES2015).
 *  • It is SYNTACTIC SUGAR over constructor functions and
 *    prototypes — same mechanism, cleaner syntax.
 *  • typeof SomeClass → "function"
 *
 *
 * CLASS ANATOMY
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   class User {
 *       static count = 0;          ← static field (on class)
 *       role = "member";           ← public instance field
 *       #password;                 ← private field (ES2022)
 *
 *       constructor(name) {        ← runs on `new`
 *           this.name = name;
 *       }
 *       greet() {}                 ← method (on prototype)
 *       get info() {}              ← getter
 *       set info(v) {}             ← setter
 *       static create() {}         ← static method
 *       #hash() {}                 ← private method
 *   }
 *
 *
 * CLASS vs CONSTRUCTOR FUNCTION
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────────────┬────────────────┬──────────────┐
 *  │ Feature                │ Constructor fn │ Class        │
 *  ├────────────────────────┼────────────────┼──────────────┤
 *  │ Hoisted & usable early │ ✔              │ ✘ (TDZ)      │
 *  │ Callable without new   │ ✔ (bug-prone)  │ ✘ TypeError  │
 *  │ Strict mode            │ optional       │ always       │
 *  │ Methods enumerable     │ ✔              │ ✘            │
 *  │ Private fields #       │ ✘              │ ✔            │
 *  │ Inheritance            │ manual         │ extends/super│
 *  └────────────────────────┴────────────────┴──────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Basic class
// ─────────────────────────────────────────────────────────────────────────────
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        return `Hi, I'm ${this.name}`;
    }
    birthday() {
        this.age++;
        return this;
    }
}
const ankit = new Person("Ankit Singh", 22);
console.log(ankit.greet(), ankit.birthday().age);         // Hi, I'm Ankit Singh 23
console.log(typeof Person);                             // function
console.log(Object.getPrototypeOf(ankit) === Person.prototype); // true
console.log(Object.keys(Person.prototype));             // [] (methods non-enumerable)

try {
    Person("X");                                        // ✘ without new
} catch (e) {
    console.log(e.message);                             // Class constructor Person cannot be invoked without 'new'
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Class fields (public & private) — ES2022
// ─────────────────────────────────────────────────────────────────────────────
class BankAccount {
    static bankName = "JS Bank";     // static field
    accountType = "savings";         // public field (on each instance)
    #balance = 0;                    // private field
    #pin;

    constructor(owner, pin) {
        this.owner = owner;
        this.#pin = pin;
    }
    deposit(amount) {
        this.#validate(amount);
        this.#balance += amount;
        return this;
    }
    withdraw(amount, pin) {
        if (pin !== this.#pin) throw new Error("Wrong PIN");
        this.#validate(amount);
        if (amount > this.#balance) throw new Error("Insufficient balance");
        this.#balance -= amount;
        return this;
    }
    #validate(amount) {              // private method
        if (amount <= 0) throw new Error("Amount must be positive");
    }
    get balance() {
        return this.#balance;
    }
    static isAccount(obj) {
        return #balance in obj;      // ergonomic brand check (ES2022)
    }
}
const acc = new BankAccount("Nandini", 1234);
acc.deposit(1000).withdraw(300, 1234);
console.log(acc.balance, acc.accountType, BankAccount.bankName); // 700 savings JS Bank
console.log(BankAccount.isAccount(acc), BankAccount.isAccount({})); // true false
try { acc.withdraw(100, 1111); } catch (e) { console.log(e.message); }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Getters & setters with validation
// ─────────────────────────────────────────────────────────────────────────────
class Temperature {
    #celsius = 0;
    get celsius() { return this.#celsius; }
    set celsius(v) {
        if (v < -273.15) throw new RangeError("Below absolute zero!");
        this.#celsius = v;
    }
    get fahrenheit() { return this.#celsius * 9 / 5 + 32; }
    set fahrenheit(f) { this.celsius = (f - 32) * 5 / 9; }
}
const t = new Temperature();
t.celsius = 25;
console.log(t.fahrenheit); // 77
t.fahrenheit = 212;
console.log(t.celsius);    // 100


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Static methods & properties
// ─────────────────────────────────────────────────────────────────────────────
class MathUtil {
    static PI = 3.14159;
    static circleArea(r) { return MathUtil.PI * r * r; }
    static #instances = 0;
    static {                         // static initialization block
        MathUtil.#instances = 0;
        MathUtil.ready = true;
    }
}
console.log(MathUtil.circleArea(2), MathUtil.ready);
// new MathUtil().circleArea → undefined (static lives on the class)

// Static factory method
class User {
    constructor(name, role) { this.name = name; this.role = role; }
    static admin(name) { return new User(name, "admin"); }
    static guest() { return new User("Guest", "guest"); }
}
console.log(User.admin("Ankit Singh"), User.guest());


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Inheritance — extends & super
// ─────────────────────────────────────────────────────────────────────────────
class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {
        return `${this.name} makes a sound`;
    }
    toString() {
        return `[Animal ${this.name}]`;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);                 // ⚠ must call super() BEFORE using `this`
        this.breed = breed;
    }
    speak() {                        // method overriding
        return `${super.speak()} → Woof! 🐶`; // call parent method
    }
}

class Puppy extends Dog {
    speak() {
        return `${super.speak()} (tiny voice)`;
    }
}

const d = new Dog("Tommy", "Lab");
const p = new Puppy("Bruno", "Pug");
console.log(d.speak());
console.log(p.speak());
console.log(p instanceof Puppy, p instanceof Dog, p instanceof Animal); // true true true
console.log(`${p}`);                                    // [Animal Bruno]
console.log(Object.getPrototypeOf(Dog) === Animal);     // true (static inheritance)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Polymorphism with classes
// ─────────────────────────────────────────────────────────────────────────────
class Payment {
    constructor(amount) { this.amount = amount; }
    process() { throw new Error("process() must be implemented"); } // "abstract"
}
class UPI extends Payment {
    process() { return `Paid ₹${this.amount} via UPI`; }
}
class Card extends Payment {
    process() { return `Paid ₹${this.amount} via Card (+2% fee = ₹${this.amount * 1.02})`; }
}
[new UPI(500), new Card(1000)].forEach((pay) => console.log(pay.process()));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Abstract class pattern with new.target
// ─────────────────────────────────────────────────────────────────────────────
class Shape {
    constructor() {
        if (new.target === Shape) throw new TypeError("Cannot instantiate abstract class Shape");
    }
}
class Square extends Shape {
    constructor(s) { super(); this.s = s; }
    area() { return this.s ** 2; }
}
try { new Shape(); } catch (e) { console.log(e.message); }
console.log(new Square(4).area()); // 16


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Extending built-in classes
// ─────────────────────────────────────────────────────────────────────────────
class Stack extends Array {
    peek() { return this[this.length - 1]; }
    isEmpty() { return this.length === 0; }
}
const s = new Stack();
s.push(1, 2, 3);
console.log(s.peek(), s.isEmpty(), s.length, Array.isArray(s)); // 3 false 3 true

class ValidationError extends Error {
    constructor(field, message) {
        super(message);
        this.name = "ValidationError";
        this.field = field;
    }
}
try { throw new ValidationError("email", "Email is invalid"); }
catch (e) { console.log(e.name, e.field, e.message, e instanceof Error); }


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Class expressions & methods as callbacks
// ─────────────────────────────────────────────────────────────────────────────
const Greeter = class {
    constructor(msg) { this.msg = msg; }
    sayLater = () => this.msg;        // arrow field keeps `this`
};
const g = new Greeter("Hello");
const fn = g.sayLater;
console.log(fn());                    // Hello (arrow field is bound)

// Fields vs methods:
//   arrow field → created per instance (more memory) but bound this
//   method      → shared on prototype, but loses this when detached


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Real-world — Todo list class
// ─────────────────────────────────────────────────────────────────────────────
class TodoList {
    #todos = [];
    #nextId = 1;
    add(title) {
        this.#todos.push({ id: this.#nextId++, title, done: false });
        return this;
    }
    toggle(id) {
        const todo = this.#todos.find((t) => t.id === id);
        if (todo) todo.done = !todo.done;
        return this;
    }
    remove(id) {
        this.#todos = this.#todos.filter((t) => t.id !== id);
        return this;
    }
    get pending() { return this.#todos.filter((t) => !t.done).map((t) => t.title); }
    get all() { return structuredClone(this.#todos); }
}
const todos = new TodoList().add("Learn classes").add("Practice").add("Interview prep").toggle(1).remove(2);
console.log(todos.all, todos.pending);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Classes are functions; methods live on the prototype.
 *  2. Classes are NOT hoisted usable (TDZ) & always strict.
 *  3. Must call super() before `this` in a child constructor.
 *  4. If a child has no constructor, one is auto-created:
 *     constructor(...args) { super(...args) }
 *  5. #private fields are truly private (SyntaxError outside).
 *  6. static members belong to the class, not instances.
 *  7. Arrow-function class fields keep `this` but are created
 *     per instance.
 *  8. JS has no `abstract`/`interface` keywords — simulate
 *     with new.target or throwing in base methods.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Are ES6 classes real classes?
 *   →  No — syntactic sugar over prototype-based inheritance.
 *
 *  Q2. What does super() do?
 *   →  Calls the parent constructor and initialises `this`.
 *      super.method() calls a parent method.
 *
 *  Q3. Why must super() be called before `this`?
 *   →  In derived classes, the parent constructor creates the
 *      object; `this` doesn't exist until super() runs.
 *
 *  Q4. How do you create private properties?
 *   →  # prefix (ES2022), closures, WeakMap, or Symbol (soft).
 *
 *  Q5. Static vs instance methods?
 *   →  Static: called on class (Util.fn()), no instance data.
 *      Instance: called on objects, access `this`.
 *
 *  Q6. Class vs constructor function differences?
 *   →  See table above (TDZ, strict, new required, #private,
 *      non-enumerable methods, extends/super).
 *
 *  Q7. How to call a parent method from an overridden method?
 *   →  super.methodName().
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
