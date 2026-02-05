import { useState } from "react";

const ralphExamples = [
  {
    id: "ralph-prd-nextjs",
    name: "01-nextjs-auth-dashboard-prd.json",
    label: "Next.js Auth Dashboard PRD",
    desc: "Full PRD with 8 user stories for auth + dashboard feature",
    lang: "json",
    content: `{
  "project": "nextjs-auth-dashboard",
  "branchName": "ralph/auth-dashboard",
  "description": "Add authentication with NextAuth.js and a protected dashboard with analytics",
  "userStories": [
    {
      "id": "US-001",
      "title": "Set up NextAuth.js with credentials provider",
      "acceptanceCriteria": [
        "Install next-auth and configure app/api/auth/[...nextauth]/route.ts",
        "Add CredentialsProvider with email/password",
        "Create auth session types in types/next-auth.d.ts",
        "Add SESSION_SECRET to .env.example",
        "npm run build passes with no type errors"
      ],
      "priority": 1, "passes": false, "notes": ""
    },
    {
      "id": "US-002",
      "title": "Create user database schema and seed",
      "acceptanceCriteria": [
        "Add Prisma migration for users table",
        "Create seed script with test user",
        "npx prisma migrate dev runs without errors"
      ],
      "priority": 2, "passes": false, "notes": ""
    },
    {
      "id": "US-003",
      "title": "Build sign-in page with form validation",
      "acceptanceCriteria": [
        "Create app/(auth)/sign-in/page.tsx",
        "Use react-hook-form with zod validation",
        "Show inline error messages",
        "Style with Tailwind"
      ],
      "priority": 3, "passes": false, "notes": ""
    },
    { "id": "US-004", "title": "Add auth middleware for protected routes", "priority": 4 },
    { "id": "US-005", "title": "Create dashboard layout with sidebar navigation", "priority": 5 },
    { "id": "US-006", "title": "Build overview page with stats cards", "priority": 6 },
    { "id": "US-007", "title": "Add analytics page with chart", "priority": 7 },
    { "id": "US-008", "title": "Write integration tests for auth flow", "priority": 8 }
  ]
}`,
  },
  {
    id: "ralph-claude-md",
    name: "02-CLAUDE.md",
    label: "Claude Code Prompt (Next.js)",
    desc: "Drop-in prompt template for Ralph + Claude Code in Next.js projects",
    lang: "markdown",
    content: `# Ralph — Claude Code Instructions

You are one iteration of an autonomous coding loop.
Your job: complete ONE user story, verify it, commit, and update state files.

## Step 1: Read State
1. Read prd.json (in the same directory)
2. Read progress.txt (check Codebase Patterns first)
3. Check you're on the correct branch from branchName

## Step 2: Pick ONE Story
- Pick the highest priority story where passes: false

## Step 3: Implement
### Project Conventions
- Framework: Next.js 15 (App Router)
- Language: TypeScript (strict mode)
- Styling: Tailwind CSS
- State: Zustand for client, server actions for mutations
- Database: Prisma with PostgreSQL
- Auth: NextAuth.js v5
- Testing: Vitest + React Testing Library

### Quality Checks
  npm run build    # Must pass
  npm run lint     # Must pass
  npm run test     # Must pass
  npx tsc --noEmit # Must pass

## Step 4: Commit
  git commit -m "feat(US-XXX): <brief description>"
  Update prd.json: set passes: true

## Step 5: Update Progress
Append iteration log to progress.txt

## Critical Rules
- ONE story per iteration
- Always run quality checks
- Small, focused changes
- Record learnings`,
  },
  {
    id: "ralph-prd-ios",
    name: "03-ios-sentiment-prd.json",
    label: "iOS Sentiment Analyzer PRD",
    desc: "SwiftUI + NLTagger feature with 6 user stories",
    lang: "json",
    content: `{
  "project": "ios-sentiment-analyzer",
  "branchName": "ralph/sentiment-feature",
  "description": "Real-time on-device sentiment analysis with SwiftUI + MVVM",
  "userStories": [
    {
      "id": "US-001",
      "title": "Create SentimentAnalyzer service",
      "acceptanceCriteria": [
        "Create Models/SentimentResult.swift (score, label, emoji)",
        "Create Services/SentimentAnalyzer.swift using NLTagger",
        "Handle empty string gracefully",
        "swift build succeeds"
      ],
      "priority": 1
    },
    { "id": "US-002", "title": "Create SentimentViewModel with real-time analysis", "priority": 2 },
    { "id": "US-003", "title": "Build SentimentInputView with text field", "priority": 3 },
    { "id": "US-004", "title": "Build SentimentResultView with animated feedback", "priority": 4 },
    { "id": "US-005", "title": "Compose main ContentView screen", "priority": 5 },
    { "id": "US-006", "title": "Add unit tests for SentimentAnalyzer", "priority": 6 }
  ]
}`,
  },
  {
    id: "ralph-claude-ios",
    name: "04-ios-CLAUDE.md",
    label: "Claude Code Prompt (iOS)",
    desc: "Prompt template for Ralph + Claude Code in iOS/Swift projects",
    lang: "markdown",
    content: `# Ralph — Claude Code Instructions (iOS / Swift)

Same loop structure, different conventions:

### Project Conventions (iOS / Swift)
- Platform: iOS 17+ / SwiftUI
- Language: Swift 5.9+ with strict concurrency
- Architecture: MVVM with @Observable macro
- Navigation: NavigationStack (not NavigationView)
- Concurrency: async/await, Task, TaskGroup
- File Organization: Models/ ViewModels/ Views/ Services/
- No force unwraps, no Combine unless necessary

### Quality Checks
  swift build    # Must pass
  swift test     # Must pass

### Limitations
- Claude Code cannot run Xcode or iOS Simulator
- Add #Preview macros to all new views
- Note if a story needs manual Xcode verification`,
  },
  {
    id: "ralph-progress",
    name: "05-example-progress.txt",
    label: "Sample progress.txt",
    desc: "Shows how learnings accumulate across iterations",
    lang: "text",
    content: `## Codebase Patterns

- Server actions live in app/_actions/ with "use server" directive
- Use db.user.findUnique() — never raw SQL
- Error handling: return { success: false, error: "message" }
- Always use redirect() from next/navigation in server actions
- Form validation: zod schemas in lib/validations/
- Auth session: use await getServerSession(authOptions)
- Toast: use sonner — already configured in providers
- Prisma: run npx prisma generate after schema changes
- CSS: use cn() utility from lib/utils.ts

---
Iteration: 2026-02-05T10:15:00
Story: US-001 — Set up NextAuth.js with credentials provider
Status: PASS
Changes: app/api/auth/[...nextauth]/route.ts, types/next-auth.d.ts
Learnings: NextAuth v5 uses auth() export, not getServerSession()
---

---
Iteration: 2026-02-05T10:32:00
Story: US-002 — Create user database schema and seed
Status: PASS
Changes: prisma/schema.prisma, prisma/seed.ts, package.json
Learnings: Prisma seed must be registered in package.json. Used bcryptjs.
---

---
Iteration: 2026-02-05T10:48:00
Story: US-003 — Build sign-in page with form validation
Status: PASS
Changes: app/(auth)/sign-in/page.tsx, lib/validations/auth.ts
Learnings: Project already has shadcn/ui in components/ui/. Use those.
---`,
  },
];

const ralphyExamples = [
  {
    id: "ralphy-prd-md",
    name: "01-nextjs-profile-PRD.md",
    label: "Markdown PRD (Profile Feature)",
    desc: "Simple checkbox-based PRD for sequential tasks",
    lang: "markdown",
    content: `# PRD: User Profile & Settings

Build a complete user profile and settings experience.

## Context
Users need to manage their profile information, notification
preferences, and account settings. The app uses Next.js 15,
Prisma, and Tailwind CSS.

## Tasks
- [ ] Add profile fields to Prisma schema and run migration
- [ ] Create server action updateProfile with zod validation
- [ ] Build profile edit form with react-hook-form
- [ ] Add avatar upload component using presigned S3 URLs
- [ ] Create notification preferences schema and migration
- [ ] Build notification settings toggle page
- [ ] Add account danger zone: change password & delete account
- [ ] Build danger zone UI with confirmation dialogs
- [ ] Create settings layout with sidebar tabs
- [ ] Write tests for updateProfile and deleteAccount`,
  },
  {
    id: "ralphy-config",
    name: "02-config.yaml",
    label: "Project Config (Next.js)",
    desc: "Rules, commands, and boundaries for AI agents",
    lang: "yaml",
    content: `# .ralphy/config.yaml
project:
  name: "my-saas-app"
  language: "TypeScript"
  framework: "Next.js 15"

commands:
  test: "npm run test"
  lint: "npm run lint"
  build: "npm run build"
  typecheck: "npx tsc --noEmit"

rules:
  - "Use server actions — never API routes for mutations"
  - "Use 'use server' directive at top of action files"
  - "Use cn() utility for conditional Tailwind classes"
  - "Return { success, data?, error? } result type"
  - "Use @/ prefix for imports"
  - "No default exports except page.tsx and layout.tsx"
  - "Use Prisma client from lib/db.ts"
  - "Use shadcn/ui components — no custom form inputs"
  - "Write tests for all server actions"

boundaries:
  never_touch:
    - "prisma/migrations/**"
    - "*.lock"
    - ".env"
    - "lib/auth.ts"
    - "components/providers.tsx"`,
  },
  {
    id: "ralphy-parallel-prd",
    name: "03-parallel-migration-PRD.md",
    label: "Parallel Migration PRD",
    desc: "15+ independent API route migrations — perfect for parallel mode",
    lang: "markdown",
    content: `# PRD: Migrate API Routes to Server Actions

Each migration follows the same pattern: take handler logic,
wrap in server action, add zod validation, update component.

## Tasks (all independent — run in parallel)
- [ ] /api/users/profile → app/_actions/users.ts: updateProfile
- [ ] /api/users/avatar → app/_actions/users.ts: uploadAvatar
- [ ] /api/users/preferences → updatePreferences
- [ ] /api/posts/create → app/_actions/posts.ts: createPost
- [ ] /api/posts/update → updatePost
- [ ] /api/posts/delete → deletePost
- [ ] /api/posts/publish → publishPost
- [ ] /api/comments/create → createComment
- [ ] /api/comments/delete → deleteComment
- [ ] /api/billing/subscribe → createSubscription
- [ ] /api/billing/cancel → cancelSubscription
- [ ] /api/billing/webhook → keep as route.ts (webhooks stay)
- [ ] /api/analytics/track → trackEvent
- [ ] /api/analytics/report → getReport
- [ ] /api/settings/update → updateSettings
- [ ] Remove pages/api/ directory after all verified`,
  },
  {
    id: "ralphy-parallel-yaml",
    name: "04-parallel-groups-tasks.yaml",
    label: "Parallel Groups (YAML)",
    desc: "Ordered execution: DB models -> Server actions -> UI components",
    lang: "yaml",
    content: `# Group 1 runs first (all parallel), then Group 2, then Group 3

tasks:
  # GROUP 1: Foundation — database models
  - title: "Create Product model in Prisma"
    parallel_group: 1
  - title: "Create Category model with self-referencing parentId"
    parallel_group: 1
  - title: "Create Order model with status enum"
    parallel_group: 1
  - title: "Create OrderItem model"
    parallel_group: 1

  # GROUP 2: Server actions (depend on models)
  - title: "Create getProducts with filtering & pagination"
    parallel_group: 2
  - title: "Create getCategories returning nested tree"
    parallel_group: 2
  - title: "Create createOrder with stock validation + transaction"
    parallel_group: 2
  - title: "Create getOrderHistory with cursor pagination"
    parallel_group: 2

  # GROUP 3: UI components (depend on actions)
  - title: "Build ProductGrid component"
    parallel_group: 3
  - title: "Build ProductCard component"
    parallel_group: 3
  - title: "Build CategorySidebar with collapsible tree"
    parallel_group: 3
  - title: "Build CartDrawer using shadcn/ui Sheet"
    parallel_group: 3
  - title: "Compose product listing page"
    parallel_group: 3`,
  },
  {
    id: "ralphy-commands",
    name: "05-single-task-commands.sh",
    label: "One-Liner Commands",
    desc: "Quick reference for ad-hoc tasks without a PRD",
    lang: "bash",
    content: `# BUG FIXES
ralphy "Fix the token refresh race condition in lib/auth.ts"
ralphy "Fix TypeScript error: Property slug does not exist on type Post"
ralphy "Fix failing test — mock doesn't include shippingAddress field"

# SMALL FEATURES
ralphy "Add dark mode toggle to settings page using next-themes"
ralphy "Add loading skeleton to ProductGrid component"
ralphy "Integrate Alpha Vantage API for stock quotes"

# DIFFERENT ENGINES
ralphy --cursor "Redesign the hero section — gradient text, animated bg"
ralphy --sonnet "Add JSDoc comments to all exported functions"
ralphy --codex "Generate TypeScript interfaces for API response types"

# iOS / SWIFT
ralphy "Fix navigation stack memory leak in Views/HomeView.swift"
ralphy "Add haptic feedback to sentiment analyzer"
ralphy "Add confetti animation using Canvas and TimelineView"

# REFACTORING
ralphy "Extract auth logic into shared withAuth() wrapper"
ralphy --fast "Remove all console.log from app/ and components/"

# TESTING
ralphy "Write unit tests for billing server actions"
ralphy --browser "Test complete checkout flow end-to-end"

# USEFUL FLAGS
ralphy --dry-run --prd PRD.md       # Preview plan
ralphy --fast "Add placeholder images" # Skip tests
ralphy --no-commit "Refactor OrderItem" # Review first
ralphy --max-iterations 5 --prd PRD.md  # Limit runs`,
  },
  {
    id: "ralphy-ios-config",
    name: "06-ios-config.yaml",
    label: "Project Config (iOS)",
    desc: "Rules and boundaries for iOS/SwiftUI projects",
    lang: "yaml",
    content: `# .ralphy/config.yaml — iOS / SwiftUI
project:
  name: "sentiment-app"
  language: "Swift"
  framework: "SwiftUI"

commands:
  build: "swift build"
  test: "swift test"

rules:
  - "Follow MVVM: Models/ ViewModels/ Views/ Services/"
  - "Use @Observable macro — NOT ObservableObject"
  - "Use NavigationStack not NavigationView"
  - "Target iOS 17+ minimum"
  - "Use async/await — no Combine unless necessary"
  - "No force unwraps — use guard let or if let"
  - "Add #Preview macro to every new view"
  - "Use SF Symbols for icons"
  - "Use SwiftData for local persistence"
  - "Protocol-based dependency injection"

boundaries:
  never_touch:
    - "*.xcodeproj/**"
    - "*.xcworkspace/**"
    - "Pods/**"
    - ".build/**"`,
  },
  {
    id: "ralphy-chat-json",
    name: "07-chat-feature-PRD.json",
    label: "Chat Feature PRD (JSON)",
    desc: "Full-stack chat with 4 parallel groups and dependency ordering",
    lang: "json",
    content: `{
  "tasks": [
    { "title": "Create Prisma schema for chat (Room, Message, RoomMember)",
      "parallel_group": 1 },
    { "title": "Set up Pusher server config in lib/pusher.ts",
      "parallel_group": 1 },
    { "title": "Set up Pusher client config in lib/pusher-client.ts",
      "parallel_group": 1 },
    { "title": "Create sendMessage server action",
      "parallel_group": 2 },
    { "title": "Create createRoom server action",
      "parallel_group": 2 },
    { "title": "Create getRoomMessages with cursor pagination",
      "parallel_group": 2 },
    { "title": "Create usePusherChannel hook",
      "parallel_group": 2 },
    { "title": "Build ChatMessageList — virtualized, auto-scroll",
      "parallel_group": 3 },
    { "title": "Build ChatInput — multi-line, typing indicator",
      "parallel_group": 3 },
    { "title": "Build RoomSidebar — room list, unread badges",
      "parallel_group": 3 },
    { "title": "Compose chat page — sidebar + messages + input",
      "parallel_group": 4 },
    { "title": "Write tests for sendMessage and createRoom",
      "parallel_group": 4 }
  ]
}`,
  },
];

const langColors = {
  json: "#facc15",
  markdown: "#60a5fa",
  yaml: "#34d399",
  bash: "#f97316",
  text: "#94a3b8",
};

function FileCard({ file, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "10px 14px",
        background: isActive ? "rgba(255,255,255,0.04)" : "transparent",
        border: "none",
        borderLeft: isActive ? "2px solid #c084fc" : "2px solid transparent",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.15s ease",
        display: "block",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "2px",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: langColors[file.lang],
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: isActive ? "#e2e8f0" : "#94a3b8",
            fontFamily: "'JetBrains Mono', monospace",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {file.name}
        </span>
      </div>
      <div
        style={{
          fontSize: "11px",
          color: "#64748b",
          fontFamily: "'DM Sans', sans-serif",
          paddingLeft: "14px",
        }}
      >
        {file.desc}
      </div>
    </button>
  );
}

export default function ExamplesExplorer() {
  const [activeTab, setActiveTab] = useState("ralph");
  const [activeFile, setActiveFile] = useState(ralphExamples[0].id);

  const examples = activeTab === "ralph" ? ralphExamples : ralphyExamples;
  const currentFile = examples.find((f) => f.id === activeFile) || examples[0];

  const switchTab = (tab) => {
    setActiveTab(tab);
    setActiveFile(tab === "ralph" ? ralphExamples[0].id : ralphyExamples[0].id);
  };

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 20px" }}>
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 700,
            margin: "0 0 4px 0",
            letterSpacing: "-0.03em",
          }}
        >
          Example Files
        </h1>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Ready-to-use templates for both agentic coding loops
        </p>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
        <button
          onClick={() => switchTab("ralph")}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: `1px solid ${activeTab === "ralph" ? "rgba(96,165,250,0.3)" : "rgba(255,255,255,0.08)"}`,
            background: activeTab === "ralph" ? "rgba(96,165,250,0.1)" : "rgba(255,255,255,0.03)",
            color: activeTab === "ralph" ? "#60a5fa" : "#94a3b8",
            cursor: "pointer",
            fontSize: "12px",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
          }}
        >
          Ralph (5 files)
        </button>
        <button
          onClick={() => switchTab("ralphy")}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: `1px solid ${activeTab === "ralphy" ? "rgba(192,132,252,0.3)" : "rgba(255,255,255,0.08)"}`,
            background: activeTab === "ralphy" ? "rgba(192,132,252,0.1)" : "rgba(255,255,255,0.03)",
            color: activeTab === "ralphy" ? "#c084fc" : "#94a3b8",
            cursor: "pointer",
            fontSize: "12px",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
          }}
        >
          Ralphy (7 files)
        </button>
      </div>

      {/* File Explorer Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: "1px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.06)",
          minHeight: "500px",
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            background: "#0a0a0f",
            paddingTop: "8px",
            paddingBottom: "8px",
            overflowY: "auto",
          }}
        >
          {examples.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              isActive={file.id === currentFile.id}
              onClick={() => setActiveFile(file.id)}
            />
          ))}
        </div>

        {/* Content */}
        <div style={{ background: "#0a0a0f", display: "flex", flexDirection: "column" }}>
          {/* File Header */}
          <div
            style={{
              padding: "12px 20px",
              borderBottom: "1px solid rgba(255,255,255,0.04)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {currentFile.label}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  fontFamily: "'JetBrains Mono', monospace",
                  marginTop: "2px",
                }}
              >
                {currentFile.name}
              </div>
            </div>
            <span
              style={{
                fontSize: "10px",
                padding: "3px 8px",
                borderRadius: "4px",
                background: `${langColors[currentFile.lang]}15`,
                color: langColors[currentFile.lang],
                border: `1px solid ${langColors[currentFile.lang]}30`,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              {currentFile.lang}
            </span>
          </div>

          {/* Code Content */}
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              overflowY: "auto",
              overflowX: "auto",
            }}
          >
            <pre
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px",
                lineHeight: 1.7,
                color: "#cbd5e1",
                margin: 0,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {currentFile.content}
            </pre>
          </div>
        </div>
      </div>

      {/* Quick Start Recipes */}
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
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#94a3b8",
            marginBottom: "14px",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
          }}
        >
          Workflow Recipes
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {[
            {
              title: "New Next.js Feature",
              tool: "ralph",
              cmd: "./ralph.sh --tool claude 15",
              desc: "Sequential feature dev with learning",
            },
            {
              title: "Parallel Batch Work",
              tool: "ralphy",
              cmd: "ralphy --parallel --max-parallel 5 --prd PRD.md",
              desc: "5 agents migrating routes simultaneously",
            },
            {
              title: "iOS Feature Build",
              tool: "ralph",
              cmd: "./ralph.sh --tool claude 8",
              desc: "Model -> ViewModel -> View -> Tests",
            },
            {
              title: "Quick Bug Fix",
              tool: "ralphy",
              cmd: 'ralphy "fix the auth token refresh bug"',
              desc: "One-liner, no PRD needed",
            },
            {
              title: "Greenfield Scaffold",
              tool: "ralphy",
              cmd: "ralphy --parallel --max-parallel 4 --prd scaffold.md",
              desc: "Parallel project setup",
            },
            {
              title: "Greenfield Features",
              tool: "ralph",
              cmd: "./ralph.sh --tool claude 20",
              desc: "Then switch to Ralph for features",
            },
          ].map((recipe, i) => (
            <div
              key={i}
              style={{
                padding: "12px 14px",
                background: "rgba(255,255,255,0.02)",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{recipe.title}</span>
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    padding: "2px 6px",
                    borderRadius: "3px",
                    background:
                      recipe.tool === "ralph" ? "rgba(96,165,250,0.12)" : "rgba(192,132,252,0.12)",
                    color: recipe.tool === "ralph" ? "#60a5fa" : "#c084fc",
                    fontFamily: "'JetBrains Mono', monospace",
                    textTransform: "uppercase",
                  }}
                >
                  {recipe.tool}
                </span>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#64748b",
                  marginBottom: "6px",
                }}
              >
                {recipe.desc}
              </div>
              <code
                style={{
                  fontSize: "10.5px",
                  color: "#94a3b8",
                  fontFamily: "'JetBrains Mono', monospace",
                  background: "rgba(0,0,0,0.3)",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  display: "block",
                }}
              >
                {recipe.cmd}
              </code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
