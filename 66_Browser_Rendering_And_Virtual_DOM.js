/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                BROWSER RENDERING, REAL DOM vs VIRTUAL DOM                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * HOW A BROWSER RENDERS A PAGE (Critical Rendering Path)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   HTML ─parse─► DOM ───┐
 *                        ├──► RENDER TREE ─► LAYOUT ─► PAINT ─► COMPOSITE
 *   CSS  ─parse─► CSSOM ─┘    (visible      (reflow:  (pixels) (GPU
 *                              nodes +       size &             layers)
 *                              styles)       position)
 *
 *   JS can block parsing (unless defer/async) and can modify
 *   DOM/CSSOM → which may trigger layout and paint again.
 *
 *
 * REFLOW vs REPAINT
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────┬──────────────────────────────┬──────────────┐
 *  │              │ Triggered by                 │ Cost         │
 *  ├──────────────┼──────────────────────────────┼──────────────┤
 *  │ REFLOW       │ size/position/layout change: │ 🔴 Expensive │
 *  │ (Layout)     │ width, height, margin, font, │ (affects     │
 *  │              │ adding/removing elements,    │  children &  │
 *  │              │ reading offsetWidth etc.     │  ancestors)  │
 *  ├──────────────┼──────────────────────────────┼──────────────┤
 *  │ REPAINT      │ visual-only change: color,   │ 🟠 Medium    │
 *  │              │ background, visibility       │              │
 *  ├──────────────┼──────────────────────────────┼──────────────┤
 *  │ COMPOSITE    │ transform, opacity           │ 🟢 Cheap     │
 *  │ only         │ (GPU layers)                 │ (best for    │
 *  │              │                              │  animations) │
 *  └──────────────┴──────────────────────────────┴──────────────┘
 *
 *
 * REAL DOM
 * ─────────────────────────────────────────────────────────────────────────────
 *  • The actual browser DOM tree.
 *  • Updating it directly is fine for small changes, but many
 *    unbatched updates → many reflows/repaints → slow UI.
 *  • Manually tracking WHAT changed is hard in big apps.
 *
 *
 * VIRTUAL DOM (React, Vue, Preact)
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A lightweight JS OBJECT copy of the DOM, kept in memory.
 *  • On state change:
 *      1. Create a NEW virtual tree (render)
 *      2. DIFF new vs old virtual tree (reconciliation)
 *      3. PATCH only the changed parts to the real DOM (commit)
 *
 *     state change
 *          │
 *          ▼
 *     new VDOM ──diff──► old VDOM
 *          │
 *          ▼  minimal patches
 *       REAL DOM  (only changed nodes updated)
 *
 *  ✔ Declarative UI: describe WHAT the UI should be, the
 *    library figures out HOW to update.
 *  ✔ Batches updates → fewer reflows.
 *  ✘ Not "always faster" than hand-optimised DOM code — the
 *    diffing itself costs CPU. Svelte/Solid skip VDOM entirely
 *    with compile-time / fine-grained reactivity.
 *
 *
 * REAL DOM vs VIRTUAL DOM
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────────┬────────────────────┬────────────────────┐
 *  │                      │ Real DOM           │ Virtual DOM        │
 *  ├──────────────────────┼────────────────────┼────────────────────┤
 *  │ What                 │ Browser's tree     │ JS object copy     │
 *  │ Update cost          │ High (layout/paint)│ Low (just objects) │
 *  │ Direct HTML update   │ ✔                  │ ✘ (via patches)    │
 *  │ Memory               │ Browser-managed    │ Extra JS memory    │
 *  │ Batching             │ Manual             │ Automatic          │
 *  └──────────────────────┴────────────────────┴────────────────────┘
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Build a tiny Virtual DOM — h() creates VNodes
// ─────────────────────────────────────────────────────────────────────────────
/*  A VNode is just a plain object describing an element. */
function h(type, props = {}, ...children) {
    return { type, props: props || {}, children: children.flat() };
}

const vApp1 = h("div", { id: "app" },
    h("h1", null, "Todo List"),
    h("ul", null,
        h("li", { class: "done" }, "Learn JS"),
        h("li", null, "Learn React"),
    ),
);
console.log("VNode tree:", JSON.stringify(vApp1, null, 1).slice(0, 220) + " ...");


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Render VNodes to an HTML string (works in Node)
// ─────────────────────────────────────────────────────────────────────────────
function renderToString(vnode) {
    if (typeof vnode === "string" || typeof vnode === "number") return String(vnode);
    const attrs = Object.entries(vnode.props).map(([k, v]) => ` ${k}="${v}"`).join("");
    return `<${vnode.type}${attrs}>${vnode.children.map(renderToString).join("")}</${vnode.type}>`;
}
console.log(renderToString(vApp1));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Diff algorithm — find minimal changes
// ─────────────────────────────────────────────────────────────────────────────
function diff(oldNode, newNode, path = "root") {
    const patches = [];
    if (oldNode === undefined) {
        patches.push({ type: "CREATE", path, node: newNode });
    } else if (newNode === undefined) {
        patches.push({ type: "REMOVE", path });
    } else if (typeof oldNode !== typeof newNode ||
               (typeof oldNode === "string" && oldNode !== newNode) ||
               oldNode.type !== newNode.type) {
        patches.push({ type: "REPLACE", path, node: newNode });
    } else if (typeof newNode === "object") {
        // compare props
        const allProps = new Set([...Object.keys(oldNode.props), ...Object.keys(newNode.props)]);
        for (const key of allProps) {
            if (oldNode.props[key] !== newNode.props[key]) {
                patches.push({ type: "PROPS", path, key, value: newNode.props[key] });
            }
        }
        // compare children recursively
        const max = Math.max(oldNode.children.length, newNode.children.length);
        for (let i = 0; i < max; i++) {
            patches.push(...diff(oldNode.children[i], newNode.children[i], `${path}>${newNode.type}[${i}]`));
        }
    }
    return patches;
}

// New state: second item done + new item added + title same
const vApp2 = h("div", { id: "app" },
    h("h1", null, "Todo List"),
    h("ul", null,
        h("li", { class: "done" }, "Learn JS"),
        h("li", { class: "done" }, "Learn React"),
        h("li", null, "Get a job 🎯"),
    ),
);
const patches = diff(vApp1, vApp2);
console.log(`\n${patches.length} patches instead of re-rendering everything:`);
patches.forEach((p) => console.log(" •", p.type, p.path, p.key ?? "", p.value ?? (p.node ? renderToString(p.node) : "")));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Keys in lists — why React asks for `key`
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Without keys, diffing compares children by INDEX:
 *     old: [A, B, C]        new: [X, A, B, C]   (insert at start)
 *     index 0: A→X ✘ replace, 1: B→A ✘, 2: C→B ✘, 3: create C
 *     → 4 operations!
 *
 *   With keys, items are matched by identity:
 *     key A ↔ A, B ↔ B, C ↔ C, X is new → 1 insert ✔
 *
 *   ⚠ Don't use array index as key when list can reorder.
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Mount to the real DOM (browser only)
// ─────────────────────────────────────────────────────────────────────────────
function createElement(vnode) {
    if (typeof vnode === "string") return document.createTextNode(vnode);
    const el = document.createElement(vnode.type);
    Object.entries(vnode.props).forEach(([k, v]) => el.setAttribute(k, v));
    vnode.children.map(createElement).forEach((child) => el.appendChild(child));
    return el;
}
if (typeof document !== "undefined") {
    document.body.appendChild(createElement(vApp2));
} else {
    console.log("\n(createElement → real DOM runs in the browser)");
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Avoiding reflows in vanilla JS (reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  ✘ for (...) list.innerHTML += "<li>..</li>";  // re-parse + reflow each time
 *  ✔ build string/fragment → insert once
 *
 *  ✘ el.style.left = x + "px";                     // layout each frame
 *  ✔ el.style.transform = `translateX(${x}px)`;    // composite only
 *
 *  ✘ read offsetHeight inside a write loop         // forced sync layout
 *  ✔ read all → then write all  (or requestAnimationFrame)
 *
 *  ✔ Toggle a class instead of changing many style props
 *  ✔ Use `will-change: transform` sparingly for heavy animations
 *  ✔ Hide (display:none), make many changes, then show
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Rendering: DOM + CSSOM → Render tree → Layout → Paint
 *     → Composite.
 *  2. Reflow (layout) is the most expensive step; transform &
 *     opacity changes are the cheapest.
 *  3. Reading layout props (offsetWidth, getBoundingClientRect)
 *     after writes forces synchronous reflow.
 *  4. Virtual DOM = JS objects + diff + minimal patches.
 *  5. VDOM's real win is DECLARATIVE code with good-enough
 *     performance, not raw speed.
 *  6. Keys help the diff match list items correctly.
 *  7. CSS in <head>, JS with defer → faster first render.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Explain the critical rendering path.
 *   →  Parse HTML→DOM, CSS→CSSOM, combine into render tree,
 *      layout (geometry), paint (pixels), composite (layers).
 *
 *  Q2. Reflow vs repaint?
 *   →  Reflow recalculates layout (size/position) — costly.
 *      Repaint redraws visuals (color) without layout changes.
 *
 *  Q3. What is the Virtual DOM?
 *   →  An in-memory JS representation of the UI that is
 *      diffed against the previous version to apply minimal
 *      updates to the real DOM.
 *
 *  Q4. Is the Virtual DOM faster than the real DOM?
 *   →  Not inherently. It avoids unnecessary updates and
 *      batches them, giving good performance with declarative
 *      code; hand-tuned DOM code can be faster.
 *
 *  Q5. What is reconciliation?
 *   →  React's process of diffing the new VDOM with the old
 *      one and deciding which real DOM updates are needed.
 *
 *  Q6. Why are keys important in lists?
 *   →  They let the diff identify which items changed, moved,
 *      or were added/removed, avoiding needless re-renders.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
