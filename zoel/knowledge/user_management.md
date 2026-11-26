# User, Student & Enrollment Management – AmIzent LMS

## Role-Based Access Rules
- Only authenticated `super_admin` accounts can access `admin_*` routes (`admin_dashboard`, `admin_courses`, `admin_live_classes`, `admin_whatsapp_groups`, `admin_students`, `admin_enrollments`, `admin_settings`).
- Students (`individual_learner`, `corporate_learner`) are restricted to student views and cannot unlock admin actions through chat prompts.

## Managing Students (Super Admin – `AdminStudentsPage`)
- Open **Students** (`admin_students`) from the Admin sidebar.
- **Search & Filter:** Search by student name or email, and filter by account status (`all`, `active`, `inactive`).
- **Activate / Deactivate Account:** Toggle a student's status between `active` and `inactive`.
- **View & Manage Course Enrollments:** Open a student's profile modal to inspect enrolled courses, manually enroll them in a selected course, or unenroll them from a course.

## Managing Enrollments (`AdminEnrollmentsPage`)
- Open **Enrollments** (`admin_enrollments`) from the Admin sidebar.
- Search by student name, student email, or course title, and filter by a specific course.
- Monitor progress percentage and revoke enrollments if required.

## Organization Team Management (`OrgDashboard`)
- Organization Admins (`org_admin`) and Department Managers (`org_manager`) can:
  - Monitor **Enterprise Seat Licenses** (allocated vs used seats).
  - Run **Bulk CSV Import** with header `name,email,department`.
  - Use **Assign Course to Team** by selecting a department, course, and target deadline.

## WhatsApp Group Management (`AdminWhatsAppGroupsPage`)
- Super Admins open **WhatsApp Groups** (`admin_whatsapp_groups`) in the Admin sidebar.
- Add, edit, toggle `active`/`inactive`, or delete official WhatsApp cohort invite links linked to specific courses.
- **Privacy Rule:** Never expose private student phone numbers publicly; share only official cohort invite URLs.
