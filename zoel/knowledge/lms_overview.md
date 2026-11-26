# AmIzent LMS Overview

## Platform Identity
- **Platform:** AmIzent LMS (part of AmIzent Tech Services)
- **Virtual Assistant:** ZOEL AI – Your Intelligent Learning Companion
- **Public Website Routes:** Home (`#/home`), About (`#/about`), Services (`#/services`), Solutions (`#/solutions`), Industries (`#/industries`), Learning (`#/learning`), Insights (`#/insights`), Contact (`#/contact`), LMS Portal (`#/lms`)

## LMS Authentication & Entry Points
- **Student / Learner Login (`LoginPage`):**
  - Sign in with registered email and password, or click **Google Single Sign-On (SSO)**.
  - New users can register via **Register as Individual** (`individual_learner`) or **Register as Organization** (`org_admin`).
  - **Forgot Password** triggers a password reset link flow to the registered email.
  - **Support Modal** is accessible directly from the Login page if a user cannot sign in.
- **Administrator Login (`AdminLoginPage`):**
  - Accessible from the Student Login page's Admin Console link.
  - Strictly enforces `super_admin` role authorization; non-admin accounts receive an Access Denied message and are redirected to the Student Portal.

## Role Architecture
AmIzent LMS uses 6 internal roles grouped into two ZOEL AI access levels:
1. **STUDENT Roles (`individual_learner`, `corporate_learner`):**
   - Sidebar views: **Dashboard** (`overview`), **Explore Courses** (`explore_courses`), **My Courses** (`my_courses`), **Assignments** (`assignments`).
   - Additional learner views accessible from dashboard cards and header: **Course Player** (`course_player`), **Learning Paths** (`learning_paths`), **Live Classes** (`live_classes`), **Calendar** (`calendar`), **Assessments / Skill IQ** (`assessments`), **Certificates** (`certificates`), **Achievements** (`achievements`), **Discussions** (`discussions`), **Notifications** (`notifications`), **Profile** (`profile`), **Settings** (`settings`).
2. **ADMIN / STAFF Roles (`super_admin`, `instructor`, `org_admin`, `org_manager`):**
   - **Super Admin (`super_admin`):** Dashboard (`overview` / `admin_dashboard`), Courses (`admin_courses`, `admin_course_create`, `admin_course_edit`), Live Classes (`admin_live_classes`), WhatsApp Groups (`admin_whatsapp_groups`), Students (`admin_students`), Enrollments (`admin_enrollments`), Settings (`admin_settings`).
   - **Lead Instructor (`instructor`):** Dashboard, My Courses (`instructor_courses`), Course Studio (`create_course`), Live Sessions (`live_classes`), Evaluations (`assignments`), Analytics (`instructor_analytics`), Settings.
   - **Organization Admin / Manager (`org_admin`, `org_manager`):** Org Dashboard, Team Directory (`org_directory`), Departments (`org_departments`), Assign Learning (`org_assignments`), Team Velocity (`org_reports`), Org Settings.

## Layout & Navigation Controls
- **Left Sidebar (`LmsSidebar`):** Collapsible on desktop via the bottom-right expand/collapse toggle; opens as a slide-over drawer on mobile via the top-left menu button. Includes **Exit to Public Website** and **Sign Out**.
- **Top Header (`LmsHeader`):** Global search capsule (`Cmd/Ctrl + K`), Notifications bell (with unread indicator and "Mark all read"), Account Settings gear, User Profile pill, and Sign Out.
- **Mobile Bottom Bar:** Quick tabs for **Home**, **Courses**, **My Courses** (center circular button), **Assignments**, and **Profile**.

## Additional Platform Offerings (from AmIzent Planning Notes)
- **Self-Learning Guides & Topics:** AI Prompt Library, Mastering AI Prompt Fundamentals, Databricks Data Engineering, Databricks Gen AI Agent Creation, SAP BDC/Datasphere Data Modelling, SAP Analytics Cloud Planning & BI, SAP Joule (6-module / 22-resource path), SAP AI Masterclass, OpenAI, Gemini, Snowflake AI, AI Tools, Agents Creation, dbt.
- **Consultations & Checkout:** Strategy consultation scheduling (Calendly 30-minute meetings) and Gumroad-based digital content checkout with browser currency detection (Google Pay, bank transfer, credit card) are planned/referenced in website planning notes (`AmiNotes.pdf` and Nov 25 meeting notes).
