/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║            TYPED ARRAYS, ARRAYBUFFER, BLOB, FILE & BINARY DATA            ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHY BINARY DATA?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Normal arrays hold any JS value — flexible but slow & memory heavy.
 *  • Images, audio, video, files, WebSockets, WebGL, crypto all work with
 *    raw BYTES. JS gives special objects for this.
 *
 *
 * THE BUILDING BLOCKS
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *   ArrayBuffer  → a fixed block of raw memory (bytes). Can't read directly.
 *        │
 *        ├── Typed Array (a VIEW)  → read/write as numbers of one type
 *        │     Uint8Array, Int16Array, Float32Array ...
 *        │
 *        └── DataView (a VIEW)     → read/write mixed types at any offset
 *
 *     ArrayBuffer (8 bytes)
 *     ┌────┬────┬────┬────┬────┬────┬────┬────┐
 *     │ 00 │ 00 │ 00 │ 00 │ 00 │ 00 │ 00 │ 00 │
 *     └────┴────┴────┴────┴────┴────┴────┴────┘
 *     Uint8Array  → 8 items of 1 byte
 *     Uint16Array → 4 items of 2 bytes
 *     Float64Array→ 1 item  of 8 bytes
 *
 *
 * TYPED ARRAY TYPES
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌───────────────────┬───────┬──────────────────────────────────────┐
 *  │ Type              │ Bytes │ Range / use                          │
 *  ├───────────────────┼───────┼──────────────────────────────────────┤
 *  │ Int8Array         │ 1     │ -128 … 127                           │
 *  │ Uint8Array        │ 1     │ 0 … 255 (bytes, files) ✔ most common │
 *  │ Uint8ClampedArray │ 1     │ 0 … 255, clamps (canvas pixels)      │
 *  │ Int16 / Uint16    │ 2     │ audio samples                        │
 *  │ Int32 / Uint32    │ 4     │ large integers                       │
 *  │ Float16Array      │ 2     │ half precision (ES2025)              │
 *  │ Float32 / Float64 │ 4 / 8 │ decimals (WebGL, maths)              │
 *  │ BigInt64 / BigUint│ 8     │ 64-bit integers (BigInt)             │
 *  └───────────────────┴───────┴──────────────────────────────────────┘
 *
 *
 * BROWSER FILE OBJECTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   Blob        → immutable raw data with a MIME type ("image/png")
 *   File        → a Blob + name + lastModified (from <input type="file">)
 *   FileReader  → reads a Blob/File (old, event-based)
 *   blob.text() / blob.arrayBuffer() → modern promise-based reading
 *   URL.createObjectURL(blob) → temporary URL to show/download a blob
 *   TextEncoder / TextDecoder → string ⇄ UTF-8 bytes
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: ArrayBuffer + Typed Array views
// ─────────────────────────────────────────────────────────────────────────────
{
    const buffer = new ArrayBuffer(8);          // 8 bytes, all 0
    console.log(buffer.byteLength);             // 8

    const bytes = new Uint8Array(buffer);       // view as 8 × 1-byte numbers
    bytes[0] = 255;
    bytes[1] = 256;                             // overflow → wraps to 0
    bytes[2] = -1;                              // wraps to 255
    console.log(Array.from(bytes));             // [255, 0, 255, 0, 0, 0, 0, 0]

    const words = new Uint16Array(buffer);      // SAME memory, 4 × 2 bytes
    console.log(words.length);                  // 4
    console.log(words[0]);  // 255  ← bytes 0-1 (little-endian)
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: Creating typed arrays & their behaviour
// ─────────────────────────────────────────────────────────────────────────────
{
    const a = new Uint8Array([10, 20, 300]);    // 300 doesn't fit in 1 byte
    console.log(Array.from(a));                 // [10, 20, 44]  ← 300 % 256

    const clamped = new Uint8ClampedArray([300, -5]);
    console.log(Array.from(clamped));  // [255, 0]  ← clamped, not wrapped

    const f = new Float32Array([1.1]);
    console.log(f[0]);  // 1.100000023841858  ← 32-bit precision

    const typed = new Int16Array(3);            // fixed length, filled with 0
    // typed.push(1);                           // ✘ TypeError — no push/pop
    console.log(typed.length);                  // 3
    console.log(Array.isArray(typed));          // false
    console.log(typed.BYTES_PER_ELEMENT);       // 2

    // Most array methods still work
    const nums = new Int32Array([5, 1, 4]);
    console.log(Array.from(nums.map((n) => n * 2)));     // [10, 2, 8]
    console.log(Array.from(nums.sort()));  // [1, 4, 5]  ← numeric sort!
    console.log(nums.reduce((s, n) => s + n, 0));        // 10
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: subarray (shared) vs slice (copy)
// ─────────────────────────────────────────────────────────────────────────────
{
    const src = new Uint8Array([1, 2, 3, 4]);
    const view = src.subarray(1, 3);            // SAME memory
    const copy = src.slice(1, 3);               // NEW memory
    view[0] = 99;
    console.log(Array.from(src));               // [1, 99, 3, 4]
    console.log(Array.from(copy));              // [2, 3]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: DataView — mixed types & endianness
// ─────────────────────────────────────────────────────────────────────────────
{
    /*  Endianness = byte order of multi-byte numbers.
     *    Big-endian    0x1234 → [12][34]   (network order)
     *    Little-endian 0x1234 → [34][12]   (most CPUs)              */
    const buf = new ArrayBuffer(6);
    const dv = new DataView(buf);
    dv.setUint16(0, 0x1234);                    // big-endian by default
    dv.setFloat32(2, 3.5, true);                // little-endian
    console.log(new Uint8Array(buf)[0].toString(16)); // "12"
    console.log(dv.getUint16(0));               // 4660  ← 0x1234
    console.log(dv.getFloat32(2, true));        // 3.5
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: TextEncoder / TextDecoder — string ⇄ bytes
// ─────────────────────────────────────────────────────────────────────────────
{
    const encoded = new TextEncoder().encode("Hi ₹");
    console.log(Array.from(encoded));           // [72, 105, 32, 226, 130, 185]
    console.log(encoded.length);  // 6  ← "₹" takes 3 bytes in UTF-8
    console.log(new TextDecoder().decode(encoded)); // "Hi ₹"

    // Bytes ⇄ hex string (useful for hashes)
    const toHex = (u8) =>
        Array.from(u8, (b) => b.toString(16).padStart(2, "0")).join("");
    console.log(toHex(new Uint8Array([0, 15, 255])));   // "000fff"

    // Base64 (btoa/atob work on "binary strings")
    console.log(btoa("hello"));                 // "aGVsbG8="
    console.log(atob("aGVsbG8="));              // "hello"
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 6: Blob & File (work in browsers and modern Node)
// ─────────────────────────────────────────────────────────────────────────────
(async () => {
    const blob = new Blob(["Hello, ", "Blob!"], { type: "text/plain" });
    console.log(blob.size);                     // 12
    console.log(blob.type);                     // "text/plain"
    console.log(await blob.text());             // "Hello, Blob!"
    const part = blob.slice(0, 5);
    console.log(await part.text());             // "Hello"

    const json = new Blob([JSON.stringify({ a: 1 })], {
        type: "application/json",
    });
    console.log(JSON.parse(await json.text()).a); // 1

    if (typeof File !== "undefined") {
        const file = new File(["col1,col2\n1,2"], "data.csv", {
            type: "text/csv",
        });
        console.log(file.name);                 // "data.csv"
        console.log(file instanceof Blob);      // true
    }

    const ab = await blob.arrayBuffer();        // Blob → ArrayBuffer
    console.log(new Uint8Array(ab)[0]);         // 72  ← "H"
})();


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 7: Browser-only — file input, FileReader, download (reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   <input type="file" id="picker" accept="image/*" multiple>
 *
 *   picker.addEventListener("change", async (e) => {
 *       for (const file of e.target.files) {              // FileList
 *           console.log(file.name, file.size, file.type);
 *
 *           // Modern: promise-based
 *           const text = await file.text();
 *
 *           // Show an image preview
 *           const img = document.createElement("img");
 *           img.src = URL.createObjectURL(file);           // blob:http://...
 *           img.onload = () => URL.revokeObjectURL(img.src); // free memory
 *           document.body.append(img);
 *       }
 *   });
 *
 *   // Old way: FileReader (event-based)
 *   const reader = new FileReader();
 *   reader.onload = () => console.log(reader.result);
 *   reader.readAsText(file);      // or readAsDataURL / readAsArrayBuffer
 *
 *   // Download data as a file
 *   const blob = new Blob([csvText], { type: "text/csv" });
 *   const a = Object.assign(document.createElement("a"), {
 *       href: URL.createObjectURL(blob),
 *       download: "report.csv",
 *   });
 *   a.click();
 *   URL.revokeObjectURL(a.href);
 *
 *   // Drag & drop files
 *   zone.addEventListener("dragover", (e) => e.preventDefault());
 *   zone.addEventListener("drop", (e) => {
 *       e.preventDefault();
 *       const files = [...e.dataTransfer.files];
 *   });
 *
 *   // Fetch binary
 *   const res = await fetch("/photo.png");
 *   const blob2 = await res.blob();           // or res.arrayBuffer()
 */


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. ArrayBuffer = raw bytes; you read/write it through VIEWS
 *     (typed arrays or DataView).
 *  2. Typed arrays have a FIXED length & a single numeric type; no push/pop.
 *  3. Out-of-range values wrap around (Uint8: 256 → 0); Uint8Clamped clamps.
 *  4. Typed array sort() is numeric by default (unlike normal arrays).
 *  5. subarray shares memory; slice copies.
 *  6. Use TextEncoder/TextDecoder for UTF-8, not charCodeAt loops.
 *  7. Always URL.revokeObjectURL() when you're done with a blob URL.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. ArrayBuffer vs Typed Array?
 *   →  ArrayBuffer is raw memory; a typed array is a view that interprets
 *      that memory as numbers of a specific type.
 *
 *  Q2. Normal Array vs Typed Array?
 *   →  Typed: fixed length, one numeric type, contiguous memory, faster;
 *      Normal: dynamic, any values.
 *
 *  Q3. Blob vs File?
 *   →  File is a Blob with a name and lastModified date.
 *
 *  Q4. How to preview an uploaded image without uploading it?
 *   →  img.src = URL.createObjectURL(file)  (or FileReader.readAsDataURL).
 *
 *  Q5. What is endianness?
 *   →  The byte order of multi-byte numbers; DataView lets you choose.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
