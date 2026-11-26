import React, { useState } from 'react';
import { Mail, Lock, ChevronRight, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LmsStorage } from '../storage/lmsStorage';

interface AdminLoginProps {
  onBackToLearnerLogin: () => void;
  onExitLms: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginProps> = ({
  onBackToLearnerLogin,
  onExitLms
}) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('admin@amizent.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setErrorMessage('Please enter an administrator email address');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const allUsers = LmsStorage.getUsers();
      const user = allUsers.find(u => u.email.toLowerCase() === trimmedEmail);

      if (!user) {
        setIsSubmitting(false);
        setErrorMessage('Administrator account not found in system registry.');
        return;
      }

      if (user.role !== 'super_admin') {
        setIsSubmitting(false);
        setErrorMessage('Access Denied: This account is not authorized for Admin Console access. Please use the Student Portal.');
        return;
      }

      const success = login(user.email, 'super_admin');
      setIsSubmitting(false);

      if (!success) {
        setErrorMessage('Authentication handshake failed. Please try again.');
      }
    }, 400);
  };

  return (
    <div className="min-h-screen w-full relative bg-[#F4F7FC] text-[#0F172A] flex flex-col justify-between overflow-hidden select-none font-sans">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[15%] -left-[10%] w-[650px] h-[650px] rounded-full bg-blue-100/60 blur-[140px]" />
        <div className="absolute top-[40%] -right-[15%] w-[600px] h-[600px] rounded-full bg-indigo-100/50 blur-[150px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[550px] h-[550px] rounded-full bg-sky-100/60 blur-[130px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-7 pb-2 flex items-center justify-between">
        <button 
          onClick={onExitLms}
          title="Return to Public Website"
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <img
            src="/amizent-logo.png"
            alt="AmIzent Tech Services"
            className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
          <span className="px-2.5 py-0.5 rounded-full bg-[#1E293B] text-white text-[10px] font-black tracking-wider uppercase flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#38BDF8]" />
            Admin Panel
          </span>
        </button>

        <button
          onClick={onBackToLearnerLogin}
          className="px-4 py-2 rounded-full border border-slate-200 bg-white/80 hover:bg-white text-xs font-bold text-slate-700 hover:text-[#2563EB] flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Student Portal</span>
        </button>
      </header>

      {/* Main Authentication Card */}
      <main className="relative z-10 w-full max-w-xl mx-auto px-6 flex-1 flex items-center justify-center py-6">
        <div className="w-full rounded-[36px] bg-white/95 backdrop-blur-2xl border border-white/90 p-8 sm:p-11 shadow-[0_25px_70px_rgba(15,23,42,0.08),0_6px_20px_rgba(0,0,0,0.03)] transition-all">
          
          {/* Card Badge & Title */}
          <div className="mb-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EBF4FF] text-[#2563EB] mb-3 shadow-inner">
              <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
            </div>
            <h1 className="text-2xl sm:text-[28px] font-black text-[#0F172A] tracking-tight">
              Admin Control Center
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Authorized personnel only. Role-based access governance.
            </p>
          </div>

          {/* Quick Demo Credential Pill */}
          <div className="mb-5 p-3 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-between text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-slate-600">Authorized: <strong className="text-[#1D4ED8]">admin@amizent.com</strong></span>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@amizent.com');
                setPassword('admin2026');
              }}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#93C5FD] text-[#2563EB] font-bold text-[11px] hover:bg-[#DBEAFE] transition-colors cursor-pointer"
            >
              Autofill
            </button>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Admin Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Admin Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Admin Email</label>
              <div className="relative flex items-center rounded-2xl border border-slate-200/90 bg-white focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/15 transition-all px-4 py-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@amizent.com"
                  className="w-full bg-transparent border-none text-xs sm:text-sm font-medium text-[#0F172A] placeholder:text-slate-400 outline-none ml-3"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 block">Password</label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-[11px] font-bold text-[#2563EB] hover:text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative flex items-center rounded-2xl border border-slate-200/90 bg-white focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/15 transition-all px-4 py-3">
                <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  className="w-full bg-transparent border-none text-xs sm:text-sm font-medium text-[#0F172A] placeholder:text-slate-400 outline-none ml-3"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2563EB] focus:ring-[#2563EB] accent-[#2563EB] cursor-pointer"
                />
                <span className="text-xs font-medium text-slate-600">Keep session active for 24h</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#1E293B] to-[#0F172A] hover:from-black hover:to-[#1E293B] text-white font-bold text-sm sm:text-[15px] shadow-[0_8px_20px_rgba(15,23,42,0.25)] transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99] disabled:opacity-50 mt-2"
            >
              <span>{isSubmitting ? 'Authenticating...' : 'Sign In as Administrator'}</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Switch to Student Portal */}
          <div className="mt-7 text-center text-xs text-slate-500 font-medium">
            <span>Are you a learner or instructor? </span>
            <button
              type="button"
              onClick={onBackToLearnerLogin}
              className="font-bold text-[#2563EB] hover:text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Sign In to Learner Portal
            </button>
          </div>

        </div>
      </main>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-sm w-full space-y-4 shadow-2xl border border-slate-100">
            <h3 className="text-base font-black text-[#0B1B2B]">Admin Password Recovery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              To reset your administrative master key, an OTP token will be dispatched to the verified root infrastructure email associated with <strong className="text-[#2563EB]">admin@amizent.com</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                alert('Admin verification token dispatched to root security contact.');
                setShowForgotModal(false);
              }}
              className="w-full py-2.5 rounded-full bg-[#1E293B] hover:bg-black text-white text-xs font-bold cursor-pointer"
            >
              Send Security Token
            </button>
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 py-3 text-center text-[11px] text-slate-400">
        © 2026 AmIzent Tech Services. Enterprise Administrator Portal.
      </footer>
    </div>
  );
};
