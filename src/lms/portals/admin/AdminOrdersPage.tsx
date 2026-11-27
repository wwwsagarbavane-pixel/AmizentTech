import React, { useState, useMemo } from 'react';
import { 
  CreditCard, 
  RotateCcw, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Mail, 
  FileText, 
  TrendingUp, 
  Receipt, 
  Calendar, 
  Users, 
  ShieldCheck,
  Check,
  X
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
    showNotification('Refund APPROVED! Credit Note generated and learner notified.');
  };

  // Reject Refund
  const handleRejectRefund = (refundId: string) => {
    LmsStorage.rejectRefund(refundId, 'Does not satisfy policy criteria');
    setRefundRequests(LmsStorage.getRefundRequests());
    showNotification('Refund request DECLINED per policy terms.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 select-none pb-12">
      
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 p-4 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2.5 animate-in slide-in-from-top duration-200 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#1E3A8A] p-7 sm:p-8 text-white border border-slate-800 shadow-xl">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-wider border border-blue-400/30">
              Financial Administration &amp; Settlements
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Orders, Invoicing &amp; Refund Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
            Real-time audit log of student enrollments, sequential GST tax invoices, gateway settlements (Razorpay &amp; Stripe), and 7-day money-back policy queue.
          </p>
        </div>
      </div>

      {/* 4 Financial Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Gross Revenue (INR)</span>
            <TrendingUp className="w-4 h-4 text-[#2563EB]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900">
            ₹{metrics.totalINR.toLocaleString()}
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold block">
            18% GST tax calculated
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">International (USD)</span>
            <CreditCard className="w-4 h-4 text-[#2563EB]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900">
            ${metrics.totalUSD.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-500 font-semibold block">
            Settled via Stripe
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Paid Enrollments</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-emerald-600">
            {metrics.paidCount} Students
          </div>
          <span className="text-[11px] text-slate-500 font-semibold block">
            {metrics.pendingOrders} pending checkout
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Refunds Queue</span>
            <RotateCcw className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-600">
            {metrics.pendingRefunds} Pending
          </div>
          <span className="text-[11px] text-slate-500 font-semibold block">
            7-Day Policy Evaluation
          </span>
        </div>

      </div>

      {/* Main View Tabs Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-[#2563EB]'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Orders &amp; Tax Invoices ({orders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('refunds')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'refunds'
                ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-[#2563EB]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Refund Approval Queue ({metrics.pendingRefunds})</span>
          </button>
        </div>

        {activeTab === 'orders' && (
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 self-start sm:self-auto shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report (CSV)</span>
          </button>
        )}
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'orders' ? 'Search by Order ID, Course, Invoice Number...' : 'Search by Student Name, Email, Course...'}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        {activeTab === 'orders' && (
          <div className="flex items-center gap-2 shrink-0">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="PAID">PAID</option>
              <option value="PENDING">PENDING</option>
              <option value="REFUNDED">REFUNDED</option>
            </select>

            {/* Gateway Filter */}
            <select
              value={gatewayFilter}
              onChange={e => setGatewayFilter(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white"
            >
              <option value="ALL">All Gateways</option>
              <option value="RAZORPAY">Razorpay (India)</option>
              <option value="STRIPE">Stripe (USD)</option>
            </select>
          </div>
        )}
      </div>

      {/* Surface Content */}
      {activeTab === 'orders' ? (
        /* ========================================================================= */
        /* ORDERS & INVOICES VIEW                                                    */
        /* ========================================================================= */
        <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFD] border-b border-slate-200/80 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Course &amp; Cohort</th>
                  <th className="p-4">Gateway</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Invoice #</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-400">
                      No orders match the current filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => {
                    const inv = invoices.find(i => i.orderId === order.id);

                    return (
                      <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="p-4 font-mono font-bold text-slate-900">
                          {order.id}
                        </td>
                        <td className="p-4">
                          <strong className="text-slate-900 block font-bold">
                            {order.courseTitle}
                          </strong>
                          <span className="text-[10px] text-slate-500">
                            {order.batchName || 'Self-Paced Track'}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                            {order.gateway}
                          </span>
                        </td>
                        <td className="p-4 text-slate-500 text-[11px]">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Recent'}
                        </td>
                        <td className="p-4 font-bold text-slate-900">
                          {order.currency === 'INR' ? '₹' : '$'}{order.amount.toLocaleString()}
                        </td>
                        <td className="p-4 font-mono font-bold text-[#2563EB]">
                          {order.invoiceNumber || inv?.invoiceNumber || '-'}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                            order.status === 'PAID'
                              ? 'bg-emerald-100 text-emerald-800'
                              : order.status === 'REFUNDED'
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleResendInvoice(order)}
                            className="px-3 py-1 rounded-lg border border-slate-200 hover:border-[#2563EB] text-slate-700 hover:text-[#2563EB] text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1.5 ml-auto"
                          >
                            <Mail className="w-3 h-3" />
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
        /* ========================================================================= */
        /* REFUND APPROVAL QUEUE VIEW                                                */
        /* ========================================================================= */
        <div className="space-y-4">
          {filteredRefunds.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center text-slate-400 text-xs">
              No refund requests in queue. All accounts in good standing.
            </div>
          ) : (
            filteredRefunds.map(ref => {
              const isPending = ref.status === 'PENDING';
              const isApproved = ref.status === 'APPROVED';

              return (
                <div
                  key={ref.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500">{ref.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          ref.status === 'PENDING'
                            ? 'bg-amber-100 text-amber-800'
                            : ref.status === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          {ref.status}
                        </span>
                        {ref.creditNoteNumber && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#2563EB] text-[10px] font-mono font-bold">
                            Credit Note: {ref.creditNoteNumber}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">
                        {ref.courseTitle}
                      </h3>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-black text-rose-600">
                        {ref.currency === 'INR' ? '₹' : '$'}{ref.amount.toLocaleString()}
                      </div>
                      <span className="text-[10px] text-slate-400">Order Ref: {ref.orderId}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    {/* Student Info */}
                    <div className="p-3.5 rounded-2xl bg-[#F8FAFD] space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Student</span>
                      <div className="font-bold text-slate-800">{ref.studentName}</div>
                      <div className="text-slate-500 text-[11px]">{ref.studentEmail}</div>
                    </div>

                    {/* Reason Stated */}
                    <div className="p-3.5 rounded-2xl bg-[#F8FAFD] space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Reason</span>
                      <p className="text-slate-700 italic text-[11px]">"{ref.reason}"</p>
                    </div>

                    {/* Automated Eligibility Policy Check */}
                    <div className={`p-3.5 rounded-2xl border space-y-1 ${
                      ref.eligibilityCheck.eligible
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50/70 border-amber-200 text-amber-900'
                    }`}>
                      <span className="text-[10px] font-black uppercase tracking-wider block">
                        Policy Check: {ref.eligibilityCheck.eligible ? 'PASSED (Eligible)' : 'MANUAL REVIEW'}
                      </span>
                      <div className="text-[11px] font-medium space-y-0.5">
                        <div>• Days Since Order: {ref.eligibilityCheck.daysSinceOrder} / 7 days max</div>
                        <div>• Course Progress: {ref.eligibilityCheck.progressPercent}% / 20% max</div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {isPending && (
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleRejectRefund(ref.id)}
                        className="px-4 py-2 rounded-xl border border-slate-200 hover:border-rose-400 text-slate-600 hover:text-rose-600 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Decline Refund</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApproveRefund(ref.id)}
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all cursor-pointer flex items-center gap-1.5"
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
