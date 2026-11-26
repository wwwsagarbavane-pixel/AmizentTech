# ZOEL AI – AmIzent LMS Assistant (MVP v1.0)

## Architecture Overview
- **Frontend (`src/lms/`)**: React + TypeScript floating chat widget (`ZoelChatWidget.tsx`) matching the `#12457F` / `#FFFFFF` / `#F4F7FB` / `#172B4D` design system, visible only inside authenticated LMS sessions.
- **Backend (`server/`)**: Node.js + Express proxy (`server/src/index.js`) keeping the Google Gemini API key off the browser, enforcing role-based knowledge separation, sliding-window rate limiting, and strict ₹0 free-tier quota handling.

## Quick Start (Local Development)

1. **Install backend dependencies** (first time only):
   ```powershell
   npm.cmd --prefix server install
   ```

2. **Configure environment variables** in `server/.env` (copy from `server/.env.example`):
   ```env
   PORT=3001
   GEMINI_API_KEY=your_google_gemini_free_tier_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
   RATE_LIMIT_PER_MINUTE=15
   RATE_LIMIT_PER_DAY=100
   ```

3. **Start the backend server**:
   ```powershell
   npm.cmd run start:server
   ```
   Health check: `http://localhost:3001/api/zoel/health`

4. **Start the Vite frontend** (in a second terminal):
   ```powershell
   npm.cmd run dev
   ```
   Vite proxies `/api/*` requests to `http://localhost:3001`.

## Security & ₹0 Budget Controls
- **No Frontend Key Exposure**: `GEMINI_API_KEY` lives strictly in `server/.env` (gitignored).
- **Role Separation**: Student roles (`individual_learner`, `corporate_learner`) receive only student knowledge; staff roles (`instructor`, `org_admin`, `org_manager`, `super_admin`) receive administrative & course studio guidance.
- **Strict Free-Tier Stop**: When Gemini returns `429` / `RESOURCE_EXHAUSTED`, requests pause automatically with no paid fallback model, and users are guided to `Settings -> Help & Support`.
- **Rate Limiting**: Default `15` requests/minute and `100` requests/day per session.

## Verification Checklist
- **Student Test**: Sign in as a Learner, open ZOEL AI, test suggested prompts (assignment submission, live class joining, WhatsApp group guidance, Hinglish query). Verify admin-only procedures are refused/not leaked.
- **Admin Test**: Switch role to `Lead Instructor` or `Super Admin`, open ZOEL AI, verify Course Studio, Live Sessions, Bulk CSV Import, and WhatsApp group management guidance.
- **Security Test**: Verify `dist/` bundle and `src/` contain zero API key strings, and confirm rate limiting returns HTTP `429` after exceeding `RATE_LIMIT_PER_MINUTE`.
- **Production Deployment**: Deploy `dist/` to static hosting (or serve behind reverse proxy) and run `server/` as a Node.js service with `ALLOWED_ORIGINS` set to your production LMS domain.
