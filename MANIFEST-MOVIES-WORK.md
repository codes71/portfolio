# Manifest Movies — Accurate Engineering Portfolio Reference
## For AI Agent: Use this document to build portfolio entries, resume bullets, case studies, and project showcases. EVERYTHING HERE IS VERIFIED AND ACCURATE.

**Engineer:** Thura Hein (Thura Kyaw)
**Role:** Full-Stack Engineer → Head of Development (title only, no salary change)
**Period:** February 18 – April 8, 2026 (~7 weeks, resigned)
**Company:** AI-powered personal transformation SaaS startup (existed since Dec 2024, ~1,100 commits before I joined)
**Repositories:** 4 repos with my contributions (manifest-movies-next, manifest-movies-landing, manifest-movie-mcp, manifest-react-email) + 1 standalone dashboard
**My Stack:** Next.js, TypeScript, Python, PostgreSQL, Stripe Elements, Drizzle ORM, TailwindCSS, PostHog, Statsig, Cloudflare R2, ChromaDB, Voyage AI, Klaviyo API, MCP Protocol, Railway

**How I work:** I'm an AI-native engineer who uses Claude Code (Opus 4.6, 1M context) + Cursor + cloud agents as my implementation layer. I run 4 parallel AI workflows with 10+ MCP integrations and 60+ skills/plugins. I make the architecture decisions, design the systems, debug the hard problems, and direct AI to write code. The judgment and decision-making are mine.

---

## CONTEXT — BE HONEST ABOUT THIS

I joined an existing product — Becca AI, a conversational AI companion app. The core chat system, course platform, auth, database, payments infrastructure, and Python AI backend were already built by the co-founder/CTO (1,113 commits before me). I did NOT build the app from scratch.

What I did: Built entirely new product features on top of the existing platform, redesigned the app's navigation and layout, built the entire payment checkout experience, fixed ~139 bugs in the existing codebase, and shipped 21 performance improvements. I was the sole active developer for the entire period.

**My output in 6 weeks:**
- ~410+ commits across 5 projects (4 repos + 1 standalone)
- ~28+ pull requests merged
- ~30 Linear issues completed (MMV-93 through MMV-148)
- Built across: main product app, landing pages, MCP RAG server, email analytics dashboard, admin dashboard
- Zero production outages caused

---

## WHAT I ACTUALLY BUILT (NEW — THESE ARE MINE)

### 1. 21-Day Behavioral Challenge Product (Full Stack, Concept to Production)

**This is entirely my work.** Every file, every route, every component, every test. I designed the system and built it end-to-end.

**What it is:** A 21-day guided behavioral change program with daily routines (journaling, meditation, gratitude, visualization, affirmations), progress tracking, streak tracking, AI-powered weekly reviews, graduation system, and monetization.

**Database Layer (my design):**
- Schema: challenge enrollments, daily completions, routine tracking, streak calculations
- Drizzle ORM migrations with idempotent constraints for CI
- CHECK constraints for data integrity
- Fixed N+1 queries in streak/progress/missed-days calculations

**Backend (my design and implementation):**
- ChallengeService — enrollment, daily progress, streak tracking, missed day detection, graduation logic
- 14 API routes (day progress, enrollment, graduation, journal, routines, status, today, weekly review generation)
- Challenge access expiry after 21 days with re-entry purchase flow
- Partner attribution system tracking referral sources across all purchase paths
- Cross-agent context — fed challenge progress into the existing AI companion so it knows what the user is doing

**Frontend (my design and implementation):**
- Purchase page with Stripe checkout
- Daily view with routine checklists
- Animated progress tracking with day navigation
- Onboarding flow as conversational "fake chat" UI with auto-scroll
- Challenge entry cards with active/completed/expired states
- Weekly review screens
- Graduation flow with upsell to next products
- Feature flag gating

**Payment (my implementation):**
- $21 Stripe checkout
- Graduation upsell buttons wired to destinations
- Partner attribution on payment intent metadata

**Tests (mine):**
- TDD test suite for checkout flows
- Integration tests for enrollment and progression
- Feature flag tests

**Files I created:** Every file under `challenge/` routes, pages, and components.

**Technologies:** Next.js, TypeScript, PostgreSQL, Drizzle ORM, Stripe Elements, Statsig, React Query, Framer Motion

---

### 2. Embedded Stripe Payment System (New — Built On Top of Existing Stripe Integration)

**Context:** The app had basic Stripe webhook handling for purchases. I built the entire user-facing checkout experience.

**What I built (all new files):**
- `CheckoutModal.tsx` — Embedded Stripe Payment Element with custom dark/purple branding
- `CourseCheckoutForm.tsx` — Course-specific checkout with product info display
- `GuestCheckoutForm.tsx` — Buy without an account, claim later (lazy-claim pattern)
- `PromoCodeInput.tsx` — Promo code validation with shared `usePromoCode` hook
- `SubscriptionCheckoutModal.tsx` — Recurring subscription checkout
- `CheckoutSuccess.tsx` — Context-aware success screen (new vs returning customers)
- Payment intent API routes for courses and guest checkout
- Server-side PostHog events for purchase analytics

**Technologies:** Stripe Elements, Stripe Payment Intents, Next.js Server Actions, PostHog

---

### 3. App Navigation Redesign

**Context:** The app had a sidebar navigation. I redesigned it to a mobile-first bottom tab bar.

**What I built (all new files):**
- `BottomNav.tsx` — Mobile tab bar component
- `AppHeader.tsx` — Unified app header with back navigation
- `SettingsSheet.tsx` — Settings as a slide-up sheet instead of a page
- `useBottomNavVisibility.ts` — Smart show/hide logic
- `useIsKeyboardOpen.ts` — Keyboard detection for hiding nav during input
- Complete `(app)/layout.tsx` restructure — new route group layout

---

### 4. Reflection Chat System

**Context:** The AI chat existed. I built a separate reflection chat that's scoped to individual course lessons.

**What I built:**
- `ReflectionChatPanel.tsx` — Embedded chat panel that lives inside lesson pages
- Reflection session API routes (separate from main chat)
- Day-scoped sessions with lesson-level context
- Cross-day context sharing (reflection from Day 1 informs Day 5)
- Typing indicators, message ordering fixes
- Collapsible progress tracker within the chat
- Limit post-prompt responses to 3 per reflection

---

### 5. Course Enrollment & Free Offer System

**Context:** Course platform existed with video playback and progress tracking. I built the enrollment, purchase, and free trial flows.

**What I built:**
- Free enrollment API (`/free-enroll/route.ts`)
- Guest checkout API (`/guest-checkout/route.ts`)
- Payment intent creation routes
- Genesis free-forever offer — claim and status APIs (`/offers/genesis-free/`)
- Session verification route
- `EnrolledCourseCard.tsx` — Card component for purchased courses
- `course-lock-utils.ts` — Logic for determining what's locked/unlocked
- `computeOfferCardState.ts` — State machine for offer card display
- Smart CTA that adapts based on user's purchase state
- Course content gating (server-side — locked modules only accessible after purchase)
- Video gating (reflection locked until video watched)
- Lesson auto-completion when all prompts answered

---

### 6. Mobile Mantras Feature (Entirely New)

**What I built:**
- Database migration and seeding scripts for mantras
- Download page UI
- File download proxy through Cloudflare R2
- Mantras proxy API routes with auth
- R2 bucket environment configuration
- Bypass headers for Vercel preview compatibility

**Technologies:** Cloudflare R2, Next.js API routes, PostgreSQL, Drizzle ORM

---

### 7. Landing Pages (manifest-movies-landing repo)

**What I built:**
- **Becca Signup Page** — Full marketing landing page with auth-style form, dark theme, mobile-responsive
- **New Destiny page updates** — Config-driven copy swap across all 9 sections per marketing team's guide
- Auth gate auto-trigger from landing page query parameters
- PostHog page tracking on all landing pages

**Technologies:** Next.js, TailwindCSS, Framer Motion, PostHog

---

### 8. MCP RAG Knowledge Base Server (Built from Scratch)

**Repo:** manifest-movie-mcp (17 commits, Feb 18 – Mar 27)
**What it is:** A Python MCP (Model Context Protocol) + REST API server that provides semantic search over the company's entire Obsidian knowledge vault. Deployed on Railway. This is the infrastructure that lets AI agents search meeting notes, product docs, SOPs, and brand guidelines.

**I built this entire thing:**
- Initial MCP RAG server with ChromaDB vector store and Voyage AI embeddings
- Added free local embedding backend (ONNX MiniLM) as cost-effective alternative to Voyage AI
- REST API layer on top of MCP for non-MCP clients
- Hybrid search with multi-query expansion and retrieval evaluation
- Reranking pipeline for search quality
- Production hardening — input validation, auth, rate limiting, safe ingestion
- Incremental ingestion on startup (instead of full rebuild — major perf win)
- Full document CRUD API
- Memory CRUD, activity log, keyword search, stats endpoints
- CORS fixes for Railway deployment
- Swagger documentation

**Technologies:** Python, MCP Protocol, ChromaDB, Voyage AI, ONNX Runtime, FastAPI/REST, Railway

---

### 9. Klaviyo Email Funnel Dashboard & Email Templates (Built from Scratch)

**Repo:** manifest-react-email (25 commits, Feb 24 – Mar 23)
**What it is:** A live analytics dashboard connected to Klaviyo's API showing email flow performance, plus email template authoring with React Email.

**I built:**
- **Live Klaviyo-connected dashboard** — real-time flow performance metrics, open rates, click rates, revenue attribution
- **Email Workbench** — dev environment for building and previewing email templates
- **V2 email templates** — Genesis Opt-In 6-day welcome sequence (the PROD V2 flow that's currently live in Klaviyo)
- Migrated from static HTML dashboard to Next.js TypeScript app
- Klaviyo API integration with rate-limit handling (429 retries, stale cache fallback, localStorage persistence)
- Vercel cron job for cache warming (then simplified to client-side-only approach)
- Build-time Klaviyo data pre-seeding
- Flow comparison charts
- Klaviyo export scripts and data reports

**Klaviyo flows I set up (currently live):**
- `[PROD][V2] 6-Day Genesis Opt-in Welcome Email Series` — live, trigger: Added to List
- `[PROD] [V2] List Enrollment - Immediate Delivery` — live

**Technologies:** Next.js, React Email, Klaviyo API, Vercel Cron, TypeScript, pnpm

---

### 10. MCP Admin Dashboard (Built from Scratch)

**Repo:** dashboard (11 commits, Feb 21)
**What it is:** A web dashboard for managing the MCP knowledge base — document browsing, search, memory management.

**What I built:**
- 5-page app with routing (documents, search, memories, activity, stats)
- Document viewer component with dark mode
- CORS proxy to communicate with MCP server on Railway
- Wired all backend endpoints: stats, activity feed, memory CRUD, debounced search
- Dark mode with Tailwind
- Production server with Express proxy (replaced Vite preview to fix CORS)
- Toast notifications, error handling

**Technologies:** React, Vite, TailwindCSS, Express proxy, REST API

---

### 11. TaskFlow — Personal Timesheet & Performance Manager (100% My Own Project)

**Repo:** codes71/work-track | **Live:** https://thura-task.up.railway.app/
**38 commits, Feb 22 – Mar 31, 2026 (built alongside MMV work)**
**This is NOT a company project — I built this for myself to track my own work.**

**What it is:** A full-stack time tracking and performance analytics app with Google Sheets sync, GitHub integration, Linear integration, AI-powered reviews, and multi-user auth.

**Features I built:**
- **Plan** — Create daily work plans with time blocks and start times, import from work sheets
- **Track** — Real-time timer with quick-track or plan-first workflows, mark blocks done as you work
- **History** — Week navigation, historical time entry browsing
- **Work** — Personal task list with Google Sheets sync, Kanban board, task import
- **Performance Dashboard** — GitHub stats (PRs merged, issues closed), meeting counts, hours logged, AI narrative summaries
  - Monthly AI performance review powered by Claude Sonnet 4
  - Alignment metrics (Product Dev, Code Review, Infra/Ops, Meetings) with OKR targets
  - GitHub stats cached in Google Sheets to avoid API rate limits
  - Linear integration for issue tracking with project filter

**Architecture & features:**
- Multi-user auth system with admin/user roles and viewer access
- MongoDB for user data with connection pooling
- Per-user Google Sheets isolation (each user gets their own spreadsheet)
- Cookie-only auth with invite code system
- Route protection middleware with onboarding flow
- Google Sheets API integration (OAuth, read/write/sync)
- Groq API for AI-powered weekly narrative summaries
- Anthropic API for monthly performance reviews
- Circuit breaker pattern for API resilience
- Paste-summary feature (paste work log text, auto-parses into entries)

**Technologies:** Next.js, TypeScript, MongoDB, Google Sheets API, Google OAuth, GitHub API, Linear API, Anthropic Claude, Groq API, Railway, TailwindCSS

---

## ADDITIONAL SKILLS: Email Marketing & Analytics Tools

**Klaviyo:** Proficient — built connected dashboards, set up production email flows, wrote V2 email templates, handled API rate limiting and caching strategies, configured audience segmentation
**Optimizely/Opti:** Familiar — used alongside Klaviyo for optimization workflows

---

## WHAT I FIXED AND IMPROVED (ON EXISTING CODE)

### Bug Fixes (139 commits) — Major ones:
- Android keyboard input visibility — 7+ iterations across Chrome, Samsung Browser, different viewport behaviors
- iOS Chrome second-tap keyboard bug (vendor-specific workaround)
- Race conditions in reflection chat message ordering
- Vercel preview DNS limit edge case (branch name too long for DNS)
- Neon serverless incompatibility with `db.transaction()` (neon-http doesn't support it)
- Stripe double navigation on post-checkout enrollment
- Feature flag default was `true` — challenge UI visible to all users (hotfix)
- Ghost domain issue in Becca reflection
- Input blocking while awaiting AI response (preventing duplicate submissions)
- Free-tier boundary bugs (upgrade CTA replacing "Course Complete", locked modules auto-expanding)

### Performance Improvements (21 commits):
- Code-split heavy sidebar components
- Added Cache-Control headers with stale-while-revalidate
- Client-side session history caching
- Course progress caching across panel reopens
- Pre-loaded journal data to skip separate fetches per lesson
- Parallelized course queries
- Eliminated double auth checks
- LRU token cache

### Security (on existing code):
- X-Proxy-Secret header system (prevented header spoofing between services)
- Rate limiting on guest checkout endpoint
- LRU token cache with logout invalidation
- Localhost traffic blocking from production PostHog
- Auto-bypass for preview deployments

### CI/CD (on existing pipeline):
- Fixed production deploy workflow with database migrations
- Smart build filter (`vercel-ignore.sh`) using merge-base
- Preview proxy system for cross-app communication
- DNS limit workaround
- Force-dynamic routes to prevent build-time DB connections
- Drizzle-kit migration timestamp tracking

---

## RESUME BULLET POINTS (HONEST AND ACCURATE)

**For Full-Stack Engineer roles:**
- Built a complete 21-day behavioral change product from database schema to payment flow to graduation system as sole developer on an existing SaaS platform
- Designed and shipped an embedded Stripe Elements checkout system with guest purchases, promo codes, and subscription billing — replacing the existing redirect-based flow
- Redesigned mobile app navigation from sidebar to bottom tab bar, resolving keyboard visibility issues across 4 Android browser engines through 7 iterations
- Stabilized a production SaaS app with 139 bug fixes across auth, payments, mobile UX, and AI chat while simultaneously shipping new features
- Completed 30 Linear issues and merged 25+ PRs in 5.5 weeks as the sole active developer on a monorepo with 3 apps

**For AI/Infrastructure roles:**
- Built an MCP RAG server from scratch (Python, ChromaDB, Voyage AI) providing semantic search over a company knowledge base — deployed on Railway with hybrid search, reranking, and incremental ingestion
- Extended a multi-agent AI chat system by building cross-agent context sharing — the AI companion dynamically incorporates user's course progress and challenge status into conversations
- Built a lesson-scoped reflection chat system with day-level sessions, cross-day context, and conversation limits on top of an existing OpenAI Agents SDK backend
- Identified 80-90% cost reduction opportunity in AI infrastructure by analyzing model usage (Opus 4 used for trivial tasks like greeting)

**For Email Marketing / Growth roles:**
- Built a live Klaviyo-connected email analytics dashboard from scratch — flow performance metrics, comparison charts, rate-limit resilient caching
- Created and deployed V2 production email flows (6-Day Genesis welcome sequence) with audience segmentation and list-based triggers
- Migrated email tooling from static HTML to a Next.js TypeScript platform with React Email templates

**Personal project (shows initiative and breadth):**
- Built and deployed TaskFlow — a full-stack timesheet manager with Google Sheets sync, GitHub/Linear integrations, AI-powered performance reviews (Claude + Groq), and multi-user auth with MongoDB. Live at thura-task.up.railway.app

---

## TECHNOLOGIES I USED

**Frontend:** Next.js 15, React, TypeScript, TailwindCSS, Framer Motion, React Query, Vite, React Email
**Backend:** Next.js API Routes/Server Actions, Python, Express, FastAPI/REST
**Database:** PostgreSQL (Neon Serverless), Drizzle ORM, ChromaDB (vector store)
**Payments:** Stripe Elements, Payment Intents, Webhooks, Subscription Billing
**AI/ML:** MCP Protocol (built a server), ChromaDB + Voyage AI (RAG), ONNX Runtime, OpenAI Agents SDK (extended), Anthropic Claude API, Groq API
**Email Marketing:** Klaviyo API (flows, templates, analytics, rate limiting), React Email
**Infrastructure:** Vercel, Railway, GitHub Actions, Cloudflare R2, PostHog, Statsig, MongoDB
**Integrations:** Google Sheets API, GitHub API, Linear API, Stripe API, Klaviyo API
**AI Tools I use:** Claude Code, Cursor (AI-assisted development — I direct, AI implements)

---

## WHAT I DID NOT BUILD (PRE-EXISTING)

Be accurate. Do not claim these:
- The Becca AI chat system core (Python backend, OpenAI Agents SDK, WebSocket layer, agent handoffs)
- The original course platform (video player, lesson structure, progress tracking)
- Neon Serverless database setup
- PostHog initial integration
- Google OAuth authentication
- Statsig feature flag infrastructure
- The Python AI backend and agent system
- Rewards system, binaural audio, domain memory
- Original Stripe webhook handling

## ADDITIONAL CONTEXT

The MCP RAG server (manifest-movie-mcp) that I built is actively used by AI agents (including Claude Code) to search the company's knowledge base. I built the tool that other AI systems depend on.

The Klaviyo email dashboard I built was used by the marketing team to monitor email flow performance and make data-driven decisions about the Genesis welcome sequence.

The 21-Day Challenge was the company's newest revenue product — I designed and built the entire thing.

I also used git worktrees for parallel feature development (4 active worktrees at time of writing), demonstrating advanced git workflow knowledge.

---

## INSTRUCTIONS FOR AI AGENT

When building portfolio entries from this document:
1. **Do not name the company** — say "AI-powered personal transformation SaaS" or similar
2. **Be honest about context** — "joined an existing product, built new features on top"
3. **The 21-Day Challenge is the strongest piece** — entirely designed and built by Thura, concept to production
4. **The checkout system is the second strongest** — complete embedded payment experience
5. **The bug fixing work matters** — 139 fixes shows ability to navigate and stabilize unfamiliar codebases quickly
6. **Don't overclaim** — the "What I Did Not Build" section exists for a reason. Respect it.
7. **Highlight decision-making** — Thura chose Stripe Elements over redirect, designed the challenge schema, chose the fake-chat onboarding pattern. These are engineering decisions.
8. **Update the portfolio data file at `/home/code/Projects/portfolio/p2/lib/data/data.ts`**
9. **Replace placeholder experience data** — current "Tech Innovations Inc." should become this real work
10. **Title the role honestly** — "Full-Stack Engineer" not "Head of Development" (title came with no salary change and was never formalized)
