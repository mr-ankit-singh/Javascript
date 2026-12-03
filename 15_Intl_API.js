/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                  INTL API — INTERNATIONALIZATION (i18n)                   ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHAT IS THE INTL API?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • A built-in global object `Intl` that formats numbers, dates, lists,
 *    plurals, etc. according to a LANGUAGE + REGION (a "locale").
 *  • No library needed — works in every modern browser and Node.js.
 *  • Locale examples:  "en-US"  "en-IN"  "hi-IN"  "de-DE"  "ja-JP"
 *                       │  │
 *                 language  region
 *
 *
 * INTL CONSTRUCTORS
 * ─────────────────────────────────────────────────────────────────────────────
 *   Intl.NumberFormat       – numbers, currency, percent, units, compact
 *   Intl.DateTimeFormat     – dates & times
 *   Intl.RelativeTimeFormat – "3 days ago", "in 2 hours"
 *   Intl.ListFormat         – "A, B, and C"
 *   Intl.PluralRules        – "1 item" vs "2 items", 1st / 2nd / 3rd
 *   Intl.Collator           – language-aware string sorting
 *   Intl.Segmenter          – split text into graphemes / words / sentences
 *   Intl.DisplayNames       – names of languages, regions, currencies
 *
 *   Shortcuts that use Intl internally:
 *     num.toLocaleString()  date.toLocaleDateString()  str.localeCompare()
 *
 *
 * PATTERN
 * ─────────────────────────────────────────────────────────────────────────────
 *     const fmt = new Intl.NumberFormat(locale, options);   // create once
 *     fmt.format(value);                                    // reuse many times
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Intl.NumberFormat — basic grouping
// ─────────────────────────────────────────────────────────────────────────────
{
    const n = 1234567.891;
    console.log(new Intl.NumberFormat("en-US").format(n)); // "1,234,567.891"
    console.log(new Intl.NumberFormat("en-IN").format(n)); // "12,34,567.891"
    console.log(new Intl.NumberFormat("de-DE").format(n)); // "1.234.567,891"
    console.log(n.toLocaleString("en-IN"));                // "12,34,567.891"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Currency, percent, units, compact
// ─────────────────────────────────────────────────────────────────────────────
{
    const inr = new Intl.NumberFormat("en-IN", {
        style: "currency", currency: "INR",
    });
    const usd = new Intl.NumberFormat("en-US", {
        style: "currency", currency: "USD",
    });
    console.log(inr.format(250000));         // "₹2,50,000.00"
    console.log(usd.format(1999.5));         // "$1,999.50"

    const pct = new Intl.NumberFormat("en-US", { style: "percent" });
    console.log(pct.format(0.256));          // "26%"

    const speed = new Intl.NumberFormat("en-US", {
        style: "unit", unit: "kilometer-per-hour",
    });
    console.log(speed.format(80));           // "80 km/h"

    const compact = new Intl.NumberFormat("en-US", { notation: "compact" });
    console.log(compact.format(1500));       // "1.5K"
    console.log(compact.format(2500000));    // "2.5M"

    const twoDp = new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    console.log(twoDp.format(3.14159));      // "3.14"
    console.log(twoDp.format(5));            // "5.00"

    // formatToParts → build custom UI (e.g. smaller currency symbol)
    console.log(usd.formatToParts(9.5).map((p) => p.type));
    // → ["currency", "integer", "decimal", "fraction"]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: Intl.DateTimeFormat
// ─────────────────────────────────────────────────────────────────────────────
{
    const d = new Date(Date.UTC(2025, 7, 15, 9, 5));  // 15 Aug 2025, 09:05 UTC
    const opts = { timeZone: "UTC" };
    console.log(new Intl.DateTimeFormat("en-US", opts).format(d));
    // → "8/15/2025"
    console.log(new Intl.DateTimeFormat("en-GB", opts).format(d));
    // → "15/08/2025"

    const long = new Intl.DateTimeFormat("en-IN", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
    });
    console.log(long.format(d));          // "Friday, 15 August 2025 at 2:35 pm"

    const custom = new Intl.DateTimeFormat("en-US", {
        weekday: "short", day: "2-digit", month: "short",
        year: "numeric", timeZone: "UTC",
    });
    console.log(custom.format(d));        // "Fri, Aug 15, 2025"

    // Same instant, different time zones
    const tz = (zone) =>
        new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone: zone })
            .format(d);
    console.log(tz("America/New_York"));  // "5:05 AM"
    console.log(tz("Asia/Tokyo"));        // "6:05 PM"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Intl.RelativeTimeFormat — "x ago" / "in x"
// ─────────────────────────────────────────────────────────────────────────────
{
    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
    console.log(rtf.format(-1, "day"));   // "yesterday"
    console.log(rtf.format(2, "hour"));   // "in 2 hours"
    console.log(rtf.format(-3, "month")); // "3 months ago"

    // "time ago" helper
    function timeAgo(date, now = Date.now()) {
        const sec = Math.round((date - now) / 1000);
        const units = [
            ["year", 31536000], ["month", 2592000], ["day", 86400],
            ["hour", 3600], ["minute", 60],
        ];
        for (const [unit, s] of units) {
            if (Math.abs(sec) >= s) {
                return rtf.format(Math.round(sec / s), unit);
            }
        }
        return rtf.format(sec, "second");
    }
    const now = Date.UTC(2025, 0, 10);
    console.log(timeAgo(Date.UTC(2025, 0, 7), now));  // "3 days ago"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Intl.ListFormat
// ─────────────────────────────────────────────────────────────────────────────
{
    const list = ["JS", "React", "Node"];
    const and = new Intl.ListFormat("en", { type: "conjunction" });
    console.log(and.format(list));  // "JS, React, and Node"
    // → "JS, React, and Node"
    const or = new Intl.ListFormat("en", { type: "disjunction" });
    console.log(or.format(list));   // "JS, React, or Node"
    // → "JS, React, or Node"
    console.log(new Intl.ListFormat("en-GB").format(list));
    // → "JS, React and Node"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Intl.PluralRules — correct plural words & ordinals
// ─────────────────────────────────────────────────────────────────────────────
{
    const pr = new Intl.PluralRules("en-US");
    const word = { one: "item", other: "items" };
    const label = (n) => `${n} ${word[pr.select(n)]}`;
    console.log(label(1));                // "1 item"
    console.log(label(5));                // "5 items"

    const ord = new Intl.PluralRules("en-US", { type: "ordinal" });
    const suffix = { one: "st", two: "nd", few: "rd", other: "th" };
    const nth = (n) => n + suffix[ord.select(n)];
    console.log([1, 2, 3, 4, 11, 22, 103].map(nth));
    // → ["1st", "2nd", "3rd", "4th", "11th", "22nd", "103rd"]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Intl.Collator — proper sorting
// ─────────────────────────────────────────────────────────────────────────────
{
    const files = ["file10", "file2", "File1", "éclair", "apple"];
    console.log([...files].sort());
    // → ["File1", "apple", "file10", "file2", "éclair"]  ← raw Unicode order
    const coll = new Intl.Collator("en", {
        numeric: true, sensitivity: "base",
    });
    console.log([...files].sort(coll.compare));
    // → ["apple", "éclair", "File1", "file2", "file10"]
    console.log(coll.compare("a", "A"));  // 0  ← equal with sensitivity "base"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 8: Intl.Segmenter — count REAL characters & words
// ─────────────────────────────────────────────────────────────────────────────
{
    const text = "Hi 👋🏽 नमस्ते";
    console.log(text.length);                                  // 14
    const graphemes = new Intl.Segmenter("en", { granularity: "grapheme" });
    console.log([...graphemes.segment(text)].length);
    // → 8  ← H i ␣ 👋🏽 ␣ न म स्ते
    const words = new Intl.Segmenter("en", { granularity: "word" });
    const wordList = [...words.segment("Hello, world! JS rocks.")]
        .filter((s) => s.isWordLike)
        .map((s) => s.segment);
    console.log(wordList);  // ["Hello", "world", "JS", "rocks"]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 9: Intl.DisplayNames & supported locales
// ─────────────────────────────────────────────────────────────────────────────
{
    const regions = new Intl.DisplayNames(["en"], { type: "region" });
    const langs = new Intl.DisplayNames(["en"], { type: "language" });
    const money = new Intl.DisplayNames(["en"], { type: "currency" });
    console.log(regions.of("IN"));        // "India"
    console.log(langs.of("hi"));          // "Hindi"
    console.log(money.of("JPY"));         // "Japanese Yen"
    console.log(Intl.DateTimeFormat().resolvedOptions().timeZone !== undefined);
    // → true
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Create a formatter ONCE and reuse it — construction is expensive.
 *  2. Always pass a locale; without it the user's default is used, so the
 *     output can differ between machines.
 *  3. Pass `timeZone` when formatting dates for consistent results.
 *  4. Use Intl.Collator (or localeCompare) for sorting human text.
 *  5. Use Intl.Segmenter to count characters with emojis / Indic scripts.
 *  6. Don't concatenate plurals manually — use Intl.PluralRules.
 *  7. toLocaleString / toLocaleDateString are Intl shortcuts.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. How to format 250000 as Indian Rupees?
 *   →  new Intl.NumberFormat("en-IN", { style: "currency",
 *      currency: "INR" }).format(250000)  → "₹2,50,000.00"
 *
 *  Q2. How to show "3 days ago"?
 *   →  new Intl.RelativeTimeFormat("en").format(-3, "day")
 *
 *  Q3. How to sort ["file10", "file2"] naturally?
 *   →  arr.sort(new Intl.Collator(undefined, { numeric: true }).compare)
 *
 *  Q4. Why is "👋🏽".length not 1?
 *   →  It's several UTF-16 code units; use Intl.Segmenter (grapheme).
 *
 *  Q5. What is a locale?
 *   →  A language + optional region identifier like "en-IN" that controls
 *      formatting rules.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
