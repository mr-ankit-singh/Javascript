/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║         WEB COMPONENTS — CUSTOM ELEMENTS, SHADOW DOM & TEMPLATES          ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WHAT ARE WEB COMPONENTS?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A set of NATIVE browser APIs to build your own reusable HTML tags —
 *    like <user-card> or <star-rating> — with no framework.
 *  • Work everywhere: plain HTML, React, Vue, Angular...
 *
 *  3 MAIN TECHNOLOGIES
 *   1. Custom Elements  → define a new tag with a JS class
 *   2. Shadow DOM       → private, encapsulated DOM + CSS for the element
 *   3. <template>/<slot>→ reusable markup & placeholders for user content
 *
 *
 * CUSTOM ELEMENT LIFECYCLE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   class MyEl extends HTMLElement { ... }
 *   customElements.define("my-el", MyEl);     ← name MUST contain a "-"
 *
 *     constructor()               → element created (set up state, shadow)
 *          │
 *     connectedCallback()         → added to the page (render, listeners)
 *          │
 *     attributeChangedCallback()  → a watched attribute changed
 *          │                        (list them in static observedAttributes)
 *     disconnectedCallback()      → removed from page (cleanup!)
 *
 *
 * SHADOW DOM
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   <user-card>                     ← "shadow host" (in normal DOM)
 *     #shadow-root (open)           ← separate DOM tree
 *        <style> h3 { color: red } </style>   ← CSS stays INSIDE
 *        <h3>...</h3>
 *        <slot></slot>              ← user's child content appears here
 *   </user-card>
 *
 *   ✔ Page CSS doesn't leak in, component CSS doesn't leak out.
 *   ✔ querySelector from the page can't reach inside the shadow root.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <h3>1. Simple custom element</h3>
  <hello-world></hello-world>

  <h3>2. Attributes + Shadow DOM + slot</h3>
  <user-card name="Ankit Singh" role="Frontend Dev">
    <p>Loves JavaScript ☕</p>
  </user-card>
  <user-card name="Nandini Jain" role="Backend Dev"></user-card>
  <button id="renameBtn">Change first card's name</button>
  <p style="color:green">
    h3 { color: green } on the page does NOT affect cards ↑</p>
  <style>h3 { color: green; }</style>

  <h3>3. Interactive component with custom events</h3>
  <star-rating value="3"></star-rating>
  <p>Selected: <b id="ratingOut">3</b></p>

  <h3>4. &lt;template&gt; cloning</h3>
  <template id="row-tpl">
    <li><b class="t"></b> — <span class="d"></span></li>
  </template>
  <ul id="tplList"></ul>

  <button id="removeBtn">Remove star-rating (see disconnectedCallback)</button>
`;


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: The simplest custom element
// ─────────────────────────────────────────────────────────────────────────────
class HelloWorld extends HTMLElement {
    connectedCallback() {
        this.textContent = "👋 Hello from a custom element!";
    }
}
customElements.define("hello-world", HelloWorld);


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Attributes, Shadow DOM, scoped CSS & <slot>
// ─────────────────────────────────────────────────────────────────────────────
class UserCard extends HTMLElement {
    static observedAttributes = ["name", "role"];   // attributes to watch

    constructor() {
        super();                                    // always call super() first
        this.attachShadow({ mode: "open" });        // creates this.shadowRoot
    }
    connectedCallback() {
        this.render();
        console.log("connected:", this.getAttribute("name"));
    }
    attributeChangedCallback(attr, oldVal, newVal) {
        console.log(`attribute ${attr}: ${oldVal} → ${newVal}`);
        if (this.isConnected) this.render();
    }
    render() {
        const name = this.getAttribute("name") ?? "Anonymous";
        const role = this.getAttribute("role") ?? "";
        this.shadowRoot.innerHTML = `
          <style>
            :host { display: block; border: 1px solid #8886;
                    border-radius: 10px;
                    padding: 10px 14px; margin: 8px 0; max-width: 320px; }
            h3 { margin: 0; color: #5b5bd6; }      /* only affects THIS card */
            small { opacity: .7; }
          </style>
          <h3></h3>
          <small></small>
          <slot><em>No bio provided</em></slot>    <!-- fallback content -->
        `;
        this.shadowRoot.querySelector("h3").textContent = name;   // safe text
        this.shadowRoot.querySelector("small").textContent = role;
    }
}
customElements.define("user-card", UserCard);

document.getElementById("renameBtn").onclick = () => {
    document.querySelector("user-card").setAttribute("name", "Ankit Singh (updated)");
};
const inside = document.querySelector("user-card h3");
console.log("page can't see inside shadow:", inside); // null
// → null


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Interactive component — properties, events, cleanup
// ─────────────────────────────────────────────────────────────────────────────
class StarRating extends HTMLElement {
    static observedAttributes = ["value"];
    #onClick = (e) => {
        const star = e.target.closest("button");
        if (!star) return;
        this.value = Number(star.dataset.v);
        // Custom event so the outside world can react
        this.dispatchEvent(new CustomEvent("rating-change", {
            detail: { value: this.value },
            bubbles: true,
            composed: true,  // crosses the shadow boundary
        }));
    };
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }
    get value() { return Number(this.getAttribute("value") ?? 0); }
    // property ⇄ attribute sync
    set value(v) { this.setAttribute("value", v); }

    connectedCallback() {
        this.shadowRoot.addEventListener("click", this.#onClick);
        this.render();
    }
    disconnectedCallback() {
        this.shadowRoot.removeEventListener("click", this.#onClick);
        console.log("star-rating removed → listeners cleaned up ✔");
    }
    attributeChangedCallback() { this.render(); }
    render() {
        const stars = [1, 2, 3, 4, 5]
            .map((v) => {
                const icon = v <= this.value ? "★" : "☆";
                const label = `${v} stars`;
                const attrs = `data-v="${v}" aria-label="${label}"`;
                return `<button ${attrs}>${icon}</button>`;
            })
            .join("");
        this.shadowRoot.innerHTML = `
          <style>button { font-size: 24px; border: none; background: none;
                          cursor: pointer; color: #e0a800; }</style>
          ${stars}`;
    }
}
customElements.define("star-rating", StarRating);

document.addEventListener("rating-change", (e) => {
    document.getElementById("ratingOut").textContent = e.detail.value;
});
document.getElementById("removeBtn").onclick = () =>
    document.querySelector("star-rating")?.remove();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: <template> — define markup once, clone many times
// ─────────────────────────────────────────────────────────────────────────────
const tpl = document.getElementById("row-tpl");
[
    ["Custom Elements", "your own tags"],
    ["Shadow DOM", "encapsulated DOM & CSS"],
    ["Templates", "inert reusable markup"],
].forEach(([title, desc]) => {
    const row = tpl.content.cloneNode(true);       // deep clone of fragment
    row.querySelector(".t").textContent = title;
    row.querySelector(".d").textContent = desc;
    document.getElementById("tplList").append(row);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Useful registry APIs
// ─────────────────────────────────────────────────────────────────────────────
console.log("is user-card defined?", !!customElements.get("user-card"));
// → true
customElements.whenDefined("star-rating")
    .then(() => console.log("star-rating ready"));
try {
    // ✘ twice
    customElements.define("user-card", class extends HTMLElement {});
} catch (e) {
    console.log("define twice →", e.name);  // NotSupportedError
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Custom element names MUST contain a hyphen (<my-card>).
 *  2. Call super() first in the constructor; render in connectedCallback.
 *  3. List attributes in static observedAttributes to get change callbacks.
 *  4. Clean up listeners/timers in disconnectedCallback.
 *  5. Shadow DOM scopes CSS & DOM; use :host to style the element itself.
 *  6. <slot> shows the user's child content; give it fallback content.
 *  7. Custom events need { bubbles: true, composed: true } to leave the
 *     shadow root.
 *  8. A tag name can only be defined once per page.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. What are Web Components?
 *   →  Native APIs (Custom Elements, Shadow DOM, templates/slots) to build
 *      reusable, encapsulated HTML elements.
 *
 *  Q2. What is the Shadow DOM?
 *   →  A hidden, separate DOM tree attached to an element whose styles and
 *      structure are isolated from the main document.
 *
 *  Q3. Name the custom element lifecycle callbacks.
 *   →  constructor, connectedCallback, disconnectedCallback,
 *      attributeChangedCallback (+ adoptedCallback).
 *
 *  Q4. open vs closed shadow root?
 *   →  open: accessible via el.shadowRoot; closed: el.shadowRoot is null.
 *
 *  Q5. Web Components vs React components?
 *   →  Web Components are browser-native & framework-agnostic; React adds
 *      state management, virtual DOM and a large ecosystem.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
