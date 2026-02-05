# PRD: Migrate API Routes to Server Actions

Migrate all pages/api routes to Next.js App Router server actions. Each route is independent.

## Context

We're moving from Pages Router API routes to App Router server actions. Each migration follows the same pattern: take the handler logic, wrap it in a server action with "use server", add zod validation, and update the calling component to use the action directly instead of fetch().

## Migration Pattern

For each route:
1. Create server action in `app/_actions/[domain].ts`
2. Move handler logic into the action function
3. Add zod input validation
4. Return `{ success, data?, error? }` result type
5. Update the component that was calling `fetch('/api/...')` to call the action directly
6. Delete the old API route file
7. Verify `npm run build` passes

## Tasks

- [ ] Migrate /api/users/profile → app/_actions/users.ts: updateProfile action
- [ ] Migrate /api/users/avatar → app/_actions/users.ts: uploadAvatar action
- [ ] Migrate /api/users/preferences → app/_actions/users.ts: updatePreferences action
- [ ] Migrate /api/posts/create → app/_actions/posts.ts: createPost action
- [ ] Migrate /api/posts/update → app/_actions/posts.ts: updatePost action
- [ ] Migrate /api/posts/delete → app/_actions/posts.ts: deletePost action
- [ ] Migrate /api/posts/publish → app/_actions/posts.ts: publishPost action
- [ ] Migrate /api/comments/create → app/_actions/comments.ts: createComment action
- [ ] Migrate /api/comments/delete → app/_actions/comments.ts: deleteComment action
- [ ] Migrate /api/billing/subscribe → app/_actions/billing.ts: createSubscription action
- [ ] Migrate /api/billing/cancel → app/_actions/billing.ts: cancelSubscription action
- [ ] Migrate /api/billing/webhook → keep as route.ts (webhooks stay as API routes)
- [ ] Migrate /api/analytics/track → app/_actions/analytics.ts: trackEvent action
- [ ] Migrate /api/analytics/report → app/_actions/analytics.ts: getReport action
- [ ] Migrate /api/settings/update → app/_actions/settings.ts: updateSettings action
- [ ] Remove pages/api/ directory after all migrations verified
