/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                     OBJECT ORIENTED PROGRAMMING (OOP)                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS OOP?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A programming paradigm that organises code around
 *    OBJECTS — bundles of DATA (properties) + BEHAVIOUR
 *    (methods).
 *  • Models real-world entities: User, Car, BankAccount...
 *
 *  KEY TERMS
 *    Class     → blueprint / template      (Car design)
 *    Object    → instance of a class       (your red Tata car)
 *    Property  → data of the object        (color, speed)
 *    Method    → function of the object    (drive(), brake())
 *
 *
 * HOW OOP WORKS IN JAVASCRIPT
 * ─────────────────────────────────────────────────────────────────────────────
 *  • JS is PROTOTYPE-based, not class-based like Java/C++.
 *  • Objects inherit directly from other objects via a hidden
 *    link called [[Prototype]].
 *  • ES6 `class` is SYNTACTIC SUGAR over prototypes.
 *
 *     Classical OOP (Java)        Prototypal OOP (JS)
 *     ────────────────────        ───────────────────
 *     Class ──copy──► Object      Object ──link──► Prototype
 *     (methods copied)            (methods shared via link)
 *
 *
 * THE 4 PILLARS OF OOP
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   1. ENCAPSULATION
 *      Bundle data + methods together & hide internal details.
 *      → private fields (#), closures
 *
 *   2. ABSTRACTION
 *      Show only essential features, hide complexity.
 *      → car.start() hides engine internals
 *
 *   3. INHERITANCE
 *      A child class reuses properties/methods of a parent.
 *      → class Dog extends Animal
 *
 *   4. POLYMORPHISM
 *      "Many forms" — same method name, different behaviour.
 *      → method overriding (shape.area())
 *
 *
 * WAYS TO DO OOP IN JS  (next files)
 * ─────────────────────────────────────────────────────────────────────────────
 *   27 → Constructor functions + new
 *   28 → Prototypes & prototypal inheritance
 *   29 → ES6 classes
 *   30 → Object.create, factory functions, mixins
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Procedural vs OOP
// ─────────────────────────────────────────────────────────────────────────────
// Procedural — data and functions are separate
let accName = "Ankit Singh", accBalance = 1000;
function depositProc(amount) { accBalance += amount; }
depositProc(500);
console.log("Procedural:", accName, accBalance);

// OOP — data and behaviour together
const account = {
    owner: "Ankit Singh",
    balance: 1000,
    deposit(amount) {
        this.balance += amount;
        return this.balance;
    },
};
console.log("OOP:", account.deposit(500));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: ENCAPSULATION
// ─────────────────────────────────────────────────────────────────────────────
class BankAccount {
    #balance = 0;                       // private — hidden from outside

    constructor(owner) {
        this.owner = owner;
    }
    deposit(amount) {
        if (amount <= 0) throw new Error("Invalid amount");
        this.#balance += amount;
        return this;
    }
    get balance() {                     // controlled read access
        return this.#balance;
    }
}
const acc = new BankAccount("Nandini");
acc.deposit(1000).deposit(250);
console.log(acc.balance);               // 1250
acc.balance = 999999;                   // getter only → assignment ignored
console.log(acc.balance);               // still 1250
// acc.#balance;            // ✘ SyntaxError: private field outside class


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: ABSTRACTION
// ─────────────────────────────────────────────────────────────────────────────
class CoffeeMachine {
    #boilWater() { return "boiling water"; }
    #grindBeans() { return "grinding beans"; }
    #brew() { return "brewing"; }

    makeCoffee() {                      // simple public interface
        return [this.#boilWater(), this.#grindBeans(), this.#brew(), "☕ ready!"].join(" → ");
    }
}
console.log(new CoffeeMachine().makeCoffee());


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: INHERITANCE
// ─────────────────────────────────────────────────────────────────────────────
class Animal {
    constructor(name) { this.name = name; }
    eat() { return `${this.name} is eating`; }
}
class Dog extends Animal {
    bark() { return `${this.name} says Woof!`; }
}
const tommy = new Dog("Tommy");
console.log(tommy.eat());   // inherited from Animal
console.log(tommy.bark());  // own method


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: POLYMORPHISM (method overriding)
// ─────────────────────────────────────────────────────────────────────────────
class Shape {
    area() { return 0; }
    describe() { return `${this.constructor.name} with area ${this.area().toFixed(2)}`; }
}
class Circle extends Shape {
    constructor(r) { super(); this.r = r; }
    area() { return Math.PI * this.r ** 2; }   // overrides
}
class Rectangle extends Shape {
    constructor(w, h) { super(); this.w = w; this.h = h; }
    area() { return this.w * this.h; }         // overrides
}
const shapes = [new Circle(2), new Rectangle(3, 4), new Shape()];
shapes.forEach((s) => console.log(s.describe())); // same call, different results


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Everything is linked to a prototype
// ─────────────────────────────────────────────────────────────────────────────
const arr = [1, 2];
console.log(Object.getPrototypeOf(arr) === Array.prototype);           // true
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true
console.log(typeof Dog);   // function → classes are functions under the hood


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. JS OOP is prototype-based; class is syntactic sugar.
 *  2. 4 pillars: Encapsulation, Abstraction, Inheritance,
 *     Polymorphism.
 *  3. Use #private fields or closures for encapsulation.
 *  4. Polymorphism in JS = method overriding (no overloading
 *     by signature — last definition wins).
 *  5. Prefer composition over deep inheritance chains.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Is JavaScript an object-oriented language?
 *   →  Yes — it's prototype-based OOP (and multi-paradigm).
 *
 *  Q2. Explain the four pillars of OOP.
 *   →  Encapsulation (bundle + hide), Abstraction (simple
 *      interface), Inheritance (reuse), Polymorphism (same
 *      interface, different behaviour).
 *
 *  Q3. Class-based vs prototype-based inheritance?
 *   →  Class-based copies from blueprints; prototype-based
 *      links objects to other objects and delegates lookups.
 *
 *  Q4. Does JS support method overloading?
 *   →  Not natively. Simulate with arguments length / types /
 *      default params.
 *
 *  Q5. Encapsulation vs abstraction?
 *   →  Encapsulation hides DATA (how state is stored);
 *      abstraction hides COMPLEXITY (how work is done).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
