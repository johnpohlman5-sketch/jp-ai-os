"use client";

import { useState } from "react";
import { ModeSwitch } from "@/components/ModeSwitch";

type Mode = "writer" | "builder" | "deals";

export default function ChatPage() {
  const [mode, setMode] = useState<Mode>("builder");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>(
    []
  );

  // v1 shortcut: we’ll wire real login later (Clerk).
  const userId = "demo-user";

  async function send() {
    const text = input.trim();
    if (!text) return;

    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          mode,
          projectId: null,
          message: text,
        }),
      });

      const json = await res.json();

      if (!res.ok || json?.error) {
        setMessages((m) => [
          ...m,
          { role: "assistant", content: `Error: ${json?.error || "Request failed"}` },
        ]);
        return;
      }

      setMessages((m) => [...m, { role: "assistant", content: json.answer }]);
    } catch (err: any) {
      setMessages((m) => [...m, { role: "assistant", content: `Error: ${err?.message || err}` }]);
    }
  }

  return (
    <main style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0 }}>JP AI OS</h2>
          <div style={{ opacity: 0.7, fontSize: 12 }}>Mode: {mode}</div>
        </div>
        <ModeSwitch mode={mode} setMode={setMode} />
      </div>

      <div
        style={{
          marginTop: 16,
          border: "1px solid #2a2a2a",
          borderRadius: 16,
          padding: 12,
          minHeight: 360,
          background: "#0f0f0f",
        }}
      >
        {messages.length === 0 ? (
          <div style={{ opacity: 0.7, lineHeight: 1.5 }}>
            Type something to start. Try:
            <ul>
              <li>Writer: “Write a hook about chasing time.”</li>
              <li>Builder: “Plan my app build steps.”</li>
              <li>Deals: “Analyze a rental deal with assumptions.”</li>
            </ul>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ opacity: 0.7, fontSize: 12 }}>{m.role.toUpperCase()}</div>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{m.content}</div>
            </div>
          ))
        )}
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type…"
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 12,
            border: "1px solid #2a2a2a",
            background: "#111",
            color: "white",
          }}
        />
        <button
          onClick={send}
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            border: "1px solid #2a2a2a",
            background: "#1f1f1f",
            color: "white",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>

      <div style={{ marginTop: 12, opacity: 0.65, fontSize: 12 }}>
        Tip: Chat won’t work until we add <code>/api/chat</code> next.
      </div>
    </main>
  );
}
