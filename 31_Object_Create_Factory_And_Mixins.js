/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                 OBJECT.CREATE, FACTORY FUNCTIONS & MIXINS                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * 1. Object.create(proto, [descriptors])
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Creates a NEW object whose [[Prototype]] is `proto`.
 *  • Pure prototypal inheritance — no constructor, no `new`.
 *
 *        const child = Object.create(parent);
 *        child ──[[Prototype]]──► parent
 *
 *
 * 2. FACTORY FUNCTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A plain function that RETURNS a new object.
 *  • No `new`, no `this` confusion, easy private data
 *    via closures.
 *
 *
 * 3. MIXINS & COMPOSITION
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Mixin = an object of reusable methods that is COPIED into
 *    other objects/classes (Object.assign).
 *  • Composition = build objects by combining small behaviours
 *    ("HAS-A") instead of deep inheritance ("IS-A").
 *
 *    INHERITANCE (IS-A)          COMPOSITION (HAS-A)
 *    ──────────────────          ───────────────────
 *        Animal                  duck = { ...canWalk,
 *        /    \                           ...canSwim,
 *     Bird    Fish                        ...canFly }
 *      |        |
 *    Duck?? (can fly AND swim → problem!)
 *
 *   "Favour composition over inheritance" — Gang of Four
 *
 *
 * COMPARISON
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────┬────────────┬─────────────┬─────────────┐
 *  │                │ Class      │ Factory     │ Object.create│
 *  ├────────────────┼────────────┼─────────────┼─────────────┤
 *  │ uses new       │ ✔          │ ✘           │ ✘           │
 *  │ `this` issues  │ possible   │ none        │ possible    │
 *  │ privacy        │ #fields    │ closures    │ ✘           │
 *  │ shared methods │ prototype  │ copied*     │ prototype   │
 *  │ instanceof     │ ✔          │ ✘           │ isPrototypeOf│
 *  └────────────────┴────────────┴─────────────┴─────────────┘
 *   * unless you combine factory + Object.create
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Object.create basics
// ─────────────────────────────────────────────────────────────────────────────
const personProto = {
    greet() { return `Hello, I'm ${this.name}`; },
    introduce() { return `${this.greet()} and I'm ${this.age}`; },
};
const ankit = Object.create(personProto);
ankit.name = "Ankit Singh";
ankit.age = 22;
console.log(ankit.introduce());
console.log(Object.getPrototypeOf(ankit) === personProto); // true
console.log(Object.keys(ankit));                           // own only: [ 'name', 'age' ]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Object.create with property descriptors
// ─────────────────────────────────────────────────────────────────────────────
const nandini = Object.create(personProto, {
    name: { value: "Nandini", writable: false, enumerable: true },
    age: { value: 25, writable: true, enumerable: true },
    id: { value: 101 },                     // non-enumerable, read-only
});
nandini.name = "Changed";                       // ignored (writable: false)
console.log(nandini.introduce(), nandini.id, Object.keys(nandini));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Inheritance chain with Object.create
// ─────────────────────────────────────────────────────────────────────────────
const vehicle = {
    init(wheels) { this.wheels = wheels; return this; },
    describe() { return `${this.type ?? "Vehicle"} with ${this.wheels} wheels`; },
};
const car = Object.create(vehicle);
car.type = "Car";
car.honk = function () { return "Beep!"; };

const tesla = Object.create(car).init(4);
tesla.type = "Tesla";
console.log(tesla.describe(), tesla.honk()); // Tesla with 4 wheels Beep!

// Polyfill idea for Object.create
function createObject(proto) {
    function F() {}
    F.prototype = proto;
    return new F();
}
console.log(createObject(personProto).greet === personProto.greet); // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Factory function
// ─────────────────────────────────────────────────────────────────────────────
function createUser(name, role = "user") {
    let loginCount = 0;                          // private via closure
    return {
        name,
        role,
        login() {
            loginCount++;
            return `${name} logged in (${loginCount}x)`;
        },
        get logins() { return loginCount; },
    };
}
const u1 = createUser("Dev");
const u2 = createUser("Shivani", "admin");
u1.login(); u1.login();
console.log(u1.login(), u2.login(), u1.logins);
console.log(u1.loginCount);                      // undefined → private

// Detaching methods is safe (no `this` used)
const loginFn = u2.login;
console.log(loginFn());                          // still works


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Factory + shared prototype (memory efficient)
// ─────────────────────────────────────────────────────────────────────────────
const productMethods = {
    total() { return this.price * this.qty; },
    label() { return `${this.title} x${this.qty} = ₹${this.total()}`; },
};
function createProduct(title, price, qty = 1) {
    return Object.assign(Object.create(productMethods), { title, price, qty });
}
const p1 = createProduct("Pen", 10, 5);
const p2 = createProduct("Book", 250);
console.log(p1.label(), "|", p2.label());
console.log(p1.total === p2.total);            // true → shared


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Composition over inheritance
// ─────────────────────────────────────────────────────────────────────────────
const canWalk = (state) => ({ walk: () => `${state.name} is walking 🚶` });
const canSwim = (state) => ({ swim: () => `${state.name} is swimming 🏊` });
const canFly = (state) => ({ fly: () => `${state.name} is flying 🕊️` });

function createDuck(name) {
    const state = { name };
    return Object.assign(state, canWalk(state), canSwim(state), canFly(state));
}
function createFish(name) {
    const state = { name };
    return { ...state, ...canSwim(state) };
}
const duck = createDuck("Donald");
const fish = createFish("Nemo");
console.log(duck.walk(), duck.swim(), duck.fly());
console.log(fish.swim(), typeof fish.fly);        // undefined → fish can't fly


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Mixins with classes
// ─────────────────────────────────────────────────────────────────────────────
const Serializable = {
    serialize() { return JSON.stringify(this); }, // (naming it toJSON would recurse forever!)
};
const Eventful = {
    on(event, cb) {
        (this._events ||= {})[event] ||= [];
        this._events[event].push(cb);
    },
    emit(event, ...args) {
        (this._events?.[event] || []).forEach((cb) => cb(...args));
    },
};
class Player {
    constructor(name) { this.name = name; this.score = 0; }
}
Object.assign(Player.prototype, Serializable, Eventful);

const player = new Player("Ankit Singh");
player.on("score", (pts) => console.log(`${player.name} scored ${pts}!`));
player.emit("score", 10);
console.log(player.serialize());

// Mixin as class factory (subclass mixins)
const Timestamped = (Base) => class extends Base {
    createdAt = new Date().toISOString().slice(0, 10);
};
const Identified = (Base) => class extends Base {
    id = Math.random().toString(36).slice(2, 8);
};
class Post { constructor(title) { this.title = title; } }
class SmartPost extends Identified(Timestamped(Post)) {}
console.log(new SmartPost("Mixins rock"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Object.assign pitfalls (shallow & getters)
// ─────────────────────────────────────────────────────────────────────────────
const source = { nested: { a: 1 }, get computed() { return "value"; } };
const target = Object.assign({}, source);
target.nested.a = 99;
console.log(source.nested.a);                         // 99 (shallow)
console.log(Object.getOwnPropertyDescriptor(target, "computed").get); // undefined → getter became value

// Preserve getters/setters:
const proper = Object.defineProperties({}, Object.getOwnPropertyDescriptors(source));
console.log(typeof Object.getOwnPropertyDescriptor(proper, "computed").get); // function


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Object.create(proto) sets the prototype directly.
 *  2. Object.create(null) → object without any prototype.
 *  3. Factory functions avoid `new` and `this` pitfalls and
 *     give real privacy with closures.
 *  4. Factories copy methods per object unless you use a
 *     shared prototype (Object.create).
 *  5. Mixins add reusable behaviour; Object.assign is shallow
 *     and flattens getters.
 *  6. Prefer composition (HAS-A) over deep inheritance (IS-A).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What does Object.create do?
 *   →  Creates an object with the given prototype (and
 *      optional property descriptors).
 *
 *  Q2. Factory function vs constructor/class?
 *   →  Factories return objects without new/this, support
 *      closures for privacy; classes share methods via
 *      prototype and support instanceof.
 *
 *  Q3. What is a mixin?
 *   →  A collection of methods copied into a class/object to
 *      share behaviour without inheritance.
 *
 *  Q4. Composition vs inheritance?
 *   →  Inheritance: IS-A hierarchy, tight coupling.
 *      Composition: HAS-A, combine small behaviours, flexible.
 *
 *  Q5. new Object() vs Object.create(Object.prototype) vs {}?
 *   →  All three create an empty object with Object.prototype.
 *
 *  Q6. Write a polyfill for Object.create.
 *   →  function F(){}; F.prototype = proto; return new F();
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
