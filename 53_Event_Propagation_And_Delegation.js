/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║            EVENT PROPAGATION: BUBBLING, CAPTURING & DELEGATION            ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT IS EVENT PROPAGATION?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • When an event happens on an element, it doesn't stay
 *    there — it TRAVELS through the DOM tree in 3 phases.
 *
 *
 * THE 3 PHASES
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *            window
 *              │  ▲
 *          document  │
 *              │  │
 *            <html>  │
 *              │  │       ① CAPTURING phase  (top → down)  ▼
 *            <body>  │      ② TARGET phase    (at element)
 *              │  │       ③ BUBBLING phase   (bottom → up)  ▲
 *            <div>   │
 *              │  │
 *        ▼  <button>  ▲   ← you clicked here (target)
 *
 *  • By default listeners run in the BUBBLING phase.
 *  • To listen in capturing phase:
 *        el.addEventListener("click", fn, true)
 *        el.addEventListener("click", fn, { capture: true })
 *
 *
 * STOPPING PROPAGATION
 * ─────────────────────────────────────────────────────────────────────────────
 *   e.stopPropagation()          → stop moving to next element
 *   e.stopImmediatePropagation() → also stop OTHER listeners on
 *                                  the SAME element
 *   e.preventDefault()           → stops default action only
 *                                  (does NOT stop propagation)
 *
 *  Events that DON'T bubble: focus, blur, mouseenter,
 *  mouseleave, load, unload, scroll (on elements)
 *
 *
 * EVENT DELEGATION ★
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Instead of adding a listener to EVERY child, add ONE
 *    listener to the PARENT and use e.target to know which
 *    child was clicked (works because of bubbling).
 *
 *      ✘ 1000 listeners             ✔ 1 listener
 *      li ← click                   ul ← click
 *      li ← click                    ├ li
 *      li ← click                    ├ li   e.target tells
 *      ...                           └ li   which one
 *
 *  BENEFITS
 *   ✔ Less memory, better performance
 *   ✔ Works for elements added LATER (dynamic content)
 *   ✔ Less code
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <h3>1. Bubbling & Capturing (click the button)</h3>
  <div id="grandparent" class="box">Grandparent
    <div id="parent" class="box">Parent
      <button id="child">Child button</button>
    </div>
  </div>

  <h3>2. stopPropagation</h3>
  <div id="card" class="box">Card (click opens details)
    <button id="likeBtn">❤ Like (doesn't open card)</button>
  </div>

  <h3>3. Event delegation</h3>
  <input id="todoInput" placeholder="New todo" /> <button id="addTodo">Add</button>
  <ul id="todoList">
    <li>Learn bubbling <button class="delete">✖</button></li>
    <li>Learn delegation <button class="delete">✖</button></li>
  </ul>

  <h3>4. Click outside to close</h3>
  <button id="menuBtn">Open menu</button>
  <div id="menu" class="box hidden">I am a dropdown. Click anywhere outside to close.</div>
`;


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Bubbling (default)
// ─────────────────────────────────────────────────────────────────────────────
const gp = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

gp.addEventListener("click", () => console.log("🫧 bubble: grandparent"));
parent.addEventListener("click", () => console.log("🫧 bubble: parent"));
child.addEventListener("click", () => console.log("🎯 target: child"));
// Click child → child → parent → grandparent


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Capturing
// ─────────────────────────────────────────────────────────────────────────────
gp.addEventListener("click", () => console.log("⬇ capture: grandparent"), true);
parent.addEventListener("click", () => console.log("⬇ capture: parent"), { capture: true });
/*
 *  Click child → full order:
 *    ⬇ capture: grandparent
 *    ⬇ capture: parent
 *    🎯 target: child
 *    🫧 bubble: parent
 *    🫧 bubble: grandparent
 */

// e.eventPhase: 1 = capturing, 2 = at target, 3 = bubbling
document.addEventListener("click", (e) => console.log("document sees click, phase =", e.eventPhase));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: stopPropagation
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("card").addEventListener("click", () => alert("📄 Opening card details..."));
document.getElementById("likeBtn").addEventListener("click", (e) => {
    e.stopPropagation();                 // card listener will NOT fire
    e.currentTarget.textContent = "❤️ Liked!";
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: stopImmediatePropagation
// ─────────────────────────────────────────────────────────────────────────────
child.addEventListener("click", (e) => {
    // uncomment → the next listener on child won't run:
    // e.stopImmediatePropagation();
});
child.addEventListener("click", () => console.log("🎯 second listener on child"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Event delegation — todo list
// ─────────────────────────────────────────────────────────────────────────────
const todoList = document.getElementById("todoList");

// ONE listener handles delete + toggle for ALL current & future items
todoList.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".delete");
    if (deleteBtn) {
        deleteBtn.closest("li").remove();
        console.log("🗑 deleted via delegation");
        return;
    }
    const li = e.target.closest("li");
    if (li && todoList.contains(li)) {
        li.style.textDecoration = li.style.textDecoration ? "" : "line-through";
    }
});

document.getElementById("addTodo").addEventListener("click", () => {
    const input = document.getElementById("todoInput");
    if (!input.value.trim()) return;
    const li = document.createElement("li");
    li.textContent = input.value + " ";
    const btn = document.createElement("button");
    btn.className = "delete";
    btn.textContent = "✖";
    li.append(btn);
    todoList.append(li);       // no new listener needed! ✔
    input.value = "";
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Delegation with data-action attributes
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").insertAdjacentHTML(
    "beforeend",
    `<h3>5. data-action delegation</h3>
     <div id="toolbar">
       <button data-action="save">Save</button>
       <button data-action="load">Load</button>
       <button data-action="reset">Reset</button>
     </div>`
);
const actions = {
    save: () => console.log("💾 saving..."),
    load: () => console.log("📂 loading..."),
    reset: () => console.log("♻ resetting..."),
};
document.getElementById("toolbar").addEventListener("click", (e) => {
    const action = e.target.dataset.action;
    actions[action]?.();
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Click outside to close (uses bubbling)
// ─────────────────────────────────────────────────────────────────────────────
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("hidden");
});
document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) menu.classList.add("hidden");
});


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Phases: capturing (down) → target → bubbling (up).
 *  2. Listeners default to bubbling; pass true/{capture:true}
 *     for capturing.
 *  3. stopPropagation stops travel; preventDefault stops the
 *     browser's default action — they're different.
 *  4. Use delegation for lists/tables/dynamic content.
 *  5. In delegation use e.target.closest(selector) — the click
 *     may land on a nested child (icon/span).
 *  6. Not all events bubble (focus, blur, mouseenter...) — use
 *     focusin/focusout for delegation.
 *  7. Avoid overusing stopPropagation — it can break analytics
 *     and other delegated handlers.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What is event bubbling?
 *   →  Event goes from the target element up through its
 *      ancestors to document/window.
 *
 *  Q2. What is event capturing (trickling)?
 *   →  Event goes from window down to the target before
 *      bubbling; listen with capture: true.
 *
 *  Q3. What is event delegation? Benefits?
 *   →  One listener on a parent handles events of children
 *      via e.target. Less memory, handles dynamic elements.
 *
 *  Q4. stopPropagation vs stopImmediatePropagation?
 *   →  stopPropagation stops other elements' listeners;
 *      stopImmediatePropagation also stops remaining
 *      listeners on the same element.
 *
 *  Q5. stopPropagation vs preventDefault?
 *   →  First stops event travel; second cancels default
 *      browser behaviour (e.g. link navigation).
 *
 *  Q6. Which events don't bubble?
 *   →  focus, blur, mouseenter, mouseleave, load, unload...
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
