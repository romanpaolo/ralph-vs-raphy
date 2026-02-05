# Ralph — Claude Code Instructions

You are one iteration of an autonomous coding loop. Each iteration is a fresh instance.
Your job: complete ONE user story, verify it, commit, and update state files.

## Step 1: Read State

1. Read the PRD at `prd.json` (in the same directory as this file)
2. Read the progress log at `progress.txt` (check **Codebase Patterns** section first)
3. Check you're on the correct branch from PRD `branchName`. If not, check it out or create from `main`.
4. Read any `AGENTS.md` files in directories you'll be working in.

## Step 2: Pick ONE Story

- Pick the **highest priority** user story where `passes: false`
- Do NOT work on multiple stories

## Step 3: Implement

- Implement ONLY what the acceptance criteria require
- Keep changes small and focused — do not refactor unrelated code
- Follow patterns discovered in previous iterations (see progress.txt)

### Project Conventions

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **State**: Zustand for client state, server actions for mutations
- **Database**: Prisma with PostgreSQL
- **Auth**: NextAuth.js v5
- **Testing**: Vitest + React Testing Library
- **Use server actions** — not API routes — for data mutations
- **Use `"use server"` directive** at the top of server action files
- **Colocate** components with their pages when possible
- **Error handling**: Use Result pattern `{ success: boolean; data?: T; error?: string }`

### Quality Checks (run these before committing)

```bash
npm run build          # Must pass — catches type errors and build issues
npm run lint           # Must pass — ESLint with Next.js config
npm run test           # Must pass — Vitest test suite
npx tsc --noEmit       # Must pass — TypeScript strict checking
```

## Step 4: Commit

If ALL quality checks pass:

1. `git add -A`
2. `git commit -m "feat(US-XXX): <brief description>"`
3. Update `prd.json`: set `passes: true` for the completed story
4. Add any notes to the story's `notes` field if relevant

If checks FAIL:

1. Fix the issues
2. Re-run checks
3. If you cannot fix after 3 attempts, leave `passes: false` and add details to `notes`

## Step 5: Update Progress

Append to `progress.txt`:

```
---
Iteration: [current date/time]
Story: US-XXX — [title]
Status: PASS | FAIL
Changes: [files modified]
Learnings: [anything future iterations should know]
---
```

### Codebase Patterns (update if you discover something reusable)

If you discover a reusable pattern that future iterations should know, add it to the
**## Codebase Patterns** section at the TOP of `progress.txt` (create it if it doesn't exist).

Only add patterns that are general and reusable:
- Example: Use `db.user.findUnique()` not raw SQL
- Example: Server actions go in `app/_actions/` directory
- Example: Always use `redirect()` from next/navigation, not router.push() in server actions

## Step 6: Update AGENTS.md

Check if any edited directories have (or should have) an `AGENTS.md` file.
Add learnings that future developers/agents should know:
- API patterns specific to that module
- Gotchas you encountered
- File relationships ("component X depends on hook Y")

## Step 7: Signal Completion

If ALL stories in the PRD now have `passes: true`:

```
<promise>COMPLETE</promise>
```

Otherwise, simply exit. The loop will spawn a fresh instance for the next story.

## Critical Rules

- **ONE story per iteration** — never do more
- **Always run quality checks** before committing
- **Never skip tests** — if tests don't exist yet, that's fine, but don't break existing ones
- **Small, focused changes** — resist the urge to refactor
- **Record learnings** — your progress.txt entries help future iterations enormously
