/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                            FORMS & VALIDATION                             ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 *  ▶ RUN IN BROWSER: open playground.html → click this topic
 *
 * WORKING WITH FORMS
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Access a form:   document.forms.signup  /  getElementById
 *  • Access fields:   form.elements.email   /  form.email
 *  • Read values:
 *      text/email/textarea/select → el.value
 *      checkbox / radio           → el.checked
 *      multiple select            → [...el.selectedOptions]
 *      file                       → el.files
 *      number                     → el.valueAsNumber
 *  • Collect all:     new FormData(form)
 *
 *
 * FORM EVENTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   submit   → form submitted (Enter key or submit button)
 *              ALWAYS e.preventDefault() for JS handling
 *   input    → value changes (live)
 *   change   → value committed
 *   focus / blur  → field gains / loses focus
 *   reset    → form reset
 *   invalid  → built-in validation failed
 *
 *
 * VALIDATION LAYERS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. HTML5 attributes   required, type="email", minlength,
 *                         maxlength, min, max, pattern, step
 *   2. Constraint API     el.checkValidity(), el.validity,
 *                         el.setCustomValidity("msg"),
 *                         form.reportValidity()
 *   3. Custom JS logic    regex, cross-field checks
 *   4. SERVER-SIDE        ⚠ ALWAYS required — client checks can
 *                         be bypassed!
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 🛠 SETUP
// ─────────────────────────────────────────────────────────────────────────────
document.getElementById("app").innerHTML = `
  <form id="signup" name="signup" novalidate>
    <p><label>Name<br><input name="name" required minlength="3" /></label>
       <span class="error" data-for="name"></span></p>

    <p><label>Email<br><input name="email" type="email" required /></label>
       <span class="error" data-for="email"></span></p>

    <p><label>Password<br><input name="password" type="password" required minlength="8" /></label>
       <span class="error" data-for="password"></span>
       <br><small id="strength"></small></p>

    <p><label>Confirm Password<br><input name="confirm" type="password" required /></label>
       <span class="error" data-for="confirm"></span></p>

    <p><label>Age<br><input name="age" type="number" min="18" max="100" /></label>
       <span class="error" data-for="age"></span></p>

    <p>Gender:
       <label><input type="radio" name="gender" value="male" /> Male</label>
       <label><input type="radio" name="gender" value="female" /> Female</label>
       <label><input type="radio" name="gender" value="other" /> Other</label></p>

    <p>Skills:
       <label><input type="checkbox" name="skills" value="js" /> JS</label>
       <label><input type="checkbox" name="skills" value="react" /> React</label>
       <label><input type="checkbox" name="skills" value="node" /> Node</label></p>

    <p><label>City<br>
       <select name="city"><option value="">--select--</option><option>Delhi</option><option>Mumbai</option></select></label></p>

    <p><label>Bio (<span id="count">0</span>/100)<br>
       <textarea name="bio" maxlength="100" rows="2" cols="40"></textarea></label></p>

    <p><label><input type="checkbox" name="terms" required /> I accept terms</label>
       <span class="error" data-for="terms"></span></p>

    <button type="submit">Sign up</button> <button type="reset">Reset</button>
  </form>
  <pre id="result"></pre>
`;

const form = document.forms.signup;      // or document.getElementById("signup")


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Accessing form fields
// ─────────────────────────────────────────────────────────────────────────────
console.log(form.elements.length, "form elements");
console.log(form.elements.email.type);   // email
console.log(form.name.tagName);          // INPUT (form.<name> shortcut)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Validation helpers
// ─────────────────────────────────────────────────────────────────────────────
const showError = (field, msg) => {
    const span = form.querySelector(`.error[data-for="${field.name}"]`);
    if (span) span.textContent = msg;
    field.classList.toggle("invalid", !!msg);
    field.classList.toggle("valid", !msg);
    field.setAttribute("aria-invalid", !!msg);
};

const rules = {
    name: (v) => (v.trim().length < 3 ? "Name must be at least 3 characters" : ""),
    email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Enter a valid email" : ""),
    password: (v) =>
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(v)
            ? "8+ chars with upper, lower, number & symbol"
            : "",
    confirm: (v) => (v !== form.password.value ? "Passwords do not match" : ""),
    age: (v) => (v && (v < 18 || v > 100) ? "Age must be 18–100" : ""),
    terms: (_, el) => (!el.checked ? "You must accept the terms" : ""),
};

function validateField(field) {
    const rule = rules[field.name];
    if (!rule) return true;
    const msg = rule(field.value, field);
    showError(field, msg);
    return !msg;
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Live validation (input / blur)
// ─────────────────────────────────────────────────────────────────────────────
form.addEventListener("input", (e) => {
    if (e.target.classList.contains("invalid")) validateField(e.target); // re-check once touched
});
form.addEventListener("focusout", (e) => validateField(e.target));     // focusout bubbles ✔


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Password strength meter
// ─────────────────────────────────────────────────────────────────────────────
form.password.addEventListener("input", (e) => {
    const v = e.target.value;
    const score = [/.{8,}/, /[A-Z]/, /[a-z]/, /\d/, /[^\w\s]/].filter((r) => r.test(v)).length;
    const labels = ["", "Very weak 🔴", "Weak 🟠", "Okay 🟡", "Good 🟢", "Strong 💪"];
    document.getElementById("strength").textContent = labels[score];
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Character counter
// ─────────────────────────────────────────────────────────────────────────────
form.bio.addEventListener("input", (e) => {
    document.getElementById("count").textContent = e.target.value.length;
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Submit — validate all & collect data
// ─────────────────────────────────────────────────────────────────────────────
form.addEventListener("submit", (e) => {
    e.preventDefault();                         // stop page reload

    const fields = [...form.elements].filter((el) => el.name);
    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) {
        form.querySelector(".invalid")?.focus();
        return console.log("❌ Fix errors first");
    }

    // FormData collects everything
    const fd = new FormData(form);
    const data = Object.fromEntries(fd);        // ⚠ keeps only LAST value of same-name fields
    data.skills = fd.getAll("skills");          // all checked checkboxes
    data.terms = form.terms.checked;
    delete data.confirm;
    delete data.password;                       // never log passwords!

    document.getElementById("result").textContent = JSON.stringify(data, null, 2);
    console.log("✅ Submitted:", data);
    // fetch("/api/signup", { method: "POST", body: fd });
});

form.addEventListener("reset", () => {
    form.querySelectorAll(".error").forEach((s) => (s.textContent = ""));
    form.querySelectorAll(".valid, .invalid").forEach((el) => el.classList.remove("valid", "invalid"));
    document.getElementById("result").textContent = "";
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Reading different input types
// ─────────────────────────────────────────────────────────────────────────────
form.addEventListener("change", (e) => {
    const el = e.target;
    if (el.type === "radio") console.log("radio:", form.gender.value);  // RadioNodeList.value
    if (el.type === "checkbox" && el.name === "skills")
        console.log("skills:", [...form.querySelectorAll("[name=skills]:checked")].map((c) => c.value));
    if (el.tagName === "SELECT") console.log("city:", el.value, "| index:", el.selectedIndex);
    if (el.type === "number") console.log("age as number:", el.valueAsNumber);
});


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Built-in Constraint Validation API
// ─────────────────────────────────────────────────────────────────────────────
const email = form.email;
email.value = "not-an-email";
console.log("checkValidity:", email.checkValidity());  // false
console.log("validity.typeMismatch:", email.validity.typeMismatch); // true
console.log("validationMessage:", email.validationMessage);
email.setCustomValidity("Custom message for this field"); // makes field invalid
email.setCustomValidity("");                              // clear → valid again
email.value = "";


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Always e.preventDefault() in submit handlers.
 *  2. Listen to "submit" on the form, not "click" on the
 *     button (Enter key also submits).
 *  3. FormData + Object.fromEntries collects values quickly;
 *     use getAll() for checkboxes / multi-select.
 *  4. Input values are STRINGS — convert numbers.
 *  5. Validate on blur + on submit; re-validate on input once
 *     a field has an error (good UX).
 *  6. Client-side validation is for UX; server-side is for
 *     security.
 *  7. novalidate disables browser popups so you can show
 *     custom messages.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. How to stop a form from reloading the page?
 *   →  form.addEventListener("submit", e => e.preventDefault())
 *
 *  Q2. How to get all form values at once?
 *   →  Object.fromEntries(new FormData(form)).
 *
 *  Q3. Why is client-side validation not enough?
 *   →  Users can disable JS or send requests directly; the
 *      server must validate again.
 *
 *  Q4. How to read a checked radio button value?
 *   →  form.groupName.value or
 *      querySelector('input[name=g]:checked').value
 *
 *  Q5. What is the Constraint Validation API?
 *   →  Built-in methods/properties: checkValidity(),
 *      reportValidity(), validity, setCustomValidity().
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
