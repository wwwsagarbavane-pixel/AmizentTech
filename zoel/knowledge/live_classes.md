# Live Classes & Schedule Management – AmIzent LMS

## Student Live Class Workflow (`LiveClassesPage`)
- **Where to find it:** Open **Live Classes** from your learner dashboard or Calendar events (`CalendarPage`).
- **Session Cards:** Each card displays session status (`Scheduled Class` / `Live Now`), duration in minutes, course title, session title, instructor avatar/name, and registered count.
- **Joining a Live Class:**
  1. Click **Join Classroom** on the live class card.
  2. The interactive classroom modal opens with the live stage on the left and **Cohort Live Q&A** chat on the right.
  3. Toggle your **Microphone** and **Camera** using the bottom control buttons.
  4. Submit technical questions in the **Cohort Live Q&A** input box.
  5. Click **Leave Session** when done.

## Active Live Class Sessions in LMS Data
1. **Live Lab: Agentic Memory & Vector Indexing at Scale** — Course: *Autonomous Enterprise AI & Multi-Agent Systems*, Instructor: Dr. Elena Rostova, Duration: 90 minutes (`https://meet.amizent.com/live-agent-lab`).
2. **Executive Workshop: SAP Clean-Core Migration Roadmaps** — Course: *SAP S/4HANA Clean-Core Modernization & BTP*, Instructor: Rajesh K. Mehta, Duration: 60 minutes (`https://meet.amizent.com/sap-clean-core`).

## Admin & Instructor Live Class Configuration (`AdminLiveClassesPage`)
- Super Admins open **Live Classes** (`admin_live_classes`) from the Admin sidebar, or click **Schedule Live Class** from the Admin Dashboard.
- **Fields when adding or editing a live class:**
  - Course (`courseId`)
  - Session Title & Description
  - Instructor Name
  - Platform (`Google Meet`, `Zoom`, `Microsoft Teams`, or `Other`)
  - Meeting Link URL (e.g. `https://meet.google.com/...`)
  - Scheduled Date, Start Time, End Time
  - Pre-session Student Instructions (e.g., mic/camera testing)
- Default platform and fallback meeting URL can be configured under **Settings** (`admin_settings`).
