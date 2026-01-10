"use client";

export function ModeSwitch({
  mode,
  setMode,
}: {
  mode: "writer" | "builder" | "deals";
  setMode: (m: "writer" | "builder" | "deals") => void;
}) {
  const btn = (m: "writer" | "builder" | "deals", label: string) => (
    <button
      onClick={() => setMode(m)}
      style={{
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #2a2a2a",
        background: mode === m ? "#1f1f1f" : "transparent",
        color: "white",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {btn("writer", "✍️ Writer")}
      {btn("builder", "🛠️ Builder")}
      {btn("deals", "💰 Deals")}
    </div>
  );
}
