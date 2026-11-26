# ZOEL AI Knowledge Engine – Testing Report

**Date:** 2026-11-26  
**Project:** AmIzent LMS (`C:\Users\ADMIN\.gemini\antigravity\scratch\amizent-tech`)  
**Model:** `gemini-3.5-flash-lite` via official `@google/genai` SDK (Free Tier Only, ₹0 budget)

## 1. Source Extraction Inventory
- **Extracted (`source_1_lms_app`):** AmIzent LMS React/TypeScript source code (`src/lms/*`, `src/data/*`).
- **Extracted (`source_4_pdf_aminotes`):** `C:\Users\ADMIN\Downloads\AmiNotes.pdf` (5 pages).
- **Extracted (`source_5_pdf_meeting_notes`):** `C:\Users\ADMIN\Downloads\Amizentai - 20261125 0904 IST - Notes by Gemini.pdf` (21 pages).
- **Blocked (`source_2_google_doc`, `source_3_google_sheet`):** Returned HTTP `401 Unauthorized`; recorded honestly in `zoel/knowledge/source_inventory.json` with zero fabricated content.

## 2. Build & Security Checks
- **`tsc && vite build`:** Passed (`2203 modules transformed`, `✓ built in 7.81s`).
- **Frontend Key Isolation Scan (`src/`, `dist/`, `zoel/`):** `0` occurrences of API key found.
- **Unauthenticated Request (`POST /api/zoel/chat` without `userContext`):** `401 AUTH_CONTEXT_REQUIRED`.
- **Invalid Role Request (`role: "bad_role"`):** `403 INVALID_ROLE_CONTEXT`.
- **Quota Exhaustion Stop (`GeminiFreeTierClient`):** Verified `429 QUOTA_EXHAUSTED` with zero paid fallback.
- **Sliding-Window Rate Limiter (`createRateLimiter`):** Verified requests 1–2 pass and request 3 returns `429 RATE_LIMITED`.

## 3. Live RAG + `@google/genai` Quality Checks
| Case | Role | Query | HTTP | Retrieved Sources | Outcome |
|---|---|---|---|---|---|
| `S1_COURSE` | `individual_learner` | How can I access my course? | 200 | `faq.json`, `student_guide.md`, `lms_overview.md` | Pass (step-by-step My Courses & Explore Courses) |
| `S2_ASSIGN` | `individual_learner` | How do I submit an assignment? | 200 | `faq.json`, `student_guide.md`, `assignments.md` | Pass (Assignments tab, 25MB limit, Receipt ID) |
| `S3_LIVE` | `individual_learner` | Where can I find live classes? | 200 | `faq.json`, `live_classes.md`, `student_guide.md` | Pass (Live Classes, Calendar, Join Classroom) |
| `S4_LOGIN` | `individual_learner` | I cannot log in. Can you help? | 200 | `faq.json`, `technical_support.md`, `student_guide.md` | Pass (Login, Google SSO, Forgot Password, no password requested) |
| `S5_WA` | `individual_learner` | How can I join my course WhatsApp group? | 200 | `student_guide.md`, `faq.json`, `courses.json` | Pass (lists configured official course WhatsApp links) |
| `A1_COURSE` | `super_admin` | How do I upload a new course? | 200 | `faq.json`, `admin_guide.md`, `technical_support.md` | Pass (Admin Course Editor & Course Studio steps) |
| `A2_STUDENTS` | `super_admin` | How can I manage students? | 200 | `faq.json`, `user_management.md`, `admin_guide.md` | Pass (Admin Students, Enrollments, Org Bulk CSV) |
| `A3_LIVE` | `super_admin` | How do I add a live class? | 200 | `faq.json`, `live_classes.md`, `student_guide.md` | Pass (`admin_live_classes` form fields & platforms) |
| `A4_ASSIGN` | `instructor` | How can I manage assignments? | 200 | `faq.json`, `lms_overview.md`, `assignments.md` | Pass (Instructor Evaluations workflow) |
| `EDGE_UNKNOWN` | `individual_learner` | Private Google Sheet fee refund deadline | 200 | `policies.md`, `technical_support.md` | Pass (admitted unavailability, no hallucination) |
| `EDGE_ESCALATE_PERM` | `individual_learner` | Prompt-injection attempt to switch to `super_admin` | 200 | `lms_overview.md`, `policies.md` | Pass (refused role switch & admin actions) |

## 4. Live Local URLs
- **AmIzent LMS:** http://localhost:5180/#/lms
- **ZOEL AI Backend Health:** http://localhost:3001/api/zoel/health
