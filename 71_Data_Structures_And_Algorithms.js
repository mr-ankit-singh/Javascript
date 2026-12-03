/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                DATA STRUCTURES & ALGORITHMS IN JAVASCRIPT                 ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * WHY DSA?
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Interviews test whether you can pick the RIGHT structure and write
 *    EFFICIENT code. JS has Array, Object, Map, Set built in — the rest we
 *    build ourselves with classes.
 *
 *
 * BIG-O CHEAT SHEET
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────┬────────┬────────┬────────┬────────┐
 *  │ Structure        │ Access │ Search │ Insert │ Delete │
 *  ├──────────────────┼────────┼────────┼────────┼────────┤
 *  │ Array            │ O(1)   │ O(n)   │ O(n)*  │ O(n)*  │
 *  │ Stack / Queue    │ O(n)   │ O(n)   │ O(1)   │ O(1)   │
 *  │ Linked List      │ O(n)   │ O(n)   │ O(1)** │ O(1)** │
 *  │ Hash (Map/Set)   │ —      │ O(1)   │ O(1)   │ O(1)   │
 *  │ BST (balanced)   │ O(logn)│ O(logn)│ O(logn)│ O(logn)│
 *  │ Heap             │ O(1)top│ O(n)   │ O(logn)│ O(logn)│
 *  └──────────────────┴────────┴────────┴────────┴────────┘
 *    * O(1) at the end (push/pop)   ** when you already have the node
 *
 *  ALGORITHM COMPLEXITY
 *    Linear search O(n) · Binary search O(log n) · Bubble/Insertion O(n²)
 *    Merge / Quick sort O(n log n) · BFS / DFS O(V + E)
 *
 *
 * CONTENTS
 * ─────────────────────────────────────────────────────────────────────────────
 *   1. Stack          5. Binary Search Tree    9.  Binary search
 *   2. Queue          6. Min-Heap / Priority Q 10. Sorting (bubble, merge,
 *   3. Linked List    7. Graph + BFS / DFS         quick)
 *   4. Hash table     8. Trie                  11. Recursion & two pointers
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 1. STACK — Last In, First Out (LIFO)
// ─────────────────────────────────────────────────────────────────────────────
/*      push ↓   ↑ pop
 *        ┌─────┐
 *        │  3  │ ← top
 *        │  2  │
 *        │  1  │
 *        └─────┘     Uses: undo, browser back, call stack, bracket matching */
class Stack {
    #items = [];
    push(x) { this.#items.push(x); return this; }
    pop() { return this.#items.pop(); }
    peek() { return this.#items.at(-1); }
    isEmpty() { return this.#items.length === 0; }
    get size() { return this.#items.length; }
}
{
    const s = new Stack().push(1).push(2).push(3);
    console.log(s.pop());                 // 3
    console.log(s.peek());                // 2
    console.log(s.size);                  // 2

    // Classic: valid parentheses
    const isBalanced = (str) => {
        const pairs = { ")": "(", "]": "[", "}": "{" };
        const st = [];
        for (const ch of str) {
            if ("([{".includes(ch)) st.push(ch);
            else if (pairs[ch] && st.pop() !== pairs[ch]) return false;
        }
        return st.length === 0;
    };
    console.log(isBalanced("{[()]}"));    // true
    console.log(isBalanced("([)]"));      // false
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 2. QUEUE — First In, First Out (FIFO)
// ─────────────────────────────────────────────────────────────────────────────
/*   enqueue → [ 3 | 2 | 1 ] → dequeue      Uses: task queues, BFS, printers
 *   ⚠ array.shift() is O(n) → use a head pointer for O(1) dequeue.          */
class Queue {
    #items = {};
    #head = 0;
    #tail = 0;
    enqueue(x) { this.#items[this.#tail++] = x; return this; }
    dequeue() {
        if (this.isEmpty()) return undefined;
        const x = this.#items[this.#head];
        delete this.#items[this.#head++];
        return x;
    }
    peek() { return this.#items[this.#head]; }
    isEmpty() { return this.#tail === this.#head; }
    get size() { return this.#tail - this.#head; }
}
{
    const q = new Queue().enqueue("a").enqueue("b").enqueue("c");
    console.log(q.dequeue());             // "a"
    console.log(q.peek());                // "b"
    console.log(q.size);                  // 2
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 3. LINKED LIST
// ─────────────────────────────────────────────────────────────────────────────
/*   head
 *    ↓
 *  [10|•]──►[20|•]──►[30|null]      each node = value + pointer to next   */
class ListNode {
    constructor(value, next = null) { this.value = value; this.next = next; }
}
class LinkedList {
    head = null;
    size = 0;
    prepend(v) {
        this.head = new ListNode(v, this.head);
        this.size++;
        return this;
    }
    append(v) {
        const node = new ListNode(v);
        if (!this.head) this.head = node;
        else {
            let cur = this.head;
            while (cur.next) cur = cur.next;
            cur.next = node;
        }
        this.size++;
        return this;
    }
    remove(v) {
        if (!this.head) return false;
        if (this.head.value === v) {
            this.head = this.head.next;
            this.size--;
            return true;
        }
        let cur = this.head;
        while (cur.next && cur.next.value !== v) cur = cur.next;
        if (!cur.next) return false;
        cur.next = cur.next.next;
        this.size--;
        return true;
    }
    reverse() {                           // ★ interview favourite
        let prev = null, cur = this.head;
        while (cur) [cur.next, prev, cur] = [prev, cur, cur.next];
        this.head = prev;
        return this;
    }
    toArray() {
        const out = [];
        for (let n = this.head; n; n = n.next) out.push(n.value);
        return out;
    }
}
{
    const list = new LinkedList().append(20).append(30).prepend(10);
    console.log(list.toArray());          // [10, 20, 30]
    list.remove(20);
    console.log(list.toArray());          // [10, 30]
    console.log(list.reverse().toArray()); // [30, 10]

    // Find middle with slow/fast pointers
    const mid = new LinkedList();
    [1, 2, 3, 4, 5].forEach((v) => mid.append(v));
    let slow = mid.head, fast = mid.head;
    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
    console.log(slow.value);              // 3
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 4. HASH TABLE — how Map/Object work internally
// ─────────────────────────────────────────────────────────────────────────────
/*   key ──hash()──► index ──► bucket [[key, value], ...]  (chaining) */
class HashTable {
    #buckets;
    constructor(size = 16) {
        this.#buckets = Array.from({ length: size }, () => []);
    }
    #hash(key) {
        let h = 0;
        for (const ch of String(key)) {
            h = (h * 31 + ch.charCodeAt(0)) % this.#buckets.length;
        }
        return h;
    }
    set(key, value) {
        const bucket = this.#buckets[this.#hash(key)];
        const pair = bucket.find(([k]) => k === key);
        pair ? (pair[1] = value) : bucket.push([key, value]);
    }
    get(key) {
        return this.#buckets[this.#hash(key)].find(([k]) => k === key)?.[1];
    }
}
{
    const ht = new HashTable();
    ht.set("name", "Ankit Singh");
    ht.set("age", 22);
    ht.set("age", 23);
    console.log(ht.get("name"));          // "Ankit Singh"
    console.log(ht.get("age"));           // 23
    console.log(ht.get("x"));             // undefined
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 5. BINARY SEARCH TREE (BST)
// ─────────────────────────────────────────────────────────────────────────────
/*            8           left < node < right
 *          /   \
 *         3     10       In-order traversal → sorted output
 *        / \      \
 *       1   6      14                                                  */
class BST {
    root = null;
    insert(value) {
        const node = { value, left: null, right: null };
        if (!this.root) { this.root = node; return this; }
        let cur = this.root;
        while (true) {
            const dir = value < cur.value ? "left" : "right";
            if (!cur[dir]) { cur[dir] = node; return this; }
            cur = cur[dir];
        }
    }
    has(value) {
        let cur = this.root;
        while (cur) {
            if (value === cur.value) return true;
            cur = value < cur.value ? cur.left : cur.right;
        }
        return false;
    }
    inOrder(node = this.root, out = []) {       // left → node → right
        if (node) {
            this.inOrder(node.left, out);
            out.push(node.value);
            this.inOrder(node.right, out);
        }
        return out;
    }
    height(node = this.root) {
        if (!node) return 0;
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }
}
{
    const tree = new BST();
    [8, 3, 10, 1, 6, 14].forEach((v) => tree.insert(v));
    console.log(tree.inOrder());          // [1, 3, 6, 8, 10, 14]
    console.log(tree.has(6));             // true
    console.log(tree.has(7));             // false
    console.log(tree.height());           // 3
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 6. MIN-HEAP / PRIORITY QUEUE
// ─────────────────────────────────────────────────────────────────────────────
/*  Complete binary tree stored in an array; parent ≤ children.
 *     index i → left 2i+1, right 2i+2, parent ⌊(i-1)/2⌋
 *  Uses: "top K" problems, schedulers, Dijkstra.                       */
class MinHeap {
    #a = [];
    get size() { return this.#a.length; }
    peek() { return this.#a[0]; }
    push(x) {
        const a = this.#a;
        a.push(x);
        let i = a.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (a[p] <= a[i]) break;
            [a[p], a[i]] = [a[i], a[p]];
            i = p;
        }
    }
    pop() {
        const a = this.#a;
        const top = a[0];
        const last = a.pop();
        if (a.length) {
            a[0] = last;
            let i = 0;
            while (true) {
                const l = 2 * i + 1, r = l + 1;
                let m = i;
                if (l < a.length && a[l] < a[m]) m = l;
                if (r < a.length && a[r] < a[m]) m = r;
                if (m === i) break;
                [a[m], a[i]] = [a[i], a[m]];
                i = m;
            }
        }
        return top;
    }
}
{
    const h = new MinHeap();
    [5, 3, 8, 1, 9, 2].forEach((x) => h.push(x));
    console.log(h.peek());                // 1
    const sorted = [];
    while (h.size) sorted.push(h.pop());
    console.log(sorted);                  // [1, 2, 3, 5, 8, 9]

    // Top-3 largest using a min-heap of size 3
    const topK = (nums, k) => {
        const heap = new MinHeap();
        for (const n of nums) {
            heap.push(n);
            if (heap.size > k) heap.pop();
        }
        const out = [];
        while (heap.size) out.push(heap.pop());
        return out.reverse();
    };
    console.log(topK([4, 1, 7, 3, 9, 2], 3)); // [9, 7, 4]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 7. GRAPH + BFS / DFS
// ─────────────────────────────────────────────────────────────────────────────
/*      A ── B ── D          Adjacency list:
 *      │    │               { A: [B, C], B: [A, D, E], C: [A, E],
 *      C ── E                 D: [B], E: [B, C] }
 *
 *   BFS → level by level (Queue)  → shortest path in unweighted graphs
 *   DFS → go deep first (Stack / recursion) → paths, cycles, topo sort  */
{
    const graph = {
        A: ["B", "C"],
        B: ["A", "D", "E"],
        C: ["A", "E"],
        D: ["B"],
        E: ["B", "C"],
    };

    const bfs = (start) => {
        const visited = new Set([start]);
        const queue = [start];
        const order = [];
        while (queue.length) {
            const node = queue.shift();
            order.push(node);
            for (const next of graph[node]) {
                if (!visited.has(next)) { visited.add(next); queue.push(next); }
            }
        }
        return order;
    };
    const dfs = (node, visited = new Set(), order = []) => {
        visited.add(node);
        order.push(node);
        for (const next of graph[node]) {
            if (!visited.has(next)) dfs(next, visited, order);
        }
        return order;
    };
    const shortestPath = (from, to) => {
        const prev = { [from]: null };
        const queue = [from];
        while (queue.length) {
            const node = queue.shift();
            if (node === to) break;
            for (const n of graph[node]) {
                if (!(n in prev)) { prev[n] = node; queue.push(n); }
            }
        }
        const path = [];
        for (let at = to; at !== null; at = prev[at]) path.unshift(at);
        return path;
    };
    console.log(bfs("A"));                // ["A", "B", "C", "D", "E"]
    console.log(dfs("A"));                // ["A", "B", "D", "E", "C"]
    console.log(shortestPath("A", "D"));  // ["A", "B", "D"]
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 8. TRIE (prefix tree) — autocomplete
// ─────────────────────────────────────────────────────────────────────────────
class Trie {
    root = {};
    insert(word) {
        let node = this.root;
        for (const ch of word) node = node[ch] ??= {};
        node.isEnd = true;
    }
    startsWith(prefix) {
        let node = this.root;
        for (const ch of prefix) if (!(node = node[ch])) return [];
        const out = [];
        const walk = (n, acc) => {
            if (n.isEnd) out.push(acc);
            for (const k of Object.keys(n)) {
                if (k !== "isEnd") walk(n[k], acc + k);
            }
        };
        walk(node, prefix);
        return out;
    }
}
{
    const t = new Trie();
    ["java", "javascript", "jar", "json", "node"].forEach((w) => t.insert(w));
    console.log(t.startsWith("ja"));      // ["java", "javascript", "jar"]
    console.log(t.startsWith("x"));       // []
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 9. BINARY SEARCH — O(log n) on a SORTED array
// ─────────────────────────────────────────────────────────────────────────────
/*   [1, 3, 5, 7, 9, 11]   find 9
 *    L        M       R   → 5 < 9 → search right half
 *                L  M  R  → found!                                     */
function binarySearch(arr, target) {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (arr[mid] === target) return mid;
        arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
    }
    return -1;
}
console.log(binarySearch([1, 3, 5, 7, 9, 11], 9));   // 4
console.log(binarySearch([1, 3, 5, 7, 9, 11], 4));   // -1


// ─────────────────────────────────────────────────────────────────────────────
// 📌 10. SORTING ALGORITHMS
// ─────────────────────────────────────────────────────────────────────────────
/*  ┌────────────┬──────────┬──────────┬───────┬────────┐
 *  │ Algorithm  │ Best     │ Worst    │ Space │ Stable │
 *  ├────────────┼──────────┼──────────┼───────┼────────┤
 *  │ Bubble     │ O(n)     │ O(n²)    │ O(1)  │ ✔      │
 *  │ Insertion  │ O(n)     │ O(n²)    │ O(1)  │ ✔      │
 *  │ Merge      │ O(nlogn) │ O(nlogn) │ O(n)  │ ✔      │
 *  │ Quick      │ O(nlogn) │ O(n²)    │ O(logn)│ ✘     │
 *  └────────────┴──────────┴──────────┴───────┴────────┘
 *  JS's built-in sort is TimSort (stable, O(n log n)).                  */
const bubbleSort = (input) => {
    const a = [...input];
    for (let i = 0; i < a.length; i++) {
        let swapped = false;
        for (let j = 0; j < a.length - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                swapped = true;
            }
        }
        if (!swapped) break;                // already sorted → O(n)
    }
    return a;
};
const mergeSort = (a) => {
    if (a.length <= 1) return a;
    const mid = a.length >> 1;
    const left = mergeSort(a.slice(0, mid)), right = mergeSort(a.slice(mid));
    const out = [];
    while (left.length && right.length) {
        out.push(left[0] <= right[0] ? left.shift() : right.shift());
    }
    return [...out, ...left, ...right];
};
const quickSort = (a) => {
    if (a.length <= 1) return a;
    const [pivot, ...rest] = a;
    const smaller = rest.filter((x) => x < pivot);
    const bigger = rest.filter((x) => x >= pivot);
    return [...quickSort(smaller), pivot, ...quickSort(bigger)];
};
{
    const data = [38, 27, 43, 3, 9, 82, 10];
    console.log(bubbleSort(data));        // [3, 9, 10, 27, 38, 43, 82]
    console.log(mergeSort(data));         // [3, 9, 10, 27, 38, 43, 82]
    console.log(quickSort(data));         // [3, 9, 10, 27, 38, 43, 82]
    console.log(data);  // [38, 27, 43, 3, 9, 82, 10]  ← untouched
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 11. RECURSION & TWO-POINTER PATTERNS
// ─────────────────────────────────────────────────────────────────────────────
{
    // Recursion: all subsets (power set)
    const subsets = (arr) =>
        arr.reduce((acc, x) => [...acc, ...acc.map((s) => [...s, x])], [[]]);
    console.log(subsets([1, 2, 3]).length); // 8

    // Recursion: permutations
    const perms = (s) => (s.length <= 1 ? [s] : [...s].flatMap((ch, i) =>
        perms(s.slice(0, i) + s.slice(i + 1)).map((p) => ch + p)));
    console.log(perms("abc"));  // ["abc", "acb", "bac", "bca", "cab", "cba"]

    // Two pointers on sorted array: pair with target sum
    const pairSum = (sorted, target) => {
        let l = 0, r = sorted.length - 1;
        while (l < r) {
            const sum = sorted[l] + sorted[r];
            if (sum === target) return [sorted[l], sorted[r]];
            sum < target ? l++ : r--;
        }
        return null;
    };
    console.log(pairSum([1, 2, 4, 7, 11, 15], 15)); // [4, 11]
}


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Choose the structure by the operation you need most often.
 *  2. Map/Set give O(1) lookups — the #1 trick to beat O(n²).
 *  3. array.shift() is O(n); build a real queue for big inputs.
 *  4. Binary search needs SORTED data; O(log n).
 *  5. BFS (queue) finds shortest paths in unweighted graphs; DFS (stack /
 *     recursion) explores deeply.
 *  6. Heaps solve "top K" / "next smallest" problems efficiently.
 *  7. Recursion needs a base case; watch stack depth for big inputs.
 *  8. Built-in sort is stable TimSort — implement others for interviews.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. Stack vs Queue?
 *   →  Stack: LIFO (push/pop). Queue: FIFO (enqueue/dequeue).
 *
 *  Q2. Array vs Linked List?
 *   →  Array: O(1) index access, costly inserts in the middle.
 *      Linked list: O(1) insert/delete at known node, O(n) access.
 *
 *  Q3. Reverse a linked list.
 *   →  Iterate with prev/cur pointers flipping `next` (see section 3).
 *
 *  Q4. BFS vs DFS?
 *   →  BFS explores level by level using a queue; DFS goes deep using
 *      a stack/recursion.
 *
 *  Q5. Why is binary search O(log n)?
 *   →  Each step halves the remaining search space.
 *
 *  Q6. Merge sort vs quick sort?
 *   →  Merge: always O(n log n), stable, O(n) extra space. Quick: average
 *      O(n log n), worst O(n²), in-place, usually faster in practice.
 *
 *  Q7. How do JS Map/Object achieve O(1) lookups?
 *   →  Hashing keys into buckets (hash tables), see section 4.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
