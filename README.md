# Ralph vs Ralphy — Practical Examples

Ready-to-use templates for both agentic coding loops,
tailored for Full-Stack React + iOS development.

---

## Preview

### Comparison — Side-by-side deep dive across 8 categories

![Comparison](screenshots/01-comparison.png)

### Use Cases — "Which loop, when?" decision guide with scenarios

![Use Cases](screenshots/02-use-cases.png)

### Examples — Browsable file explorer with all Ralph templates

![Examples (Ralph)](screenshots/03-examples.png)

### Examples — Ralphy templates, configs, and one-liner commands

![Examples (Ralphy)](screenshots/04-examples-ralphy.png)

---

## Run the Visual Walkthrough

```bash
cd app
npm install
npm run dev
# Open http://localhost:5173
```

---

## What's Included

### Ralph Examples (Sequential, Learning-Focused)

| File | What It Is | When To Use |
|------|-----------|-------------|
| `01-nextjs-auth-dashboard-prd.json` | Full Next.js auth + dashboard PRD | Building a multi-story feature in Next.js |
| `02-CLAUDE.md` | Claude Code prompt template for Next.js | Drop into any Next.js project using Ralph |
| `03-ios-sentiment-prd.json` | iOS SwiftUI feature PRD | Building a multi-step iOS feature |
| `04-ios-CLAUDE.md` | Claude Code prompt template for iOS/Swift | Drop into any iOS project using Ralph |
| `05-example-progress.txt` | Sample progress.txt with patterns | Reference for how learning accumulates |

### Ralphy Examples (Flexible, Multi-Engine)

| File | What It Is | When To Use |
|------|-----------|-------------|
| `01-nextjs-profile-PRD.md` | Markdown PRD with checkboxes | Quick feature PRD for sequential tasks |
| `02-config.yaml` | Project config for Next.js | Drop into `.ralphy/config.yaml` |
| `03-parallel-migration-PRD.md` | API route migration PRD | Parallel batch migration of 15+ routes |
| `04-parallel-groups-tasks.yaml` | YAML with parallel groups | Ordered parallel execution (DB -> API -> UI) |
| `05-single-task-commands.sh` | One-liner command cheat sheet | Quick fixes, small features, ad-hoc tasks |
| `06-ios-config.yaml` | Project config for iOS/Swift | Drop into `.ralphy/config.yaml` for iOS |
| `07-chat-feature-PRD.json` | JSON PRD with parallel groups | Full-stack feature with dependency ordering |

---

## Quick Start

### Ralph — Your First Run

```bash
# 1. Copy Ralph into your project
mkdir -p scripts/ralph
cp 02-CLAUDE.md scripts/ralph/CLAUDE.md       # For Next.js
# OR
cp 04-ios-CLAUDE.md scripts/ralph/CLAUDE.md    # For iOS

# 2. Copy or create your PRD
cp 01-nextjs-auth-dashboard-prd.json scripts/ralph/prd.json

# 3. Create empty progress file
touch scripts/ralph/progress.txt

# 4. Run Ralph (10 iterations, using Claude Code)
./scripts/ralph/ralph.sh --tool claude 10

# 5. Monitor progress
cat scripts/ralph/prd.json | jq '.userStories[] | {id, title, passes}'
cat scripts/ralph/progress.txt
```

### Ralphy — Your First Run

```bash
# 1. Install Ralphy
npm install -g ralphy-cli

# 2. Initialize project config
ralphy --init    # Auto-detects your stack

# 3a. Quick single task
ralphy "add dark mode toggle to the settings page"

# 3b. Run a PRD
cp 01-nextjs-profile-PRD.md PRD.md
ralphy

# 3c. Run parallel migration
cp 03-parallel-migration-PRD.md PRD.md
ralphy --parallel --max-parallel 3

# 3d. Run with parallel groups (YAML)
ralphy --yaml 04-parallel-groups-tasks.yaml --parallel --max-parallel 3
```

---

## Key Differences In Practice

### Writing PRDs for Ralph

Ralph PRDs are **JSON with rich metadata**. Each story gets:
- Unique ID, title, description
- Detailed acceptance criteria (the AI checks these)
- Priority number (determines execution order)
- `passes` boolean (the loop's state machine)
- `notes` field (persists learnings per-story)

```json
{
  "id": "US-003",
  "title": "Build sign-in page with form validation",
  "acceptanceCriteria": [
    "Create app/(auth)/sign-in/page.tsx with email and password fields",
    "Use react-hook-form with zod validation",
    "npm run build passes"
  ],
  "priority": 3,
  "passes": false
}
```

**Tip:** Keep each story small enough to complete in one context window.
"Build the dashboard" = too big. "Add revenue chart to dashboard" = right.

### Writing PRDs for Ralphy

Ralphy PRDs are **simple checklists**. A markdown file with checkboxes:

```markdown
- [ ] Add profile fields to Prisma schema and run migration
- [ ] Create updateProfile server action with zod validation
- [ ] Build profile edit form with react-hook-form
```

Or YAML/JSON when you need parallel groups or descriptions.

**Tip:** The simplicity is the point — lower overhead to get started.

---

## Workflow Recipes

### Recipe 1: New Next.js Feature (Ralph)

```bash
# In Claude Code, generate your PRD interactively:
# "Create a PRD for a user notification system with in-app
#  and email notifications, read/unread tracking, and a
#  notification bell with badge count"

# Convert to Ralph format:
# "Convert that PRD to a prd.json file with 6-8 small user stories"

# Run it
./scripts/ralph/ralph.sh --tool claude 12
```

### Recipe 2: Parallel Batch Work (Ralphy)

```bash
# Create a PRD with independent tasks
cat > PRD.md << 'EOF'
- [ ] Add aria-labels to all interactive elements in components/ui/
- [ ] Add loading states to all server action calls in app/(dashboard)/
- [ ] Add error boundaries to all page.tsx files in app/(dashboard)/
- [ ] Add meta tags and OG images to all page.tsx in app/(marketing)/
- [ ] Add rate limiting to all server actions in app/_actions/
EOF

# Run 5 agents in parallel
ralphy --parallel --max-parallel 5 --prd PRD.md
```

### Recipe 3: iOS Feature Build (Ralph)

```bash
# Copy the iOS CLAUDE.md
cp 04-ios-CLAUDE.md scripts/ralph/CLAUDE.md

# Create your prd.json (or use the sentiment analyzer example)
cp 03-ios-sentiment-prd.json scripts/ralph/prd.json

# Run — each iteration does swift build to verify
./scripts/ralph/ralph.sh --tool claude 8

# After Ralph finishes, open in Xcode and verify:
# - SwiftUI previews render correctly
# - Build succeeds (Cmd+B)
# - Run on simulator (Cmd+R)
# - Run tests (Cmd+U)
```

### Recipe 4: Quick Fix During Development (Ralphy)

```bash
# You're in the middle of coding and hit a bug
ralphy "The useAuth hook in hooks/use-auth.ts causes an infinite re-render loop when the session token refreshes. The useEffect dependency array includes the entire session object — it should only depend on session.status."

# Quick iOS fix
ralphy "The @Observable ViewModel in ViewModels/HomeViewModel.swift isn't triggering SwiftUI view updates. The published properties need to be var not let, and the class needs to not be final."

# Add something small without committing
ralphy --no-commit "Add a 'Forgot Password' link below the sign-in form that navigates to /forgot-password"
```

### Recipe 5: Greenfield to Production (Both)

```bash
# Phase 1: Scaffold with Ralphy (parallel setup)
cat > scaffold.md << 'EOF'
- [ ] Initialize Next.js 15 with TypeScript, Tailwind, App Router
- [ ] Set up Prisma with PostgreSQL and initial User model
- [ ] Configure NextAuth.js with Google + credentials providers
- [ ] Set up Stripe with products and webhook endpoint
- [ ] Add shadcn/ui with button, input, card, dialog components
- [ ] Create base layout with header, footer, and responsive container
- [ ] Set up Vitest with react-testing-library
- [ ] Add CI workflow (.github/workflows/ci.yml) with build + test + lint
EOF

ralphy --parallel --max-parallel 4 --prd scaffold.md

# Phase 2: Features with Ralph (sequential, learning)
# Generate your feature PRD and run Ralph — it learns your
# conventions across iterations

# Phase 3: Polish with Ralphy (parallel cleanup)
cat > polish.md << 'EOF'
- [ ] Add proper error boundaries to all route segments
- [ ] Add loading.tsx skeletons to all dashboard pages
- [ ] Add proper meta tags and JSON-LD to marketing pages
- [ ] Add rate limiting to all public-facing server actions
- [ ] Add input sanitization to all user-facing forms
- [ ] Run Lighthouse audit and fix any scores below 90
EOF

ralphy --parallel --max-parallel 3 --prd polish.md
```

---

## Customizing for Your Projects

### Adapt the CLAUDE.md

The CLAUDE.md files are templates. Customize for your project:

1. **Update Project Conventions** — add your specific stack details
2. **Update Quality Checks** — add your actual build/test/lint commands
3. **Add Project-Specific Rules** — patterns unique to your codebase

### Adapt the config.yaml

The config.yaml files are starting points:

1. `ralphy --init` auto-detects most settings
2. `ralphy --add-rule "your rule here"` adds rules incrementally
3. Update `boundaries.never_touch` for files that should never be modified

### Writing Good Acceptance Criteria

Both tools work best with clear, verifiable criteria:

```
Good: "npm run build passes with no type errors"
Good: "Create app/(auth)/sign-in/page.tsx with email and password fields"
Good: "swift build succeeds"

Bad: "Make it look nice"
Bad: "Handle errors properly"
Bad: "Add authentication"  (too vague — what kind? what provider?)
```
