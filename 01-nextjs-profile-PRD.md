# PRD: User Profile & Settings

Build a complete user profile and settings experience for the Next.js app.

## Context

Users need to manage their profile information, notification preferences, and account settings. The app uses Next.js 15 (App Router), Prisma, and Tailwind CSS. Auth is already set up with NextAuth.js.

## Tasks

- [ ] Add profile fields to Prisma schema (bio, avatarUrl, location, website) and run migration
- [ ] Create server action `updateProfile` in app/_actions/profile.ts with zod validation
- [ ] Build profile edit form at app/(dashboard)/settings/profile/page.tsx with react-hook-form
- [ ] Add avatar upload component using presigned S3 URLs (use @aws-sdk/client-s3)
- [ ] Create notification preferences schema (emailDigest, pushEnabled, marketingEmails) and migration
- [ ] Build notification settings toggle page at app/(dashboard)/settings/notifications/page.tsx
- [ ] Add account danger zone: change password and delete account actions
- [ ] Build danger zone UI at app/(dashboard)/settings/account/page.tsx with confirmation dialogs
- [ ] Create settings layout with sidebar tabs: Profile, Notifications, Account
- [ ] Write tests for updateProfile and deleteAccount server actions
