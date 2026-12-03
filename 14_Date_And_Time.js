/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                         DATE & TIME IN JAVASCRIPT                         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS THE DATE OBJECT?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Built-in object to work with dates & times.
 *  • Internally stores a TIMESTAMP = milliseconds since
 *    01 Jan 1970 00:00:00 UTC  (Unix Epoch).
 *  • Months are ZERO-based  →  0 = January, 11 = December ⚠
 *  • Days of week           →  0 = Sunday,  6 = Saturday
 *
 *
 * CREATING DATES
 * ─────────────────────────────────────────────────────────────────────────────
 *   new Date()                         → now
 *   new Date(milliseconds)             → from timestamp
 *   new Date("2025-08-15")             → from ISO string (UTC)
 *   new Date(2025, 7, 15, 10, 30, 0)   → y, m(0-11), d, h, min, s
 *   Date.now()                         → current timestamp (number)
 *
 *
 * GETTERS & SETTERS
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌────────────────────┬────────────────────┬───────────────┐
 *  │ Getter             │ Setter             │ Range         │
 *  ├────────────────────┼────────────────────┼───────────────┤
 *  │ getFullYear()      │ setFullYear()      │ 4 digits      │
 *  │ getMonth()         │ setMonth()         │ 0 – 11        │
 *  │ getDate()          │ setDate()          │ 1 – 31        │
 *  │ getDay()           │ ✘ (no setter)      │ 0 – 6 (Sun=0) │
 *  │ getHours()         │ setHours()         │ 0 – 23        │
 *  │ getMinutes()       │ setMinutes()       │ 0 – 59        │
 *  │ getSeconds()       │ setSeconds()       │ 0 – 59        │
 *  │ getMilliseconds()  │ setMilliseconds()  │ 0 – 999       │
 *  │ getTime()          │ setTime()          │ ms since 1970 │
 *  └────────────────────┴────────────────────┴───────────────┘
 *   (UTC versions also exist: getUTCHours(), setUTCDate() ...)
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Creating dates
// ─────────────────────────────────────────────────────────────────────────────
const now = new Date();
console.log("Now:", now);
console.log("Timestamp:", Date.now());

const independence = new Date(1947, 7, 15);   // 7 = August
console.log(independence.toDateString());     // Fri Aug 15 1947

const fromISO = new Date("2025-01-26T10:30:00");
console.log(fromISO.toString());

const epoch = new Date(0);
console.log(epoch.toISOString());             // 1970-01-01T00:00:00.000Z

console.log(new Date("not a date"));          // Invalid Date
console.log(isNaN(new Date("bad")));          // true → invalid check


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Getting parts of a date
// ─────────────────────────────────────────────────────────────────────────────
const d = new Date(2025, 11, 25, 18, 45, 30);
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

console.log(d.getFullYear());          // 2025
console.log(d.getMonth());             // 11  (December)
console.log(MONTHS[d.getMonth()]);     // Dec
console.log(d.getDate());              // 25
console.log(DAYS[d.getDay()]);         // Thu
console.log(d.getHours(), d.getMinutes(), d.getSeconds()); // 18 45 30


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Setting / modifying dates
// ─────────────────────────────────────────────────────────────────────────────
const event = new Date(2025, 0, 31);
event.setDate(event.getDate() + 1);    // auto-overflow to next month
console.log(event.toDateString());     // Sat Feb 01 2025

const addDays = (date, n) => {
    const copy = new Date(date);       // don't mutate original
    copy.setDate(copy.getDate() + n);
    return copy;
};
console.log(addDays(new Date(2025, 11, 30), 5).toDateString()); // Jan 04 2026


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Formatting dates
// ─────────────────────────────────────────────────────────────────────────────
const sample = new Date(2025, 7, 15, 9, 5);
console.log(sample.toDateString());          // Fri Aug 15 2025
console.log(sample.toTimeString());
console.log(sample.toISOString());           // UTC ISO format
console.log(sample.toLocaleDateString("en-IN")); // 15/8/2025
console.log(sample.toLocaleDateString("en-US")); // 8/15/2025
console.log(sample.toLocaleTimeString("en-IN"));
console.log(
    sample.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
); // Friday, 15 August 2025

// Intl.DateTimeFormat
const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short" });
console.log(fmt.format(sample));

// Custom DD-MM-YYYY
const pad = (n) => String(n).padStart(2, "0");
const ddmmyyyy = `${pad(sample.getDate())}-${pad(sample.getMonth() + 1)}-${sample.getFullYear()}`;
console.log(ddmmyyyy); // 15-08-2025


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Date difference & comparison
// ─────────────────────────────────────────────────────────────────────────────
const start = new Date(2025, 0, 1);
const end = new Date(2025, 11, 31);
const diffMs = end - start;                 // subtracting gives ms
const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
console.log("Days between:", diffDays);     // 364

console.log(start < end);                   // true
console.log(start.getTime() === new Date(2025, 0, 1).getTime()); // true
console.log(start === new Date(2025, 0, 1)); // false (references)


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Age calculator
// ─────────────────────────────────────────────────────────────────────────────
function getAge(dob) {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age;
}
console.log("Age:", getAge(new Date(2000, 4, 20)));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Days left until an event (countdown logic)
// ─────────────────────────────────────────────────────────────────────────────
function countdown(target) {
    let ms = Math.max(0, target - new Date());
    const days = Math.floor(ms / 86400000); ms %= 86400000;
    const hrs = Math.floor(ms / 3600000);   ms %= 3600000;
    const mins = Math.floor(ms / 60000);
    return `${days}d ${hrs}h ${mins}m`;
}
console.log("Till New Year:", countdown(new Date(new Date().getFullYear() + 1, 0, 1)));


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Days in a month & relative time
// ─────────────────────────────────────────────────────────────────────────────
const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
console.log(daysInMonth(2024, 1)); // 29 (Feb leap year)

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(rtf.format(-1, "day"));   // yesterday
console.log(rtf.format(3, "week"));   // in 3 weeks


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Months are 0-based; getDate() is 1-based; getDay() is
 *     day of week.
 *  2. Date stores ms since epoch (UTC); display uses local tz.
 *  3. Subtracting dates gives milliseconds.
 *  4. Compare dates with getTime(), not ===.
 *  5. setDate() overflows automatically (handy for adding days).
 *  6. Date objects are MUTABLE — copy before modifying.
 *  7. "2025-08-15" (date-only ISO) is parsed as UTC; other
 *     formats as local — be careful.
 *  8. Temporal API is the modern replacement (coming to JS).
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Why does getMonth() return 0 for January?
 *   →  Months are zero-indexed (copied from Java's old Date).
 *
 *  Q2. getDate() vs getDay()?
 *   →  getDate = day of month (1-31); getDay = weekday (0-6).
 *
 *  Q3. How to find difference between two dates in days?
 *   →  Math.round((d2 - d1) / (1000*60*60*24)).
 *
 *  Q4. How to check for an invalid date?
 *   →  isNaN(date.getTime()) or isNaN(date).
 *
 *  Q5. What is Unix timestamp?
 *   →  Milliseconds (in JS) since 1 Jan 1970 00:00 UTC.
 *      Date.now() returns it.
 *
 *  Q6. How to get last day of a month?
 *   →  new Date(year, month + 1, 0).getDate().
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
