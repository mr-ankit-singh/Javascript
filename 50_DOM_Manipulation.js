/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                             DOM MANIPULATION                              ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT IS DOM MANIPULATION?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Using JS to CHANGE the page: content, attributes, styles,
 *    classes, and to CREATE / INSERT / REMOVE elements.
 *
 *
 * CHANGING CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────┬────────────────────────────────────────────┐
 *  │ innerHTML    │ gets/sets HTML (parses tags) ⚠ XSS risk    │
 *  │ textContent  │ gets/sets raw text of ALL nodes (fast) ✔   │
 *  │ innerText    │ only VISIBLE text, respects CSS (slower)   │
 *  │ outerHTML    │ element itself + its content               │
 *  └──────────────┴────────────────────────────────────────────┘
 *
 * ATTRIBUTES
 * ─────────────────────────────────────────────────────────────────────────────
 *   getAttribute(n) / setAttribute(n, v) / removeAttribute(n)
 *   hasAttribute(n) / toggleAttribute(n)
 *   el.id, el.href, el.src, el.value (property shortcuts)
 *   el.dataset.xxx  → data-xxx attributes
 *
 * CLASSES & STYLES
 * ─────────────────────────────────────────────────────────────────────────────
 *   el.classList.add / remove / toggle / contains / replace
 *   el.className = "a b"        (overwrites all classes)
 *   el.style.backgroundColor    (inline style, camelCase)
 *   el.style.cssText = "..."    (multiple at once)
 *   getComputedStyle(el)        (final applied styles)
 *
 * CREATE / INSERT / REMOVE
 * ─────────────────────────────────────────────────────────────────────────────
 *   document.createElement("div")
 *   document.createTextNode("hi")
 *   document.createDocumentFragment()
 *   parent.appendChild(child)       → end (one node)
 *   parent.append(...nodes/strings) → end (many) ✔
 *   parent.prepend(...)             → start
 *   el.before(...) / el.after(...)  → siblings
 *   el.replaceWith(...)             → replace
 *   el.insertAdjacentHTML(pos, html)
 *         "beforebegin" <el> "afterbegin" ... "beforeend" </el> "afterend"
 *   el.remove() / parent.removeChild(child)
 *   el.cloneNode(true)              → deep copy
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <h2 id="heading">Original Heading</h2>
  <p id="para">Hello <b>bold</b> <span style="display:none">hidden</span></p>
  <a id="link" href="https://example.com">Example link</a>
  <img id="pic" alt="placeholder" width="60" />
  <div id="box" class="box">I am a box</div>
  <ul id="list"><li>Item 1</li><li>Item 2</li></ul>
  <div id="controls">
    <button id="toggleBtn">Toggle highlight</button>
    <input id="newItem" placeholder="New item" />
    <button id="addBtn">Add item</button>
  </div>
`;


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: innerHTML vs textContent vs innerText
// ─────────────────────────────────────────────────────────────────────────────
const para = document.getElementById("para");
console.log("innerHTML  :", para.innerHTML);   // Hello <b>bold</b> <span ...>hidden</span>
console.log("textContent:", para.textContent); // Hello bold hidden
console.log("innerText  :", para.innerText);   // Hello bold (hidden span excluded)

document.getElementById("heading").textContent = "Updated with textContent ✔";

// ⚠ XSS danger with innerHTML + user input
const userInput = `<img src=x onerror="console.log('😈 XSS executed!')">`;
const safeDiv = document.createElement("div");
safeDiv.textContent = userInput;          // shown as plain text ✔ safe
document.getElementById("app").append(safeDiv);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Attributes
// ─────────────────────────────────────────────────────────────────────────────
const link = document.getElementById("link");
console.log(link.getAttribute("href"));    // https://example.com
link.setAttribute("target", "_blank");
link.setAttribute("title", "Opens in new tab");
console.log(link.hasAttribute("target"));  // true
link.removeAttribute("title");

const pic = document.getElementById("pic");
pic.src = "https://via.placeholder.com/60";  // property shortcut
pic.alt = "Demo image";

// Attribute vs property difference
const input = document.getElementById("newItem");
input.value = "typed";                       // property (current value)
console.log(input.getAttribute("value"));    // null (HTML attribute unchanged)

// data-* attributes
const box = document.getElementById("box");
box.dataset.status = "active";               // → data-status="active"
box.dataset.itemCount = "5";                 // → data-item-count="5"
console.log(box.outerHTML);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: classList
// ─────────────────────────────────────────────────────────────────────────────
box.classList.add("highlight", "rounded");
box.classList.remove("rounded");
console.log(box.classList.contains("highlight")); // true
box.classList.replace("highlight", "highlight");  // replace old → new
document.getElementById("toggleBtn").addEventListener("click", () => {
    box.classList.toggle("highlight");            // add if missing, remove if present
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Inline styles & computed styles
// ─────────────────────────────────────────────────────────────────────────────
box.style.padding = "16px";
box.style.borderRadius = "12px";               // camelCase for CSS props
box.style.setProperty("--my-color", "tomato"); // CSS variables
box.style.cssText += "font-weight: bold; letter-spacing: 1px;";

const computed = getComputedStyle(box);
console.log("computed padding:", computed.padding, "| font-weight:", computed.fontWeight);
/*  ✔ Prefer toggling CSS classes over setting many inline styles. */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Creating & inserting elements
// ─────────────────────────────────────────────────────────────────────────────
const list = document.getElementById("list");

const li3 = document.createElement("li");
li3.textContent = "Item 3 (appendChild)";
list.appendChild(li3);

const li0 = document.createElement("li");
li0.textContent = "Item 0 (prepend)";
list.prepend(li0);

list.append("plain text node", document.createElement("hr")); // multiple & strings

li3.before(Object.assign(document.createElement("li"), { textContent: "Before item 3" }));
li3.after(Object.assign(document.createElement("li"), { textContent: "After item 3" }));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: insertAdjacentHTML positions
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   <!-- beforebegin -->
 *   <div id="box">
 *     <!-- afterbegin -->
 *     I am a box
 *     <!-- beforeend -->
 *   </div>
 *   <!-- afterend -->
 */
box.insertAdjacentHTML("beforebegin", "<small>⬆ beforebegin</small>");
box.insertAdjacentHTML("afterbegin", "<small>afterbegin → </small>");
box.insertAdjacentHTML("beforeend", "<small> ← beforeend</small>");
box.insertAdjacentHTML("afterend", "<small>⬇ afterend</small>");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Removing, replacing & cloning
// ─────────────────────────────────────────────────────────────────────────────
li0.remove();                                         // modern ✔
// list.removeChild(li0);                             // older way

const clone = box.cloneNode(true);                    // deep clone (with children)
clone.id = "box-clone";
clone.textContent = "I am a clone 🧬";
document.getElementById("app").append(clone);

const replacement = document.createElement("h3");
replacement.textContent = "Clone replaced by h3";
setTimeout(() => clone.replaceWith(replacement), 2000);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Performance — DocumentFragment (batch insert)
// ─────────────────────────────────────────────────────────────────────────────
/*  Each DOM insert can trigger reflow. Build in a fragment
 *  (off-DOM) and insert ONCE. */
const fragment = document.createDocumentFragment();
for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Fragment item ${i}`;
    fragment.appendChild(li);
}
list.appendChild(fragment);                           // single reflow ✔

// Building HTML from data (with escaping!)
const escapeHTML = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const products = [{ name: "Pen", price: 10 }, { name: "<Book>", price: 250 }];
const table = document.createElement("table");
table.innerHTML = `<tr><th>Name</th><th>Price</th></tr>` +
    products.map((p) => `<tr><td>${escapeHTML(p.name)}</td><td>₹${p.price}</td></tr>`).join("");
document.getElementById("app").append(table);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Mini project — add items to a list
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("addBtn").addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;
    const li = document.createElement("li");
    li.textContent = value;
    const del = document.createElement("button");
    del.textContent = "✖";
    del.style.marginLeft = "8px";
    del.addEventListener("click", () => li.remove());
    li.append(del);
    list.append(li);
    input.value = "";
    input.focus();
});


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Prefer textContent over innerHTML for text (safe+fast).
 *  2. Never put untrusted input into innerHTML (XSS).
 *  3. Use classList instead of manipulating className strings.
 *  4. Style props are camelCase: backgroundColor.
 *  5. append() takes many nodes/strings; appendChild() one node
 *     and returns it.
 *  6. Batch DOM writes (DocumentFragment / one innerHTML) to
 *     reduce reflows.
 *  7. Attributes = initial HTML; properties = live state
 *     (e.g. input.value).
 *  8. cloneNode(true) doesn't copy event listeners added by JS.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. innerHTML vs textContent vs innerText?
 *   →  innerHTML parses HTML; textContent returns all text
 *      (fast); innerText returns visible text (triggers layout).
 *
 *  Q2. append vs appendChild?
 *   →  append: multiple nodes & strings, returns undefined.
 *      appendChild: one Node only, returns the node.
 *
 *  Q3. How to add/remove a CSS class?
 *   →  el.classList.add("x") / remove("x") / toggle("x").
 *
 *  Q4. What is a DocumentFragment and why use it?
 *   →  A lightweight off-DOM container; append many nodes to
 *      it and insert once to minimise reflows.
 *
 *  Q5. Attribute vs property?
 *   →  Attribute is in HTML markup; property is on the DOM
 *      object and reflects current state.
 *
 *  Q6. How to prevent XSS when rendering user content?
 *   →  Use textContent / escape HTML / sanitize (DOMPurify).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
