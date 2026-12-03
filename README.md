# JavaScript

A complete, file-by-file JavaScript course — from the basics to advanced patterns and interview preparation. It has 72 topics in 8 phases. Each topic is a single runnable `.js` file with theory, diagrams, examples and interview questions.

## How each file is organized

Every topic file follows the same structure:

1. **Theory**: what it is, why it matters and how it works
2. **Diagrams & tables**
3. **Runnable examples**
4. **⚡ Important Points**
5. **🎯 Interview Questions**, with answers

## Getting started

Requirements: [Node.js](https://nodejs.org/) for files 00–48 and 60–72, and a modern browser for the DOM files (49–59).

```bash
git clone https://github.com/mr-ankit-singh/Javascript.git
cd Javascript
node 00_Roadmap.js
node 01_Introduction.js
```

Follow the files in numerical order, because each topic builds on the ones before it.

### Running the DOM & Browser files (49–59)

These files need a browser, not Node.js:

1. Open [`playground.html`](playground.html) in a browser. The VS Code **Live Server** extension is recommended.
2. Click a topic button. The page loads that file, for example `?file=49_DOM_Introduction_And_Selectors.js`.
3. Open DevTools (**F12**) → **Console** to see the output.

## Course contents

Start with [`00_Roadmap.js`](00_Roadmap.js) for the full roadmap.


### Phase 1 — Fundamentals

| # | Topic | File |
|---|---|---|
| 01 | Introduction to JavaScript | [`01_Introduction.js`](01_Introduction.js) |
| 02 | Setup, First Program, Comments & Strict Mode | [`02_Setup_And_First_Program.js`](02_Setup_And_First_Program.js) |
| 03 | Variables (var, let, const) | [`03_Variables.js`](03_Variables.js) |
| 04 | Data Types (Primitive vs Reference) | [`04_Data_Types.js`](04_Data_Types.js) |
| 05 | Type Conversion & Coercion | [`05_Type_Conversion_And_Coercion.js`](05_Type_Conversion_And_Coercion.js) |
| 06 | Operators | [`06_Operators.js`](06_Operators.js) |
| 07 | Conditional Statements | [`07_Conditional_Statements.js`](07_Conditional_Statements.js) |
| 08 | Loops | [`08_Loops.js`](08_Loops.js) |
| 09 | Functions | [`09_Functions.js`](09_Functions.js) |
| 10 | Strings (concepts + all methods) | [`10_Strings.js`](10_Strings.js) |
| 11 | Numbers & Math Object | [`11_Numbers_And_Math.js`](11_Numbers_And_Math.js) |
| 12 | Arrays (concepts + all methods) | [`12_Arrays.js`](12_Arrays.js) |
| 13 | Objects (concepts + all methods) | [`13_Objects.js`](13_Objects.js) |
| 14 | Date & Time | [`14_Date_And_Time.js`](14_Date_And_Time.js) |
| 15 | Intl API (Internationalization) | [`15_Intl_API.js`](15_Intl_API.js) |
| 16 | Destructuring, Spread & Rest | [`16_Destructuring_Spread_Rest.js`](16_Destructuring_Spread_Rest.js) |

### Phase 2 — How JavaScript Works

| # | Topic | File |
|---|---|---|
| 17 | Execution Context & Call Stack | [`17_Execution_Context_And_Call_Stack.js`](17_Execution_Context_And_Call_Stack.js) |
| 18 | Hoisting & Temporal Dead Zone | [`18_Hoisting.js`](18_Hoisting.js) |
| 19 | Scope, Scope Chain & Lexical Scoping | [`19_Scope_And_Lexical_Scoping.js`](19_Scope_And_Lexical_Scoping.js) |
| 20 | Closures | [`20_Closures.js`](20_Closures.js) |
| 21 | The "this" Keyword | [`21_This_Keyword.js`](21_This_Keyword.js) |
| 22 | call(), apply() & bind() | [`22_Call_Apply_Bind.js`](22_Call_Apply_Bind.js) |
| 23 | Higher-Order Functions & Callbacks | [`23_Higher_Order_Functions_And_Callbacks.js`](23_Higher_Order_Functions_And_Callbacks.js) |
| 24 | Function Currying | [`24_Function_Currying.js`](24_Function_Currying.js) |
| 25 | Functional Programming (pure, compose, pipe) | [`25_Functional_Programming.js`](25_Functional_Programming.js) |
| 26 | ES6 → ES2025 Features Timeline | [`26_ES6_To_ES2025_Features.js`](26_ES6_To_ES2025_Features.js) |

### Phase 3 — Object-Oriented JavaScript

| # | Topic | File |
|---|---|---|
| 27 | OOP Introduction & 4 Pillars | [`27_OOP_Introduction.js`](27_OOP_Introduction.js) |
| 28 | Constructor Functions & the "new" Operator | [`28_Constructor_Functions_And_New.js`](28_Constructor_Functions_And_New.js) |
| 29 | Prototypes & Prototypal Inheritance | [`29_Prototypes_And_Inheritance.js`](29_Prototypes_And_Inheritance.js) |
| 30 | ES6 Classes | [`30_ES6_Classes.js`](30_ES6_Classes.js) |
| 31 | Object.create, Factory Functions & Mixins | [`31_Object_Create_Factory_And_Mixins.js`](31_Object_Create_Factory_And_Mixins.js) |

### Phase 4 — Built-ins & Advanced Data

| # | Topic | File |
|---|---|---|
| 32 | Map & WeakMap (concepts + all methods) | [`32_Map_And_WeakMap.js`](32_Map_And_WeakMap.js) |
| 33 | Set & WeakSet (concepts + all methods) | [`33_Set_And_WeakSet.js`](33_Set_And_WeakSet.js) |
| 34 | Symbols | [`34_Symbols.js`](34_Symbols.js) |
| 35 | Iterators & Generators | [`35_Iterators_And_Generators.js`](35_Iterators_And_Generators.js) |
| 36 | JSON | [`36_JSON.js`](36_JSON.js) |
| 37 | Typed Arrays, ArrayBuffer, Blob & File | [`37_Typed_Arrays_And_Binary_Data.js`](37_Typed_Arrays_And_Binary_Data.js) |
| 38 | Error Handling | [`38_Error_Handling.js`](38_Error_Handling.js) |
| 39 | Regular Expressions | [`39_Regular_Expressions.js`](39_Regular_Expressions.js) |
| 40 | Modules (ESM & CommonJS) | [`40_Modules.js`](40_Modules.js) |

### Phase 5 — Asynchronous JavaScript

| # | Topic | File |
|---|---|---|
| 41 | Synchronous vs Asynchronous | [`41_Synchronous_Vs_Asynchronous.js`](41_Synchronous_Vs_Asynchronous.js) |
| 42 | Timers (setTimeout / setInterval) | [`42_Timers.js`](42_Timers.js) |
| 43 | Callbacks & Callback Hell | [`43_Callbacks_And_Callback_Hell.js`](43_Callbacks_And_Callback_Hell.js) |
| 44 | Promises | [`44_Promises.js`](44_Promises.js) |
| 45 | Async / Await | [`45_Async_Await.js`](45_Async_Await.js) |
| 46 | Event Loop (Microtasks & Macrotasks) | [`46_Event_Loop.js`](46_Event_Loop.js) |
| 47 | Fetch API & AJAX | [`47_Fetch_API_And_AJAX.js`](47_Fetch_API_And_AJAX.js) |
| 48 | WebSockets & Server-Sent Events | [`48_WebSockets_And_Server_Sent_Events.js`](48_WebSockets_And_Server_Sent_Events.js) |

### Phase 6 — DOM & Browser

| # | Topic | File |
|---|---|---|
| 49 | DOM Introduction & Selecting Elements | [`49_DOM_Introduction_And_Selectors.js`](49_DOM_Introduction_And_Selectors.js) |
| 50 | DOM Manipulation | [`50_DOM_Manipulation.js`](50_DOM_Manipulation.js) |
| 51 | DOM Traversal (Navigation) | [`51_DOM_Traversal.js`](51_DOM_Traversal.js) |
| 52 | Events & Event Listeners | [`52_Events.js`](52_Events.js) |
| 53 | Event Propagation & Delegation | [`53_Event_Propagation_And_Delegation.js`](53_Event_Propagation_And_Delegation.js) |
| 54 | Forms & Validation | [`54_Forms_And_Validation.js`](54_Forms_And_Validation.js) |
| 55 | BOM (window, location, history, navigator, screen) | [`55_BOM_Window_Location_History.js`](55_BOM_Window_Location_History.js) |
| 56 | Web Storage & Cookies | [`56_Web_Storage_And_Cookies.js`](56_Web_Storage_And_Cookies.js) |
| 57 | Browser APIs (Observers, Workers, rAF, Geolocation) | [`57_Browser_APIs.js`](57_Browser_APIs.js) |
| 58 | Web Components (Custom Elements, Shadow DOM) | [`58_Web_Components.js`](58_Web_Components.js) |
| 59 | Service Workers, Cache API & PWA | [`59_Service_Workers_And_PWA.js`](59_Service_Workers_And_PWA.js) |

### Phase 7 — Advanced Patterns

| # | Topic | File |
|---|---|---|
| 60 | Debouncing & Throttling | [`60_Debouncing_And_Throttling.js`](60_Debouncing_And_Throttling.js) |
| 61 | Polyfills | [`61_Polyfills.js`](61_Polyfills.js) |
| 62 | Memoization & Performance | [`62_Memoization_And_Performance.js`](62_Memoization_And_Performance.js) |
| 63 | Memory Management & Garbage Collection | [`63_Memory_Management_And_Garbage_Collection.js`](63_Memory_Management_And_Garbage_Collection.js) |
| 64 | Proxy & Reflect | [`64_Proxy_And_Reflect.js`](64_Proxy_And_Reflect.js) |
| 65 | Design Patterns | [`65_Design_Patterns.js`](65_Design_Patterns.js) |
| 66 | Browser Rendering, Real DOM vs Virtual DOM | [`66_Browser_Rendering_And_Virtual_DOM.js`](66_Browser_Rendering_And_Virtual_DOM.js) |
| 67 | Web Security (XSS, CSRF, CSP, Prototype Pollution) | [`67_Web_Security.js`](67_Web_Security.js) |
| 68 | JS Tooling & Ecosystem (npm, Bundlers, Testing) | [`68_JS_Tooling_And_Ecosystem.js`](68_JS_Tooling_And_Ecosystem.js) |

### Phase 8 — Interview Preparation

| # | Topic | File |
|---|---|---|
| 69 | Output-Based (Tricky) Questions | [`69_Output_Based_Questions.js`](69_Output_Based_Questions.js) |
| 70 | Coding Problems with Solutions | [`70_Coding_Questions.js`](70_Coding_Questions.js) |
| 71 | Data Structures & Algorithms in JS | [`71_Data_Structures_And_Algorithms.js`](71_Data_Structures_And_Algorithms.js) |
| 72 | Interview Cheat Sheet (Quick Revision) | [`72_Interview_Cheat_Sheet.js`](72_Interview_Cheat_Sheet.js) |

## Project structure

```
.
├── 00_Roadmap.js        # Course roadmap and how to use it
├── 01_…  –  72_….js     # One file per topic, in learning order
├── playground.html      # Browser runner for the DOM files (49–59)
└── README.md
```

## Contributing

Corrections and improvements are welcome. Open an issue or send a pull request.
