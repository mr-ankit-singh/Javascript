/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                            THE "this" KEYWORD                             ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS "this"?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • `this` refers to the OBJECT that is executing the current
 *    function.
 *  • Its value is decided at CALL TIME (how the function is
 *    called), NOT where it is written.
 *  • EXCEPTION: arrow functions don't have their own `this` —
 *    they take it from the surrounding (lexical) scope.
 *
 *
 * THE 5 BINDING RULES (in order of priority)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   1. new binding        new Person()        → the new object
 *   2. Explicit binding   fn.call(obj)        → obj
 *                         fn.apply(obj)
 *                         fn.bind(obj)
 *   3. Implicit binding   obj.method()        → obj (left of dot)
 *   4. Default binding    fn()                → globalThis (sloppy)
 *                                             → undefined (strict)
 *   5. Arrow function     () => this          → lexical (outer) this
 *
 *
 * "this" CHEAT SHEET
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────────────────────┬────────────────────────────┐
 *  │ Context                        │ Value of this              │
 *  ├────────────────────────────────┼────────────────────────────┤
 *  │ Global (browser script)        │ window                     │
 *  │ Global (Node CommonJS)         │ module.exports  ({})       │
 *  │ Global (ES module)             │ undefined                  │
 *  │ Regular function (sloppy)      │ globalThis                 │
 *  │ Regular function (strict)      │ undefined                  │
 *  │ Method obj.fn()                │ obj                        │
 *  │ Arrow function                 │ this of enclosing scope    │
 *  │ Constructor / class (new)      │ newly created instance     │
 *  │ call/apply/bind                │ the object passed          │
 *  │ DOM event (regular handler)    │ the element (currentTarget)│
 *  │ DOM event (arrow handler)      │ outer this                 │
 *  │ setTimeout(regular fn)         │ globalThis / Timeout (Node)│
 *  └────────────────────────────────┴────────────────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Global this
// ─────────────────────────────────────────────────────────────────────────────
console.log(this);                     // {} in Node (module.exports)
console.log(typeof globalThis);        // object


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Default binding — plain function call
// ─────────────────────────────────────────────────────────────────────────────
function sloppyFn() {
    return this === globalThis;
}
function strictFn() {
    "use strict";
    return this;
}
console.log(sloppyFn());   // true
console.log(strictFn());   // undefined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Implicit binding — method call
// ─────────────────────────────────────────────────────────────────────────────
const user = {
    name: "Ankit Singh",
    greet() {
        return `Hi, I'm ${this.name}`;
    },
    address: {
        city: "Delhi",
        show() {
            return this.city;  // this = address (nearest object before dot)
        },
    },
};
console.log(user.greet());          // Hi, I'm Ankit Singh
console.log(user.address.show());   // Delhi


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Losing "this" (implicit binding lost)  ⚠
// ─────────────────────────────────────────────────────────────────────────────
const greetFn = user.greet;         // function copied without object
console.log(greetFn());             // Hi, I'm undefined

function runCallback(cb) { return cb(); }
console.log(runCallback(user.greet)); // Hi, I'm undefined

// Fix with bind
const boundGreet = user.greet.bind(user);
console.log(boundGreet());          // Hi, I'm Ankit Singh


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Explicit binding — call, apply, bind
// ─────────────────────────────────────────────────────────────────────────────
function introduce(city, country) {
    return `${this.name} from ${city}, ${country}`;
}
const person = { name: "Nandini" };
console.log(introduce.call(person, "Pune", "India"));
console.log(introduce.apply(person, ["Pune", "India"]));
const later = introduce.bind(person, "Pune");
console.log(later("India"));
// (deep dive in file 22)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: new binding
// ─────────────────────────────────────────────────────────────────────────────
function Car(brand) {
    this.brand = brand;    // this → new empty object
}
const myCar = new Car("Tata");
console.log(myCar.brand);  // Tata


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Arrow functions — lexical this
// ─────────────────────────────────────────────────────────────────────────────
const team = {
    name: "Avengers",
    members: ["Iron", "Thor"],

    // ✘ regular callback → this is lost
    listRegular() {
        return this.members.map(function (m) {
            return `${m} of ${this?.name}`;   // this = undefined/global
        });
    },

    // ✔ arrow callback → uses this of listArrow (team)
    listArrow() {
        return this.members.map((m) => `${m} of ${this.name}`);
    },

    // ✘ arrow as a METHOD → this = outer scope (module), not team
    arrowMethod: () => typeof this,
};
console.log(team.listRegular()); // [ 'Iron of undefined', ... ]
console.log(team.listArrow());   // [ 'Iron of Avengers', 'Thor of Avengers' ]
console.log(team.arrowMethod()); // object ({} module) — not team!


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Old-school fix — self / that = this
// ─────────────────────────────────────────────────────────────────────────────
const timer = {
    seconds: 0,
    startOld() {
        const self = this;
        setTimeout(function () {
            self.seconds++;
            console.log("self pattern:", self.seconds);
        }, 0);
    },
    startArrow() {
        setTimeout(() => {
            this.seconds++;
            console.log("arrow pattern:", this.seconds);
        }, 0);
    },
};
timer.startOld();
timer.startArrow();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: this in classes
// ─────────────────────────────────────────────────────────────────────────────
class Button {
    constructor(label) {
        this.label = label;
        this.handleClickBound = this.handleClick.bind(this); // fix 1
    }
    handleClick() {
        return `Clicked ${this?.label}`;
    }
    handleArrow = () => `Arrow clicked ${this.label}`;     // fix 2 (class field)
}
const btn = new Button("Save");
const detached = btn.handleClick;
try {
    console.log(detached());          // class code is strict → this undefined
} catch (e) {
    console.log("Lost this in class:", e.message);
}
console.log(btn.handleClickBound());  // Clicked Save
const arrowDetached = btn.handleArrow;
console.log(arrowDetached());         // Arrow clicked Save


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: Priority test — new > bind > implicit > default
// ─────────────────────────────────────────────────────────────────────────────
function Who() { this.who = "new wins"; }
const BoundWho = Who.bind({ who: "bind" });
console.log(new BoundWho().who);           // new wins

const objA = { name: "A", fn() { return this.name; } };
const objB = { name: "B" };
console.log(objA.fn.call(objB));           // B (explicit beats implicit)

const arrow = () => this;
console.log(arrow.call({ x: 1 }) === this); // true — arrows ignore call/bind


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Method chaining using return this
// ─────────────────────────────────────────────────────────────────────────────
const calc = {
    value: 0,
    add(n) { this.value += n; return this; },
    mul(n) { this.value *= n; return this; },
    get() { return this.value; },
};
console.log(calc.add(5).mul(3).add(1).get()); // 16


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. `this` depends on HOW a function is called.
 *  2. Look left of the dot at call time → that's `this`.
 *  3. Arrow functions never have their own `this`; call/apply/
 *     bind can't change it.
 *  4. Don't use arrow functions as object methods if you need
 *     `this` to be the object.
 *  5. Use arrows inside methods for callbacks (map, setTimeout).
 *  6. Passing a method as a callback loses `this` → bind it.
 *  7. Classes run in strict mode → lost `this` is undefined.
 *  8. Priority: new > explicit (bind) > implicit > default.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is `this` in JavaScript?
 *   →  A reference to the object executing the current
 *      function, determined at call time.
 *
 *  Q2. How is `this` different in arrow functions?
 *   →  Arrows capture `this` lexically from the enclosing
 *      scope and it can't be rebound.
 *
 *  Q3. Output?
 *        const o = { n: 1, f: () => this.n };
 *        o.f();
 *   →  undefined — arrow uses outer `this`, not o.
 *
 *  Q4. Output?
 *        const o = { n: 1, f() { return this.n } };
 *        const g = o.f; g();
 *   →  undefined (default binding, method detached).
 *
 *  Q5. How to preserve `this` in callbacks?
 *   →  Arrow function, bind(), or `const self = this`.
 *
 *  Q6. What is `this` inside an event listener?
 *   →  The element the listener is attached to (for regular
 *      functions); outer `this` for arrow functions.
 *
 *  Q7. What is `this` at the top level of an ES module?
 *   →  undefined.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
