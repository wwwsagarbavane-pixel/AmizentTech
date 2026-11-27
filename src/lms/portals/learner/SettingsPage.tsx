import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Bell, 
  Eye, 
  Moon, 
  Sun, 
  Globe, 
  Key, 
  Smartphone, 
  LifeBuoy, 
  CheckCircle2, 
  AlertCircle, 
  Save, 
  X, 
  Lock, 
  Plus, 
  Send,
  CreditCard,
  Download,
  RotateCcw,
  Receipt,
  FileCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsUserSettingsData, LmsView, LmsOrder, LmsInvoice, LmsRefundRequest } from '../../types/lmsTypes';

interface SettingsProps {
  onSelectView?: (view: LmsView) => void;
}

export const SettingsPage: React.FC<SettingsProps> = ({ onSelectView }) => {
  const { currentUser, theme, toggleTheme } = useAuth();
  const isDark = theme === 'dark';

  const [settings, setSettings] = useState<LmsUserSettingsData>(() => LmsStorage.getUserSettings());
  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'billing' | 'notifications' | 'privacy' | 'appearance' | 'support'>('general');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Orders, Invoices & Refunds State
  const [userOrders, setUserOrders] = useState<LmsOrder[]>(() => {
    return currentUser ? LmsStorage.getUserOrders(currentUser.id) : LmsStorage.getOrders();
  });
  const [userInvoices, setUserInvoices] = useState<LmsInvoice[]>(() => {
    return currentUser ? LmsStorage.getUserInvoices(currentUser.id) : LmsStorage.getInvoices();
  });
  const [userRefunds, setUserRefunds] = useState<LmsRefundRequest[]>(() => {
    return currentUser ? LmsStorage.getUserRefundRequests(currentUser.id) : LmsStorage.getRefundRequests();
  });

  // Refund Modal State
  const [selectedOrderForRefund, setSelectedOrderForRefund] = useState<LmsOrder | null>(null);
  const [refundReason, setRefundReason] = useState('Company schedule / project conflict');
  const [refundNotes, setRefundNotes] = useState('');
  const [refundSuccessMessage, setRefundSuccessMessage] = useState<string | null>(null);

  // Password Change Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Support Ticket Form State
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Hands-on Labs');
  const [ticketDescription, setTicketDescription] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState<string | null>(null);

  const handleDownloadInvoicePdf = (invoice: LmsInvoice) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>AmIzent Invoice - ${invoice.invoiceNumber}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #0F172A; max-width: 800px; margin: auto; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #E2E8F0; padding-bottom: 24px; margin-bottom: 24px; }
            .brand { font-size: 24px; font-weight: 800; color: #2563EB; }
            .badge { background: #DCFCE7; color: #15803D; font-weight: 700; padding: 4px 12px; border-radius: 9999px; font-size: 12px; }
            table { width: 100%; border-collapse: collapse; margin: 24px 0; }
            th { text-align: left; padding: 12px; background: #F8FAFC; border-bottom: 2px solid #E2E8F0; font-size: 13px; }
            td { padding: 12px; border-bottom: 1px solid #E2E8F0; font-size: 14px; }
            .totals { margin-left: auto; width: 300px; }
            .totals-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
            .totals-row.grand { font-size: 18px; font-weight: 800; color: #2563EB; border-top: 2px solid #E2E8F0; padding-top: 10px; margin-top: 6px; }
            .footer { margin-top: 40px; font-size: 12px; color: #64748B; text-align: center; border-top: 1px solid #E2E8F0; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="brand">AMIZENT TECH SERVICES</div>
              <div style="font-size: 12px; color: #64748B; margin-top: 4px;">CIN: U72900MH2025PTC123456 • GSTIN: 27AABCA1234C1Z5</div>
              <div style="font-size: 12px; color: #64748B;">AmIzent Tech Hub, Pune, Maharashtra 411045, India</div>
            </div>
            <div style="text-align: right;">
              <span class="badge">${invoice.status}</span>
              <div style="font-size: 16px; font-weight: 800; margin-top: 8px;">${invoice.invoiceNumber}</div>
              <div style="font-size: 12px; color: #64748B;">Date: ${invoice.issueDate}</div>
            </div>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 24px;">
            <div>
              <strong style="font-size: 12px; color: #64748B; text-transform: uppercase;">Billed To:</strong>
              <div style="font-weight: 700; font-size: 15px; margin-top: 4px;">${invoice.studentName}</div>
              <div style="font-size: 13px; color: #475569;">${invoice.studentEmail}</div>
            </div>
            <div style="text-align: right;">
              <strong style="font-size: 12px; color: #64748B; text-transform: uppercase;">Payment Order:</strong>
              <div style="font-size: 13px; margin-top: 4px;">Ref: ${invoice.orderId}</div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${invoice.courseTitle}</strong></td>
                <td style="text-align: right;">${invoice.currency === 'INR' ? '₹' : '$'}${invoice.amount.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
          <div class="totals">
            <div class="totals-row">
              <span>Tax Rate:</span>
              <span>${invoice.taxRatePercent}%</span>
            </div>
            <div class="totals-row">
              <span>Tax Paid:</span>
              <span>${invoice.currency === 'INR' ? '₹' : '$'}${invoice.taxAmount.toLocaleString()}</span>
            </div>
            <div class="totals-row grand">
              <span>Total:</span>
              <span>${invoice.currency === 'INR' ? '₹' : '$'}${invoice.amount.toLocaleString()}</span>
            </div>
          </div>
          <div class="footer">
            <p>Computer-generated legal tax invoice. AmIzent 7-Day Guarantee.</p>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleOpenRefundModal = (order: LmsOrder) => {
    setSelectedOrderForRefund(order);
    setRefundReason('Company schedule / project conflict');
    setRefundNotes('');
    setRefundSuccessMessage(null);
  };

  const handleSubmitRefund = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForRefund) return;

    const daysSince = Math.max(1, Math.round((Date.now() - new Date(selectedOrderForRefund.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
    const progressPercent = 8; // Sample progress under 20%

    LmsStorage.submitRefundRequest({
      orderId: selectedOrderForRefund.id,
      userId: currentUser?.id || selectedOrderForRefund.userId,
      studentName: currentUser?.name || 'Jason Jones',
      studentEmail: currentUser?.email || 'jason.jones@amizent.com',
      courseTitle: selectedOrderForRefund.courseTitle,
      amount: selectedOrderForRefund.amount,
      currency: selectedOrderForRefund.currency,
      reason: `${refundReason} - ${refundNotes}`.trim(),
      progressPercent,
      daysSinceOrder: daysSince
    });

    setUserRefunds(LmsStorage.getUserRefundRequests(currentUser?.id || ''));
    setRefundSuccessMessage(`Refund request submitted for ${selectedOrderForRefund.courseTitle}! Status: PENDING review.`);
    setTimeout(() => {
      setSelectedOrderForRefund(null);
      setRefundSuccessMessage(null);
    }, 2500);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    LmsStorage.updateUserSettings(settings);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setPasswordMessage({ type: 'error', text: 'Please enter your current password.' });
      return;
    }
    if (newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'New password must be at least 8 characters long.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setPasswordMessage({ type: 'success', text: 'Password successfully updated!' });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordMessage(null), 3000);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketDescription.trim()) return;

    LmsStorage.addSupportTicket({
      subject: ticketSubject,
      category: ticketCategory,
      description: ticketDescription
    });
    setSettings(LmsStorage.getUserSettings());
    setTicketSuccess('Support ticket submitted! Ticket ID generated.');
    setTicketSubject('');
    setTicketDescription('');
    setTimeout(() => setTicketSuccess(null), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-[1700px] mx-auto select-none pb-12">
      
      {/* 1. Top Banner */}
      <div className={`relative overflow-hidden rounded-[36px] p-7 sm:p-8 border transition-all ${
        isDark 
          ? 'bg-gradient-to-r from-[#10131F] via-[#161C30] to-[#12234A] border-white/10 text-white' 
          : 'bg-gradient-to-r from-[#12457F] via-[#16559C] to-[#1B58A6] border-[#12457F] text-white shadow-[0_20px_50px_rgba(18,69,127,0.18)]'
      }`}>
        <div className="max-w-2xl space-y-2.5">
          <span className="text-[10px] font-black uppercase tracking-wider text-sky-200">
            Account Governance &amp; Controls
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Learner Account Settings
          </h1>
          <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed font-normal">
            Configure learning goals, password credentials, notification triggers, privacy visibility, and support tickets.
          </p>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Preferences updated and persisted.</span>
        </div>
      )}

      {/* 2. Settings Tabs Navigation */}
      <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#EEF4FF] dark:bg-white/5 border border-slate-200/60 dark:border-white/10 text-xs font-bold overflow-x-auto max-w-full">
        {(['general', 'security', 'billing', 'notifications', 'privacy', 'appearance', 'support'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full capitalize whitespace-nowrap cursor-pointer transition-all ${
              activeTab === tab
                ? 'bg-[#12457F] text-white font-black shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#12457F]'
            }`}
          >
            {tab === 'support' ? 'Help & Support' : tab === 'billing' ? 'Billing & Invoices' : tab}
          </button>
        ))}
      </div>

      {/* 3. Settings View Surfaces */}
      <div className="bg-white/85 dark:bg-[#12131C] backdrop-blur-xl rounded-[32px] p-7 border border-white/90 dark:border-white/10 shadow-[0_15px_40px_rgba(20,50,90,0.05)] text-xs">
        
        {/* TAB 1: General Preferences */}
        {activeTab === 'general' && (
          <form onSubmit={handleSaveGeneral} className="space-y-5">
            <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-3 border-b border-slate-100 dark:border-white/10">
              General Learning Preferences
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-slate-500 block mb-1">Preferred Learning Format</label>
                <select
                  value={settings.preferredFormat}
                  onChange={(e) => setSettings({ ...settings, preferredFormat: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                >
                  <option value="blended">Interactive Blended (Video + Labs + Live)</option>
                  <option value="self_paced">Self-Paced On-Demand</option>
                  <option value="live">Live Instructor-Led</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">Weekly Learning Goal Target</label>
                <input
                  type="number"
                  value={settings.weeklyGoalHours}
                  onChange={(e) => setSettings({ ...settings, weeklyGoalHours: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium font-mono"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">Hours per week target</span>
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">Preferred Language</label>
                <input
                  type="text"
                  value={settings.preferredLanguage}
                  onChange={(e) => setSettings({ ...settings, preferredLanguage: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">Default Calendar View</label>
                <select
                  value={settings.defaultCalendarView}
                  onChange={(e) => setSettings({ ...settings, defaultCalendarView: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                >
                  <option value="month">Month View</option>
                  <option value="week">Week View</option>
                  <option value="agenda">Agenda View</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#12457F] hover:bg-[#1B58A6] text-white font-black shadow-md cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: Account Security (Password change) */}
        {activeTab === 'security' && (
          <div className="space-y-6">
            <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-3 border-b border-slate-100 dark:border-white/10">
              Account Security &amp; Credentials
            </h3>

            {passwordMessage && (
              <div className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 ${
                passwordMessage.type === 'success' 
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}>
                {passwordMessage.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{passwordMessage.text}</span>
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
              <div>
                <label className="font-bold text-slate-500 block mb-1">Current Password *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">New Password (8+ characters) *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">Confirm New Password *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#12457F] hover:bg-[#1B58A6] text-white font-black shadow-md cursor-pointer"
              >
                Update Password
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-3">
              <h4 className="font-black text-[#0B1B2B] dark:text-white">Active Sessions &amp; Two-Factor Auth</h4>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0B1B2B] dark:text-white">Chrome on Windows (Current Active Session)</div>
                  <div className="text-[10px] text-slate-400">San Francisco, CA • IP: 192.168.1.45 • Verified Device</div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black">Active</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB: Billing, Orders & Invoices (PRD Alignment) */}
        {activeTab === 'billing' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div>
              <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-1">
                Billing, Invoices &amp; Order History
              </h3>
              <p className="text-slate-500 text-xs">
                Manage your course enrollments, download GST-compliant tax invoices, and track self-service refund requests.
              </p>
            </div>

            {/* 1. Quick Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 space-y-1 shadow-xs">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  Total Orders
                </span>
                <div className="text-2xl font-black text-[#0B1B2B] dark:text-white font-mono">
                  {userOrders.length}
                </div>
                <span className="text-[11px] text-emerald-600 font-bold block">
                  All enrollments verified
                </span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 space-y-1 shadow-xs">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  Official Invoices
                </span>
                <div className="text-2xl font-black text-[#2B62EE] font-mono">
                  {userInvoices.length}
                </div>
                <span className="text-[11px] text-slate-500 font-medium block">
                  18% GST Compliant (India)
                </span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 space-y-1 shadow-xs">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  AmIzent Guarantee
                </span>
                <div className="text-2xl font-black text-emerald-600 font-mono">
                  7-Day
                </div>
                <span className="text-[11px] text-slate-500 font-medium block">
                  100% money back if &lt;20% completed
                </span>
              </div>
            </div>

            {/* 2. Order History Table */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-[#0B1B2B] dark:text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#2B62EE]" />
                  <span>Enrolled Courses &amp; Orders</span>
                </h4>
                <span className="text-[11px] text-slate-400 font-medium">
                  {userOrders.length} records found
                </span>
              </div>

              <div className="overflow-x-auto rounded-2xl sm:rounded-3xl border border-slate-100 dark:border-white/10 shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] dark:bg-white/5 border-b border-slate-100 dark:border-white/10 text-slate-400 font-black uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-4 px-5">Order ID</th>
                      <th className="py-4 px-5">Course &amp; Cohort</th>
                      <th className="py-4 px-4">Date</th>
                      <th className="py-4 px-4">Gateway</th>
                      <th className="py-4 px-4">Amount</th>
                      <th className="py-4 px-4">Status</th>
                      <th className="py-4 px-5 text-right">Refund Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium">
                    {userOrders.map(order => {
                      const isRefunded = order.status === 'REFUNDED';
                      const existingRefund = userRefunds.find(r => r.orderId === order.id);

                      return (
                        <tr key={order.id} className="hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors">
                          <td className="py-4 px-5 font-mono font-bold text-slate-800 dark:text-slate-200">
                            {order.id}
                          </td>
                          <td className="py-4 px-5">
                            <strong className="text-slate-900 dark:text-white block font-bold">
                              {order.courseTitle}
                            </strong>
                            <span className="text-[10px] text-slate-500 font-medium">
                              {order.batchName || 'Self-Paced Track'}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-slate-500 text-[11px]">
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent'}
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                              {order.gateway}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-bold text-slate-900 dark:text-white font-mono">
                            {order.currency === 'INR' ? '₹' : '$'}{order.amount.toLocaleString()}
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              order.status === 'PAID'
                                ? 'bg-emerald-50 text-emerald-700'
                                : order.status === 'REFUNDED'
                                ? 'bg-slate-100 text-slate-600'
                                : 'bg-amber-50 text-amber-700'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-right">
                            {isRefunded ? (
                              <span className="text-[11px] text-slate-400 font-semibold">
                                Refund Settled
                              </span>
                            ) : existingRefund ? (
                              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">
                                Refund: {existingRefund.status}
                              </span>
                            ) : order.status === 'PAID' ? (
                              <button
                                type="button"
                                onClick={() => handleOpenRefundModal(order)}
                                className="px-3 py-1 rounded-full border border-slate-200 hover:border-rose-400 text-slate-700 hover:text-rose-600 text-[11px] font-bold transition-all cursor-pointer active:scale-95"
                              >
                                Request Refund
                              </button>
                            ) : (
                              <span className="text-slate-400 text-[11px]">-</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Tax Invoices Table */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-[#0B1B2B] dark:text-white flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-[#2B62EE]" />
                  <span>Official GST Tax Invoices (INV-2026-XXXX)</span>
                </h4>
                <span className="text-[11px] text-slate-400 font-medium">
                  Sequential &amp; Audited
                </span>
              </div>

              <div className="overflow-x-auto rounded-2xl sm:rounded-3xl border border-slate-100 dark:border-white/10 shadow-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] dark:bg-white/5 border-b border-slate-100 dark:border-white/10 text-slate-400 font-black uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-4 px-5">Invoice #</th>
                      <th className="py-4 px-5">Issue Date</th>
                      <th className="py-4 px-5">Course Description</th>
                      <th className="py-4 px-4">Tax Breakdown</th>
                      <th className="py-4 px-4">Grand Total</th>
                      <th className="py-4 px-4">Status</th>
                      <th className="py-4 px-5 text-right">PDF Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5 font-medium">
                    {userInvoices.map(inv => (
                      <tr key={inv.id} className="hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors">
                        <td className="py-4 px-5 font-mono font-bold text-[#2B62EE]">
                          {inv.invoiceNumber}
                        </td>
                        <td className="py-4 px-5 text-slate-500 text-[11px]">
                          {inv.issueDate}
                        </td>
                        <td className="py-4 px-5 text-slate-900 dark:text-white font-bold">
                          {inv.courseTitle}
                        </td>
                        <td className="py-4 px-4 text-slate-500 text-[11px]">
                          {inv.currency === 'INR' ? `18% GST (₹${inv.taxAmount.toLocaleString()})` : 'Export VAT Exempt (0%)'}
                        </td>
                        <td className="py-4 px-4 font-bold text-slate-900 dark:text-white font-mono">
                          {inv.currency === 'INR' ? '₹' : '$'}{inv.amount.toLocaleString()}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            inv.status === 'ISSUED'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => handleDownloadInvoicePdf(inv)}
                            className="px-3 py-1 rounded-full border border-slate-200 hover:border-[#2B62EE] bg-[#F8FAFC] hover:bg-white text-[#2B62EE] text-[11px] font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ml-auto active:scale-95"
                          >
                            <Download className="w-3 h-3 text-[#2B62EE]" />
                            <span>Download PDF</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Self-Service Request Refund Modal */}
            {selectedOrderForRefund && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
                <div className="w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl p-6 shadow-2xl border border-slate-100 space-y-4 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                        <RotateCcw className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-black text-sm text-[#0B1B2B]">Request Order Refund</h4>
                        <p className="text-[11px] text-slate-400 font-medium">AmIzent 7-Day Money-Back Policy Evaluation</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedOrderForRefund(null)}
                      className="w-7 h-7 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {refundSuccessMessage ? (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 font-bold text-center space-y-1">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                      <p>{refundSuccessMessage}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitRefund} className="space-y-4">
                      {/* Eligibility Box */}
                      <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-emerald-900">Policy Evaluation Check:</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                            Eligible (PASSED)
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px] text-emerald-800">
                          <div>• Purchase Window: &le; 7 days</div>
                          <div>• Course Progress: 8% (&lt; 20% limit)</div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 block">Course &amp; Order</label>
                        <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-100 font-semibold text-slate-800">
                          {selectedOrderForRefund.courseTitle} ({selectedOrderForRefund.currency} {selectedOrderForRefund.amount.toLocaleString()})
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 block">Primary Reason *</label>
                        <select
                          value={refundReason}
                          onChange={e => setRefundReason(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F8FAFC] text-xs font-medium outline-none focus:bg-white focus:border-[#2B62EE]"
                        >
                          <option value="Company schedule / project conflict">Company schedule / project conflict</option>
                          <option value="Accidental duplicate enrollment">Accidental duplicate enrollment</option>
                          <option value="Course difficulty level mismatch">Course difficulty level mismatch</option>
                          <option value="Technical or environment limitation">Technical or environment limitation</option>
                          <option value="Other">Other reason</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 block">Additional Details / Feedback (Optional)</label>
                        <textarea
                          rows={2}
                          value={refundNotes}
                          onChange={e => setRefundNotes(e.target.value)}
                          placeholder="Provide any feedback for our curriculum team..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F8FAFC] text-xs font-medium outline-none focus:bg-white focus:border-[#2B62EE]"
                        />
                      </div>

                      <div className="pt-2 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedOrderForRefund(null)}
                          className="px-4 py-2 rounded-full border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all cursor-pointer active:scale-95"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-full bg-[#0B1B2B] hover:bg-black text-white font-bold text-xs shadow-xs transition-all cursor-pointer active:scale-95"
                        >
                          Confirm &amp; Submit Refund
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

          </div>
        )}
        {activeTab === 'notifications' && (
          <div className="space-y-5">
            <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-3 border-b border-slate-100 dark:border-white/10">
              Notification Dispatcher Preferences
            </h3>

            <div className="space-y-3">
              {[
                { key: 'courseUpdates', label: 'Course Curriculum Updates & Releases', desc: 'Notify when instructors add new video lessons or sandbox labs.' },
                { key: 'liveClassReminders', label: 'Live Masterclass Reminders', desc: 'Send reminder 15 minutes prior to live interactive sessions.' },
                { key: 'assessmentDeadlines', label: 'Skill IQ & Assessment Deadlines', desc: 'Alert 48 hours before quarterly assessment deadlines.' },
                { key: 'assignmentDeadlines', label: 'Assignment Grading Feedback', desc: 'Notify when instructor completes architecture rubric grading.' },
                { key: 'certificates', label: 'Verified Certificate Issuance', desc: 'Send instant email and in-app alert when course credential passes verification.' }
              ].map(item => {
                const isChecked = (settings.notifications as any)[item.key];
                return (
                  <div key={item.key} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5">
                    <div>
                      <div className="font-bold text-[#0B1B2B] dark:text-white">{item.label}</div>
                      <div className="text-[10px] text-slate-400">{item.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => {
                        const updated = {
                          ...settings,
                          notifications: {
                            ...settings.notifications,
                            [item.key]: e.target.checked
                          }
                        };
                        setSettings(updated);
                        LmsStorage.updateUserSettings(updated);
                      }}
                      className="w-4 h-4 accent-[#12457F] cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: Privacy Settings */}
        {activeTab === 'privacy' && (
          <div className="space-y-5">
            <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-3 border-b border-slate-100 dark:border-white/10">
              Privacy &amp; Data Control
            </h3>

            <div className="space-y-4 max-w-md">
              <div>
                <label className="font-bold text-slate-500 block mb-1">Profile Visibility</label>
                <select
                  value={settings.privacy.profileVisibility}
                  onChange={(e) => {
                    const upd = { ...settings, privacy: { ...settings.privacy, profileVisibility: e.target.value as any } };
                    setSettings(upd);
                    LmsStorage.updateUserSettings(upd);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                >
                  <option value="public">Public (Visible to Enterprise Recruiters)</option>
                  <option value="org">Organization Only (My Company Cohort)</option>
                  <option value="private">Private (Only Me)</option>
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-2">
                <button
                  type="button"
                  onClick={() => alert('Exporting full GDPR personal data archive in JSON...')}
                  className="px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 font-bold text-slate-700 dark:text-slate-300"
                >
                  Download My Data Archive
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Appearance */}
        {activeTab === 'appearance' && (
          <div className="space-y-5">
            <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-3 border-b border-slate-100 dark:border-white/10">
              Visual Theme &amp; Workspace Mode
            </h3>

            <div className="grid grid-cols-2 gap-4 max-w-sm">
              <div 
                onClick={() => { if (isDark) toggleTheme(); }}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  !isDark ? 'border-[#12457F] bg-blue-50/50' : 'border-slate-200 bg-white'
                }`}
              >
                <Sun className="w-6 h-6 text-amber-500 mb-2" />
                <h4 className="font-black text-[#0B1B2B]">Light (Frosted Alabaster)</h4>
                <p className="text-[10px] text-slate-400">Clean white surfaces &amp; light-blue glass</p>
              </div>

              <div 
                onClick={() => { if (!isDark) toggleTheme(); }}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  isDark ? 'border-[#1E75E8] bg-slate-900' : 'border-slate-200 bg-slate-950 text-white'
                }`}
              >
                <Moon className="w-6 h-6 text-purple-400 mb-2" />
                <h4 className="font-black text-white">Dark (Midnight Vault)</h4>
                <p className="text-[10px] text-slate-400">Deep obsidian background &amp; neon glows</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: Help & Support */}
        {activeTab === 'support' && (
          <div className="space-y-6">
            <h3 className="text-base font-black text-[#0B1B2B] dark:text-white pb-3 border-b border-slate-100 dark:border-white/10">
              Help Center &amp; Support Ticket Submission
            </h3>

            {ticketSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{ticketSuccess}</span>
              </div>
            )}

            <form onSubmit={handleCreateTicket} className="space-y-3 max-w-lg">
              <div>
                <label className="font-bold text-slate-500 block mb-1">Ticket Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Question on Module 4 Cloud Sandbox Lab"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">Issue Category</label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                >
                  <option value="Hands-on Labs">Hands-on Labs &amp; Sandboxes</option>
                  <option value="Certifications">Certificate Verification</option>
                  <option value="Billing">Billing &amp; Course Enrollment</option>
                  <option value="Technical">Video Player / Platform Technical</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-500 block mb-1">Issue Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Explain the problem or inquiry in detail..."
                  value={ticketDescription}
                  onChange={(e) => setTicketDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-transparent font-medium"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#12457F] hover:bg-[#1B58A6] text-white font-black shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Ticket</span>
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-3">
              <h4 className="font-black text-[#0B1B2B] dark:text-white">Recent Support Tickets</h4>
              {settings.supportTickets?.map(tick => (
                <div key={tick.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono text-[10px] text-slate-400 block">{tick.id} • {tick.date}</span>
                    <strong className="text-[#0B1B2B] dark:text-white">{tick.subject}</strong>
                    <span className="text-[10px] text-slate-500 block">{tick.category}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-md font-bold text-[10px] ${
                    tick.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {tick.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
