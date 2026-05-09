# CLAUDE.md

This file provides guidance to Claude Code when working with the eAIMart codebase.

## Commands

```bash
npm install              # install dependencies
npm run dev              # start dev server at http://localhost:3000
npm run build            # production build

npx prisma generate      # regenerate Prisma client after schema changes
npx prisma migrate dev   # apply migrations (requires PostgreSQL)
npx prisma studio        # browse/seed data via GUI
```

## Environment setup

Copy `.env` and fill in real values:
```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/eaimart_db"
NEXTAUTH_SECRET="<openssl rand -base64 32>"
NEXTAUTH_URL="http://localhost:3000"
```

Create the database and run initial migration:
```bash
npx prisma migrate dev --name init
```

## Stack

| Layer    | Choice                                      |
|----------|---------------------------------------------|
| Framework | Next.js 14 (App Router)                   |
| Language  | TypeScript (strict)                        |
| Styling   | Tailwind CSS v3                            |
| Auth      | NextAuth.js v4 (JWT, Credentials provider) |
| ORM       | Prisma v5                                  |
| Database  | PostgreSQL                                 |
| Password  | bcryptjs                                   |

## Architecture

### Route layout
```
/                            → redirect to /login or /dashboard
/login                       → public login page
/dashboard                   → analytics overview (stats cards + low-stock alert)
/dashboard/products          → product CRUD with photo upload
/dashboard/categories        → category management (hierarchical)
/dashboard/inventory         → stock movements + manual adjustment
/dashboard/orders            → order list + order detail / status flow
/dashboard/customers         → customer directory
/dashboard/suppliers         → supplier directory
/dashboard/purchase-orders   → PO list, raise & receive POs
/dashboard/reports           → sales & stock reports
```

### Key files
- `src/lib/auth.ts`              — NextAuth authOptions (CredentialsProvider + bcrypt)
- `src/lib/prisma.ts`            — Prisma singleton (safe for hot-reload)
- `src/middleware.ts`            — protects /dashboard/:path* via JWT middleware
- `src/app/dashboard/layout.tsx` — server-side session check + DashboardShell
- `src/components/Sidebar.tsx`   — left nav; add new routes to navItems array
- `src/components/Header.tsx`    — top bar with user avatar and sign out
- `src/types/next-auth.d.ts`     — extends Session/JWT with id and role

### Adding a new page
1. Create `src/app/dashboard/<page-name>/page.tsx`
2. Add a nav entry to the `navItems` array in `src/components/Sidebar.tsx`
3. Create the API route(s) under `src/app/api/<resource>/route.ts`
4. Auth protection is automatic via the dashboard layout + middleware

### RBAC
The `User.role` field is `ADMIN | MANAGER | STAFF`. Always check
`session.user.role` in API routes before destructive operations.
Only ADMIN should delete records; STAFF should be read-only on sensitive data.

## Conventions
- App Router only (`src/app/`); no Pages Router.
- Server Components by default. Add `"use client"` only for interactivity.
- Path alias `@/*` maps to `src/*`.
- `getServerSession(authOptions)` in server components/routes; `useSession()` in client components.
- `public/uploads/` is in `.gitignore` — never commit uploaded files.
- Do not store derived/computable fields (e.g. totals should come from aggregation, not stale columns).
- Stock is always updated inside Prisma transactions when orders or POs are confirmed.
