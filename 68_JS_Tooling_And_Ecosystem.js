/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║        JAVASCRIPT TOOLING & ECOSYSTEM (npm, BUILD TOOLS, TESTING)         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHY TOOLING?
 * ─────────────────────────────────────────────────────────────────────────────
 *  Real projects need more than a .js file:
 *   • install & manage libraries          → npm / pnpm / yarn
 *   • bundle many files for the browser   → Vite / webpack / esbuild
 *   • support older browsers              → Babel / browserslist
 *   • catch bugs & keep style consistent  → ESLint / Prettier
 *   • add types                           → TypeScript / JSDoc
 *   • make sure code works                → testing (node:test, Vitest, Jest)
 *
 *
 * THE BIG PICTURE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   your src/*.js / *.ts ──► lint + format ──► test ──► bundle/transpile
 *                              (ESLint,      (Vitest,   (Vite, esbuild,
 *                               Prettier)     node:test) Babel, tsc)
 *                                                            │
 *                                                            ▼
 *                                          dist/  (small, optimised files)
 *                                                            │
 *                                                            ▼
 *                                              deploy (Netlify, Vercel...)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 1. NODE.JS & npm BASICS
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   node -v / npm -v              → check versions
 *   npm init -y                   → create package.json
 *   npm install lodash            → add a dependency (→ node_modules/)
 *   npm install -D vitest         → add a DEV dependency (build/test only)
 *   npm install -g <pkg>          → global CLI tool
 *   npm uninstall lodash          → remove
 *   npm run <script>              → run a script from package.json
 *   npx <tool>                    → run a package binary without global install
 *   npm ci                        → clean install exactly from the lockfile
 *   npm outdated / npm update     → check / update versions
 *   npm audit                     → security check
 *
 *   ⚠ Never commit node_modules/ (add it to .gitignore).
 *   ✔ ALWAYS commit package-lock.json (reproducible installs).
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 2. package.json — the project's ID card
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   {
 *     "name": "my-app",
 *     "version": "1.0.0",
 *     "type": "module",               ← treat .js files as ES modules
 *     "main": "src/index.js",
 *     "scripts": {
 *       "dev":   "vite",
 *       "build": "vite build",
 *       "test":  "node --test",
 *       "lint":  "eslint .",
 *       "format":"prettier --write ."
 *     },
 *     "dependencies":    { "axios": "^1.7.0" },   ← needed at runtime
 *     "devDependencies": { "vite":  "^6.0.0" },   ← needed only to build/test
 *     "engines": { "node": ">=20" }
 *   }
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 3. SEMANTIC VERSIONING (SemVer)  MAJOR.MINOR.PATCH
// ─────────────────────────────────────────────────────────────────────────────
/*
 *        2  .  4  .  1
 *        │     │     └── PATCH  bug fixes            (safe)
 *        │     └──────── MINOR  new features, no break (safe)
 *        └────────────── MAJOR  BREAKING changes     (careful!)
 *
 *   "^2.4.1"  → allow 2.x.x  (≥2.4.1 <3.0.0)   ← npm default
 *   "~2.4.1"  → allow 2.4.x  (≥2.4.1 <2.5.0)
 *   "2.4.1"   → exactly this version
 */
{
    // Tiny caret-range checker to understand ^
    const parse = (v) => v.split(".").map(Number);
    const satisfiesCaret = (version, range) => {
        const [M, m, p] = parse(range.slice(1));
        const [vM, vm, vp] = parse(version);
        if (vM !== M) return false;
        return vm > m || (vm === m && vp >= p);
    };
    console.log(satisfiesCaret("2.9.0", "^2.4.1"));  // true
    console.log(satisfiesCaret("3.0.0", "^2.4.1"));  // false  ← major changed
    console.log(satisfiesCaret("2.4.0", "^2.4.1"));  // false  ← too old
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 4. BUNDLERS & DEV SERVERS
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  A bundler follows your imports and produces optimised files:
 *
 *    main.js ─import─► utils.js ─import─► lodash
 *        └──import──► styles.css
 *                  ▼  bundle
 *    dist/assets/index-a1b2c3.js   (minified, tree-shaken, code-split)
 *
 *   ✔ Tree shaking  → remove unused exports
 *   ✔ Minification  → shorter names, no whitespace
 *   ✔ Code splitting→ lazy chunks loaded with import()
 *   ✔ Hashing       → index-a1b2c3.js for long-term caching
 *   ✔ HMR           → instant updates in dev without full reload
 *
 *   Popular: Vite (recommended, fast), webpack (older, very configurable),
 *            esbuild / Rollup / Rspack / Parcel
 *
 *   Start a project:  npm create vite@latest my-app
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 5. TRANSPILERS & POLYFILLS — Babel, browserslist, core-js
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Modern code:   const add = (a, b) => a ?? b;
 *   Babel output:  var add = function (a, b) { return a != null ? a : b; };
 *
 *   • Babel/SWC/esbuild TRANSPILE new SYNTAX into older syntax.
 *   • core-js POLYFILLS missing APIs (Promise.any, Array.prototype.at...).
 *   • "browserslist" in package.json decides which browsers to support:
 *       "browserslist": ["> 0.5%", "last 2 versions", "not dead"]
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 6. LINTING & FORMATTING — ESLint + Prettier
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   ESLint   → finds BUGS & bad patterns (unused vars, == instead of ===,
 *              missing await, no-undef...).          npx eslint .
 *   Prettier → formats code (quotes, semicolons, line width, indentation).
 *                                                     npx prettier --write .
 *
 *   eslint.config.js (flat config):
 *     import js from "@eslint/js";
 *     export default [js.configs.recommended, {
 *       rules: { eqeqeq: "error", "no-unused-vars": "warn" },
 *     }];
 *
 *   .prettierrc:   { "semi": true, "singleQuote": false, "printWidth": 80 }
 *
 *   ✔ Run both on save in VS Code + in CI / pre-commit hooks (husky).
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 7. TYPESCRIPT & JSDoc — catching type bugs early
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   TypeScript = JavaScript + static types, compiled to plain JS.
 *
 *     function total(prices: number[], tax: number = 0.18): number {
 *         return prices.reduce((s, p) => s + p, 0) * (1 + tax);
 *     }
 *     total(["100"]);   // ✘ compile error: string is not assignable to number
 *
 *   Not ready for TS? Get similar editor checks with JSDoc + // @ts-check:
 */
// @ts-check
/**
 * @param {number[]} prices
 * @param {number} [tax=0.18]
 * @returns {number}
 */
function total(prices, tax = 0.18) {
    return prices.reduce((s, p) => s + p, 0) * (1 + tax);
}
console.log(total([100, 200]));          // 354


// ─────────────────────────────────────────────────────────────────────────────
// 📌 8. TESTING — built-in node:test (no install needed!)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Test pyramid:
 *          /\        E2E tests (Playwright, Cypress)   ← few, slow
 *         /  \       Integration tests                 ← some
 *        /____\      Unit tests (node:test, Vitest)    ← many, fast
 *
 *   Pattern: Arrange → Act → Assert
 *   Run all tests in a project:   node --test   (or  npx vitest)
 */
const { test, describe } = require("node:test");
const assert = require("node:assert/strict");

// Code under test
const slugify = (s) =>
    s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const divide = (a, b) => {
    if (b === 0) throw new RangeError("Cannot divide by zero");
    return a / b;
};

describe("slugify()", () => {
    test("converts spaces & case", () => {
        assert.equal(slugify("  Hello World  "), "hello-world");
    });
    test("removes special characters", () => {
        assert.equal(slugify("JS @ 2025!"), "js-2025");
    });
});

describe("divide()", () => {
    test("divides numbers", () => assert.equal(divide(10, 4), 2.5));
    test("throws on zero", () => assert.throws(() => divide(1, 0), RangeError));
});

test("async code", async () => {
    const fetchUser = async () => ({ id: 1, name: "Ankit Singh" });
    assert.deepEqual(await fetchUser(), { id: 1, name: "Ankit Singh" });
});
/*
 *  Vitest / Jest look almost the same:
 *    import { describe, it, expect } from "vitest";
 *    it("adds", () => expect(1 + 1).toBe(2));
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 9. OTHER THINGS YOU WILL MEET
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   Git & GitHub           → version control (must-know)
 *   .env files             → configuration/secrets (never commit them!)
 *   Environment variables  → process.env.API_URL (Node), import.meta.env (Vite)
 *   Monorepos              → pnpm workspaces, Turborepo, Nx
 *   Runtimes               → Node.js, Deno, Bun
 *   Frameworks             → React / Vue / Svelte / Angular, Next.js, Express
 *   CI/CD                  → GitHub Actions: run lint + test + build on push
 *   Debugging              → Chrome DevTools, VS Code debugger, `debugger;`
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. dependencies = needed at runtime; devDependencies = build/test only.
 *  2. Commit package-lock.json, never node_modules or .env.
 *  3. SemVer: MAJOR breaks, MINOR adds, PATCH fixes; ^ allows minor/patch.
 *  4. Bundlers: tree-shaking, minification, code-splitting, hashing.
 *  5. Transpilers convert syntax; polyfills add missing APIs.
 *  6. ESLint finds bugs, Prettier formats — use both.
 *  7. TypeScript (or JSDoc + @ts-check) catches type errors before runtime.
 *  8. Node has a built-in test runner: node:test + node:assert.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. dependencies vs devDependencies?
 *   →  dependencies ship with the app; devDependencies are tools only
 *      needed during development (bundlers, test runners, linters).
 *
 *  Q2. What is package-lock.json for?
 *   →  Locks the exact installed versions of every package (including
 *      nested ones) so all machines install the same tree.
 *
 *  Q3. What does ^1.2.3 mean?
 *   →  Any version ≥1.2.3 and <2.0.0.
 *
 *  Q4. Why do we need a bundler?
 *   →  To combine modules, optimise (minify, tree-shake, split) and
 *      handle assets so the browser loads fewer, smaller files.
 *
 *  Q5. npm vs npx?
 *   →  npm installs/manages packages; npx runs a package's binary
 *      (downloading temporarily if needed).
 *
 *  Q6. Unit vs integration vs E2E tests?
 *   →  Unit: one function in isolation. Integration: several parts
 *      together. E2E: the whole app through a real browser.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
