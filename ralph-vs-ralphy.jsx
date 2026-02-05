import { useState } from "react";

const sections = [
  {
    title: "Core Philosophy",
    ralph: {
      label: "Purist / Minimalist",
      points: [
        "Faithful to Geoffrey Huntley's original Ralph pattern",
        "Each iteration = completely fresh AI instance with zero memory",
        "Memory persists only via git history, progress.txt, and prd.json",
        "Deliberately simple — a single bash script (~100 lines) orchestrating one agent at a time",
        "Philosophy: small, context-window-sized tasks executed sequentially",
      ],
    },
    ralphy: {
      label: "Feature-Rich / Swiss Army Knife",
      points: [
        "Expands the Ralph pattern into a full-featured CLI tool (npm + bash)",
        "Adds parallel execution, multi-engine support, project config, browser automation",
        "301 commits vs Ralph's 20 — rapidly evolving with community contributions",
        "Philosophy: maximize throughput and flexibility with many agents working simultaneously",
        "Available as both a bash script and an installable npm package (ralphy-cli)",
      ],
    },
  },
  {
    title: "The Loop Itself",
    ralph: {
      label: "Serial One-at-a-Time",
      points: [
        "ralph.sh spawns one AI instance per iteration",
        "AI reads prd.json → picks highest-priority story where passes: false",
        "Implements the story → runs quality checks (typecheck, tests)",
        "If checks pass: commits, marks story passes: true in prd.json",
        "Appends learnings to progress.txt and updates AGENTS.md files",
        "Loop checks: all stories done? → exits. Otherwise → spawns next fresh instance",
        "Stop signal: AI outputs <promise>COMPLETE</promise> when all stories pass",
      ],
    },
    ralphy: {
      label: "Serial or Parallel Multi-Agent",
      points: [
        "Two modes: sequential (default) or --parallel with up to N concurrent agents",
        "Each agent gets an isolated git worktree + its own branch",
        "The bash loop (or TypeScript CLI) manages task assignment, retries, and merging",
        "Supports YAML parallel_group for ordered execution (group 1 finishes before group 2)",
        "Auto-merges completed branches back, using AI to resolve merge conflicts",
        "Retries failed tasks up to --max-retries (default 3) with configurable delay",
        "Tracks token usage and cost per engine; shows live spinner with step progress",
      ],
    },
  },
  {
    title: "Task Format & Sources",
    ralph: {
      label: "JSON Only (prd.json)",
      points: [
        "Single format: a structured JSON file with userStories array",
        'Each story has id, title, description, acceptanceCriteria, priority, passes (boolean), and notes',
        "Includes branchName at the top level for feature branching",
        "Provides skills (/prd, /ralph) to generate PRDs from natural language and convert to JSON",
        "Example: US-001, US-002, etc. with detailed acceptance criteria per story",
      ],
    },
    ralphy: {
      label: "Markdown, YAML, JSON, or GitHub Issues",
      points: [
        "Markdown (default): simple - [ ] checkbox lists in PRD.md",
        "YAML: tasks with title, completed, and optional parallel_group",
        "JSON: tasks with title, completed, parallel_group, and description",
        'Folder mode: point --prd at a directory of .md files, tasks aggregated across files',
        "GitHub Issues: --github owner/repo pulls issues as tasks, optionally filtered by label",
        'Also supports single ad-hoc tasks: ralphy "add dark mode" with no PRD at all',
      ],
    },
  },
  {
    title: "AI Engine Support",
    ralph: {
      label: "2 Engines",
      points: [
        "Amp (default) — the tool Ralph was originally built for",
        "Claude Code — added as a --tool claude option",
        "Supports Amp's autoHandoff for context overflow (context: 90%)",
        "Each engine gets its own prompt template (prompt.md for Amp, CLAUDE.md for Claude Code)",
      ],
    },
    ralphy: {
      label: "8 Engines",
      points: [
        "Claude Code (default), OpenCode, Cursor, Codex, Qwen-Code, Factory Droid, GitHub Copilot, Gemini CLI",
        "Each engine has its own permission flags (e.g., Claude uses --dangerously-skip-permissions, Cursor uses --force)",
        "--model flag lets you override the default model for any engine",
        "Engine-specific args via -- separator (e.g., ralphy --copilot -- --allow-all-tools)",
        "Tracks different output metrics per engine: tokens+cost for Claude/OpenCode, duration for Cursor/Droid",
      ],
    },
  },
  {
    title: "Memory & Learning System",
    ralph: {
      label: "Deep / Structured",
      points: [
        "progress.txt: append-only log with a special 'Codebase Patterns' section at the top",
        "AGENTS.md files: updated in relevant directories after each iteration",
        'AI tools auto-read AGENTS.md — future iterations and human devs inherit the knowledge',
        "prd.json notes field: per-story notes that persist across iterations",
        "Git history: the implicit memory of what was done and why",
        "Explicit instruction to discover and record reusable patterns",
      ],
    },
    ralphy: {
      label: "Lightweight / Config-Driven",
      points: [
        ".ralphy/progress.txt: tracks what happened but agents are told not to modify it",
        ".ralphy/config.yaml: stores project rules, commands, and file boundaries",
        'Rules system: --add-rule "use server actions not API routes" persists across all tasks',
        "Boundaries: never_touch file patterns prevent agents from modifying specified files",
        "No equivalent to Ralph's AGENTS.md learning propagation — focus is on config over discovery",
        "Agents explicitly told not to modify PRD files, progress.txt, or internal Ralphy state files",
      ],
    },
  },
  {
    title: "Git & Branching Strategy",
    ralph: {
      label: "Single Feature Branch",
      points: [
        "Creates one branch per PRD (from branchName field in prd.json)",
        "All stories commit to the same feature branch sequentially",
        "Archives previous runs when branchName changes (saves to archive/YYYY-MM-DD-feature-name/)",
        "Simple model: one branch, linear commits, easy to review",
      ],
    },
    ralphy: {
      label: "Flexible Multi-Branch",
      points: [
        "--branch-per-task creates a separate branch for each task (ralphy/<task-slug>)",
        "--create-pr and --draft-pr auto-generate pull requests via gh CLI",
        "Parallel mode: each agent works in its own git worktree on its own branch",
        "Auto-merge with AI-powered conflict resolution after parallel tasks complete",
        "--no-merge option to skip merging entirely (just keep the branches)",
        "Sandbox mode as alternative to worktrees: symlinks deps, copies source files",
      ],
    },
  },
  {
    title: "Quality & Verification",
    ralph: {
      label: "Inline in Prompt",
      points: [
        "Quality checks specified in the prompt template (typecheck, tests)",
        "Only commits if checks pass — otherwise the story stays passes: false",
        "Browser verification for UI stories using dev-browser skill",
        "Acceptance criteria per story act as the verification checklist",
        'Feedback loop philosophy: "Ralph only works if there are feedback loops"',
      ],
    },
    ralphy: {
      label: "CLI-Controlled Flags",
      points: [
        "Config-driven: commands.test, commands.lint, commands.build in config.yaml",
        "--no-tests and --no-lint flags to skip checks; --fast skips both",
        "--browser flag for agent-browser integration (auto-detected when installed)",
        "Browser commands: open URL, snapshot elements, click, type, screenshot",
        "Webhook notifications on completion (Discord, Slack, custom) for monitoring",
        "--dry-run mode to preview what would happen without executing",
      ],
    },
  },
  {
    title: "Error Handling & Recovery",
    ralph: {
      label: "Minimal / Trust the Loop",
      points: [
        "If quality checks fail, the story stays incomplete and the next iteration retries",
        "Max iterations cap (default 10) prevents infinite loops",
        "No retry logic — the fresh-context approach is the recovery mechanism",
        "set -e in the bash script means it exits on any shell error",
      ],
    },
    ralphy: {
      label: "Robust / Battle-Tested",
      points: [
        "--max-retries (default 3) with --retry-delay between attempts",
        "Detects and handles rate-limit/quota errors, deferring tasks for later",
        "Fatal auth/config errors abort immediately (no infinite retry loops)",
        "Worktree failures automatically fall back to sandbox mode",
        "Stashes local changes before merge phase, restores after",
        "Engine exit codes parsed; last lines of CLI output included in error messages",
      ],
    },
  },
];

const flowSteps = {
  ralph: [
    { step: "1", text: "ralph.sh starts", sub: "Parse args, check prd.json" },
    { step: "2", text: "Check branch", sub: "Create/checkout feature branch from branchName" },
    { step: "3", text: "Spawn fresh AI", sub: "New Amp or Claude Code instance (clean context)" },
    { step: "4", text: "AI reads state", sub: "prd.json + progress.txt + AGENTS.md + git log" },
    { step: "5", text: "Pick next story", sub: "Highest priority where passes: false" },
    { step: "6", text: "Implement & test", sub: "Code → typecheck → tests" },
    { step: "7", text: "Commit & update", sub: "Git commit, set passes: true, update progress.txt & AGENTS.md" },
    { step: "8", text: "All done?", sub: "Yes → COMPLETE. No → back to step 3" },
  ],
  ralphy: [
    { step: "1", text: "ralphy starts", sub: "Parse args, load config.yaml, detect engine" },
    { step: "2", text: "Parse tasks", sub: "From MD / YAML / JSON / GitHub Issues" },
    { step: "3", text: "Mode check", sub: "Sequential or --parallel?" },
    { step: "4a", text: "Sequential path", sub: "Pick next unchecked task, spawn one agent" },
    { step: "4b", text: "Parallel path", sub: "Create N worktrees/sandboxes, spawn N agents" },
    { step: "5", text: "Agent executes", sub: "Run engine CLI with prompt + task + rules + boundaries" },
    { step: "6", text: "Verify & commit", sub: "Run tests/lint (unless --fast), auto-commit" },
    { step: "7", text: "Merge & retry", sub: "Auto-merge branches, AI conflict resolution, retry if needed" },
    { step: "8", text: "Mark complete", sub: "Update task file, send webhook, next task or exit" },
  ],
};

function ComparisonCard({ title, ralph, ralphy, isExpanded, onToggle }) {
  return (
    <div
      style={{
        background: "#0a0a0f",
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.06)",
        overflow: "hidden",
        marginBottom: "12px",
        transition: "all 0.3s ease",
      }}
    >
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          padding: "16px 20px",
          background: isExpanded
            ? "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(168,85,247,0.08))"
            : "transparent",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#e2e8f0",
          transition: "background 0.3s ease",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              fontSize: "11px",
              padding: "3px 8px",
              borderRadius: "4px",
              background: "rgba(96,165,250,0.12)",
              color: "#60a5fa",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {ralph.label}
          </span>
          <span style={{ color: "#334155", fontSize: "11px" }}>vs</span>
          <span
            style={{
              fontSize: "11px",
              padding: "3px 8px",
              borderRadius: "4px",
              background: "rgba(192,132,252,0.12)",
              color: "#c084fc",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {ralphy.label}
          </span>
          <span
            style={{
              color: "#475569",
              transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
              fontSize: "18px",
            }}
          >
            ▾
          </span>
        </div>
      </button>

      {isExpanded && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <div style={{ padding: "16px 20px", background: "#0a0a0f" }}>
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#60a5fa",
                marginBottom: "12px",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
              }}
            >
              Ralph
            </div>
            {ralph.points.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "12.5px",
                  lineHeight: 1.5,
                  color: "#94a3b8",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <span style={{ color: "#60a5fa", flexShrink: 0, marginTop: "1px" }}>›</span>
                <span>{p}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: "16px 20px", background: "#0a0a0f" }}>
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#c084fc",
                marginBottom: "12px",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
              }}
            >
              Ralphy
            </div>
            {ralphy.points.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "12.5px",
                  lineHeight: 1.5,
                  color: "#94a3b8",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <span style={{ color: "#c084fc", flexShrink: 0, marginTop: "1px" }}>›</span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FlowDiagram({ steps, color, label }) {
  return (
    <div>
      <div
        style={{
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: color,
          marginBottom: "14px",
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
        }}
      >
        {label} Loop
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "6px",
                background: `${color}18`,
                border: `1px solid ${color}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "10px",
                fontWeight: 700,
                color: color,
                fontFamily: "'JetBrains Mono', monospace",
                flexShrink: 0,
              }}
            >
              {s.step}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {s.text}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {s.sub}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  left: "12px",
                  bottom: "-4px",
                  color: `${color}40`,
                  fontSize: "10px",
                }}
              ></div>
            )}
          </div>
        ))}
        <div
          style={{
            marginTop: "4px",
            padding: "6px 10px",
            borderRadius: "6px",
            background: `${color}08`,
            border: `1px dashed ${color}20`,
            fontSize: "11px",
            color: `${color}aa`,
            textAlign: "center",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          ↺ repeat until all tasks complete
        </div>
      </div>
    </div>
  );
}

export default function RalphComparison() {
  const [expandedSections, setExpandedSections] = useState(
    new Set([0, 1])
  );
  const [showFlow, setShowFlow] = useState(true);

  const toggle = (idx) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedSections(new Set(sections.map((_, i) => i)));
  };

  const collapseAll = () => {
    setExpandedSections(new Set());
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

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "12px",
              marginBottom: "6px",
            }}
          >
            <h1
              style={{
                fontSize: "28px",
                fontWeight: 700,
                margin: 0,
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #60a5fa, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Ralph vs Ralphy
            </h1>
            <span
              style={{
                fontSize: "12px",
                color: "#475569",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              agentic coding loops compared
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: "16px",
              fontSize: "12px",
              color: "#64748b",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span>
              <span style={{ color: "#60a5fa" }}>●</span> snarktank/ralph{" "}
              <span style={{ color: "#475569" }}>9.2k ★</span>
            </span>
            <span>
              <span style={{ color: "#c084fc" }}>●</span> michaelshimeles/ralphy{" "}
              <span style={{ color: "#475569" }}>1.9k ★</span>
            </span>
          </div>
        </div>

        {/* Controls */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={expandAll}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
              color: "#94a3b8",
              cursor: "pointer",
              fontSize: "11px",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            expand all
          </button>
          <button
            onClick={collapseAll}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
              color: "#94a3b8",
              cursor: "pointer",
              fontSize: "11px",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            collapse all
          </button>
          <button
            onClick={() => setShowFlow(!showFlow)}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: `1px solid ${showFlow ? "rgba(168,85,247,0.3)" : "rgba(255,255,255,0.08)"}`,
              background: showFlow ? "rgba(168,85,247,0.08)" : "rgba(255,255,255,0.03)",
              color: showFlow ? "#c084fc" : "#94a3b8",
              cursor: "pointer",
              fontSize: "11px",
              fontFamily: "'JetBrains Mono', monospace",
              marginLeft: "auto",
            }}
          >
            {showFlow ? "hide" : "show"} flow diagrams
          </button>
        </div>

        {/* Flow Diagrams */}
        {showFlow && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1px",
              background: "rgba(255,255,255,0.04)",
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "20px",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div style={{ padding: "20px", background: "#0a0a0f" }}>
              <FlowDiagram steps={flowSteps.ralph} color="#60a5fa" label="Ralph" />
            </div>
            <div style={{ padding: "20px", background: "#0a0a0f" }}>
              <FlowDiagram steps={flowSteps.ralphy} color="#c084fc" label="Ralphy" />
            </div>
          </div>
        )}

        {/* Comparison Cards */}
        {sections.map((section, i) => (
          <ComparisonCard
            key={i}
            title={section.title}
            ralph={section.ralph}
            ralphy={section.ralphy}
            isExpanded={expandedSections.has(i)}
            onToggle={() => toggle(i)}
          />
        ))}

        {/* Summary */}
        <div
          style={{
            marginTop: "24px",
            padding: "20px",
            background: "#0a0a0f",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#e2e8f0",
              marginBottom: "12px",
              letterSpacing: "-0.01em",
            }}
          >
            TL;DR
          </div>
          <div style={{ fontSize: "12.5px", lineHeight: 1.7, color: "#94a3b8" }}>
            <strong style={{ color: "#60a5fa" }}>Ralph</strong> is the purist implementation — a clean,
            minimal loop where each fresh AI instance reads shared state files, does one small task, records
            what it learned, and exits. It bets on{" "}
            <em>simplicity and knowledge accumulation</em> (AGENTS.md, progress.txt patterns) to produce
            reliable results.
            <br />
            <br />
            <strong style={{ color: "#c084fc" }}>Ralphy</strong> takes that same core idea and adds
            everything else: 8 AI engines, parallel execution with worktrees, multiple task formats, project
            config with rules and boundaries, browser automation, webhook notifications, and retry logic. It
            bets on <em>throughput and flexibility</em> to get more done faster.
            <br />
            <br />
            <span style={{ color: "#64748b" }}>
              Choose Ralph if you want a simple, hackable foundation you fully understand. Choose Ralphy if
              you want batteries-included orchestration across multiple agents and engines.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
