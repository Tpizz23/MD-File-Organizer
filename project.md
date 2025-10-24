# Physician Document & License Manager – Product Requirements Document (PRD)

## 0. Implementation Progress (as of 2025-10-18)

- Next.js + TypeScript scaffold with TailwindCSS, Radix, and shadcn-style components is in place.
- Marketing landing, Supabase-ready auth UI, and dashboard (overview/documents/reminders/settings) implemented with mock data providers.
- Drag-and-drop document uploader simulates OCR, schedules reminders, and updates in-app notifications.
- Global upload dialog (Radix) opens from the dashboard header/sidebar so credential submissions surface immediately with validation feedback.
- RAG chatbot modal wired with React Query and placeholder responses ready for OpenAI integration.
- Notifications, reminders, and Playwright smoke test established; Supabase + OCR services pending real credentials.

## 1. Project Overview

**Working Title:** DocuPulse  
**Description:**  
An all-in-one document organizer for healthcare providers that automates the management of licenses, certificates, and contracts.  
The platform enables secure document upload (via drag-and-drop or camera), OCR classification and metadata extraction, renewal reminders, and an AI chatbot (RAG-based) for querying stored data.

**Problem Statement:**  
Healthcare professionals must track numerous credentials and renewals across states and systems. No unified tool exists that combines OCR, document management, reminders, and contextual AI search within a privacy-first framework.

**Unique Value Proposition:**  
Purpose-built for medical professionals — fast, private, and automated license management with intelligent reminders and AI-driven document recall.

**Success Metrics:**  
- Monthly Active Users (MAU)  
- Retention Rate (30-day)  
- Referral Conversion  
- Monthly Recurring Revenue (MRR)

---

## 2. Target Users

**Primary Users:** Physicians, Nurses, and other licensed healthcare professionals.  
**User Model:** Individual accounts (single-user per account).  
**Environment:** Web application (initially), with offline caching and cloud sync.

---

## 3. Core Features (MVP Scope)

### 3.1 Document Upload & Management
- Upload documents via drag-and-drop, file picker, or device camera.
- Support **bulk uploads** with progress indicators and thumbnail previews.
- Automatic **OCR classification** (license, certification, contract, etc.) with manual override.
- Automatic **metadata extraction** (license number, expiration date, issuing body).
- Organized **card-based dashboard** showing each document with extracted details.
- “**Renew Soon**” and “**Expiring This Month**” dashboard sections.

### 3.2 RAG Chatbot
- Private RAG vector store per user (Supabase pgvector).
- Chatbot modal overlay accessible from dashboard.
- Contextual Q&A limited strictly to user-owned documents.
- Uses GPT for semantic retrieval and summarization.

### 3.3 Reminder System
- Renewal reminder creation via Supabase backend.
- Default 60-day notice; user-configurable reminder intervals.
- Email and in-app notifications for reminders.
- Real-time in-app toast notifications for actions (e.g., “OCR Complete”, “Reminder Created”).

### 3.4 Storage & Privacy
- **Hybrid storage model**:  
  - Sensitive files optionally stored **locally** (IndexedDB / encrypted cache).  
  - Other files stored in Supabase Storage or linked cloud drives.  
- Full data encryption at rest and in transit.
- Email/password authentication (Supabase Auth).

### 3.5 Onboarding
- Guided **step-by-step tutorial** for first-time users.  
- Includes **sample dataset** (example licenses, expirations, reminders).  
- Optional integration prompt to connect Google Drive or Dropbox.

---

## 4. Nice-to-Have (v1.1) Features
- SMS reminders (via Twilio / SendBlue / MessageBird).  
- Google Calendar or iCal sync for renewal events.  
- Document analytics (renewal history, compliance rate).  
- Team/enterprise workspace sharing.  
- AI summary cards (document quick insights).  
- Cross-license type filters and search.  
- Dark mode toggle.

---

## 5. Technical Architecture

### 5.1 Stack
- **Frontend:** React + TypeScript (shadcn/ui, TailwindCSS)  
- **Backend:** Supabase (PostgreSQL + pgvector, Storage, Auth)  
- **Hosting:** Vercel (self-hosted project)  
- **Automations:** n8n (for chatbot orchestration, future SMS/Drive sync)  
- **Testing:** Playwright automated test suite  
- **AI Integration:** GPT Codex + OpenAI Embeddings for OCR/RAG

### 5.2 Supabase Schema (MVP)
| Table | Fields | Purpose |
|-------|---------|----------|
| `users` | id (uuid PK), email, password_hash, created_at | Auth |
| `documents` | id PK, user_id FK, file_path, category, metadata (jsonb), expires_on (date), license_number, issuing_body, created_at | Document registry |
| `vectors` | id PK, user_id FK, document_id FK, embedding (vector), content (text) | RAG embeddings |
| `reminders` | id PK, user_id FK, document_id FK, remind_on (date), status (enum: pending/sent) | Renewal reminders |
| `notifications` | id PK, user_id FK, type, message, read (boolean), created_at | In-app notifications |

### 5.3 Workflow Summary
1. **Upload Pipeline**
   - User uploads → OCR → Document classification + metadata extraction → Supabase insert + embedding generation.  
   - Trigger: Supabase Edge Function → GPT Codex OCR service → vector insert.
2. **Reminder Scheduler**
   - Supabase CRON / Edge function checks daily for documents nearing expiration.  
   - Sends reminder emails via Supabase functions (SMTP / SendGrid).
3. **Chatbot Retrieval**
   - User opens modal → query sent to GPT RAG endpoint → semantic search via pgvector → GPT response returned.
4. **n8n Integration**
   - Handles chatbot orchestration logic.  
   - Optional: trigger Supabase Webhook on doc upload completion.

---

## 6. User Flow

1. **Signup/Login →** Secure auth (Supabase).  
2. **Onboarding →** Tutorial + sample data.  
3. **Upload Documents →** Bulk upload + OCR + classification.  
4. **View Dashboard →** Card grid with metadata + renewal status.  
5. **Chatbot Modal →** Query documents by name, number, or date.  
6. **Reminders →** Configurable notifications via email + in-app.  
7. **Profile →** Set default reminder window, manage storage preferences.

---

## 7. UI / UX Notes

- **Layout:** Dashboard grid, minimal side nav (Documents, Chat, Settings).  
- **Design:** Modern SaaS, clean, responsive, mobile-ready.  
- **Feedback:** Real-time toasts for OCR, uploads, reminders.  
- **Modal Chatbot:** Floating icon → opens overlay panel.  
- **Theme:** Light mode default; prepare for dark mode toggle in v1.1.

---

## 8. Testing & QA

- **Framework:** Playwright MCP (Cursor integrated).  
- **Tests Include:**
  - File upload (single + bulk).  
  - OCR classification accuracy.  
  - Reminder creation logic.  
  - RAG retrieval and privacy (no cross-user data).  
  - UI regression (dashboard, modal, notifications).  
- **CI/CD Integration:**  
  - Vercel Preview + Playwright run on push → main.  
  - Test reports auto-saved to `/tests/reports/`.

---

## 9. Project Management

- **Timeline:** MVP in 2 weeks.  
- **Tracking:** GitHub Projects / Cursor tasks.  
- **Branches:**  
  - `main` → production  
  - `dev` → feature staging  
  - `feature/*` → individual modules  
- **Documentation:** Auto-generated via Codex comments + Markdown in `/docs`.

---

## 10. Future Roadmap

| Version | Focus | Key Additions |
|----------|--------|----------------|
| **v1.1** | Usability / Engagement | SMS reminders, dark mode, AI summary cards, calendar sync |
| **v1.2** | Enterprise Expansion | Multi-user teams, admin dashboard |
| **v1.3** | Platform Integration | Mobile (React Native / Expo), offline storage optimization |

---

## 11. Naming & Branding Ideas

| Name | Tagline |
|------|----------|
| **DocuPulse** | “Keep your licenses alive.” |


---

## 12. Success Criteria

- MVP deployed and functional on Vercel within 14 days.  
- End-to-end Playwright tests pass with >90 % success.  
- OCR classification accuracy >85 % on sample dataset.  
- Document upload < 10 s average.  
- ≥50 % users engage with reminder system in first 30 days.

---

**End of PRD**
