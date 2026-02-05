# ============================================================
# Ralphy Single-Task Commands — Quick Reference
# ============================================================
# These are one-liner commands for quick tasks. No PRD needed.
# Run from your project root directory.
# ============================================================


# ─────────────────────────────────────────
# BUG FIXES
# ─────────────────────────────────────────

# Fix a specific bug with context
ralphy "Fix the token refresh race condition in lib/auth.ts — tokens expire during the refresh window causing 401 errors. Add a mutex or queue to serialize refresh attempts."

# Fix a type error
ralphy "Fix TypeScript error in app/_actions/posts.ts: 'Property slug does not exist on type Post'. The Prisma schema was updated to add slug but the action types are stale. Run prisma generate and fix all references."

# Fix a failing test
ralphy "The test 'should create a new order' in __tests__/orders.test.ts is failing because the mock Prisma client doesn't include the new shippingAddress field. Update the mock and fixture data."


# ─────────────────────────────────────────
# SMALL FEATURES
# ─────────────────────────────────────────

# Add a component
ralphy "Add a dark mode toggle to the settings page at app/(dashboard)/settings/page.tsx. Use next-themes (already installed). Add a ToggleGroup with Light/Dark/System options. Persist the choice."

# Add a UI element
ralphy "Add a loading skeleton to the ProductGrid component. Use shadcn/ui Skeleton component. Show a 3x3 grid of skeleton cards while products are loading. Each card should match ProductCard dimensions."

# Add an API integration
ralphy "Integrate the Alpha Vantage API for stock quotes. Create a service at lib/services/stock-api.ts. Add function getQuote(symbol: string) that returns { price, change, changePercent, volume }. Use the GLOBAL_QUOTE endpoint. API key is in env as ALPHA_VANTAGE_KEY."


# ─────────────────────────────────────────
# USING DIFFERENT ENGINES
# ─────────────────────────────────────────

# Use Cursor for quick UI work
ralphy --cursor "Redesign the hero section of app/(marketing)/page.tsx. Make it more visually striking — larger headline, gradient text, animated background pattern, prominent CTA button."

# Use a specific model
ralphy --sonnet "Add JSDoc comments to all exported functions in lib/utils.ts and lib/validations/*.ts"

# Use Codex for boilerplate
ralphy --codex "Generate TypeScript interfaces for all Alpha Vantage API response types based on their documentation. Put them in types/alpha-vantage.d.ts"


# ─────────────────────────────────────────
# iOS / SWIFT TASKS
# ─────────────────────────────────────────

# Fix a SwiftUI bug
ralphy "Fix the navigation stack memory leak in Views/HomeView.swift — the NavigationStack is retaining dismissed views. Use weak references in the navigation path binding and add proper cleanup in .onDisappear."

# Add a Swift feature
ralphy "Add haptic feedback to the sentiment analyzer. Use UIImpactFeedbackGenerator — light impact when sentiment changes, medium impact when it crosses from positive to negative or vice versa. Add a HapticManager service in Services/HapticManager.swift."

# Add a SwiftUI animation
ralphy "Add a confetti animation to Views/AchievementView.swift when the user completes a milestone. Use Canvas and TimelineView for performant particle rendering. 50 particles, 2 second duration, gravity physics."


# ─────────────────────────────────────────
# REFACTORING
# ─────────────────────────────────────────

# Targeted refactor
ralphy "Extract the authentication logic from 3 server actions (createPost, updatePost, deletePost) into a shared withAuth() wrapper in lib/auth-wrapper.ts. The wrapper should check session, return 401 if not authenticated, and pass the user to the action."

# Code cleanup
ralphy --fast "Remove all console.log statements from app/ and components/ directories. Replace any that are actually important with proper logging using the logger utility in lib/logger.ts."


# ─────────────────────────────────────────
# TESTING
# ─────────────────────────────────────────

# Add missing tests
ralphy "Write unit tests for all server actions in app/_actions/billing.ts. Test createSubscription (valid card, invalid card, already subscribed) and cancelSubscription (active sub, no sub, already cancelled). Use vitest and mock Stripe with vi.mock."

# Add E2E test
ralphy --browser "Test the complete checkout flow: navigate to /products, add 2 items to cart, open cart drawer, click checkout, fill in shipping form, submit order, verify order confirmation page shows correct total."


# ─────────────────────────────────────────
# USEFUL FLAGS
# ─────────────────────────────────────────

# Preview what would happen
ralphy --dry-run --prd PRD.md

# Skip tests for a quick iteration
ralphy --fast "Add placeholder images to all product seed data"

# Don't auto-commit (review changes first)
ralphy --no-commit "Refactor the OrderItem component to use the new pricing utility"

# Limit iterations on a long PRD
ralphy --max-iterations 5 --prd PRD.md

# Verbose mode for debugging
ralphy -v "Fix the Prisma connection pooling error"
