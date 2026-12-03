/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                         EVENTS & EVENT LISTENERS                          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT IS AN EVENT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • An action or occurrence in the browser: a click, key
 *    press, form submit, page load, scroll, resize...
 *  • JS can LISTEN for events and RUN code (event handler)
 *    when they happen → interactive pages.
 *
 *
 * 3 WAYS TO HANDLE EVENTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. HTML attribute   <button onclick="hi()">      ✘ avoid
 *   2. DOM property     btn.onclick = fn              ✘ only ONE
 *   3. addEventListener btn.addEventListener("click", fn)  ✔
 *        • multiple handlers allowed
 *        • options: { once, capture, passive, signal }
 *        • removable with removeEventListener
 *
 *
 * COMMON EVENT TYPES
 * ─────────────────────────────────────────────────────────────────────────────
 *  MOUSE    click, dblclick, contextmenu, mousedown, mouseup,
 *           mousemove, mouseenter, mouseleave, mouseover,
 *           mouseout, wheel
 *  KEYBOARD keydown, keyup  (keypress is deprecated)
 *  FORM     submit, input, change, focus, blur, focusin,
 *           focusout, reset, invalid
 *  WINDOW   load, DOMContentLoaded, resize, scroll,
 *           beforeunload, online, offline, visibilitychange
 *  POINTER  pointerdown, pointermove, pointerup (mouse+touch+pen)
 *  TOUCH    touchstart, touchmove, touchend
 *  CLIPBOARD copy, cut, paste
 *  DRAG     dragstart, dragover, drop
 *
 *
 * THE EVENT OBJECT (e) — key properties
 * ─────────────────────────────────────────────────────────────────────────────
 *   e.type             "click"
 *   e.target           element that TRIGGERED the event
 *   e.currentTarget    element the listener is ATTACHED to
 *   e.preventDefault() stop default browser action
 *   e.stopPropagation() stop bubbling (file 53)
 *   e.clientX/Y        mouse position (viewport)
 *   e.key / e.code     "a" / "KeyA"
 *   e.ctrlKey, shiftKey, altKey, metaKey
 *   e.timeStamp
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <button id="btn1">Click me</button>
  <button id="btn2">Property handler</button>
  <button id="onceBtn">Only once</button>
  <button id="removeBtn">Removable listener</button>
  <a id="link" href="https://example.com">Link (default prevented)</a>
  <div id="hoverBox" class="box">Hover / move mouse here</div>
  <p>Mouse: <span id="coords">-</span></p>
  <input id="keyInput" placeholder="Type here (try Ctrl+S, Enter, Esc)" size="40" />
  <p>Last key: <span id="keyInfo">-</span></p>
  <input id="liveInput" placeholder="input event (live)" />
  <select id="sizeSelect"><option>S</option><option>M</option><option>L</option></select>
  <p id="output"></p>
`;
const output = document.getElementById("output");
const log = (msg) => { output.textContent = msg; console.log(msg); };


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: addEventListener (recommended)
// ─────────────────────────────────────────────────────────────────────────────
const btn1 = document.getElementById("btn1");
btn1.addEventListener("click", () => log("Handler 1: clicked!"));
btn1.addEventListener("click", (e) => console.log("Handler 2: also runs ✔", e.type)); // multiple OK


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: onclick property — only ONE handler
// ─────────────────────────────────────────────────────────────────────────────
const btn2 = document.getElementById("btn2");
btn2.onclick = () => log("first onclick");
btn2.onclick = () => log("second onclick replaced the first ✘");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Options — once, and removeEventListener
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("onceBtn").addEventListener("click", () => log("I run only ONCE 🎯"), { once: true });

const removeBtn = document.getElementById("removeBtn");
function handleRemove() {
    log("Clicked — now removing this listener");
    removeBtn.removeEventListener("click", handleRemove); // must be SAME function reference
}
removeBtn.addEventListener("click", handleRemove);
// ✘ removeEventListener("click", () => {...}) never works —
//   a new arrow function is a different reference

// AbortController can remove many listeners at once
const controller = new AbortController();
window.addEventListener("resize", () => console.log("resized"), { signal: controller.signal });
setTimeout(() => controller.abort(), 10000); // removes listener after 10s


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: The event object & preventDefault
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("link").addEventListener("click", (e) => {
    e.preventDefault();                          // stop navigation
    log(`Navigation prevented. target=${e.target.tagName}, type=${e.type}`);
});

// target vs currentTarget
document.getElementById("hoverBox").innerHTML += ` <b id="inner">(inner bold)</b>`;
document.getElementById("hoverBox").addEventListener("click", (e) => {
    console.log("target:", e.target.id || e.target.tagName, "| currentTarget:", e.currentTarget.id);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Mouse events
// ─────────────────────────────────────────────────────────────────────────────
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseenter", () => hoverBox.classList.add("highlight"));
hoverBox.addEventListener("mouseleave", () => hoverBox.classList.remove("highlight"));
hoverBox.addEventListener("mousemove", (e) => {
    document.getElementById("coords").textContent = `x=${e.offsetX}, y=${e.offsetY}`;
});
hoverBox.addEventListener("dblclick", () => log("Double clicked 🖱️🖱️"));
hoverBox.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    log("Custom right-click menu could open here");
});
/*
 *  mouseenter/leave → do NOT bubble, fire only for the element
 *  mouseover/out    → bubble, fire again for child elements
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Keyboard events
// ─────────────────────────────────────────────────────────────────────────────
const keyInput = document.getElementById("keyInput");
keyInput.addEventListener("keydown", (e) => {
    document.getElementById("keyInfo").textContent = `key="${e.key}" code="${e.code}" ctrl=${e.ctrlKey} shift=${e.shiftKey}`;
    if (e.key === "Enter") log(`Submitted: ${keyInput.value}`);
    if (e.key === "Escape") keyInput.value = "";
    if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();                   // block browser "Save page"
        log("💾 Ctrl+S intercepted");
    }
});
/*
 *   e.key  → the character / meaning ("a", "A", "Enter")
 *   e.code → physical key ("KeyA") — same for a/A
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: input vs change
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("liveInput").addEventListener("input", (e) => {
    log(`input (every keystroke): ${e.target.value}`);
});
document.getElementById("liveInput").addEventListener("change", (e) => {
    console.log(`change (on blur / commit): ${e.target.value}`);
});
document.getElementById("sizeSelect").addEventListener("change", (e) => log(`Size selected: ${e.target.value}`));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Focus & blur
// ─────────────────────────────────────────────────────────────────────────────
keyInput.addEventListener("focus", () => (keyInput.style.outline = "2px solid #5b5bd6"));
keyInput.addEventListener("blur", () => (keyInput.style.outline = ""));
// focus/blur don't bubble; focusin/focusout do


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Window / document events
// ─────────────────────────────────────────────────────────────────────────────
document.addEventListener("visibilitychange", () => console.log("Tab visible?", !document.hidden));
window.addEventListener("scroll", () => {}, { passive: true }); // passive = won't call preventDefault (smoother)
window.addEventListener("online", () => log("Back online 🌐"));
window.addEventListener("offline", () => log("You are offline 📴"));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 10: `this` in event handlers
// ─────────────────────────────────────────────────────────────────────────────
btn1.addEventListener("click", function () {
    console.log("regular fn → this =", this.id);   // btn1 (element)
});
btn1.addEventListener("click", () => {
    console.log("arrow fn → this =", this === window ? "window" : this); // outer this
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 11: Custom events
// ─────────────────────────────────────────────────────────────────────────────
document.addEventListener("cart:add", (e) => log(`🛒 Added ${e.detail.item} (qty ${e.detail.qty})`));
setTimeout(() => {
    document.dispatchEvent(new CustomEvent("cart:add", { detail: { item: "Laptop", qty: 1 } }));
}, 1500);

// Trigger events programmatically
setTimeout(() => btn1.click(), 2500);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Use addEventListener — supports many handlers & options.
 *  2. removeEventListener needs the SAME function reference.
 *  3. e.target = origin; e.currentTarget = where listener is.
 *  4. preventDefault stops default actions (links, submit).
 *  5. input fires every change; change fires on commit/blur.
 *  6. Use e.key for characters, e.code for physical keys.
 *  7. Arrow handlers don't get `this` = element; use
 *     e.currentTarget instead.
 *  8. { passive: true } for scroll/touch → better performance.
 *  9. Remove listeners you don't need (avoid memory leaks).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. addEventListener vs onclick?
 *   →  addEventListener allows multiple handlers, options
 *      (once, capture, passive) and removal; onclick allows
 *      only one handler (overwritten).
 *
 *  Q2. e.target vs e.currentTarget?
 *   →  target: element where the event originated.
 *      currentTarget: element whose listener is running.
 *
 *  Q3. What does preventDefault do?
 *   →  Cancels the browser's default action for the event.
 *
 *  Q4. input vs change event?
 *   →  input fires on every value change; change fires when
 *      the value is committed (blur/enter/select change).
 *
 *  Q5. mouseenter vs mouseover?
 *   →  mouseenter doesn't bubble & ignores children;
 *      mouseover bubbles and fires for children too.
 *
 *  Q6. How to create a custom event?
 *   →  new CustomEvent("name", { detail }) + dispatchEvent().
 *
 *  Q7. keydown vs keyup vs keypress?
 *   →  keydown on press (repeats), keyup on release; keypress
 *      is deprecated.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
