/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                           OBJECTS IN JAVASCRIPT                           ║
 * ║                    Concepts + Every Method & Property                     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS AN OBJECT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A collection of KEY : VALUE pairs (properties).
 *  • Keys are strings (or Symbols); values can be anything.
 *  • A function stored as a property is called a METHOD.
 *  • Almost everything in JS is an object (arrays, functions,
 *    dates...). Objects are stored by REFERENCE.
 *
 *      const user = {
 *          name : "Ankit Singh",       ← property (key: value)
 *          age  : 22,
 *          greet() { ... }       ← method
 *      };
 *
 *
 * WAYS TO CREATE OBJECTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Object literal         {}                       ✔ common
 *   2. new Object()           new Object()
 *   3. Constructor function   new Person()             (file 28)
 *   4. ES6 class              new Person()             (file 30)
 *   5. Object.create(proto)   Object.create(null)      (file 31)
 *   6. Factory function       createUser()             (file 31)
 *
 *
 * METHODS & PROPERTIES INDEX
 * ═════════════════════════════════════════════════════════════════════════════
 *
 * 1. READING KEYS / VALUES / ENTRIES
 * ─────────────────────────────────────────────────────────────────────────────
 *   Object.keys()          – Array of own enumerable string KEYS.
 *   Object.values()        – Array of own enumerable VALUES.
 *   Object.entries()       – Array of own enumerable [key, value] pairs.
 *   Object.fromEntries()   – Builds an object from [key, value] pairs.
 *   Object.getOwnPropertyNames()   – All own string keys (incl. hidden).
 *   Object.getOwnPropertySymbols() – All own Symbol keys.
 *
 * 2. CHECKING PROPERTIES
 * ─────────────────────────────────────────────────────────────────────────────
 *   Object.hasOwn()        – true if OWN property exists (ES2022) ✔.
 *   obj.hasOwnProperty()   – Older version of hasOwn.
 *   obj.propertyIsEnumerable() – Own AND enumerable?
 *   "key" in obj           – Own OR inherited (operator, not method).
 *
 * 3. COPYING / CREATING / COMPARING
 * ─────────────────────────────────────────────────────────────────────────────
 *   Object.assign()        – Copies own props into a target (shallow).
 *   Object.create()        – New object with a given prototype.
 *   Object.is()            – Strict equality incl. NaN & ±0 cases.
 *   Object.groupBy()       – Groups array items into an object (ES2024).
 *   structuredClone()      – Deep copy (global function, not on Object).
 *
 * 4. LOCKING (IMMUTABILITY)
 * ─────────────────────────────────────────────────────────────────────────────
 *   Object.freeze()        – No add / delete / change.
 *   Object.isFrozen()      – Is it frozen?
 *   Object.seal()          – No add / delete, CAN change values.
 *   Object.isSealed()      – Is it sealed?
 *   Object.preventExtensions() – No add, can delete / change.
 *   Object.isExtensible()  – Can new props be added?
 *
 * 5. PROPERTY DESCRIPTORS
 * ─────────────────────────────────────────────────────────────────────────────
 *   Object.defineProperty()   – Add/modify ONE property with flags.
 *   Object.defineProperties() – Add/modify MANY properties.
 *   Object.getOwnPropertyDescriptor()  – Flags of one property.
 *   Object.getOwnPropertyDescriptors() – Flags of all properties.
 *
 * 6. PROTOTYPES
 * ─────────────────────────────────────────────────────────────────────────────
 *   Object.getPrototypeOf()   – Read an object's prototype.
 *   Object.setPrototypeOf()   – Change an object's prototype (slow!).
 *   obj.isPrototypeOf()       – Is obj in another object's chain?
 *
 * 7. OBJECT.PROTOTYPE METHODS (every object has them)
 * ─────────────────────────────────────────────────────────────────────────────
 *   toString()        – "[object Type]" (or your override).
 *   toLocaleString()  – Locale version of toString.
 *   valueOf()         – Primitive value used in math / comparison.
 *   constructor       – Reference to the function that created it.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ═════════════════════════════════════════════════════════════════════════════
//  PART A — CONCEPTS & BASICS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A1: Create, access, add, update, delete
// ─────────────────────────────────────────────────────────────────────────────
{
    const user = {
        name: "Ankit Singh",
        age: 22,
        "full name": "Ankit Singh",   // key with space → must quote
        isAdmin: false,
    };

    console.log(user.name);           // "Ankit Singh"        ← dot notation
    console.log(user["full name"]);   // "Ankit Singh"  ← key has a space
    const key = "age";
    console.log(user[key]);           // 22  ← dynamic key needs [ ]

    user.city = "Delhi";              // add
    user.age = 23;                    // update
    delete user.isAdmin;              // delete
    console.log(user);
    console.log(user.salary);         // undefined  ← missing property
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A2: Shorthand properties, methods & computed keys
// ─────────────────────────────────────────────────────────────────────────────
{
    const name = "Nandini", age = 25;
    const field = "email";

    const person = {
        name,                         // same as name: name
        age,
        [field]: "nandini@mail.com",     // computed key
        [`is_${field}_verified`]: true,
        greet() {                     // method shorthand
            return `Hi, I'm ${this.name}`;
        },
    };
    console.log(person);
    console.log(person.greet());
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A3: Looping over objects
// ─────────────────────────────────────────────────────────────────────────────
{
    const marks = { math: 90, science: 85, english: 78 };

    for (const subject in marks) console.log(subject, marks[subject]);

    console.log(Object.keys(marks));     // [ 'math', 'science', 'english' ]
    console.log(Object.values(marks));   // [ 90, 85, 78 ]
    console.log(Object.entries(marks));
    // → [["math", 90], ["science", 85], ["english", 78]]

    for (const [sub, score] of Object.entries(marks)) {
        console.log(`${sub.padEnd(8)} : ${score}`);
    }

    // Transform object: increase every mark by 5
    const bonus = Object.fromEntries(
        Object.entries(marks).map(([k, v]) => [k, v + 5])
    );
    console.log(bonus);

    const totalMarks = Object.values(marks).reduce((a, b) => a + b, 0);
    console.log("Total:", totalMarks);
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A4: Nested objects & optional chaining
// ─────────────────────────────────────────────────────────────────────────────
{
    const company = {
        name: "TechCorp",
        address: { city: "Bengaluru", geo: { lat: 12.97, lng: 77.59 } },
        employees: [{ name: "A" }, { name: "B" }],
    };
    console.log(company.address.geo.lat);       // 12.97
    console.log(company.employees[1].name);     // "B"
    console.log(company.ceo?.name ?? "No CEO"); // "No CEO"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A5: Objects are copied by REFERENCE
// ─────────────────────────────────────────────────────────────────────────────
{
    const o1 = { v: 1 };
    const o2 = o1;
    o2.v = 2;
    console.log(o1.v);                  // 2
    // console.log({ a: 1 } === { a: 1 }); // false  ← different references
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A6: Shallow copy vs Deep copy  ★ very important
// ─────────────────────────────────────────────────────────────────────────────
{
    /*
     *   SHALLOW copy → copies top level only; nested objects are SHARED
     *       { ...obj }   Object.assign({}, obj)
     *
     *   DEEP copy → copies everything recursively
     *       structuredClone(obj)                    ✔ modern, best
     *       JSON.parse(JSON.stringify(obj))         ⚠ loses functions,
     *                                                  Dates→string,
     *                                                  undefined, Map...
     */
    const profile = {
        name: "Dev",
        skills: ["JS"],
        born: new Date(2000, 0, 1),
    };

    const shallow = { ...profile };
    shallow.name = "Changed";          // independent ✔
    shallow.skills.push("React");      // shared nested array ✘
    console.log(profile.name, profile.skills); // Dev [ 'JS', 'React' ]

    const deep = structuredClone(profile);
    deep.skills.push("Node");
    console.log(profile.skills, deep.skills);
    // → ["JS", "React"] ["JS", "React", "Node"]  ← original unaffected
    console.log(deep.born instanceof Date);    // true

    const jsonCopy = JSON.parse(JSON.stringify(profile));
    console.log(typeof jsonCopy.born);         // "string"  ← Date lost ⚠

    // Manual recursive deep clone (interview favourite)
    function deepClone(value) {
        if (value === null || typeof value !== "object") return value;
        if (value instanceof Date) return new Date(value);
        const copy = Array.isArray(value) ? [] : {};
        for (const k of Object.keys(value)) copy[k] = deepClone(value[k]);
        return copy;
    }
    console.log(deepClone({ a: [1, { b: 2 }] }));
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A7: Merging objects
// ─────────────────────────────────────────────────────────────────────────────
{
    const defaults = { theme: "light", lang: "en", fontSize: 14 };
    const settings = { theme: "dark" };
    console.log({ ...defaults, ...settings });
    // → { theme: "dark", lang: "en", fontSize: 14 }  ← later wins
    console.log(Object.assign({}, defaults, settings));
    // → { theme: "dark", lang: "en", fontSize: 14 }  ← same result
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE A8: Getters & Setters
// ─────────────────────────────────────────────────────────────────────────────
{
    const employee = {
        first: "Ankit",
        last: "Singh",
        _salary: 0,
        get fullName() {                    // accessed like a property
            return `${this.first} ${this.last}`;
        },
        set fullName(value) {
            [this.first, this.last] = value.split(" ");
        },
        get salary() {
            return `₹${this._salary.toLocaleString("en-IN")}`;
        },
        set salary(amount) {
            if (amount < 0) throw new Error("Salary can't be negative");
            this._salary = amount;
        },
    };
    console.log(employee.fullName);  // "Ankit Singh"
    employee.fullName = "Nandini Jain";
    console.log(employee.first);     // "Nandini"
    employee.salary = 75000;
    console.log(employee.salary);    // "₹75,000"
}


// ═════════════════════════════════════════════════════════════════════════════
//  PART B — METHODS & PROPERTIES (COMPLETE REFERENCE)
// ═════════════════════════════════════════════════════════════════════════════


const user = { name: "Ankit Singh", age: 22, city: "Delhi" };


// ─────────────────────────────────────────────────────────────────────────────
// 1. READING KEYS / VALUES / ENTRIES
// ─────────────────────────────────────────────────────────────────────────────

// Object.keys() 🍁
// Syntax      : Object.keys(obj)
// Returns     : array of OWN, ENUMERABLE, STRING keys
// Description : Integer-like keys come first (ascending), then others in
//               insertion order. Inherited & Symbol keys are skipped.
console.log(Object.keys(user));                       // ["name", "age", "city"]
console.log(Object.keys({ b: 1, 2: 1, a: 1, 1: 1 })); // ["1", "2", "b", "a"]
console.log(Object.keys(["x", "y"]));                 // ["0", "1"]
console.log(Object.keys("hi"));                       // ["0", "1"]
console.log(Object.keys(user).length);                // 3  ← count properties
console.log(Object.keys({}).length === 0);            // true  ← empty check


// Object.values() 🍁                                                  (ES2017)
// Syntax      : Object.values(obj)
// Returns     : array of OWN, ENUMERABLE values
console.log(Object.values(user));                     // ["Ankit Singh", 22, "Delhi"]
const marks = { math: 90, sci: 80, eng: 70 };
console.log(Object.values(marks).reduce((a, b) => a + b, 0)); // 240


// Object.entries() 🍁                                                 (ES2017)
// Syntax      : Object.entries(obj)
// Returns     : array of [key, value] pairs
console.log(Object.entries(marks));  // [["math", 90], ["sci", 80], ["eng", 70]]
for (const [subject, score] of Object.entries(marks)) {
    if (score > 85) console.log(subject);  // "math"
}
const sortedByScore = Object.entries(marks).sort((a, b) => a[1] - b[1]);
console.log(sortedByScore[0]);             // ["eng", 70]


// Object.fromEntries() 🍁                                             (ES2019)
// Syntax      : Object.fromEntries(iterableOfPairs)
// Returns     : NEW object (reverse of Object.entries)
console.log(Object.fromEntries([["a", 1], ["b", 2]]));  // { a: 1, b: 2 }
console.log(Object.fromEntries(new Map([["x", 10]])));             // { x: 10 }
const plus5 = Object.entries(marks).map(([k, v]) => [k, v + 5]);
console.log(Object.fromEntries(plus5));
// → { math: 95, sci: 85, eng: 75 }
const withoutAge = Object.entries(user).filter(([k]) => k !== "age");
console.log(Object.fromEntries(withoutAge));
// → { name: "Ankit Singh", city: "Delhi" }
console.log(Object.fromEntries(new URLSearchParams("q=js&page=2")));
// → { q: "js", page: "2" }


// Object.getOwnPropertyNames() 🍁
// Syntax      : Object.getOwnPropertyNames(obj)
// Returns     : ALL own string keys — including NON-enumerable ones
console.log(Object.getOwnPropertyNames(["a"]));      // ["0", "length"]
console.log(Object.keys(["a"]));  // ["0"]  ← length is hidden


// Object.getOwnPropertySymbols() 🍁
// Syntax      : Object.getOwnPropertySymbols(obj)
// Returns     : array of own Symbol keys
const ID = Symbol("id");
const withSym = { name: "X", [ID]: 7 };
console.log(Object.getOwnPropertySymbols(withSym).length); // 1
console.log(Object.keys(withSym));                         // ["name"]
console.log(Reflect.ownKeys(withSym).length);  // 2  ← strings + symbols


// ─────────────────────────────────────────────────────────────────────────────
// 2. CHECKING PROPERTIES
// ─────────────────────────────────────────────────────────────────────────────

// Object.hasOwn() 🍁                                                  (ES2022)
// Syntax      : Object.hasOwn(obj, key)
// Returns     : true if obj has its OWN property key (ignores prototype)
console.log(Object.hasOwn(user, "name"));        // true
console.log(Object.hasOwn(user, "toString"));    // false  ← inherited
console.log(Object.hasOwn({ x: undefined }, "x"));
// → true  ← exists, value undefined
const noProto = Object.create(null);
noProto.k = 1;
console.log(Object.hasOwn(noProto, "k"));  // true  ← works without prototype


// Object.prototype.hasOwnProperty() 🍁
// Syntax      : obj.hasOwnProperty(key)
// Description : Older form of hasOwn. Fails on Object.create(null) objects.
console.log(user.hasOwnProperty("age"));         // true
console.log(typeof noProto.hasOwnProperty);
// → "undefined"  ← why hasOwn is better


// Object.prototype.propertyIsEnumerable() 🍁
// Syntax      : obj.propertyIsEnumerable(key)
// Returns     : true if OWN and ENUMERABLE
console.log([1].propertyIsEnumerable(0));        // true
console.log([1].propertyIsEnumerable("length")); // false


// "in" operator (for comparison) 🍁
console.log("name" in user);                     // true
console.log("toString" in user);                 // true  ← includes inherited


// ─────────────────────────────────────────────────────────────────────────────
// 3. COPYING / CREATING / COMPARING
// ─────────────────────────────────────────────────────────────────────────────

// Object.assign() 🍁
// Syntax      : Object.assign(target, ...sources)
// Returns     : the TARGET object (mutated!)
// Description : Copies own enumerable props, left → right (later wins).
//               SHALLOW copy. Getters are executed (value copied).
const target = { a: 1 };
const result = Object.assign(target, { b: 2 }, { a: 9, c: 3 });
console.log(result);                             // { a: 9, b: 2, c: 3 }
console.log(result === target);                  // true  ← target mutated
console.log(Object.assign({}, user));
// → { name: "Ankit Singh", age: 22, city: "Delhi" }
const shallow = Object.assign({}, { inner: { v: 1 } });
shallow.inner.v = 99;                            // nested object is SHARED
console.log(shallow.inner.v);                    // 99


// Object.create() 🍁
// Syntax      : Object.create(proto, propertyDescriptors?)
// Returns     : NEW object whose prototype is proto
const animal = { speak() { return `${this.name} makes a sound`; } };
const dog = Object.create(animal);
dog.name = "Tommy";
console.log(dog.speak());                        // "Tommy makes a sound"
console.log(Object.getPrototypeOf(dog) === animal); // true
const withX = Object.create(animal, { x: { value: 1, enumerable: true } });
console.log(Object.keys(withX));
// → ["x"]


// Object.is() 🍁                                                      (ES2015)
// Syntax      : Object.is(a, b)
// Returns     : true / false — like === but fixes 2 edge cases
console.log(Object.is(5, 5));                    // true
console.log(Object.is(NaN, NaN));                // true   ← === gives false
console.log(Object.is(0, -0));                   // false  ← === gives true
console.log(Object.is({}, {}));  // false  ← different references


// Object.groupBy() 🍁                                                 (ES2024)
// Syntax      : Object.groupBy(iterable, (item, index) => key)
// Returns     : object (null-prototype) { key: [items] }
const people = [{ n: "A", age: 15 }, { n: "B", age: 30 }, { n: "C", age: 40 }];
if (Object.groupBy) {
    const ageGroup = (p) => (p.age >= 18 ? "adult" : "minor");
    const grouped = Object.groupBy(people, ageGroup);
    console.log(grouped.adult.map((p) => p.n));  // ["B", "C"]
    console.log(grouped.minor.map((p) => p.n));  // ["A"]
}


// structuredClone() 🍁                                    (global, not Object)
// Syntax      : structuredClone(value)
// Returns     : DEEP copy (supports Date, Map, Set, cycles; NOT functions)
const deepSrc = { inner: { v: 1 }, d: new Date(0) };
const deep = structuredClone(deepSrc);
deep.inner.v = 99;
console.log(deepSrc.inner.v);                    // 1
console.log(deep.d instanceof Date);             // true


// ─────────────────────────────────────────────────────────────────────────────
// 4. LOCKING (IMMUTABILITY)  — all are SHALLOW
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  ┌────────────────────┬──────┬────────┬────────┐
 *  │                    │ Add  │ Delete │ Modify │
 *  ├────────────────────┼──────┼────────┼────────┤
 *  │ preventExtensions  │  ✘   │   ✔    │   ✔    │
 *  │ seal               │  ✘   │   ✘    │   ✔    │
 *  │ freeze             │  ✘   │   ✘    │   ✘    │
 *  └────────────────────┴──────┴────────┴────────┘
 *  (In strict mode, blocked operations throw TypeError; otherwise ignored.)
 */

// Object.freeze() / Object.isFrozen() 🍁
// Syntax      : Object.freeze(obj)  → returns the same obj
const config = Object.freeze({ api: "/v1", nested: { retries: 3 } });
config.api = "/v2";                              // ignored
config.newKey = 1;                               // ignored
delete config.api;                               // ignored
config.nested.retries = 10;                      // ⚠ allowed (shallow!)
console.log(config);  // { api: "/v1", nested: { retries: 10 } }
console.log(Object.isFrozen(config));            // true
console.log(Object.isFrozen(config.nested));     // false


// Object.seal() / Object.isSealed() 🍁
// Syntax      : Object.seal(obj)  → returns the same obj
const sealed = Object.seal({ x: 1 });
sealed.x = 2;                                    // ✔ modify allowed
sealed.y = 3;                                    // ✘ ignored
delete sealed.x;                                 // ✘ ignored
console.log(sealed);                             // { x: 2 }
console.log(Object.isSealed(sealed));            // true


// Object.preventExtensions() / Object.isExtensible() 🍁
// Syntax      : Object.preventExtensions(obj)  → returns the same obj
const fixed = Object.preventExtensions({ a: 1, b: 2 });
fixed.c = 3;                                     // ✘ ignored
delete fixed.b;                                  // ✔ allowed
fixed.a = 10;                                    // ✔ allowed
console.log(fixed);                              // { a: 10 }
console.log(Object.isExtensible(fixed));         // false
console.log(Object.isExtensible({}));            // true


// ─────────────────────────────────────────────────────────────────────────────
// 5. PROPERTY DESCRIPTORS
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Data descriptor     : { value, writable, enumerable, configurable }
 *   Accessor descriptor : { get, set, enumerable, configurable }
 *
 *   Normal assignment (obj.x = 1)   → all flags TRUE
 *   defineProperty (omitted flags)  → all flags FALSE ⚠
 */

// Object.defineProperty() 🍁
// Syntax      : Object.defineProperty(obj, key, descriptor)
// Returns     : the same obj
const account = { owner: "Nandini" };
Object.defineProperty(account, "id", { value: 101 });       // all flags false
account.id = 999;                                // ignored (not writable)
console.log(account.id);                         // 101
console.log(Object.keys(account));               // ["owner"]  ← not enumerable

Object.defineProperty(account, "label", {
    get() { return `${this.owner} (#${this.id})`; },
    enumerable: true,
});
console.log(account.label);                      // "Nandini (#101)"


// Object.defineProperties() 🍁
// Syntax      : Object.defineProperties(obj, { key: descriptor, ... })
const point = Object.defineProperties({}, {
    x: { value: 1, enumerable: true },
    y: { value: 2, enumerable: true },
    sum: { get() { return this.x + this.y; } },
});
console.log(point);                              // { x: 1, y: 2 }
console.log(point.sum);                          // 3


// Object.getOwnPropertyDescriptor() 🍁
// Syntax      : Object.getOwnPropertyDescriptor(obj, key)
// Returns     : descriptor object, or undefined
console.log(Object.getOwnPropertyDescriptor(user, "name"));
// { value: "Ankit Singh", writable: true, enumerable: true, configurable: true }
console.log(Object.getOwnPropertyDescriptor(account, "id").writable); // false


// Object.getOwnPropertyDescriptors() 🍁                               (ES2017)
// Syntax      : Object.getOwnPropertyDescriptors(obj)
// Use         : Copy objects WITH getters/setters (assign can't do this)
const src = { get now() { return "computed"; } };
const descriptors = Object.getOwnPropertyDescriptors(src);
const copyWithGetter = Object.defineProperties({}, descriptors);
console.log(typeof Object.getOwnPropertyDescriptor(copyWithGetter, "now").get);
// → "function"


// ─────────────────────────────────────────────────────────────────────────────
// 6. PROTOTYPES
// ─────────────────────────────────────────────────────────────────────────────

// Object.getPrototypeOf() 🍁
// Syntax      : Object.getPrototypeOf(obj)
console.log(Object.getPrototypeOf([]) === Array.prototype);      // true
console.log(Object.getPrototypeOf({}) === Object.prototype);     // true
console.log(Object.getPrototypeOf(Object.prototype));            // null


// Object.setPrototypeOf() 🍁
// Syntax      : Object.setPrototypeOf(obj, proto)  → returns obj
// Description : Works, but SLOW — prefer Object.create at creation time.
const cat = { name: "Kitty" };
Object.setPrototypeOf(cat, animal);
console.log(cat.speak());                        // "Kitty makes a sound"


// Object.prototype.isPrototypeOf() 🍁
// Syntax      : proto.isPrototypeOf(obj)
console.log(animal.isPrototypeOf(dog));          // true
console.log(Array.prototype.isPrototypeOf([]));  // true
console.log(Object.prototype.isPrototypeOf(Object.create(null))); // false


// ─────────────────────────────────────────────────────────────────────────────
// 7. OBJECT.PROTOTYPE METHODS
// ─────────────────────────────────────────────────────────────────────────────

// Object.prototype.toString() 🍁
// Syntax      : obj.toString()
// Returns     : "[object Type]" — great for accurate type checks
console.log({}.toString());  // "[object Object]"
console.log(Object.prototype.toString.call([]));             // "[object Array]"
console.log(Object.prototype.toString.call(null));           // "[object Null]"
console.log(Object.prototype.toString.call(new Date()));     // "[object Date]"
const custom = { toString() { return "I am custom"; } };
console.log(`${custom}`);                                    // "I am custom"


// Object.prototype.toLocaleString() 🍁
// Description : Calls toString() by default; Numbers/Dates/Arrays override it.
console.log((1234.5).toLocaleString("en-IN"));              // "1,234.5"


// Object.prototype.valueOf() 🍁
// Syntax      : obj.valueOf()
// Description : Used by JS when an object is needed as a primitive (math).
const price = { valueOf() { return 100; } };
console.log(price + 50);                         // 150
console.log(price > 99);                         // true


// Object.prototype.constructor 🍁
// Description : Points to the function that created the object.
console.log(user.constructor === Object);        // true
console.log([].constructor === Array);           // true
class Car {}
console.log(new Car().constructor.name);         // "Car"


// ═════════════════════════════════════════════════════════════════════════════
//  PART C — REAL-WORLD EXAMPLES & INTERVIEW PROGRAMS
// ═════════════════════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE C1: Comparing objects & property order
// ─────────────────────────────────────────────────────────────────────────────
{
    const shallowEqual = (a, b) =>
        Object.keys(a).length === Object.keys(b).length &&
        Object.keys(a).every((k) => a[k] === b[k]);
    console.log(shallowEqual({ x: 1, y: 2 }, { y: 2, x: 1 })); // true

    // Integer-like keys are sorted first, then strings in insertion order
    console.log(Object.keys({ b: 1, 2: 1, a: 1, 1: 1 }));
    // → ["1", "2", "b", "a"]

    // Keys are always converted to strings
    const weird = {};
    weird[{}] = "obj key";
    console.log(Object.keys(weird)); // [ '[object Object]' ]
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  PART D — SUMMARY, IMPORTANT POINTS & INTERVIEW QUESTIONS
 * ═════════════════════════════════════════════════════════════════════════════
 *  📋 QUICK SUMMARY TABLE
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────────┬────────────────────────────────────────┐
 *  │ Need to...               │ Use                                    │
 *  ├──────────────────────────┼────────────────────────────────────────┤
 *  │ loop keys / values       │ Object.keys / values / entries         │
 *  │ build object from pairs  │ Object.fromEntries                     │
 *  │ check own property       │ Object.hasOwn(obj, key)                │
 *  │ shallow copy / merge     │ { ...obj } / Object.assign             │
 *  │ deep copy                │ structuredClone                        │
 *  │ make read-only           │ Object.freeze (shallow)                │
 *  │ hidden / read-only prop  │ Object.defineProperty                  │
 *  │ set prototype            │ Object.create (✔) / setPrototypeOf     │
 *  │ compare incl. NaN        │ Object.is                              │
 *  │ group array items        │ Object.groupBy                         │
 *  │ exact type name          │ Object.prototype.toString.call(v)      │
 *  └──────────────────────────┴────────────────────────────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. keys / values / entries return OWN + ENUMERABLE + STRING keys only.
 *  2. Object.assign MUTATES and returns the target; it's a shallow copy.
 *  3. defineProperty defaults every flag to FALSE.
 *  4. setPrototypeOf is slow — use Object.create.
 *  5. Object.is(NaN, NaN) → true, Object.is(0, -0) → false.
 *  6. Use bracket notation for dynamic keys or keys with
 *     spaces/special chars.
 *  7. Objects are compared by reference, not content.
 *  8. Spread / Object.assign = SHALLOW copy.
 *  9. structuredClone = best built-in DEEP copy (no functions).
 *  10. Object.freeze is shallow; write deepFreeze for nested.
 *  11. Prefer Object.hasOwn() over hasOwnProperty().
 *  12. Object keys are strings (or Symbols); numeric keys are
 *      ordered ascending first.
 *  13. Getters/setters let you add logic to property access.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Dot vs bracket notation?
 *   →  Dot for valid identifiers; bracket for dynamic keys,
 *      keys with spaces, or Symbols.
 *
 *  Q2. Shallow copy vs deep copy?
 *   →  Shallow copies top-level props (nested shared). Deep copy
 *      duplicates all nested levels (structuredClone).
 *
 *  Q3. Limitations of JSON.parse(JSON.stringify())?
 *   →  Loses functions, undefined, Symbols, Infinity/NaN→null,
 *      Dates become strings, fails on circular references.
 *
 *  Q4. `in` vs hasOwnProperty?
 *   →  `in` checks own + inherited; hasOwn only own props.
 *
 *  Q5. Output:  const a = {}; a[{}] = 1; a[[]] = 2; ?
 *   →  { "[object Object]": 1, "": 2 } — keys become strings.
 *
 *  Q6. How to make a property read-only?
 *   →  Object.defineProperty(obj, "k", { writable: false }) or
 *      a getter without setter.
 *
 *  Q7. How to check if an object is empty?
 *   →  Object.keys(obj).length === 0
 *
 *  Q8. Object.keys vs Object.getOwnPropertyNames?
 *   →  keys → only enumerable; getOwnPropertyNames → also non-enumerable.
 *
 *  Q9. freeze vs seal vs preventExtensions?
 *   →  See table in section 4.
 *
 *  Q10. Does Object.assign deep copy?
 *   →  No, shallow. Use structuredClone for deep copies.
 *
 *  Q11. How to convert an object to a Map and back?
 *   →  new Map(Object.entries(obj))  /  Object.fromEntries(map)
 *
 *  Q12. Object.is vs ===?
 *   →  Same except NaN (equal in Object.is) and ±0 (not equal).
 *
 *  Q13. How to get the exact type of any value?
 *   →  Object.prototype.toString.call(value) → "[object Type]"
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
