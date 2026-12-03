/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                   DOM INTRODUCTION & SELECTING ELEMENTS                   ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT IS THE DOM?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • DOM = Document Object Model.
 *  • When a browser loads HTML, it creates a TREE of objects
 *    (nodes) representing the page. JS uses this tree to read
 *    & change content, structure and styles.
 *  • The DOM is a Web API — NOT part of JavaScript itself.
 *
 *
 * HTML → DOM TREE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   <html>                              document
 *     <head>                                │
 *       <title>Hi</title>                 <html>
 *     </head>                           /        \
 *     <body>                        <head>      <body>
 *       <h1>Hello</h1>                 │        /     \
 *       <p>World</p>               <title>   <h1>     <p>
 *     </body>                         │        │       │
 *   </html>                         "Hi"   "Hello"  "World"
 *                                            (text nodes)
 *
 *
 * NODE TYPES
 * ─────────────────────────────────────────────────────────────────────────────
 *   nodeType 1  → Element node     <div>, <p>
 *   nodeType 3  → Text node        "Hello"
 *   nodeType 8  → Comment node     <!-- -->
 *   nodeType 9  → Document node    document
 *   nodeType 11 → DocumentFragment
 *
 *
 * DOM HIERARCHY
 * ─────────────────────────────────────────────────────────────────────────────
 *     window  (global object, browser tab)
 *       └── document  (the page)
 *             └── documentElement (<html>)
 *                   ├── head
 *                   └── body
 *
 *
 * SELECTOR METHODS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────────────┬─────────────┬──────────────┐
 *  │ Method                       │ Returns     │ Live?        │
 *  ├──────────────────────────────┼─────────────┼──────────────┤
 *  │ getElementById("id")         │ Element/null│ —            │
 *  │ getElementsByClassName("c")  │ HTMLCollect.│ ✔ live       │
 *  │ getElementsByTagName("p")    │ HTMLCollect.│ ✔ live       │
 *  │ getElementsByName("n")       │ NodeList    │ ✔ live       │
 *  │ querySelector("css")         │ first/null  │ —            │
 *  │ querySelectorAll("css")      │ NodeList    │ ✘ static     │
 *  │ element.closest("css")       │ ancestor    │ —            │
 *  │ element.matches("css")       │ boolean     │ —            │
 *  └──────────────────────────────┴─────────────┴──────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP: demo HTML for this file
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <h2 id="main-title">DOM Selectors</h2>
  <ul id="fruit-list">
    <li class="fruit">🍎 Apple</li>
    <li class="fruit special">🥭 Mango</li>
    <li class="fruit">🍌 Banana</li>
  </ul>
  <form id="login">
    <input type="text" name="username" placeholder="username" />
    <input type="radio" name="plan" value="free" checked /> Free
    <input type="radio" name="plan" value="pro" /> Pro
  </form>
  <div class="box" data-role="card" data-user-id="42">
    <p>Card paragraph <span class="badge">new</span></p>
  </div>
`;


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: The document object
// ─────────────────────────────────────────────────────────────────────────────
console.log(document.title);            // page title
console.log(document.URL);
console.log(document.documentElement);  // <html>
console.log(document.head, document.body);
console.log(document.nodeType);         // 9


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: getElementById
// ─────────────────────────────────────────────────────────────────────────────
const title = document.getElementById("main-title");
console.log(title.textContent);         // DOM Selectors
console.log(document.getElementById("nope")); // null


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: getElementsByClassName / TagName (HTMLCollection)
// ─────────────────────────────────────────────────────────────────────────────
const fruits = document.getElementsByClassName("fruit");
console.log(fruits.length);             // 3
console.log(fruits[1].textContent);     // 🥭 Mango
// fruits.forEach(...)                  // ✘ HTMLCollection has no forEach
Array.from(fruits).forEach((li) => console.log("class:", li.textContent));

const allLi = document.getElementsByTagName("li");
console.log("li count:", allLi.length);

const plans = document.getElementsByName("plan");
console.log("checked plan:", [...plans].find((r) => r.checked).value); // free


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: querySelector & querySelectorAll (CSS selectors) ✔
// ─────────────────────────────────────────────────────────────────────────────
console.log(document.querySelector("#main-title"));        // by id
console.log(document.querySelector(".fruit"));             // FIRST .fruit
console.log(document.querySelector(".fruit.special"));     // both classes
console.log(document.querySelector("ul > li:last-child")); // Banana
console.log(document.querySelector("[data-role='card']")); // attribute
console.log(document.querySelector("input[name='username']"));
console.log(document.querySelector("li:nth-child(2)").textContent);

const items = document.querySelectorAll("#fruit-list li");
items.forEach((li, i) => console.log(`qsa ${i}:`, li.textContent)); // NodeList has forEach ✔


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Live vs Static collections ★
// ─────────────────────────────────────────────────────────────────────────────
const liveList = document.getElementsByClassName("fruit");   // live
const staticList = document.querySelectorAll(".fruit");      // static snapshot

const newLi = document.createElement("li");
newLi.className = "fruit";
newLi.textContent = "🍇 Grapes";
document.getElementById("fruit-list").appendChild(newLi);

console.log("live length  :", liveList.length);   // 4 (auto-updated)
console.log("static length:", staticList.length); // 3 (unchanged)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Scoped searching (search inside an element)
// ─────────────────────────────────────────────────────────────────────────────
const card = document.querySelector(".box");
console.log(card.querySelector(".badge").textContent);    // new
console.log(card.querySelectorAll("p").length);           // 1


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: closest() & matches()
// ─────────────────────────────────────────────────────────────────────────────
const badge = document.querySelector(".badge");
console.log(badge.closest(".box"));                // nearest ancestor .box
console.log(badge.closest("form"));                // null
console.log(badge.matches("span.badge"));          // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Element info & data attributes
// ─────────────────────────────────────────────────────────────────────────────
console.log(card.tagName, card.nodeName, card.nodeType); // DIV DIV 1
console.log(card.dataset.role, card.dataset.userId);     // card 42 (data-user-id → userId)
console.log(card.id === "", card.className);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Waiting for the DOM to be ready
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   document.addEventListener("DOMContentLoaded", () => {
 *       // HTML parsed, DOM ready (images may still be loading)
 *   });
 *   window.addEventListener("load", () => {
 *       // everything loaded incl. images, CSS
 *   });
 *   Or: <script defer src="app.js"></script>
 */
console.log("readyState:", document.readyState); // loading / interactive / complete


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. DOM is a tree of nodes; document is the entry point.
 *  2. querySelector/All accept any CSS selector — most
 *     flexible. getElementById is fastest.
 *  3. getElementsBy* return LIVE HTMLCollections;
 *     querySelectorAll returns a STATIC NodeList.
 *  4. HTMLCollection has no forEach → use Array.from / spread.
 *  5. Selectors return null when nothing matches → guard with
 *     ?. before using.
 *  6. data-* attributes are available via element.dataset
 *     (kebab-case → camelCase).
 *  7. Run DOM code after the DOM is ready (defer /
 *     DOMContentLoaded).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is the DOM?
 *   →  A tree-structured object representation of an HTML
 *      document that JS can read and modify.
 *
 *  Q2. Is DOM part of JavaScript?
 *   →  No, it's a Web API provided by browsers.
 *
 *  Q3. querySelectorAll vs getElementsByClassName?
 *   →  qSA: any CSS selector, static NodeList, has forEach.
 *      gEBCN: class only, live HTMLCollection, no forEach.
 *
 *  Q4. NodeList vs HTMLCollection?
 *   →  NodeList can contain any node types and may be static;
 *      HTMLCollection only elements and is always live.
 *
 *  Q5. DOMContentLoaded vs load?
 *   →  DOMContentLoaded fires when HTML is parsed; load fires
 *      when all resources (images, CSS) have loaded.
 *
 *  Q6. What does closest() do?
 *   →  Returns the nearest ancestor (including itself)
 *      matching a selector, or null.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
