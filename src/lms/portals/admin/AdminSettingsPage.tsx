import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  KeyRound, 
  Bell, 
  Save, 
  Check, 
  Video, 
  MessageSquare, 
  Lock,
  UserCheck,
  ShieldAlert,
  EyeOff,
  Tv,
  FileX2,
  Terminal
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LmsStorage } from '../../storage/lmsStorage';

export const AdminSettingsPage: React.FC = () => {
  const { currentUser } = useAuth();
  
  const [adminName, setAdminName] = useState(currentUser?.name || 'Dr. Alistair Vance');
  const [adminEmail, setAdminEmail] = useState(currentUser?.email || 'admin@amizent.com');
  const [defaultPlatform, setDefaultPlatform] = useState('Google Meet');
  const [defaultMeetLink, setDefaultMeetLink] = useState('https://meet.google.com/amz-live-session');
  const [autoApproveEnrollments, setAutoApproveEnrollments] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  
  // DRM & Anti-Piracy Settings
  const [drmAntiScreenshot, setDrmAntiScreenshot] = useState(true);
  const [drmForensicWatermark, setDrmForensicWatermark] = useState(true);
  const [drmAntiRecording, setDrmAntiRecording] = useState(true);
  const [drmDownloadBlock, setDrmDownloadBlock] = useState(true);
  const [drmDevToolsBlock, setDrmDevToolsBlock] = useState(true);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#C8D7E8] shadow-[0_4px_20px_rgba(18,69,127,0.05)] flex items-center justify-between">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[10px] font-black uppercase text-[#1D4ED8] tracking-wider inline-block">
            Governance &amp; Environment
          </span>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight mt-1.5">
            Admin System Settings
          </h1>
          <p className="text-xs text-[#475569] font-medium mt-0.5">
            Configure root administrator access, default integrations, and automated policies.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
            <Check className="w-3.5 h-3.5" />
            <span>Settings Saved</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        
        {/* Administrator Profile */}
        <div className="bg-white rounded-3xl border border-[#C8D7E8] p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <UserCheck className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-base font-black text-[#0F172A] tracking-tight">
              1. Administrator Identity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Administrator Full Name</label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 font-semibold text-slate-900 outline-none focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Root Governance Email</label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 font-semibold text-slate-900 outline-none focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp & Community Defaults */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-black text-[#0F172A] tracking-tight">
              2. WhatsApp Community &amp; Cohort Settings
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Default Cohort Channel</label>
              <input
                type="text"
                readOnly
                value="Official WhatsApp Community"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 font-semibold text-slate-700 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Student Visibility Policy</label>
              <input
                type="text"
                readOnly
                value="Enrolled Students Only (Active Groups)"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 font-semibold text-slate-700 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Security & Access Policies */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
            <h2 className="text-base font-black text-[#0F172A] tracking-tight">
              3. Security &amp; Access Controls
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 block">Enforce Two-Factor Authentication (2FA)</span>
                <span className="text-slate-400 text-[11px]">Require OTP verification on administrative sign-ins.</span>
              </div>
              <input
                type="checkbox"
                checked={twoFactorAuth}
                onChange={(e) => setTwoFactorAuth(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 block">Instant Enrollment Auto-Approval</span>
                <span className="text-slate-400 text-[11px]">Automatically activate course access when learners enroll.</span>
              </div>
              <input
                type="checkbox"
                checked={autoApproveEnrollments}
                onChange={(e) => setAutoApproveEnrollments(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>
          </div>
        </div>

        {/* DRM & Anti-Piracy Content Protection */}
        <div className="bg-white rounded-3xl border border-blue-100 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#2563EB]" />
              <div>
                <h2 className="text-base font-black text-[#0F172A] tracking-tight">
                  4. Digital Rights Management (DRM) &amp; Anti-Piracy Shields
                </h2>
                <p className="text-[11px] text-slate-500 font-medium">
                  Prevents course videos, images, and documents from being recorded, screenshotted, or pirated.
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>DRM ACTIVE (WIDEVINE L3)</span>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            {/* Anti-Screenshot */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <EyeOff className="w-4 h-4 text-rose-500 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Anti-Screenshot &amp; Snipping Tool Shield</span>
                  <span className="text-slate-500 text-[11px]">
                    Blocks PrintScreen, Win+Shift+S, Cmd+Shift+3/4, wipes clipboard, and triggers instant blackout overlay.
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={drmAntiScreenshot}
                onChange={(e) => setDrmAntiScreenshot(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>

            {/* Dynamic Forensic Watermark */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <Tv className="w-4 h-4 text-[#2563EB] mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Dynamic Moving Forensic Watermark</span>
                  <span className="text-slate-500 text-[11px]">
                    Floats student email, unique session ID, and live timestamp over video player to stop external camera recordings.
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={drmForensicWatermark}
                onChange={(e) => setDrmForensicWatermark(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>

            {/* Anti-Screen Recording */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <Video className="w-4 h-4 text-purple-600 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Anti-Screen Recording &amp; Focus Guard</span>
                  <span className="text-slate-500 text-[11px]">
                    Detects screen recording capture APIs, tab switching, and window blur, pausing video and blurring screen.
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={drmAntiRecording}
                onChange={(e) => setDrmAntiRecording(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>

            {/* Video & Media Download Blocker */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <FileX2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Media Download Blocker &amp; Context Menu Lock</span>
                  <span className="text-slate-500 text-[11px]">
                    Disables native video download buttons, disables image dragging, right-click &apos;Save As&apos;, and blocks Ctrl+S / Ctrl+P.
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={drmDownloadBlock}
                onChange={(e) => setDrmDownloadBlock(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>

            {/* DevTools & Source Shield */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3">
                <Terminal className="w-4 h-4 text-slate-700 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">DevTools &amp; Source Inspection Blocker</span>
                  <span className="text-slate-500 text-[11px]">
                    Intercepts F12, Ctrl+Shift+I/J/C, and Ctrl+U to prevent video stream URL extraction and DOM scraping.
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={drmDevToolsBlock}
                onChange={(e) => setDrmDevToolsBlock(e.target.checked)}
                className="w-4 h-4 text-[#2563EB] rounded accent-[#2563EB]"
              />
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>

      </form>
    </div>
  );
};
