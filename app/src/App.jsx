import { useState } from "react";
import RalphComparison from "./RalphComparison";
import UseCaseGuide from "./UseCaseGuide";
import ExamplesExplorer from "./ExamplesExplorer";

const tabs = [
  { id: "comparison", label: "Comparison", icon: "vs" },
  { id: "usecases", label: "Use Cases", icon: "?" },
  { id: "examples", label: "Examples", icon: "{}" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("comparison");

  return (
    <div style={{ minHeight: "100vh", background: "#06060b" }}>
      {/* Top Navigation */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(6,6,11,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            height: "52px",
            gap: "24px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginRight: "16px",
            }}
          >
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #60a5fa, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Ralph vs Ralphy
            </span>
            <span
              style={{
                fontSize: "10px",
                color: "#475569",
                fontFamily: "'JetBrains Mono', monospace",
                padding: "2px 6px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "4px",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              walkthrough
            </span>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: "2px" }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "8px 16px",
                  background:
                    activeTab === tab.id ? "rgba(255,255,255,0.06)" : "transparent",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.15s ease",
                  color: activeTab === tab.id ? "#e2e8f0" : "#64748b",
                }}
              >
                <span
                  style={{
                    fontSize: "10px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    color: activeTab === tab.id ? "#c084fc" : "#475569",
                    opacity: activeTab === tab.id ? 1 : 0.6,
                  }}
                >
                  {tab.icon}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: activeTab === tab.id ? 600 : 400,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          {/* Right side — GitHub links */}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              gap: "12px",
              fontSize: "11px",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span style={{ color: "#60a5fa" }}>snarktank/ralph</span>
            <span style={{ color: "#334155" }}>/</span>
            <span style={{ color: "#c084fc" }}>michaelshimeles/ralphy</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main>
        {activeTab === "comparison" && <RalphComparison />}
        {activeTab === "usecases" && <UseCaseGuide />}
        {activeTab === "examples" && <ExamplesExplorer />}
      </main>
    </div>
  );
}
