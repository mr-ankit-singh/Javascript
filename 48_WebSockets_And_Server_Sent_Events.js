/*
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║         REAL-TIME: POLLING, SERVER-SENT EVENTS (SSE) & WEBSOCKETS         ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 *
 * THE PROBLEM
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Normal HTTP (fetch) = client ASKS, server ANSWERS, connection ends.
 *  • Chat, live scores, stock prices, notifications need the SERVER to
 *    PUSH data the moment it changes.
 *
 *
 * 4 TECHNIQUES
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  1. SHORT POLLING   client ──req──► server   (every N seconds)
 *                     client ◄──res── server   "anything new?" ✘ wasteful
 *
 *  2. LONG POLLING    client ──req──► server holds request open until
 *                     client ◄──res── data arrives, then client asks again
 *
 *  3. SSE             client ──req──► server
 *     (EventSource)   client ◄═══════ server  one-way stream (server→client)
 *                                              over plain HTTP, auto-reconnect
 *
 *  4. WEBSOCKET       client ◄═══════► server  full-duplex, both directions,
 *                     (ws:// or wss://)        persistent TCP connection
 *
 *
 * COMPARISON
 * ─────────────────────────────────────────────────────────────────────────────
 *  ┌──────────────────┬───────────────┬──────────────────┬──────────────────┐
 *  │                  │ Polling       │ SSE              │ WebSocket        │
 *  ├──────────────────┼───────────────┼──────────────────┼──────────────────┤
 *  │ Direction        │ client → asks │ server → client  │ both ways        │
 *  │ Protocol         │ HTTP          │ HTTP (text)      │ ws:// / wss://   │
 *  │ Data             │ any           │ text only        │ text + binary    │
 *  │ Auto reconnect   │ —             │ ✔ built-in       │ ✘ do it yourself │
 *  │ Overhead         │ high          │ low              │ lowest           │
 *  │ Best for         │ rare updates  │ feeds, notifs,   │ chat, games,     │
 *  │                  │               │ AI streaming     │ collaboration    │
 *  └──────────────────┴───────────────┴──────────────────┴──────────────────┘
 *
 *
 * WEBSOCKET API (browser & Node 22+)
 * ─────────────────────────────────────────────────────────────────────────────
 *   const ws = new WebSocket("wss://example.com/chat");
 *   ws.onopen    = () => ws.send("hello");     // connection ready
 *   ws.onmessage = (e) => console.log(e.data); // message from server
 *   ws.onerror   = (e) => ...                  // error
 *   ws.onclose   = (e) => ...                  // e.code, e.reason
 *   ws.readyState  0 CONNECTING · 1 OPEN · 2 CLOSING · 3 CLOSED
 *   ws.close(1000, "bye");
 *
 * SSE API (browser)
 * ─────────────────────────────────────────────────────────────────────────────
 *   const es = new EventSource("/stream");
 *   es.onmessage = (e) => console.log(e.data);
 *   es.addEventListener("price", (e) => ...);   // named events
 *   es.close();
 *
 *   Server response:  Content-Type: text/event-stream
 *       data: hello\n\n
 *       event: price\ndata: {"inr":95}\n\n
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 1: Short polling with setInterval (simulated server)
// ─────────────────────────────────────────────────────────────────────────────
let serverScore = 0;
const fakeFetchScore = () =>
    new Promise((r) => setTimeout(() => r(serverScore), 10));

{
    let checks = 0;
    const id = setInterval(async () => {
        checks++;
        const score = await fakeFetchScore();
        console.log(`poll #${checks}: score = ${score}`);
        if (checks === 3) clearInterval(id);
    }, 50);
    setTimeout(() => (serverScore = 2), 130);    // score changes on server
    // Many requests return nothing new → wasted bandwidth
}


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 2: SSE — a real local server + streaming client (Node)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *  We start a tiny HTTP server that sends 3 events, then read the stream
 *  with fetch() + a reader — exactly what EventSource does internally.
 */
const http = require("http");

function startSSEServer() {
    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            res.writeHead(200, {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache",
                Connection: "keep-alive",
            });
            let n = 0;
            const timer = setInterval(() => {
                n++;
                const data = JSON.stringify({ tick: n, inr: 90 + n });
                res.write(`event: price\ndata: ${data}\n\n`);
                if (n === 3) {
                    clearInterval(timer);
                    res.end();
                }
            }, 30);
            req.on("close", () => clearInterval(timer));
        });
        server.listen(0, () => resolve(server));  // port 0 = any free port
    });
}

// Parse "event: x\ndata: y\n\n" blocks
function parseSSE(chunk) {
    return chunk
        .split("\n\n")
        .filter(Boolean)
        .map((block) =>
            Object.fromEntries(
                block.split("\n").map((l) => l.split(/: (.*)/s).slice(0, 2))
            )
        );
}

setTimeout(async () => {
    const server = await startSSEServer();
    const url = `http://localhost:${server.address().port}/stream`;
    console.log("\n── SSE stream ──");
    const res = await fetch(url);
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        for (const evt of parseSSE(value)) {
            console.log(`SSE event "${evt.event}":`, JSON.parse(evt.data));
        }
    }
    server.close();
    console.log("SSE stream closed by server");
}, 300);

/*
 *  Browser version (auto-reconnects if connection drops):
 *
 *    const es = new EventSource("/stream");
 *    es.addEventListener("price", (e) => render(JSON.parse(e.data)));
 *    es.onerror = () => console.log("reconnecting...");
 *
 *  💡 ChatGPT-style "typing" AI responses use this streaming technique.
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 3: WebSocket chat client (browser code — reference)
// ─────────────────────────────────────────────────────────────────────────────
/*
 *   const ws = new WebSocket("wss://chat.example.com");
 *
 *   ws.addEventListener("open", () => {
 *       ws.send(JSON.stringify({ type: "join", room: "js-learners" }));
 *   });
 *
 *   ws.addEventListener("message", (e) => {
 *       const msg = JSON.parse(e.data);
 *       if (msg.type === "chat") addMessageToUI(msg.user, msg.text);
 *   });
 *
 *   sendBtn.onclick = () => {
 *       if (ws.readyState === WebSocket.OPEN) {
 *           ws.send(JSON.stringify({ type: "chat", text: input.value }));
 *       }
 *   };
 *
 *   ws.addEventListener("close", (e) => console.log("closed", e.code));
 *
 *  Server side (Node) usually uses a library: `ws` or socket.io.
 */


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 4: Reconnect with exponential backoff (pattern)
// ─────────────────────────────────────────────────────────────────────────────
function createReconnectingSocket(url, { maxRetries = 5, onMessage } = {}) {
    let retries = 0;
    let ws;
    function connect() {
        ws = new WebSocket(url);
        ws.onopen = () => (retries = 0);                  // reset on success
        ws.onmessage = (e) => onMessage?.(e.data);
        ws.onclose = () => {
            if (retries >= maxRetries) return console.log("giving up");
            const delay = Math.min(1000 * 2 ** retries, 30000); // 1s,2s,4s...
            retries++;
            setTimeout(connect, delay);
        };
    }
    connect();
    return {
        send: (d) => ws.readyState === 1 && ws.send(d),
        close: () => ws.close(),
    };
}
// Backoff delays it would use:
console.log([0, 1, 2, 3, 4, 5].map((r) => Math.min(1000 * 2 ** r, 30000)));
// → [1000, 2000, 4000, 8000, 16000, 30000]


// ─────────────────────────────────────────────────────────────────────────────
// 📌 EXAMPLE 5: Live WebSocket echo test (needs internet — safe to fail)
// ─────────────────────────────────────────────────────────────────────────────
setTimeout(() => {
    if (typeof WebSocket === "undefined") {
        return console.log("WebSocket not available here");
    }
    console.log("\n── WebSocket echo ──");
    const ws = new WebSocket("wss://echo.websocket.org");
    const giveUp = setTimeout(() => {
        console.log("WebSocket: no response (offline?) — skipping");
        ws.close();
    }, 4000);
    ws.onopen = () => ws.send("Hello WebSocket 👋");
    ws.onmessage = (e) => {
        if (String(e.data).startsWith("Hello")) {
            console.log("echo received:", e.data);
            clearTimeout(giveUp);
            ws.close(1000, "done");
        }
    };
    ws.onerror = () => {
        clearTimeout(giveUp);
        console.log("WebSocket: could not connect (offline?) — skipping");
    };
}, 800);


/*
 * ═════════════════════════════════════════════════════════════════════════════
 *  ⚡ IMPORTANT POINTS TO REMEMBER
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. HTTP is request/response; real-time needs polling, SSE or WebSocket.
 *  2. SSE = one-way (server → client), plain HTTP, text, auto-reconnect.
 *  3. WebSocket = two-way, persistent, text & binary, manual reconnect.
 *  4. Always use wss:// (encrypted) in production.
 *  5. Check ws.readyState === WebSocket.OPEN before send().
 *  6. Send JSON with a `type` field to route different messages.
 *  7. Implement reconnection with exponential backoff + heartbeats (ping).
 *  8. Close connections when the page/component unmounts.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 *  🎯 INTERVIEW QUESTIONS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Q1. WebSocket vs HTTP?
 *   →  HTTP: stateless request/response. WebSocket: one persistent,
 *      full-duplex connection where both sides can send anytime.
 *
 *  Q2. SSE vs WebSocket — when to use which?
 *   →  SSE for one-way server updates (feeds, notifications, AI token
 *      streaming); WebSocket for two-way interaction (chat, games).
 *
 *  Q3. Short polling vs long polling?
 *   →  Short: ask repeatedly at intervals. Long: server holds the request
 *      until data is available, then client re-requests.
 *
 *  Q4. How does a WebSocket connection start?
 *   →  An HTTP request with "Upgrade: websocket" header; server replies
 *      101 Switching Protocols, then the TCP connection stays open.
 *
 *  Q5. How to handle dropped connections?
 *   →  Listen to close, reconnect with exponential backoff, send
 *      heartbeat pings, and resync missed data.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 */
