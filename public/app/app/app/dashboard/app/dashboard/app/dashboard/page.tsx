export default function Dashboard() {
  return (
    <main style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 10 }}>JP AI OS</h1>
      <p style={{ opacity: 0.8, marginBottom: 20 }}>
        Self-adapting AI for Writing • Building • Deals
      </p>

      <div style={{ display: "grid", gap: 12 }}>
        <a href="/chat" style={cardStyle}>
          💬 Open Chat
        </a>

        <a href="/projects" style={cardStyle}>
          📁 Projects
        </a>

        <a href="/memory" style={cardStyle}>
          🧠 Memory Vault
        </a>

        <a href="/settings" style={cardStyle}>
          ⚙️ Settings
        </a>
      </div>
    </main>
  );
}

const cardStyle: React.CSSProperties = {
  padding: 16,
  borderRadius: 14,
  border: "1px solid #2a2a2a",
  background: "#121212",
  color: "white",
  textDecoration: "none",
};
