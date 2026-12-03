import React, { useState, useMemo } from 'react';
import { 
  CreditCard, 
  RotateCcw, 
  Search, 
  Download, 
  CheckCircle2, 
  Mail, 
  Receipt, 
  Users, 
  Check, 
  X,
  Clock,
  ArrowUpRight,
  TrendingUp,
  FileCheck2,
  ChevronRight
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsOrder, LmsInvoice, LmsRefundRequest } from '../../types/lmsTypes';

interface AdminOrdersPageProps {
  initialTab?: 'orders' | 'refunds';
}

export const AdminOrdersPage: React.FC<AdminOrdersPageProps> = ({
  initialTab = 'orders'
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'refunds'>(initialTab);
  
  // Data State
  const [orders, setOrders] = useState<LmsOrder[]>(() => LmsStorage.getOrders());
  const [invoices, setInvoices] = useState<LmsInvoice[]>(() => LmsStorage.getInvoices());
  const [refundRequests, setRefundRequests] = useState<LmsRefundRequest[]>(() => LmsStorage.getRefundRequests());

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PAID' | 'PENDING' | 'REFUNDED'>('ALL');
  const [gatewayFilter, setGatewayFilter] = useState<'ALL' | 'RAZORPAY' | 'STRIPE'>('ALL');

  // Action Notification State
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Metrics
  const metrics = useMemo(() => {
    const paidOrders = orders.filter(o => o.status === 'PAID');
    const totalINR = paidOrders.filter(o => o.currency === 'INR').reduce((acc, o) => acc + o.amount, 0);
    const totalUSD = paidOrders.filter(o => o.currency === 'USD').reduce((acc, o) => acc + o.amount, 0);
    const pendingOrders = orders.filter(o => o.status === 'PENDING').length;
    const pendingRefunds = refundRequests.filter(r => r.status === 'PENDING').length;

    return {
      totalINR,
      totalUSD,
      paidCount: paidOrders.length,
      pendingOrders,
      pendingRefunds
    };
  }, [orders, refundRequests]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.courseTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (order.invoiceNumber && order.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
      const matchesGateway = gatewayFilter === 'ALL' || order.gateway === gatewayFilter;

      return matchesSearch && matchesStatus && matchesGateway;
    });
  }, [orders, searchQuery, statusFilter, gatewayFilter]);

  // Filtered Refunds
  const filteredRefunds = useMemo(() => {
    return refundRequests.filter(ref => {
      return (
        ref.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ref.studentEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ref.courseTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ref.orderId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [refundRequests, searchQuery]);

  // CSV Export
  const handleExportCSV = () => {
    const headers = ['Order ID', 'Course Title', 'Batch', 'Amount', 'Currency', 'Gateway', 'Status', 'Invoice Number', 'Created At'];
    const rows = filteredOrders.map(o => [
      o.id,
      `"${o.courseTitle.replace(/"/g, '""')}"`,
      `"${(o.batchName || 'Self-Paced').replace(/"/g, '""')}"`,
      o.amount,
      o.currency,
      o.gateway,
      o.status,
      o.invoiceNumber || 'N/A',
      o.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `amizent_orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification('Orders report exported to CSV successfully!');
  };

  // Resend Invoice
  const handleResendInvoice = (order: LmsOrder) => {
    const inv = invoices.find(i => i.orderId === order.id);
    const email = inv?.studentEmail || 'student@amizent.com';
    showNotification(`Tax invoice ${order.invoiceNumber || inv?.invoiceNumber || order.id} resent to ${email}!`);
  };

  // Approve Refund
  const handleApproveRefund = (refundId: string) => {
    LmsStorage.approveRefund(refundId);
    setRefundRequests(LmsStorage.getRefundRequests());
    setOrders(LmsStorage.getOrders());
    setInvoices(LmsStorage.getInvoices());
    showNotification('Refund APPROVED! Credit Note issued.');
  };

  // Reject Refund
  const handleRejectRefund = (refundId: string) => {
    LmsStorage.rejectRefund(refundId, 'Does not satisfy policy criteria');
    setRefundRequests(LmsStorage.getRefundRequests());
    showNotification('Refund request declined per policy terms.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 select-none pb-12">
      
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl bg-[#0B1B2B] text-white text-xs font-bold shadow-xl flex items-center gap-2.5 animate-in slide-in-from-top duration-200 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#C8D7E8] shadow-[0_4px_20px_rgba(18,69,127,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[10px] font-black uppercase text-[#1D4ED8] tracking-wider">
              Financial Governance • Audited
            </span>
          </div>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight mt-1.5">
            Orders &amp; Financial Governance
          </h1>
          <p className="text-xs text-[#475569] font-medium mt-0.5">
            Student course enrollments, automated GST invoicing, gateway settlements, and refund approvals.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-5 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 2. 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Gross Revenue INR */}
        <div className="p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#475569]">Domestic Revenue</span>
            <TrendingUp className="w-4 h-4 text-[#1D4ED8]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight font-mono">
            ₹{metrics.totalINR.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-700 font-bold mt-1">
            Includes 18% GST • Razorpay
          </div>
        </div>

        {/* International USD */}
        <div className="p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#475569]">Global Revenue</span>
            <CreditCard className="w-4 h-4 text-[#1D4ED8]" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight font-mono">
            ${metrics.totalUSD.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">
            Settled via Stripe
          </div>
        </div>

        {/* Paid Students */}
        <div className="p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Paid Enrollments</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight font-mono">
            {metrics.paidCount}
          </div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">
            {metrics.pendingOrders} pending settlements
          </div>
        </div>

        {/* Refund Queue */}
        <div className="p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700">Refund Requests</span>
            <RotateCcw className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-700 tracking-tight font-mono">
            {metrics.pendingRefunds}
          </div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">
            7-Day policy check
          </div>
        </div>

      </div>

      {/* 3. Filter & Tab Capsule Switcher */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-[#C8D7E8] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        
        {/* Navigation Capsule Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#F1F6FC] border border-[#D6E2F0] text-xs font-bold shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-1.5 rounded-full transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#1D4ED8] text-white shadow-sm'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            All Orders ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('refunds')}
            className={`px-4 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'refunds'
                ? 'bg-[#1D4ED8] text-white shadow-sm'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <span>Refund Queue</span>
            {metrics.pendingRefunds > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-black flex items-center justify-center">
                {metrics.pendingRefunds}
              </span>
            )}
          </button>
        </div>

        {/* Search & Select Filters */}
        <div className="flex items-center gap-2 flex-1 max-w-md ml-auto">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-[#2563EB] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by student, order ID, course..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-[#F8FBFF] text-xs font-semibold text-[#0F172A] placeholder-slate-400 focus:bg-white focus:border-[#2563EB] outline-none"
            />
          </div>

          {activeTab === 'orders' && (
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-[#0F172A] outline-none cursor-pointer"
            >
              <option value="ALL">Status: All</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
              <option value="REFUNDED">Refunded</option>
            </select>
          )}
        </div>

      </div>

      {/* 4. Table Surface */}
      {activeTab === 'orders' ? (
        <div className="bg-white rounded-3xl border border-[#C8D7E8] shadow-[0_4px_24px_rgba(18,69,127,0.06)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F1F6FC] border-b border-[#D6E2F0] text-[10px] font-black text-[#334155] uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-5">Order ID</th>
                  <th className="py-4 px-5">Course &amp; Cohort</th>
                  <th className="py-4 px-4">Gateway</th>
                  <th className="py-4 px-4">Date</th>
                  <th className="py-4 px-4">Amount</th>
                  <th className="py-4 px-4">Invoice #</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 font-medium">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-500 font-semibold">
                      No orders found matching the filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => {
                    const inv = invoices.find(i => i.orderId === order.id);

                    return (
                      <tr key={order.id} className="hover:bg-[#F8FBFF] transition-colors">
                        <td className="py-4 px-5 font-mono font-bold text-[#0F172A]">
                          {order.id}
                        </td>
                        <td className="py-4 px-5">
                          <p className="font-bold text-[#0F172A]">{order.courseTitle}</p>
                          <p className="text-[11px] text-[#475569] font-medium mt-0.5">
                            {order.batchName || 'Self-Paced Track'}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-bold text-[10px]">
                            {order.gateway}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-[#475569] font-semibold text-[11px]">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Recent'}
                        </td>
                        <td className="py-4 px-4 font-bold text-[#0F172A] font-mono">
                          {order.currency === 'INR' ? '₹' : '$'}{order.amount.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 font-mono font-bold text-[#1D4ED8]">
                          {order.invoiceNumber || inv?.invoiceNumber || '-'}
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
                          <button
                            type="button"
                            onClick={() => handleResendInvoice(order)}
                            className="px-3 py-1 rounded-full border border-slate-200 hover:border-[#2B62EE] text-slate-700 hover:text-[#2B62EE] text-[11px] font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 active:scale-95"
                          >
                            <Mail className="w-3 h-3 text-[#2B62EE]" />
                            <span>Resend Invoice</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Refund Approval Queue */
        <div className="space-y-3">
          {filteredRefunds.length === 0 ? (
            <div className="p-12 text-center text-slate-400 font-medium bg-white rounded-2xl border border-slate-100">
              No pending refunds in queue. All learner accounts are in good standing.
            </div>
          ) : (
            filteredRefunds.map(ref => {
              const isPending = ref.status === 'PENDING';

              return (
                <div
                  key={ref.id}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-slate-400">{ref.id}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        ref.status === 'PENDING'
                          ? 'bg-amber-50 text-amber-700'
                          : ref.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}>
                        {ref.status}
                      </span>
                      {ref.creditNoteNumber && (
                        <span className="px-2 py-0.5 rounded-full bg-[#EBF4FF] text-[#2B62EE] text-[10px] font-mono font-bold">
                          Credit Note: {ref.creditNoteNumber}
                        </span>
                      )}
                    </div>

                    <div className="text-right">
                      <span className="text-base sm:text-lg font-black text-rose-600 font-mono">
                        {ref.currency === 'INR' ? '₹' : '$'}{ref.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC]">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Student Details</span>
                      <div className="font-bold text-slate-900">{ref.studentName}</div>
                      <div className="text-slate-500 text-[11px]">{ref.studentEmail}</div>
                      <div className="text-[11px] text-slate-400 mt-1 font-mono">Order: {ref.orderId}</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#F8FAFC]">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Course &amp; Reason</span>
                      <div className="font-bold text-slate-900 mb-1">{ref.courseTitle}</div>
                      <p className="text-slate-600 italic text-[11px]">"{ref.reason}"</p>
                    </div>

                    <div className={`p-3.5 rounded-xl border ${
                      ref.eligibilityCheck.eligible
                        ? 'bg-emerald-50/60 border-emerald-100 text-emerald-900'
                        : 'bg-amber-50/60 border-amber-100 text-amber-900'
                    }`}>
                      <span className="text-[10px] font-black uppercase tracking-wider block mb-1">
                        Policy Check: {ref.eligibilityCheck.eligible ? 'PASSED (Eligible)' : 'MANUAL REVIEW'}
                      </span>
                      <div className="text-[11px] font-medium space-y-0.5">
                        <div>• Purchase Window: {ref.eligibilityCheck.daysSinceOrder} / 7 days max</div>
                        <div>• Course Progress: {ref.eligibilityCheck.progressPercent}% / 20% max</div>
                      </div>
                    </div>
                  </div>

                  {isPending && (
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleRejectRefund(ref.id)}
                        className="px-4 py-2 rounded-full border border-slate-200 hover:border-rose-400 text-slate-600 hover:text-rose-600 font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Decline</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApproveRefund(ref.id)}
                        className="px-5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve &amp; Issue Credit Note</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

    </div>
  );
};
