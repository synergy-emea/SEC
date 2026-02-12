# Overview

Singh's Eye Centre is a professional website for an ophthalmology clinic run by Dr. Amarjit Singh in Sirhind, India. It's a multi-page informational site with pages for the doctor's profile, services offered (cataract surgery, glaucoma treatment, etc.), patient information/FAQs, appointment booking, and contact details. The app is a full-stack TypeScript project with a React frontend and Express backend, currently serving mostly static content with form submissions handled client-side only.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) — routes defined in `client/src/App.tsx`
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support), configured in `tailwind.config.ts` and `client/src/index.css`
- **UI Components**: shadcn/ui (new-york style) — all components live in `client/src/components/ui/`. These are copy-pasted Radix UI primitives styled with Tailwind. The config is in `components.json`.
- **State Management**: TanStack React Query for server state, configured in `client/src/lib/queryClient.ts`
- **Pages**: Located in `client/src/pages/` — home, doctor, services, patient-info, book-appointment, contact, not-found
- **Layout**: Shared layout with sticky header and navigation in `client/src/components/layout.tsx`
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

## Backend
- **Framework**: Express 5 on Node.js, using TypeScript compiled with tsx
- **Entry point**: `server/index.ts` creates an HTTP server, registers routes, and serves static files or Vite dev middleware
- **Routes**: Defined in `server/routes.ts` — currently a skeleton with no implemented API endpoints. All routes should be prefixed with `/api`.
- **Storage**: `server/storage.ts` defines an `IStorage` interface and a `MemStorage` in-memory implementation. Currently only has basic user CRUD methods. The storage singleton is exported for use in routes.
- **Dev mode**: Vite dev server runs as middleware (`server/vite.ts`) with HMR support
- **Production**: Client is built to `dist/public`, server is bundled with esbuild to `dist/index.cjs`

## Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — currently only a `users` table with id, username, password
- **Validation**: Zod schemas generated from Drizzle schema using `drizzle-zod`
- **Migrations**: Output to `./migrations` directory, managed via `drizzle-kit push` command
- **Connection**: Requires `DATABASE_URL` environment variable pointing to a PostgreSQL database
- **Note**: The current runtime uses `MemStorage` (in-memory), not the database. When adding database-backed features, create a `DatabaseStorage` class implementing `IStorage` and switch the export.

## Build System
- **Dev**: `npm run dev` — runs tsx with Vite middleware for HMR
- **Build**: `npm run build` — runs `script/build.ts` which builds the client with Vite and the server with esbuild
- **DB**: `npm run db:push` — pushes schema changes to the database

## Key Design Decisions
1. **Shared schema between client and server** via the `shared/` directory — both sides use the same TypeScript types and Zod validation schemas
2. **Storage interface pattern** — `IStorage` abstracts data access, making it easy to swap between in-memory storage (for development) and database-backed storage
3. **No authentication currently implemented** — the users table exists in the schema but no auth routes or sessions are set up
4. **Forms are client-side only** — the appointment booking and contact forms show confirmation messages without actually submitting to the server

# External Dependencies

- **PostgreSQL**: Required database, connected via `DATABASE_URL` environment variable
- **Drizzle ORM + Drizzle Kit**: Database ORM and migration tooling
- **Google Fonts**: Loaded in `client/index.html` (DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Radix UI**: Headless component primitives used by shadcn/ui
- **Lucide React**: Icon library used throughout the UI
- **Replit plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` — Replit-specific dev tooling, conditionally loaded in non-production