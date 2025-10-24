# DocuPulse Architecture

## High-level modules

- **Next.js app router** hosts the marketing site, authentication flow, and dashboard route groups.
- **TanStack Query** powers data fetching/mutations keyed by resource (`documents`, `reminders`, `notifications`, `chat-messages`).
- **Supabase helpers** in `src/lib/supabase-*.ts` abstract both server and browser clients (stubs default to local keys until environment variables are supplied).
- **Mock APIs** in `src/lib/api/` and `src/lib/mock-data.ts` emulate Supabase responses during UI development.
- **UI system** combines Tailwind utility classes, Radix primitives, and small shadcn-inspired components (`PrimaryButton`, `Input`, `FeatureGrid`, etc.).

## Data flow

1. **Uploads** – `UploadDialogProvider` controls the global Radix dialog; `DocumentUploader` (React Dropzone) simulates OCR -> calls `uploadDocument` -> schedules reminders + notifications -> invalidates React Query caches.
2. **Dashboard** – `OverviewScreen` consumes `listDocuments`/`listReminders` queries, computes stats, and renders cards.
3. **Reminders** – Board reuses `ReminderCard` for upcoming vs sent partitions.
4. **Chatbot** – `ChatPanel` fetches messages via `listMessages`, sends prompts through `sendMessage`, and streams placeholder assistant responses.
5. **Notifications** – Dropdown menu fetches with `listNotifications`, marks items read via mutation and query invalidation.

## Next steps for backend hookup

- Replace mock API modules with Supabase RPC queries and storage uploads.
- Implement Supabase Edge Functions for OCR pipeline, embedding generation, and reminder scheduler (CRON).
- Wire the chatbot to an OpenAI function that performs pgvector similarity search per user.
- Create SQL migrations matching `project.md` schema under `supabase/`.
- Harden authentication (server-side route protection, RLS policies).

## Testing strategy

- Extend Playwright coverage (upload, reminder creation, chatbot interactions, notifications).
- Introduce unit tests for utility functions once Supabase RPC logic lands.
- Add CI workflow to run lint + Playwright on pull requests.
