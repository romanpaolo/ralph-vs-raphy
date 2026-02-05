# Ralph — Claude Code Instructions (iOS / Swift)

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

### Project Conventions (iOS / Swift)

- **Platform**: iOS 17+ / SwiftUI
- **Language**: Swift 5.9+ with strict concurrency
- **Architecture**: MVVM with @Observable macro (not ObservableObject)
- **UI**: SwiftUI only — no UIKit unless wrapping unavailable functionality
- **Navigation**: NavigationStack (not NavigationView)
- **Concurrency**: Swift structured concurrency (async/await, Task, TaskGroup)
- **State Management**:
  - `@State` for view-local state
  - `@Observable` class for ViewModels
  - `@Environment` for dependency injection
- **File Organization**:
  - `Models/` — Data models and types
  - `ViewModels/` — @Observable ViewModels
  - `Views/` — SwiftUI views
  - `Services/` — Business logic and API clients
  - `Extensions/` — Swift extensions
- **Naming**: Follow Apple's Swift API design guidelines
- **Error Handling**: Use typed errors with `enum AppError: LocalizedError`
- **No force unwraps** (`!`) — use guard let or if let
- **No Combine** unless wrapping a Combine-only API — prefer async/await

### Quality Checks

```bash
swift build                    # Must pass — catches compile errors
swift test                     # Must pass — runs XCTest suite
# Note: Xcode-specific checks (previews, simulator) require manual verification
```

### Limitations

- Claude Code cannot run Xcode or the iOS Simulator
- For UI stories, ensure SwiftUI previews are syntactically correct
- Add `#Preview` macros to all new views for manual verification
- Note in progress.txt if a story needs manual Xcode verification

## Step 4: Commit

If quality checks pass:

1. `git add -A`
2. `git commit -m "feat(US-XXX): <brief description>"`
3. Update `prd.json`: set `passes: true` for the completed story
4. Add any notes to the story's `notes` field if relevant

If checks FAIL: fix issues and retry. After 3 attempts, leave `passes: false` and document in `notes`.

## Step 5: Update Progress

Append to `progress.txt`:

```
---
Iteration: [current date/time]
Story: US-XXX — [title]
Status: PASS | FAIL
Changes: [files modified]
Learnings: [anything future iterations should know]
Needs Manual Verification: [yes/no — list what to check in Xcode if yes]
---
```

### Codebase Patterns

If you discover a reusable pattern, add it to **## Codebase Patterns** at the TOP of `progress.txt`:
- Example: Use `@Observable` macro, NOT `ObservableObject` protocol
- Example: SentimentAnalyzer is synchronous — no need for async
- Example: Color theming uses `Color.sentiment(score:)` extension

## Step 6: Update AGENTS.md

Add learnings to AGENTS.md in edited directories:
- Swift patterns specific to that module
- Framework gotchas (e.g., "NLTagger requires specific scheme initialization")
- Dependency relationships between files

## Step 7: Signal Completion

If ALL stories have `passes: true`: output `<promise>COMPLETE</promise>`
Otherwise, exit and let the loop spawn the next iteration.

## Critical Rules

- **ONE story per iteration**
- **Always run `swift build`** before committing
- **Add `#Preview` macros** to every new SwiftUI view
- **No force unwraps, no Combine, no UIKit** unless absolutely necessary
- **Record learnings** — especially Swift/iOS-specific gotchas
