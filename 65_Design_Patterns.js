/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                       DESIGN PATTERNS IN JAVASCRIPT                       ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS A DESIGN PATTERN?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A proven, reusable SOLUTION to a common software design
 *    problem — a template, not finished code.
 *  • Gives developers a shared vocabulary ("use an Observer").
 *
 *
 * CATEGORIES (Gang of Four)
 * ─────────────────────────────────────────────────────────────────────────────
 *   CREATIONAL  → how objects are created
 *                 Singleton, Factory, Builder, Prototype
 *   STRUCTURAL  → how objects are composed
 *                 Module, Decorator, Adapter, Facade, Proxy
 *   BEHAVIOURAL → how objects communicate
 *                 Observer, Pub/Sub, Strategy, Command,
 *                 Iterator, Middleware (Chain of Responsibility)
 *
 *
 * PATTERNS IN THIS FILE
 * ─────────────────────────────────────────────────────────────────────────────
 *    1. Module          6. Observer
 *    2. Revealing Module 7. Pub/Sub (Event Emitter)
 *    3. Singleton       8. Strategy
 *    4. Factory         9. Decorator
 *    5. Builder        10. Adapter & Facade
 *                      11. Middleware / Chain
 *                      12. Command (undo/redo)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 1. MODULE PATTERN — private state via IIFE + closure
// ─────────────────────────────────────────────────────────────────────────────
const Counter = (function () {
    let count = 0;                              // private
    return {
        increment: () => ++count,
        reset: () => (count = 0),
        get value() { return count; },
    };
})();
Counter.increment(); Counter.increment();
console.log("Module:", Counter.value, Counter.count); // 2 undefined


// ─────────────────────────────────────────────────────────────────────────────
// 📌 2. REVEALING MODULE — define everything privately, reveal some
// ─────────────────────────────────────────────────────────────────────────────
const Cart = (function () {
    const items = [];
    function add(item) { items.push(item); }
    function total() { return items.reduce((s, i) => s + i.price, 0); }
    function secretDiscount() { return 0.1; }   // stays private
    return { add, total };
})();
Cart.add({ name: "Pen", price: 50 });
console.log("Revealing module total:", Cart.total());


// ─────────────────────────────────────────────────────────────────────────────
// 📌 3. SINGLETON — only ONE instance ever
// ─────────────────────────────────────────────────────────────────────────────
class Database {
    static #instance = null;
    constructor() {
        if (Database.#instance) return Database.#instance;
        this.connectedAt = new Date().toISOString();
        Database.#instance = this;
    }
    static getInstance() {
        return Database.#instance ?? new Database();
    }
}
const db1 = new Database();
const db2 = Database.getInstance();
console.log("Singleton same instance?", db1 === db2); // true
// (ES modules are singletons too — a module is evaluated once)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 4. FACTORY — create objects without exposing `new` logic
// ─────────────────────────────────────────────────────────────────────────────
class EmailNotifier { send(msg) { return `📧 Email: ${msg}`; } }
class SMSNotifier { send(msg) { return `📱 SMS: ${msg}`; } }
class PushNotifier { send(msg) { return `🔔 Push: ${msg}`; } }

function createNotifier(type) {
    const map = { email: EmailNotifier, sms: SMSNotifier, push: PushNotifier };
    const Notifier = map[type];
    if (!Notifier) throw new Error(`Unknown notifier: ${type}`);
    return new Notifier();
}
["email", "sms", "push"].forEach((t) => console.log(createNotifier(t).send("Order shipped")));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 5. BUILDER — construct complex objects step by step
// ─────────────────────────────────────────────────────────────────────────────
class RequestBuilder {
    #req = { method: "GET", headers: {}, body: null };
    url(u) { this.#req.url = u; return this; }
    method(m) { this.#req.method = m; return this; }
    header(k, v) { this.#req.headers[k] = v; return this; }
    json(data) { this.#req.body = JSON.stringify(data); return this.header("Content-Type", "application/json"); }
    build() {
        if (!this.#req.url) throw new Error("URL is required");
        return structuredClone(this.#req);
    }
}
const request = new RequestBuilder()
    .url("/api/users")
    .method("POST")
    .header("Authorization", "Bearer xyz")
    .json({ name: "Ankit Singh" })
    .build();
console.log("Builder:", request);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 6. OBSERVER — subject notifies its observers
// ─────────────────────────────────────────────────────────────────────────────
class Subject {
    #observers = new Set();
    subscribe(fn) {
        this.#observers.add(fn);
        return () => this.#observers.delete(fn);     // unsubscribe function
    }
    notify(data) { this.#observers.forEach((fn) => fn(data)); }
}
const stockPrice = new Subject();
const unsubA = stockPrice.subscribe((p) => console.log(`📈 Investor A sees ₹${p}`));
stockPrice.subscribe((p) => p > 120 && console.log(`🚨 Alert: price crossed 120 (₹${p})`));
stockPrice.notify(110);
stockPrice.notify(125);
unsubA();
stockPrice.notify(130);                               // A no longer notified


// ─────────────────────────────────────────────────────────────────────────────
// 📌 7. PUB/SUB — Event Emitter ★ (very common interview task)
// ─────────────────────────────────────────────────────────────────────────────
class EventEmitter {
    #events = {};
    on(event, listener) {
        (this.#events[event] ||= []).push(listener);
        return () => this.off(event, listener);
    }
    off(event, listener) {
        this.#events[event] = (this.#events[event] || []).filter((l) => l !== listener && l.original !== listener);
    }
    once(event, listener) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            listener(...args);
        };
        wrapper.original = listener;
        return this.on(event, wrapper);
    }
    emit(event, ...args) {
        (this.#events[event] || []).slice().forEach((l) => l(...args));
        return (this.#events[event] || []).length > 0;
    }
}
const bus = new EventEmitter();
bus.on("login", (user) => console.log(`👋 Welcome ${user}`));
bus.once("login", (user) => console.log(`🎁 First-login bonus for ${user}`));
bus.emit("login", "Ankit Singh");
bus.emit("login", "Ankit Singh");      // bonus not repeated
/*
 *  Observer vs Pub/Sub:
 *   Observer → subject knows its observers directly
 *   Pub/Sub  → publishers & subscribers decoupled via an event
 *              channel/broker (they don't know each other)
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 8. STRATEGY — swap algorithms at runtime
// ─────────────────────────────────────────────────────────────────────────────
const shippingStrategies = {
    standard: (kg) => 40 + kg * 10,
    express: (kg) => 100 + kg * 20,
    free: () => 0,
};
const shippingCost = (kg, strategy = "standard") => shippingStrategies[strategy](kg);
console.log("Strategy:", shippingCost(2), shippingCost(2, "express"), shippingCost(2, "free"));
// Replaces long if/else or switch blocks ✔


// ─────────────────────────────────────────────────────────────────────────────
// 📌 9. DECORATOR — add behaviour without modifying original
// ─────────────────────────────────────────────────────────────────────────────
const withLogging = (fn) => (...args) => {
    console.log(`🪵 calling ${fn.name}(${args.join(", ")})`);
    return fn(...args);
};
const withCache = (fn) => {
    const cache = new Map();
    return (n) => cache.has(n) ? cache.get(n) : (cache.set(n, fn(n)), cache.get(n));
};
function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }
const smartFactorial = withLogging(withCache(factorial));
console.log("Decorator:", smartFactorial(5), smartFactorial(5));

// Object decorator
const coffee = { cost: () => 100, desc: () => "Coffee" };
const withMilk = (c) => ({ cost: () => c.cost() + 20, desc: () => c.desc() + " + milk" });
const withSugar = (c) => ({ cost: () => c.cost() + 5, desc: () => c.desc() + " + sugar" });
const order = withSugar(withMilk(coffee));
console.log(`☕ ${order.desc()} = ₹${order.cost()}`);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 10. ADAPTER & FACADE
// ─────────────────────────────────────────────────────────────────────────────
// Adapter: make an incompatible interface fit what we expect
const oldPaymentAPI = { makePayment: (amountInPaise) => `Paid ${amountInPaise} paise (old API)` };
const paymentAdapter = { pay: (rupees) => oldPaymentAPI.makePayment(rupees * 100) };
console.log("Adapter:", paymentAdapter.pay(499));

// Facade: one simple interface hiding a complex subsystem
const inventory = { reserve: (id) => `reserved ${id}` };
const payments = { charge: (amt) => `charged ₹${amt}` };
const shipping = { schedule: (id) => `shipping ${id}` };
const OrderFacade = {
    placeOrder(id, amount) {
        return [inventory.reserve(id), payments.charge(amount), shipping.schedule(id)].join(" → ");
    },
};
console.log("Facade:", OrderFacade.placeOrder("SKU-1", 999));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 11. MIDDLEWARE / CHAIN OF RESPONSIBILITY (like Express)
// ─────────────────────────────────────────────────────────────────────────────
function createPipeline() {
    const middlewares = [];
    return {
        use(fn) { middlewares.push(fn); return this; },
        run(ctx) {
            let index = -1;
            const next = () => {
                index++;
                if (index < middlewares.length) middlewares[index](ctx, next);
            };
            next();
            return ctx;
        },
    };
}
const result = createPipeline()
    .use((ctx, next) => { ctx.log.push("auth ✔"); next(); })
    .use((ctx, next) => { ctx.log.push("validate ✔"); next(); })
    .use((ctx) => { ctx.log.push("handler ✔ (no next → chain ends)"); })
    .use(() => console.log("never runs"))
    .run({ log: [] });
console.log("Middleware:", result.log);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 12. COMMAND — encapsulate actions (undo / redo)
// ─────────────────────────────────────────────────────────────────────────────
class Editor {
    text = "";
    #history = [];
    #redoStack = [];
    execute(command) {
        command.do(this);
        this.#history.push(command);
        this.#redoStack = [];
    }
    undo() { const c = this.#history.pop(); if (c) { c.undo(this); this.#redoStack.push(c); } }
    redo() { const c = this.#redoStack.pop(); if (c) { c.do(this); this.#history.push(c); } }
}
const typeCmd = (str) => ({
    do: (ed) => (ed.text += str),
    undo: (ed) => (ed.text = ed.text.slice(0, -str.length)),
});
const editor = new Editor();
editor.execute(typeCmd("Hello"));
editor.execute(typeCmd(" World"));
editor.undo();
console.log("Command after undo:", JSON.stringify(editor.text)); // "Hello"
editor.redo();
console.log("Command after redo:", JSON.stringify(editor.text)); // "Hello World"


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Patterns are guidelines, not rules — don't force them.
 *  2. Module pattern = closures for privacy (pre-ES modules).
 *  3. Singleton: one instance (ES modules are natural ones).
 *  4. Factory hides creation logic; Builder handles complex
 *     step-by-step construction (method chaining).
 *  5. Observer/PubSub power events, React state libraries,
 *     Node's EventEmitter, RxJS.
 *  6. Strategy replaces big if/switch blocks.
 *  7. Decorators wrap functions/objects to add behaviour
 *     (HOFs in JS).
 *  8. Middleware = chain of responsibility (Express, Redux).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is the module pattern?
 *   →  Using an IIFE + closure to create private state and
 *      expose a public API.
 *
 *  Q2. Implement a Singleton.
 *   →  See section 3 (static instance check).
 *
 *  Q3. Observer vs Pub/Sub?
 *   →  Observer: subject holds direct references to observers.
 *      Pub/Sub: decoupled through an event channel.
 *
 *  Q4. Implement an EventEmitter with on/off/once/emit.
 *   →  See section 7.
 *
 *  Q5. What is the decorator pattern?
 *   →  Wrapping a function/object to extend its behaviour
 *      without modifying it.
 *
 *  Q6. Where is the Strategy pattern useful?
 *   →  When choosing among interchangeable algorithms at
 *      runtime (pricing, sorting, validation, payment).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
