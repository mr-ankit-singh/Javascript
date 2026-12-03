/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                    PROTOTYPES & PROTOTYPAL INHERITANCE                    ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A PROTOTYPE?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Every JS object has a hidden internal link [[Prototype]]
 *    pointing to ANOTHER object (or null).
 *  • When a property is not found on the object, JS looks it
 *    up on the prototype, then the prototype's prototype...
 *    → this is the PROTOTYPE CHAIN.
 *  • That's how arrays get .map(), strings get .toUpperCase().
 *
 *
 * __proto__  vs  prototype  vs  Object.getPrototypeOf
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────────┬───────────────────────────────┐
 *  │ prototype                │ Property of FUNCTIONS only.   │
 *  │                          │ Becomes the [[Prototype]] of  │
 *  │                          │ objects created with `new`.   │
 *  ├──────────────────────────┼───────────────────────────────┤
 *  │ __proto__                │ Accessor on every OBJECT that │
 *  │                          │ exposes its [[Prototype]].    │
 *  │                          │ (legacy — avoid in code)      │
 *  ├──────────────────────────┼───────────────────────────────┤
 *  │ Object.getPrototypeOf(o) │ ✔ Modern way to read it       │
 *  │ Object.setPrototypeOf    │ ✔ Modern way to set (slow)    │
 *  └──────────────────────────┴───────────────────────────────┘
 *
 *
 * THE PROTOTYPE CHAIN
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *     function Person(name) { this.name = name }
 *     const ankit = new Person("Ankit Singh")
 *
 *      ankit                       Person.prototype        Object.prototype
 *   ┌───────────────────┐       ┌──────────────────┐    ┌──────────────────┐
 *   │ name:"Ankit Singh"│       │ greet: ƒ         │    │ toString: ƒ      │
 *   │ __proto__ ────────┼─────► │ constructor:Person│   │ hasOwnProperty: ƒ│
 *   └───────────────────┘       │ __proto__ ───────┼──► │ __proto__: null  │
 *                               └──────────────────┘    └──────────────────┘
 *
 *   ankit.greet()     → not on ankit → found on Person.prototype ✔
 *   ankit.toString()  → not on ankit → not on Person.prototype →
 *                      found on Object.prototype ✔
 *   ankit.fly()       → reaches null → undefined → TypeError
 *
 *
 *   Built-in chains:
 *     [1,2]   → Array.prototype    → Object.prototype → null
 *     "hi"    → String.prototype   → Object.prototype → null
 *     fn      → Function.prototype → Object.prototype → null
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Exploring prototypes
// ─────────────────────────────────────────────────────────────────────────────
const arr = [1, 2, 3];
console.log(Object.getPrototypeOf(arr) === Array.prototype);   // true
console.log(arr.__proto__ === Array.prototype);                // true
console.log(arr.__proto__.__proto__ === Object.prototype);     // true
console.log(Object.prototype.__proto__);                       // null (end)

console.log(arr.hasOwnProperty("map"));   // false — map is inherited
console.log("map" in arr);                // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Prototype chain lookup & shadowing
// ─────────────────────────────────────────────────────────────────────────────
function Person(name) {
    this.name = name;
}
Person.prototype.greet = function () { return `Hi, I'm ${this.name}`; };
Person.prototype.species = "Human";

const ankit = new Person("Ankit Singh");
console.log(ankit.greet());     // found on prototype
console.log(ankit.species);     // Human (from prototype)

ankit.species = "Super Human";  // creates OWN property → shadows prototype
console.log(ankit.species);     // Super Human
console.log(new Person("X").species); // Human (prototype unchanged)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Prototype is shared & live
// ─────────────────────────────────────────────────────────────────────────────
const nandini = new Person("Nandini");
Person.prototype.walk = function () { return `${this.name} walks`; }; // added later
console.log(nandini.walk());      // works — prototype link is live


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Object-to-object inheritance
// ─────────────────────────────────────────────────────────────────────────────
const animal = {
    eats: true,
    describe() { return `${this.name} eats: ${this.eats}`; },
};
const rabbit = Object.create(animal);   // rabbit.__proto__ = animal
rabbit.name = "Bunny";
rabbit.jumps = true;
console.log(rabbit.describe());         // Bunny eats: true
console.log(Object.getPrototypeOf(rabbit) === animal); // true

const longEar = Object.create(rabbit, { earLength: { value: 10, enumerable: true } });
longEar.name = "Long Ear";
console.log(longEar.jumps, longEar.eats, longEar.earLength); // chain: longEar → rabbit → animal


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Constructor inheritance (pre-ES6 way) ★
// ─────────────────────────────────────────────────────────────────────────────
function Animal(name) {
    this.name = name;
}
Animal.prototype.eat = function () { return `${this.name} is eating`; };

function Dog(name, breed) {
    Animal.call(this, name);           // ① inherit properties
    this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);   // ② inherit methods
Dog.prototype.constructor = Dog;                   // ③ fix constructor
Dog.prototype.bark = function () { return `${this.name} barks!`; };

const tommy = new Dog("Tommy", "Labrador");
console.log(tommy.eat(), "|", tommy.bark());
console.log(tommy instanceof Dog, tommy instanceof Animal); // true true
console.log(tommy.constructor.name);                         // Dog

/*
 *   tommy ──► Dog.prototype ──► Animal.prototype ──► Object.prototype ──► null
 *             { bark }           { eat }
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Method overriding & calling parent method
// ─────────────────────────────────────────────────────────────────────────────
Dog.prototype.eat = function () {
    const parent = Animal.prototype.eat.call(this);
    return `${parent} (dog food 🦴)`;
};
console.log(tommy.eat());


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Extending built-in prototypes (with care)
// ─────────────────────────────────────────────────────────────────────────────
/*  Adding to built-in prototypes = "monkey patching".
 *  ✘ Avoid in real projects (conflicts with future JS / libs).
 *  ✔ OK for learning and polyfills. */
if (!Array.prototype.last) {
    Object.defineProperty(Array.prototype, "last", {
        value: function () { return this[this.length - 1]; },
        enumerable: false,               // don't show in for...in
    });
}
console.log([10, 20, 30].last()); // 30

String.prototype.capitalize = function () {
    return this.charAt(0).toUpperCase() + this.slice(1);
};
console.log("javascript".capitalize()); // Javascript
delete String.prototype.capitalize;      // clean up


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Object with NO prototype
// ─────────────────────────────────────────────────────────────────────────────
const dict = Object.create(null);       // pure dictionary
dict.key = "value";
console.log(Object.getPrototypeOf(dict)); // null
console.log("toString" in dict);          // false — no inherited props
// Useful for safe key-value maps (no "__proto__" / "constructor" clashes)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: instanceof & isPrototypeOf
// ─────────────────────────────────────────────────────────────────────────────
console.log(Animal.prototype.isPrototypeOf(tommy));  // true
console.log(animal.isPrototypeOf(longEar));          // true

// How instanceof works internally
function myInstanceOf(obj, Ctor) {
    let proto = Object.getPrototypeOf(obj);
    while (proto) {
        if (proto === Ctor.prototype) return true;
        proto = Object.getPrototypeOf(proto);
    }
    return false;
}
console.log(myInstanceOf(tommy, Animal), myInstanceOf([], Object), myInstanceOf({}, Array));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Own vs inherited properties in loops
// ─────────────────────────────────────────────────────────────────────────────
for (const key in tommy) {
    console.log(key, Object.hasOwn(tommy, key) ? "(own)" : "(inherited)");
}
console.log(Object.keys(tommy)); // only own enumerable: [ 'name', 'breed' ]


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Every object has [[Prototype]]; only functions have
 *     a .prototype property.
 *  2. obj.__proto__ === Constructor.prototype.
 *  3. Property lookup walks the chain until null.
 *  4. Writing a property creates an OWN property (shadowing);
 *     it never modifies the prototype.
 *  5. Prototypes are shared & live — changes affect all
 *     instances.
 *  6. Use Object.getPrototypeOf / Object.create instead of
 *     __proto__.
 *  7. Don't modify built-in prototypes in production code.
 *  8. Object.create(null) → object without any prototype.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is a prototype?
 *   →  An object from which another object inherits
 *      properties and methods.
 *
 *  Q2. What is the prototype chain?
 *   →  The series of [[Prototype]] links JS follows to find a
 *      property, ending at Object.prototype → null.
 *
 *  Q3. Difference between __proto__ and prototype?
 *   →  prototype exists on constructor functions and becomes
 *      the __proto__ of created instances. __proto__ exists on
 *      all objects and points to their prototype.
 *
 *  Q4. How to implement inheritance without classes?
 *   →  Parent.call(this) in child + Child.prototype =
 *      Object.create(Parent.prototype) + fix constructor.
 *
 *  Q5. What does Object.create(null) do?
 *   →  Creates an object with no prototype — a clean map.
 *
 *  Q6. How does instanceof work?
 *   →  Checks whether Ctor.prototype exists anywhere in the
 *      object's prototype chain.
 *
 *  Q7. Why is modifying Object.prototype bad?
 *   →  Affects every object, can break libraries/for...in
 *      loops and future language features.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
