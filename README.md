# DocuPulse – Physician Document & License Manager

DocuPulse is an MVP-ready web application that helps healthcare professionals centralize credential management with automated OCR, renewal reminders, and an AI-ready chatbot interface.

## Tech stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, TailwindCSS, shadcn-inspired UI primitives
- **State/query:** TanStack Query
- **Auth & data layer:** Supabase (auth, storage, PostgreSQL + pgvector) – mocked locally pending environment variables
- **Notifications:** In-app via Sonner (email/SMS stubs ready for integration)
- **Testing:** Playwright (see `tests/`)

## Project structure

```
src/
  app/                 # App Router routes (marketing, auth, dashboard, docs)
  components/          # UI primitives, dashboard modules, chatbot, settings
  lib/                 # Reusable utilities, Supabase helpers, mock data APIs
  supabase/            # Placeholder for edge functions and SQL migrations
tests/
  e2e/                 # Playwright journeys
```

## Available routes

| Route | Description |
|-------|-------------|
| `/` | Marketing hero highlighting core value propositions |
| `/(auth)/login` | Email/password login form wired to Supabase helper hooks |
| `/dashboard` | Overview dashboard with upload CTA, expiring summary, reminders |
| `/dashboard/documents` | Filterable document library with metadata cards |
| `/dashboard/reminders` | Renewal reminder board (upcoming vs sent) |
| `/dashboard/settings` | Workspace defaults (reminder cadence, storage options) |
| `/docs/roadmap` | Live roadmap linked from marketing page |

## Feature overview

- **Document upload & OCR simulation**
  - Drag-and-drop uploader with dropzone, animated progress, and toast feedback.
  - Global “New upload” dialog reachable from the dashboard header/sidebar with file-type validation and a browse-files fallback.
  - Fake OCR pipeline seeds mock metadata while Supabase integration is provisioned.
  - React Query invalidates document/reminder caches on completion.
- **Dashboard experience**
  - Renewal snapshot statistics, expiring reminders, and document cards with status pills.
  - Filterable document library for category/status review.
- **Reminders**
  - Mock reminder scheduler populates upcoming/sent sections.
- **Chatbot (RAG-ready)**
  - Radix dialog modal with conversation view and send form.
  - API layer primes integration with OpenAI once keys are provided.
- **Notifications**
  - Dropdown bell menu fed by mock data; marks items as read via TanStack Query mutations.
- **Settings**
  - Reminder defaults and hybrid storage toggles, ready to persist into Supabase.
- **Testing**
  - Playwright config + smoke test verifying marketing hero callouts.

## Environment variables

Create `.env.local` with Supabase credentials before hooking up the real backend:

```bash
NEXT_PUBLIC_SUPABASE_URL=<supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase-anon-key>
```

Optional (for future automations):

```bash
OPENAI_API_KEY=<openai-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

## Development scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Create production build |
| `npm run start` | Launch production server |
| `npm run test` | Run Playwright test suite |
| `npm run test:ui` | Launch Playwright UI runner |

> **Note:** Package installation will require running `npm install`. The project currently ships with mocked data sources so you can explore the UI without backend configuration.

## Roadmap alignment

- ✅ MVP scope implemented with mocked services for documents, reminders, notifications, and chat.
- 🔄 Supabase schema + Edge Functions to be wired next (see `project.md` for PRD).
- 🔜 n8n automations, SMS reminders, dark mode, and calendar sync on the v1.1 track.

## Contributing next steps

1. Provision Supabase project and run SQL migrations matching the PRD schema.
2. Replace mock API modules in `src/lib/api/` with Supabase queries and RPC calls.
3. Connect the chatbot to an embedding pipeline (OpenAI + Supabase pgvector).
4. Expand Playwright coverage for upload flows, reminders, and chat interactions.
