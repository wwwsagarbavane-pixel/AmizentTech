# Administrator & Instructor Guide – AmIzent LMS

## 1. Admin Portal Access
- Administrators sign in via the **Admin Panel** link on the Login screen (`AdminLoginPage`).
- Only users with the `super_admin` role (e.g. `admin@amizent.com`) are permitted into the Master Governance Console (`admin_*` routes). Non-admin accounts are automatically blocked and redirected to the Student Portal.
- Lead Instructors (`instructor`) and Organization Admins/Managers (`org_admin`, `org_manager`) have dedicated portals via their respective dashboards.

## 2. Admin Sidebar Navigation (`super_admin`)
- **Dashboard** (`overview` / `admin_dashboard`): Shows 6 KPI summary cards (Total Courses, Published, Draft, Active Students, Enrollments, Upcoming Live Classes), recent courses, upcoming live classes, and recent admin activity feed. Quick buttons: **+ Add New Course** and **Schedule Live Class**.
- **Courses** (`admin_courses`): Search by title/instructor, filter by category or status (`published` / `draft`), toggle publish status, preview course in player, edit (`admin_course_edit`), delete, or click **+ Add New Course** (`admin_course_create`).
- **Live Classes** (`admin_live_classes`): Create, edit, or delete live sessions with Course selection, Title, Description, Instructor, Platform (`Google Meet`, `Zoom`, `Microsoft Teams`, `Other`), Meeting Link, Date, Start/End Time, and Student Instructions.
- **WhatsApp Groups** (`admin_whatsapp_groups`): Create, edit, toggle `active`/`inactive`, or delete official cohort WhatsApp group links tied to each course.
- **Students** (`admin_students`): Search students by name/email, filter by account status (`active` / `inactive`), toggle account status, inspect student profile/enrollments, and manually enroll or unenroll a student in any course.
- **Enrollments** (`admin_enrollments`): View all student course enrollments, completion percentages, filter by course, search by student/course, and revoke enrollments if needed.
- **Settings** (`admin_settings`): Update Root Administrator Name & Email, Default Video Platform (`Google Meet`, `Zoom`, `Microsoft Teams`), Fallback Meeting URL, Auto-Approve Enrollments toggle, and 2FA toggle.

## 3. Uploading & Creating a New Course
### Method A — Super Admin Course Editor (`AdminCourseEditorPage`)
1. Open **Courses** in the Admin sidebar (or click **+ Add New Course** on the Admin Dashboard).
2. Enter **Title**, **Short Description**, **Full Description**, **Thumbnail**, **Category**, **Instructor Name & Title**, **Level** (`Beginner`, `Intermediate`, `Advanced`, `Enterprise`), **Duration Hours**, **Eligibility**, **Price (USD)**, **Badge**, and **Status** (`published` or `draft`).
3. Build **Modules** and add **Chapters/Lessons** (`video`, `reading`, `quiz`, `lab`) with video URLs, summaries, and downloadable resources (PDF, repo, sandbox, sheet).
4. Click Save/Publish to add or update the course in the catalog.

### Method B — Lead Instructor Course Studio (`CourseCreateWizard`)
1. From the Instructor Dashboard, click **Create New Course** (or **Course Studio** in the sidebar).
2. Configure Title, Category, Format (`self_paced`, `live`, `blended`), Level, Pricing/Free toggle, Thumbnail, and Modules/Lessons.
3. Click **Publish** to publish to the catalog.

## 4. Organization Admin & Manager Workflows (`org_admin`, `org_manager`)
- **Enterprise Seat Licenses:** Monitor allocated vs used seats (e.g., 342 / 500 used) and Workforce Skill IQ averages.
- **Bulk CSV Import:** Click **Bulk CSV Import** on `OrgDashboard` and provide CSV rows formatted as `name,email,department`.
- **Assign Course to Team:** Click **Assign Course to Team**, select Department, Course, and Deadline, and confirm.

## 5. Managing Assignments & Evaluations
- Instructors access **Evaluations** (`assignments`) from the sidebar to review pending, submitted, and graded learner deliverables, inspect submission details, and provide scores/feedback.
- Note from planning meetings: Administrators can also prepare self-learning documents (PDF/Word) so learners can download curriculum materials prior to live sessions.
