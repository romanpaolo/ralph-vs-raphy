import { useState } from "react";

const scenarios = [
  {
    id: "react-feature",
    title: "Building a React/Next.js Feature",
    icon: "⚛️",
    example: "Add auth flow, dashboard page, API routes, and Stripe integration to your Next.js app",
    recommendation: "ralph",
    reasoning:
      "This is Ralph's sweet spot. A feature like auth + Stripe breaks perfectly into small, sequential user stories (DB schema → API route → UI component → Stripe webhook → test). Each story fits in one context window. Ralph's AGENTS.md learning system means iteration 3 discovers your project uses server actions and iteration 4 automatically follows that pattern.",
    howTo: [
      "Write a PRD describing the feature conversationally",
      "Use the /prd skill to generate a structured PRD, then /ralph to convert to prd.json",
      "Break into 6–10 small stories: each should be ~one file or one API endpoint",
      'Example stories: "Add users table migration", "Create login server action", "Build login form component", "Add Stripe webhook handler"',
      "Run: ./ralph.sh --tool claude 15",
      "Let it accumulate knowledge in AGENTS.md — patterns like 'this project uses Zustand for state' compound across iterations",
    ],
    tips: [
      "Your existing CLAUDE.md setup and project context files plug right into Ralph's system",
      "Ralph's progress.txt Codebase Patterns section is similar to what you've been doing with markdown context files",
      "Keep stories small — 'Build the dashboard' is too big, 'Add revenue chart to dashboard' is right",
    ],
  },
  {
    id: "ios-feature",
    title: "Building an iOS/Swift Feature",
    icon: "🍎",
    example: "Add on-device sentiment analysis with SwiftUI, NLTagger, and proper MVVM architecture",
    recommendation: "ralph",
    reasoning:
      "iOS features are inherently sequential — you build the model layer, then the view model, then the view, then tests. Ralph's one-at-a-time loop maps naturally to this. Since Claude Code can't run Xcode builds, the 'quality check' step in each iteration becomes your manual verification or xcrun-based checks.",
    howTo: [
      "Structure stories to follow your architecture: Model → ViewModel → View → Tests",
      "Add acceptance criteria like 'SwiftUI preview compiles' or 'swift build succeeds'",
      'In your prompt.md, specify your patterns: "Use @Observable macro", "Follow MVVM", "Target iOS 17+"',
      "Run Ralph, then paste generated code into Xcode for the build/run verification",
      "After each session, update AGENTS.md with Swift-specific patterns Ralph discovers",
    ],
    tips: [
      "Your subagent approach (coordinator → implementer → QA) could complement Ralph — use subagents within each Ralph iteration",
      "For VisionOS work, be extra specific in acceptance criteria since the AI can't test spatial interactions",
      "Consider using the BDD methodology you've been developing as the acceptance criteria format in prd.json",
    ],
  },
  {
    id: "parallel-refactor",
    title: "Large Refactor Across Many Files",
    icon: "🔧",
    example: "Migrate 30 API routes from pages/api to app/route handlers, or convert class components to hooks",
    recommendation: "ralphy",
    reasoning:
      "This is where Ralphy shines. Migrating 30 routes is 30 independent tasks that don't depend on each other. Ralphy's --parallel mode can run 3–5 agents simultaneously in isolated worktrees, each converting a different route. What takes Ralph 30 sequential iterations, Ralphy finishes in ~10 parallel batches.",
    howTo: [
      "Create a PRD.md with one checkbox per route: - [ ] migrate /api/users to app/api/users/route.ts",
      "Set up .ralphy/config.yaml with your project rules and the migration pattern",
      "Run: ralphy --parallel --max-parallel 3 --prd PRD.md",
      "Each agent gets its own worktree — no conflicts during execution",
      "After all agents finish, Ralphy auto-merges branches with AI conflict resolution",
    ],
    tips: [
      "Use YAML parallel_group to batch routes that share dependencies (group 1: independent routes, group 2: routes that import from group 1)",
      "The --dry-run flag is great for previewing the plan before spending tokens",
      "--fast flag skips tests/lint per-task if you want to run a single verification pass at the end",
    ],
  },
  {
    id: "quick-fix",
    title: "Quick Bug Fix or Small Task",
    icon: "🐛",
    example: '"Fix the auth bug where tokens expire during refresh" or "Add dark mode toggle"',
    recommendation: "ralphy",
    reasoning:
      "For one-off tasks, Ralphy's single-task mode (ralphy \"fix the auth bug\") is faster than setting up a whole prd.json. No PRD needed — just describe the task in natural language and it runs one agent loop.",
    howTo: [
      'Just run: ralphy "fix the token refresh race condition in auth.ts"',
      "Or with a specific engine: ralphy --cursor \"add dark mode toggle\"",
      "For your iOS projects: ralphy \"fix the SwiftUI navigation stack memory leak\"",
    ],
    tips: [
      "This replaces ad-hoc Claude Code sessions for well-defined, small tasks",
      "Use --no-commit if you want to review before committing",
      "If you're already in Cursor, --cursor mode keeps you in the same ecosystem",
    ],
  },
  {
    id: "greenfield",
    title: "Greenfield App (POC → Production)",
    icon: "🚀",
    example: "Build a new Next.js + Firebase app from scratch, like the YALL social planning app stack",
    recommendation: "both",
    reasoning:
      "Use Ralphy for the initial scaffold (parallel setup tasks: DB schema, auth config, project structure, CI/CD). Then switch to Ralph for feature development where the learning system pays dividends — by iteration 5, Ralph knows your entire codebase's conventions.",
    howTo: [
      "Phase 1 — Scaffold with Ralphy:",
      "  Create a PRD.md with setup tasks: init Next.js, configure Firebase, set up Stripe, create base components",
      "  Run: ralphy --parallel --max-parallel 3 --prd scaffold.md",
      "Phase 2 — Features with Ralph:",
      "  Convert your feature PRD to prd.json with user stories",
      "  Run: ./ralph.sh --tool claude 20",
      "  Let AGENTS.md accumulate your project's patterns (server actions, error handling, etc.)",
      "Phase 3 — Polish with Ralphy:",
      "  Parallel cleanup: ralphy --parallel --prd polish.md (accessibility, performance, edge cases)",
    ],
    tips: [
      "This matches the Plan → Design → Execute flow you've been building toward",
      "Your 3-agent system (Developer, Architect, QA) could run as subagents within Ralph iterations for the feature phase",
      "For the React Native + Firebase stack: put your Firebase patterns in AGENTS.md early — they compound fast",
    ],
  },
  {
    id: "multi-engine",
    title: "Comparing or Mixing AI Engines",
    icon: "🔀",
    example: "Use Claude for architecture-heavy work, Cursor for UI iteration, Codex for boilerplate",
    recommendation: "ralphy",
    reasoning:
      "Only Ralphy supports multiple engines. If you want to use Claude Code for complex logic but Cursor for rapid UI prototyping, Ralphy lets you switch per-task or even mix engines in a single PRD run.",
    howTo: [
      "Set up different engine configs for different task types",
      "Run UI tasks: ralphy --cursor --prd ui-tasks.md",
      "Run backend tasks: ralphy --model sonnet --prd api-tasks.md",
      "Run boilerplate: ralphy --codex --prd scaffolding.md",
    ],
    tips: [
      "You're already using Claude Code — Ralphy defaults to it, so the switch is seamless",
      "The -- separator lets you pass your existing Claude Code flags (like --no-permissions-prompt)",
      "Cost tracking per-engine helps you understand which engine is most efficient for which task type",
    ],
  },
];

const decisionTree = [
  {
    question: "How many tasks?",
    options: [
      { label: "1 quick task", result: "ralphy", note: "ralphy \"fix X\" — no PRD needed" },
      { label: "5–15 sequential tasks", result: "ralph", note: "Ralph's learning loop shines here" },
      { label: "15+ independent tasks", result: "ralphy", note: "Parallel mode saves hours" },
    ],
  },
  {
    question: "Do tasks depend on each other?",
    options: [
      { label: "Yes, build on each other", result: "ralph", note: "Sequential + knowledge accumulation" },
      { label: "No, mostly independent", result: "ralphy", note: "Parallel worktrees" },
      { label: "Mixed", result: "both", note: "Ralphy parallel_groups, or Ralph for dependent chain" },
    ],
  },
  {
    question: "How important is codebase learning?",
    options: [
      {
        label: "Critical — patterns matter",
        result: "ralph",
        note: "AGENTS.md + progress.txt patterns",
      },
      {
        label: "Less important — tasks are self-contained",
        result: "ralphy",
        note: "Config rules are enough",
      },
    ],
  },
];

function Badge({ tool }) {
  const colors = {
    ralph: { bg: "rgba(96,165,250,0.12)", text: "#60a5fa", border: "rgba(96,165,250,0.25)" },
    ralphy: { bg: "rgba(192,132,252,0.12)", text: "#c084fc", border: "rgba(192,132,252,0.25)" },
    both: { bg: "rgba(52,211,153,0.12)", text: "#34d399", border: "rgba(52,211,153,0.25)" },
  };
  const c = colors[tool];
  const label = tool === "both" ? "Both" : tool === "ralph" ? "Ralph" : "Ralphy";
  return (
    <span
      style={{
        fontSize: "10px",
        fontWeight: 700,
        padding: "3px 8px",
        borderRadius: "4px",
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        fontFamily: "'JetBrains Mono', monospace",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      }}
    >
      {label}
    </span>
  );
}

function ScenarioCard({ scenario, isExpanded, onToggle }) {
  return (
    <div
      style={{
        background: "#0a0a0f",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
        marginBottom: "10px",
        transition: "all 0.2s ease",
      }}
    >
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          padding: "14px 18px",
          background: isExpanded ? "rgba(255,255,255,0.02)" : "transparent",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          color: "#e2e8f0",
          textAlign: "left",
        }}
      >
        <span style={{ fontSize: "20px", flexShrink: 0 }}>{scenario.icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}
          >
            {scenario.title}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              color: "#64748b",
              marginTop: "2px",
            }}
          >
            {scenario.example}
          </div>
        </div>
        <Badge tool={scenario.recommendation} />
        <span
          style={{
            color: "#475569",
            transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
            transition: "transform 0.2s ease",
            fontSize: "16px",
            flexShrink: 0,
          }}
        >
          ▾
        </span>
      </button>

      {isExpanded && (
        <div style={{ padding: "0 18px 18px 18px" }}>
          {/* Why */}
          <div
            style={{
              padding: "12px 14px",
              background: "rgba(255,255,255,0.02)",
              borderRadius: "8px",
              marginBottom: "14px",
              borderLeft: `3px solid ${
                scenario.recommendation === "ralph"
                  ? "#60a5fa"
                  : scenario.recommendation === "ralphy"
                  ? "#c084fc"
                  : "#34d399"
              }`,
            }}
          >
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#94a3b8",
                marginBottom: "6px",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
              }}
            >
              Why
            </div>
            <div
              style={{
                fontSize: "12.5px",
                lineHeight: 1.6,
                color: "#cbd5e1",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {scenario.reasoning}
            </div>
          </div>

          {/* How */}
          <div style={{ marginBottom: "14px" }}>
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#94a3b8",
                marginBottom: "8px",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
              }}
            >
              How To
            </div>
            {scenario.howTo.map((step, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "8px",
                  marginBottom: "5px",
                  fontSize: "12px",
                  lineHeight: 1.5,
                  color: step.startsWith("  ") ? "#64748b" : "#94a3b8",
                  fontFamily: step.startsWith("Run:") || step.startsWith("  Run:")
                    ? "'JetBrains Mono', monospace"
                    : "'DM Sans', sans-serif",
                  paddingLeft: step.startsWith("  ") ? "16px" : "0",
                }}
              >
                {!step.startsWith("  ") && (
                  <span style={{ color: "#475569", flexShrink: 0 }}>
                    {i + 1}.
                  </span>
                )}
                <span>{step.startsWith("  ") ? step.trim() : step}</span>
              </div>
            ))}
          </div>

          {/* Tips */}
          <div
            style={{
              padding: "10px 14px",
              background: "rgba(250,204,21,0.04)",
              borderRadius: "8px",
              border: "1px solid rgba(250,204,21,0.08)",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#fbbf24",
                marginBottom: "6px",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
              }}
            >
              Tips for Your Stack
            </div>
            {scenario.tips.map((tip, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "6px",
                  marginBottom: "4px",
                  fontSize: "11.5px",
                  lineHeight: 1.5,
                  color: "#a3a3a3",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <span style={{ color: "#fbbf2480", flexShrink: 0 }}>→</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function UseCaseGuide() {
  const [expandedScenarios, setExpandedScenarios] = useState(new Set([0]));

  const toggleScenario = (idx) => {
    setExpandedScenarios((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div
      style={{
        background: "#06060b",
        minHeight: "100vh",
        color: "#e2e8f0",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
        rel="stylesheet"
      />

      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: "28px" }}>
          <h1
            style={{
              fontSize: "24px",
              fontWeight: 700,
              margin: "0 0 4px 0",
              letterSpacing: "-0.03em",
            }}
          >
            Which Loop, When?
          </h1>
          <p
            style={{
              fontSize: "13px",
              color: "#64748b",
              margin: 0,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            A guide for your React + Next.js + iOS/Swift + VisionOS stack
          </p>
        </div>

        {/* Quick Decision Tree */}
        <div
          style={{
            background: "#0a0a0f",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "18px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#94a3b8",
              marginBottom: "14px",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
            }}
          >
            Quick Decision Guide
          </div>
          {decisionTree.map((q, qi) => (
            <div key={qi} style={{ marginBottom: qi < decisionTree.length - 1 ? "14px" : 0 }}>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  marginBottom: "8px",
                }}
              >
                {q.question}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {q.options.map((opt, oi) => (
                  <div
                    key={oi}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "6px 10px",
                      borderRadius: "6px",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#94a3b8",
                        fontFamily: "'DM Sans', sans-serif",
                        minWidth: "180px",
                      }}
                    >
                      {opt.label}
                    </span>
                    <Badge tool={opt.result} />
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#64748b",
                        fontFamily: "'JetBrains Mono', monospace",
                        flex: 1,
                      }}
                    >
                      {opt.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scenarios */}
        <div
          style={{
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#64748b",
            marginBottom: "10px",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
          }}
        >
          Scenarios
        </div>
        {scenarios.map((s, i) => (
          <ScenarioCard
            key={s.id}
            scenario={s}
            isExpanded={expandedScenarios.has(i)}
            onToggle={() => toggleScenario(i)}
          />
        ))}

        {/* Bottom line */}
        <div
          style={{
            marginTop: "20px",
            padding: "16px 18px",
            background: "linear-gradient(135deg, rgba(96,165,250,0.05), rgba(192,132,252,0.05))",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.06)",
            fontSize: "12.5px",
            lineHeight: 1.7,
            color: "#94a3b8",
          }}
        >
          <strong style={{ color: "#e2e8f0" }}>The practical answer:</strong> Install both. Use{" "}
          <span style={{ color: "#c084fc", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
            ralphy "task"
          </span>{" "}
          for quick one-offs and parallel batch work. Use{" "}
          <span style={{ color: "#60a5fa", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>
            ralph.sh
          </span>{" "}
          for multi-iteration feature development where the AI learning what your codebase conventions are
          across iterations is the key advantage. Both use Claude Code under the hood, and both plug into
          the CLAUDE.md and subagent workflows you've already been building.
        </div>
      </div>
    </div>
  );
}
