# Technical Support & Troubleshooting – AmIzent LMS

## 1. Login & Password Issues
- **Forgot Password:** Click **Forgot Password** on the Login screen (`LoginPage`) to trigger a password reset email.
- **Google Single Sign-On (SSO):** Click the Google Sign-In option on `LoginPage` to sign in directly.
- **Admin Access Denied:** If you see *"This account is not authorized for Admin Console access"*, sign in through the Student Portal or contact a Super Admin if your role needs elevation.
- **Security Rule:** Never share your password, OTP, or private tokens in chat.

## 2. Video, Course Player & Upload Issues
- **Assignment Upload Fails:** Ensure the file format is `PDF`, `ZIP`, `TF`, or `MD` and file size is **25MB or smaller**.
- **Video / Page Not Loading:** Refresh the browser (`Ctrl+Shift+R`), check internet connectivity, clear cached site data, or switch to a modern browser (Chrome, Edge, Firefox).
- **Live Class Audio/Video:** Test microphone and camera permissions in your browser before clicking **Join Classroom**.

## 3. ZOEL AI Service & Free-Tier Quota Handling
- **Strict ₹0 Policy:** ZOEL AI runs exclusively on the Google Gemini API Free Tier.
- **Quota Exhausted (`429` / `QUOTA_EXHAUSTED`):** If the free daily/minute quota is exhausted, ZOEL AI automatically stops sending requests (with no paid fallback) until quota resets.
- **High Demand (`503`):** During temporary demand spikes, wait a few seconds and retry.
- **Offline:** If the backend is unreachable, use the in-app Support Ticket form.

## 4. Escalating to Human Support
- **In-App Support Ticket:** Go to **Settings -> Help & Support**, enter Subject, Category (e.g., Hands-on Labs, Certifications, Account Access), and Description, then submit to generate a Ticket ID (`TICK-XXXX`).
- **Support Emails:**
  - LMS Support: `support@amizenttech.com`
  - General / Social Contact (from `AmiNotes.pdf`): `helloamizent@gmail.com`
  - Planned Outlook transition email (from Nov 25 meeting notes): `support@amazonentai.com`
- **Official Channels (from `AmiNotes.pdf`):** YouTube (`@AmizentTech`), X (`@AmIzentTech`), LinkedIn (`amizent-hallo-10327b450`), Instagram (`@helloamizent`), Substack (`@zoel846105`).
