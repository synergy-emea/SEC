# Overview

Singh's Eye Centre is a professional website for an ophthalmology clinic run by Dr. Amarjit Singh in Sirhind, India. It's a multi-page informational site with pages for the doctor's profile, services offered (cataract surgery, glaucoma treatment, etc.), patient information/FAQs, appointment booking, gallery, and contact details. The app is a full-stack TypeScript project with a React frontend and Express backend, with database-backed features including patient reviews and a media gallery.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) — routes defined in `client/src/App.tsx`
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support), configured in `tailwind.config.ts` and `client/src/index.css`
- **UI Components**: shadcn/ui (new-york style) — all components live in `client/src/components/ui/`. These are copy-pasted Radix UI primitives styled with Tailwind. The config is in `components.json`.
- **State Management**: TanStack React Query for server state, configured in `client/src/lib/queryClient.ts`
- **Pages**: Located in `client/src/pages/` — home, doctor, services, gallery, patient-info, book-appointment, contact, submit-review, admin-reviews, admin-gallery, not-found
- **Layout**: Shared layout with sticky header and navigation in `client/src/components/layout.tsx`
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

## Backend
- **Framework**: Express 5 on Node.js, using TypeScript compiled with tsx
- **Entry point**: `server/index.ts` creates an HTTP server, registers routes, and serves static files or Vite dev middleware
- **Routes**: Defined in `server/routes.ts` — review CRUD (POST/GET /api/reviews, admin approve/hide/delete), gallery CRUD (GET /api/gallery, POST/PATCH/DELETE /api/admin/gallery). Object storage upload routes registered from `server/replit_integrations/object_storage/`. All routes prefixed with `/api`.
- **Storage**: `server/storage.ts` defines an `IStorage` interface and `DatabaseStorage` class using Drizzle ORM with PostgreSQL. Covers reviews and gallery items CRUD.
- **Object Storage**: Replit Object Storage integration at `server/replit_integrations/object_storage/` handles file uploads via presigned URLs. Client component `ObjectUploader.tsx` and hook `use-upload.ts` handle frontend uploads.
- **Dev mode**: Vite dev server runs as middleware (`server/vite.ts`) with HMR support
- **Production**: Client is built to `dist/public`, server is bundled with esbuild to `dist/index.cjs`

## Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` — tables: `users` (id, username, password), `reviews` (patient reviews with approval workflow), `gallery_items` (treatment media with objectPath to cloud storage)
- **Validation**: Zod schemas generated from Drizzle schema using `drizzle-zod`
- **Migrations**: Output to `./migrations` directory, managed via `drizzle-kit push` command
- **Connection**: Requires `DATABASE_URL` environment variable pointing to a PostgreSQL database
- **Note**: The runtime uses `DatabaseStorage` backed by PostgreSQL for all data operations.

## Build System
- **Dev**: `npm run dev` — runs tsx with Vite middleware for HMR
- **Build**: `npm run build` — runs `script/build.ts` which builds the client with Vite and the server with esbuild
- **DB**: `npm run db:push` — pushes schema changes to the database

## Key Design Decisions
1. **Shared schema between client and server** via the `shared/` directory — both sides use the same TypeScript types and Zod validation schemas
2. **Storage interface pattern** — `IStorage` abstracts data access, making it easy to swap between in-memory storage (for development) and database-backed storage
3. **No authentication currently implemented** — admin routes (/admin/*) are unprotected as this is a mockup
4. **Patient reviews workflow** — patients submit reviews via /submit-review, admins manage via /admin/reviews (approve/hide/delete), approved reviews display on home page
5. **Gallery with cloud storage and YouTube** — admin uploads media via /admin/gallery using Replit Object Storage (presigned URL flow) or YouTube links, public gallery at /gallery with treatment filters, lightbox, and embedded YouTube player
6. **Appointment booking with database** — patients submit appointments via /book-appointment, data saved to PostgreSQL `appointments` table, admin views all bookings at /admin/appointments. Email notification to singhdramarjit@yahoo.com is not yet configured (requires Resend API key or similar email service). The `emailSent` field and `markAppointmentEmailSent` storage method are ready for when email is enabled.
7. **Contact form is client-side only** — the contact form shows a confirmation message without submitting to the server

# External Dependencies

- **PostgreSQL**: Required database, connected via `DATABASE_URL` environment variable
- **Drizzle ORM + Drizzle Kit**: Database ORM and migration tooling
- **Google Fonts**: Loaded in `client/index.html` (DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Radix UI**: Headless component primitives used by shadcn/ui
- **Lucide React**: Icon library used throughout the UI
- **Replit plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` — Replit-specific dev tooling, conditionally loaded in non-production