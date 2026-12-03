/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                         CALLBACKS & CALLBACK HELL                         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * ASYNC CALLBACKS
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A callback is a function passed to another function and
 *    executed AFTER an async operation completes.
 *  • The FIRST way JS handled async work.
 *
 *
 * CALLBACK HELL  (Pyramid of Doom 🔺)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • When async operations depend on each other, callbacks
 *    get nested inside callbacks inside callbacks...
 *
 *     getUser(id, (user) => {
 *         getOrders(user, (orders) => {
 *             getDetails(orders[0], (details) => {
 *                 getPayment(details, (payment) => {
 *                     sendEmail(payment, () => {
 *                         console.log("Done!");     ◄── 🔺
 *                     });
 *                 });
 *             });
 *         });
 *     });
 *
 *  PROBLEMS
 *   ✘ Hard to read & maintain (code grows sideways)
 *   ✘ Error handling repeated at every level
 *   ✘ Difficult to debug
 *
 *
 * INVERSION OF CONTROL  (the bigger problem)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • When you pass a callback to someone else's code, you
 *    GIVE AWAY CONTROL of your program. That code might:
 *      ✘ never call it
 *      ✘ call it twice (e.g., charge the customer twice!)
 *      ✘ call it too early / synchronously
 *      ✘ swallow errors
 *
 *
 * SOLUTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Named functions (flatten the pyramid)
 *   2. Modularise code
 *   3. Promises  ✔  (file 44)
 *   4. Async/Await ✔✔ (file 45)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// Helper that simulates async work with random delays
const delay = (ms) => Math.floor(Math.random() * ms) + 20;


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Async callback basics
// ─────────────────────────────────────────────────────────────────────────────
function downloadFile(url, callback) {
    console.log(`⬇️  Downloading ${url}...`);
    setTimeout(() => {
        callback(`${url} content`);
    }, delay(50));
}
downloadFile("photo.jpg", (data) => console.log("✅ Got:", data));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Error-first callbacks (Node.js convention)
// ─────────────────────────────────────────────────────────────────────────────
function getUser(id, cb) {
    setTimeout(() => {
        if (id <= 0) return cb(new Error("Invalid user id"));
        cb(null, { id, name: "Ankit Singh" });
    }, delay(50));
}
getUser(1, (err, user) => {
    if (err) return console.log("❌", err.message);
    console.log("👤 User:", user);
});
getUser(-1, (err, user) => {
    if (err) return console.log("❌", err.message);
    console.log(user);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Callback hell — dependent async steps
// ─────────────────────────────────────────────────────────────────────────────
function getOrders(user, cb) {
    setTimeout(() => cb(null, [`order-101 of ${user.name}`, "order-102"]), delay(50));
}
function getOrderDetails(order, cb) {
    setTimeout(() => cb(null, { order, amount: 1499 }), delay(50));
}
function makePayment(details, cb) {
    setTimeout(() => {
        if (details.amount > 10000) return cb(new Error("Limit exceeded"));
        cb(null, { ...details, paid: true, txn: "TXN" + Date.now() });
    }, delay(50));
}

setTimeout(() => {
    console.log("\n── 🔺 Callback Hell ──");
    getUser(1, (err, user) => {
        if (err) return console.log(err.message);
        getOrders(user, (err, orders) => {
            if (err) return console.log(err.message);
            getOrderDetails(orders[0], (err, details) => {
                if (err) return console.log(err.message);
                makePayment(details, (err, receipt) => {
                    if (err) return console.log(err.message);
                    console.log("🧾 Receipt (nested):", receipt);
                });
            });
        });
    });
}, 300);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Fix 1 — named functions (flatter code)
// ─────────────────────────────────────────────────────────────────────────────
function handleUser(err, user) {
    if (err) return console.log(err.message);
    getOrders(user, handleOrders);
}
function handleOrders(err, orders) {
    if (err) return console.log(err.message);
    getOrderDetails(orders[0], handleDetails);
}
function handleDetails(err, details) {
    if (err) return console.log(err.message);
    makePayment(details, handleReceipt);
}
function handleReceipt(err, receipt) {
    if (err) return console.log(err.message);
    console.log("🧾 Receipt (named fns):", receipt);
}
setTimeout(() => getUser(1, handleUser), 700);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Fix 2 — promisify & chain (preview of file 44)
// ─────────────────────────────────────────────────────────────────────────────
const promisify = (fn) => (...args) =>
    new Promise((resolve, reject) => fn(...args, (err, data) => (err ? reject(err) : resolve(data))));

const getUserP = promisify(getUser);
const getOrdersP = promisify(getOrders);
const getOrderDetailsP = promisify(getOrderDetails);
const makePaymentP = promisify(makePayment);

setTimeout(() => {
    getUserP(1)
        .then(getOrdersP)
        .then((orders) => getOrderDetailsP(orders[0]))
        .then(makePaymentP)
        .then((r) => console.log("🧾 Receipt (promises):", r))
        .catch((e) => console.log("❌", e.message));        // ONE error handler
}, 1100);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Fix 3 — async/await (preview of file 45)
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(async () => {
    try {
        const user = await getUserP(1);
        const orders = await getOrdersP(user);
        const details = await getOrderDetailsP(orders[0]);
        const receipt = await makePaymentP(details);
        console.log("🧾 Receipt (async/await):", receipt);
    } catch (e) {
        console.log("❌", e.message);
    }
}, 1500);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Inversion of control — callback called twice!
// ─────────────────────────────────────────────────────────────────────────────
function buggyPaymentLibrary(amount, onSuccess) {
    setTimeout(() => {
        onSuccess(amount);
        onSuccess(amount);    // 😱 bug in third-party code
    }, 10);
}
// Defensive fix: allow callback only once
const once = (fn) => {
    let done = false;
    return (...args) => {
        if (done) return console.log("⚠️  Duplicate callback blocked");
        done = true;
        fn(...args);
    };
};
setTimeout(() => buggyPaymentLibrary(500, once((amt) => console.log(`💳 Charged ₹${amt}`))), 1900);
// Promises solve this automatically: a promise settles only ONCE.


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Callbacks are the foundation of async JS.
 *  2. Nested dependent callbacks → callback hell.
 *  3. Inversion of control = trusting external code with your
 *     callback (may run 0, 2+ times, or never).
 *  4. Node uses error-first callbacks: (err, data).
 *  5. Always `return` after handling an error in callbacks.
 *  6. Promises fix both readability AND trust issues
 *     (settle once, single .catch()).
 *  7. util.promisify (Node) converts callback APIs to promises.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is callback hell?
 *   →  Deeply nested callbacks for dependent async tasks that
 *      make code hard to read, debug and handle errors.
 *
 *  Q2. How do you avoid callback hell?
 *   →  Named functions, modularisation, Promises, async/await.
 *
 *  Q3. What is inversion of control?
 *   →  Handing control of when/how your callback runs to
 *      another piece of code you don't own.
 *
 *  Q4. What is an error-first callback?
 *   →  A callback whose first parameter is an error (or null)
 *      and second is the result.
 *
 *  Q5. Write a promisify function.
 *   →  See Example 5.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
