/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                        DOM TRAVERSAL (NAVIGATION)                         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT IS DOM TRAVERSAL?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Moving around the DOM tree from one node to another:
 *    up to parents, down to children, sideways to siblings.
 *
 *
 * NAVIGATION PROPERTIES
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *                     parentNode / parentElement
 *                               ▲
 *                               │
 *   previousSibling  ◄───── [ ELEMENT ] ─────►  nextSibling
 *   previousElementSibling      │          nextElementSibling
 *                               ▼
 *            childNodes / children
 *            firstChild / firstElementChild
 *            lastChild  / lastElementChild
 *
 *
 *  ┌───────────────────────┬─────────────────────────────────┐
 *  │ ALL NODES (incl. text │ ELEMENT NODES ONLY ✔            │
 *  │ & comments)           │                                 │
 *  ├───────────────────────┼─────────────────────────────────┤
 *  │ parentNode            │ parentElement                   │
 *  │ childNodes (NodeList) │ children (HTMLCollection)       │
 *  │ firstChild            │ firstElementChild               │
 *  │ lastChild             │ lastElementChild                │
 *  │ nextSibling           │ nextElementSibling              │
 *  │ previousSibling       │ previousElementSibling          │
 *  │ —                     │ childElementCount               │
 *  └───────────────────────┴─────────────────────────────────┘
 *
 *  ⚠ Whitespace/newlines between tags are TEXT NODES — that's
 *    why firstChild often returns "#text". Use *Element*
 *    versions to skip them.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <div id="family" class="box">
    <h3>Family Tree</h3>
    <ul id="kids">
      <!-- a comment node -->
      <li>First child</li>
      <li id="middle">Middle child <span class="tag">⭐</span></li>
      <li>Last child</li>
    </ul>
  </div>
`;

const middle = document.getElementById("middle");
const kids = document.getElementById("kids");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Going UP — parents
// ─────────────────────────────────────────────────────────────────────────────
console.log(middle.parentNode);              // <ul id="kids">
console.log(middle.parentElement.id);        // kids
console.log(middle.parentElement.parentElement.id); // family
console.log(document.documentElement.parentNode);    // #document
console.log(document.documentElement.parentElement); // null (document isn't an element)

// closest() → find nearest matching ancestor
const tag = document.querySelector(".tag");
console.log(tag.closest(".box").id);         // family


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Going DOWN — children
// ─────────────────────────────────────────────────────────────────────────────
console.log("childNodes:", kids.childNodes);           // text, comment, li, text, li ...
console.log("childNodes length:", kids.childNodes.length);
console.log("children:", kids.children);               // only <li> elements
console.log("children length:", kids.children.length); // 3
console.log("childElementCount:", kids.childElementCount);

console.log(kids.firstChild);                // #text (whitespace) ⚠
console.log(kids.firstElementChild.textContent); // First child ✔
console.log(kids.lastElementChild.textContent);  // Last child

console.log(kids.hasChildNodes());           // true


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Going SIDEWAYS — siblings
// ─────────────────────────────────────────────────────────────────────────────
console.log(middle.previousElementSibling.textContent); // First child
console.log(middle.nextElementSibling.textContent);     // Last child
console.log(middle.nextSibling);                        // #text ⚠
console.log(kids.lastElementChild.nextElementSibling);  // null


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Inspecting node types
// ─────────────────────────────────────────────────────────────────────────────
kids.childNodes.forEach((node) => {
    const types = { 1: "ELEMENT", 3: "TEXT", 8: "COMMENT" };
    console.log(types[node.nodeType], JSON.stringify(node.nodeName), JSON.stringify(node.textContent.trim()));
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Loop through children
// ─────────────────────────────────────────────────────────────────────────────
for (const child of kids.children) {
    child.style.borderLeft = "4px solid #5b5bd6";
    child.style.paddingLeft = "6px";
}
[...kids.children].forEach((li, i) => (li.dataset.index = i));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Get ALL siblings of an element
// ─────────────────────────────────────────────────────────────────────────────
function getSiblings(el) {
    return [...el.parentElement.children].filter((c) => c !== el);
}
console.log("siblings of middle:", getSiblings(middle).map((s) => s.textContent));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Walk the whole subtree recursively
// ─────────────────────────────────────────────────────────────────────────────
function walk(node, depth = 0) {
    if (node.nodeType === 1) {
        console.log(`${"  ".repeat(depth)}<${node.tagName.toLowerCase()}${node.id ? "#" + node.id : ""}>`);
        for (const child of node.children) walk(child, depth + 1);
    }
}
walk(document.getElementById("family"));

// Built-in walker: TreeWalker
const walker = document.createTreeWalker(document.getElementById("family"), NodeFilter.SHOW_TEXT);
const texts = [];
while (walker.nextNode()) if (walker.currentNode.textContent.trim()) texts.push(walker.currentNode.textContent.trim());
console.log("All text nodes:", texts);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: contains() — is X inside Y?
// ─────────────────────────────────────────────────────────────────────────────
console.log(kids.contains(tag));                     // true
console.log(tag.contains(kids));                     // false
// Common use: "click outside to close"
// document.addEventListener("click", (e) => {
//     if (!menu.contains(e.target)) close();
// });


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Whitespace between tags creates text nodes.
 *  2. Use children / firstElementChild / nextElementSibling to
 *     work with elements only.
 *  3. childNodes is a NodeList (has forEach); children is an
 *     HTMLCollection (convert to array).
 *  4. closest() goes UP; querySelector() goes DOWN.
 *  5. Navigation props return null at the edges — guard them.
 *  6. contains() checks descendant relationships.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. childNodes vs children?
 *   →  childNodes includes text & comment nodes; children
 *      includes only element nodes.
 *
 *  Q2. parentNode vs parentElement?
 *   →  Same for most elements; for <html>, parentNode is
 *      document while parentElement is null.
 *
 *  Q3. Why does firstChild return "#text"?
 *   →  The whitespace/newline before the first tag is a text
 *      node. Use firstElementChild.
 *
 *  Q4. How to get all siblings of an element?
 *   →  [...el.parentElement.children].filter(c => c !== el)
 *
 *  Q5. How to detect a click outside an element?
 *   →  document click listener + !el.contains(e.target).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
