import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Users, 
  Tag, 
  CreditCard, 
  Lock, 
  ArrowRight, 
  Download, 
  Sparkles,
  Smartphone,
  Check,
  AlertCircle,
  FileText
} from 'lucide-react';
import { LmsCourse, LmsBatch, LmsOrder, LmsInvoice } from '../../types/lmsTypes';
import { LmsStorage } from '../../storage/lmsStorage';

interface CheckoutModalProps {
  course: LmsCourse;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (order: LmsOrder) => void;
  initialBatchId?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  course,
  isOpen,
  onClose,
  onSuccess,
  initialBatchId
}) => {
  const currentUser = LmsStorage.getCurrentUser();

  // Batches for this course
  const availableBatches = useMemo(() => {
    return LmsStorage.getBatchesByCourseId(course.id);
  }, [course.id]);

  // Format selection: Live Cohort vs Self-Paced
  const [selectedFormat, setSelectedFormat] = useState<'live' | 'self_paced'>(() => {
    return course.format === 'live' || availableBatches.length > 0 ? 'live' : 'self_paced';
  });

  // Selected Batch
  const [selectedBatchId, setSelectedBatchId] = useState<string>(() => {
    if (initialBatchId) return initialBatchId;
    return availableBatches[0]?.id || '';
  });

  // Currency: default INR (₹) for Indian market, toggleable to USD ($)
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  // Pricing calculations
  // Course base in INR vs USD
  const basePrice = useMemo(() => {
    if (course.isFree || course.priceUSD === 0) return 0;
    if (currency === 'INR') {
      // Realistic Indian price tiers based on duration and level
      if (course.priceUSD >= 400) return 24999;
      if (course.priceUSD >= 200) return 18999;
      return 12999;
    } else {
      return course.priceUSD || 199;
    }
  }, [course, currency]);

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Student Billing Information
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 ');
  const [country, setCountry] = useState(currency === 'INR' ? 'India' : 'United States');
  const [stateRegion, setStateRegion] = useState('Maharashtra');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Gateway: Razorpay for INR, Stripe for USD
  const [gateway, setGateway] = useState<'RAZORPAY' | 'STRIPE'>(() => {
    return currency === 'INR' ? 'RAZORPAY' : 'STRIPE';
  });

  // Sync gateway with currency
  useEffect(() => {
    if (currency === 'INR') {
      setGateway('RAZORPAY');
      setCountry('India');
    } else {
      setGateway('STRIPE');
      setCountry('United States');
    }
    // Re-validate coupon if applied
    if (appliedCoupon) {
      const res = LmsStorage.validateCoupon(appliedCoupon, basePrice, currency);
      if (res.valid) {
        setDiscountAmount(res.discountAmount);
      } else {
        setAppliedCoupon(null);
        setDiscountAmount(0);
      }
    }
  }, [currency]);

  // 30-Minute Seat Hold Countdown Timer
  const [secondsRemaining, setSecondsRemaining] = useState<number>(1795); // ~29:55
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSecondsRemaining(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const timerDisplay = useMemo(() => {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsRemaining]);

  // Subtotal after coupon
  const subtotal = Math.max(0, basePrice - discountAmount);

  // Taxes: In India, 18% GST (CGST 9% + SGST 9%) is applicable
  const taxRate = currency === 'INR' ? 0.18 : 0.0;
  const taxAmount = Math.round(subtotal * taxRate);
  const totalAmount = subtotal + taxAmount;

  // Checkout submission states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [completedOrder, setCompletedOrder] = useState<LmsOrder | null>(null);
  const [generatedInvoice, setGeneratedInvoice] = useState<LmsInvoice | null>(null);

  // Apply Coupon
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponMessage(null);

    if (!couponCode.trim()) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    const res = LmsStorage.validateCoupon(couponCode, basePrice, currency);
    if (res.valid) {
      setAppliedCoupon(couponCode.trim().toUpperCase());
      setDiscountAmount(res.discountAmount);
      setCouponMessage(res.message);
    } else {
      setCouponError(res.message);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setCouponCode('');
    setCouponMessage(null);
    setCouponError(null);
  };

  // Submit Order / Payment
  const handleProcessPayment = () => {
    if (!fullName.trim() || !email.trim()) {
      alert('Please provide your full legal name and billing email address.');
      return;
    }
    if (!agreedToTerms) {
      alert('Please accept the AmIzent LMS Learner Enrollment Terms and 7-day refund policy.');
      return;
    }

    setIsProcessing(true);
    setProcessingStep('Connecting to secure 256-bit encrypted gateway...');

    const chosenBatch = availableBatches.find(b => b.id === selectedBatchId);

    setTimeout(() => {
      setProcessingStep(gateway === 'RAZORPAY' ? 'Verifying UPI / Bank authorization token...' : 'Authenticating Stripe card payment...');
      
      setTimeout(() => {
        setProcessingStep('Generating AmIzent GST tax invoice & provisioning course access...');

        setTimeout(() => {
          // 1. Create Order in LmsStorage
          const newOrder = LmsStorage.createOrder({
            userId: currentUser?.id || 'guest_learner',
            courseId: course.id,
            courseTitle: course.title,
            batchId: selectedFormat === 'live' ? chosenBatch?.id : undefined,
            batchName: selectedFormat === 'live' ? chosenBatch?.batchName : 'Self-Paced Track',
            amount: totalAmount,
            currency,
            status: 'PAID',
            gateway,
            couponCode: appliedCoupon || undefined,
            discountAmount,
            taxAmount
          });

          // 2. Generate gap-free official Invoice
          const newInvoice = LmsStorage.createInvoice({
            orderId: newOrder.id,
            userId: currentUser?.id || 'guest_learner',
            studentName: fullName,
            studentEmail: email,
            courseTitle: course.title,
            amount: totalAmount,
            currency,
            taxRatePercent: currency === 'INR' ? 18 : 0,
            taxAmount
          });

          // 3. Enroll user in course
          if (currentUser?.id) {
            LmsStorage.enrollUserInCourse(currentUser.id, course.id);
          }

          setIsProcessing(false);
          setCompletedOrder(newOrder);
          setGeneratedInvoice(newInvoice);
        }, 800);
      }, 900);
    }, 800);
  };

  const handleDownloadInvoice = () => {
    if (!generatedInvoice) return;
    // Printable view / receipt trigger
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invoice - ${generatedInvoice.invoiceNumber}</title>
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
              <span class="badge">PAID IN FULL</span>
              <div style="font-size: 16px; font-weight: 800; margin-top: 8px;">${generatedInvoice.invoiceNumber}</div>
              <div style="font-size: 12px; color: #64748B;">Date: ${generatedInvoice.issueDate}</div>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; margin-bottom: 24px;">
            <div>
              <strong style="font-size: 12px; color: #64748B; text-transform: uppercase;">Billed To:</strong>
              <div style="font-weight: 700; font-size: 15px; margin-top: 4px;">${generatedInvoice.studentName}</div>
              <div style="font-size: 13px; color: #475569;">${generatedInvoice.studentEmail}</div>
              <div style="font-size: 13px; color: #475569;">${country}</div>
            </div>
            <div style="text-align: right;">
              <strong style="font-size: 12px; color: #64748B; text-transform: uppercase;">Payment Reference:</strong>
              <div style="font-size: 13px; margin-top: 4px;">Gateway: ${gateway}</div>
              <div style="font-size: 13px;">Order Ref: ${completedOrder?.id}</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item Description</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Unit Price</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>${course.title}</strong>
                  <div style="font-size: 12px; color: #64748B;">Format: ${selectedFormat === 'live' ? 'Live Interactive Cohort' : 'Self-Paced Track'} • Lifetime Portal Access</div>
                </td>
                <td style="text-align: center;">1</td>
                <td style="text-align: right;">${currency === 'INR' ? '₹' : '$'}${basePrice.toLocaleString()}</td>
                <td style="text-align: right;">${currency === 'INR' ? '₹' : '$'}${basePrice.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div class="totals">
            <div class="totals-row">
              <span>Subtotal:</span>
              <span>${currency === 'INR' ? '₹' : '$'}${basePrice.toLocaleString()}</span>
            </div>
            ${discountAmount > 0 ? `
              <div class="totals-row" style="color: #16A34A;">
                <span>Discount (${appliedCoupon}):</span>
                <span>-${currency === 'INR' ? '₹' : '$'}${discountAmount.toLocaleString()}</span>
              </div>
            ` : ''}
            ${currency === 'INR' ? `
              <div class="totals-row">
                <span>CGST (9%):</span>
                <span>₹${Math.round(taxAmount / 2).toLocaleString()}</span>
              </div>
              <div class="totals-row">
                <span>SGST (9%):</span>
                <span>₹${Math.round(taxAmount / 2).toLocaleString()}</span>
              </div>
            ` : ''}
            <div class="totals-row grand">
              <span>Total Paid:</span>
              <span>${currency === 'INR' ? '₹' : '$'}${totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <div class="footer">
            <p>This is a computer-generated tax invoice and requires no physical signature. Covered by AmIzent 7-Day Guarantee.</p>
            <p>Questions? Contact support@amizent.com or call +91 (020) 4123-5500</p>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-white rounded-[28px] sm:rounded-[36px] shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col my-auto max-h-[92vh]">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-[#2563EB] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-[#0F172A] tracking-tight">
                Secure AmIzent Checkout
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                256-bit Encrypted Transaction • Official Tax Receipt Issued
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* 30-Minute Seat Reservation Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-700 text-xs font-bold">
              <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              <span>Seat Held: <span className="font-mono">{timerDisplay}</span></span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body: Two-Column Form / Success View */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8">
          {completedOrder ? (
            /* ========================================================================= */
            /* SUCCESS VIEW                                                              */
            /* ========================================================================= */
            <div className="py-6 sm:py-8 max-w-lg mx-auto text-center space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black uppercase tracking-wider">
                  Payment Confirmed
                </span>
                <h3 className="text-2xl font-black text-[#0F172A] tracking-tight">
                  Welcome to AmIzent Academy!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Your enrollment in <strong className="text-slate-800">{course.title}</strong> is active. An official tax invoice has been generated.
                </p>
              </div>

              {/* Order & Invoice Details Card */}
              <div className="p-5 rounded-2xl bg-[#F8FAFD] border border-slate-200/80 text-left space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 text-xs">
                  <span className="text-slate-500 font-medium">Order Reference:</span>
                  <span className="font-mono font-bold text-slate-800">{completedOrder.id}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 text-xs">
                  <span className="text-slate-500 font-medium">Invoice Number:</span>
                  <span className="font-mono font-bold text-[#2563EB]">{generatedInvoice?.invoiceNumber}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 text-xs">
                  <span className="text-slate-500 font-medium">Cohort Batch:</span>
                  <span className="font-bold text-slate-800">{completedOrder.batchName || 'Self-Paced Track'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Amount Paid:</span>
                  <span className="font-bold text-emerald-600 text-sm">
                    {completedOrder.currency === 'INR' ? '₹' : '$'}{completedOrder.amount.toLocaleString()} ({completedOrder.gateway})
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSuccess?.(completedOrder);
                  }}
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Start Course Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadInvoice}
                  className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-200 hover:border-slate-300 bg-white text-slate-700 hover:text-slate-900 text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#2563EB]" />
                  <span>Download Tax Invoice (PDF)</span>
                </button>
              </div>
            </div>
          ) : (
            /* ========================================================================= */
            /* CHECKOUT FORM VIEW                                                        */
            /* ========================================================================= */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column (7 cols): Order Config & Billing Info */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Course Summary Card */}
                <div className="flex gap-4 p-4 rounded-2xl bg-[#F8FAFD] border border-slate-200/80 items-center">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-slate-200/70"
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#2563EB] text-[9px] font-black uppercase">
                        {course.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">
                        {course.level}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A] tracking-tight leading-snug line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Mentor: <span className="text-slate-700 font-semibold">{course.instructorName}</span> • {course.durationHours}h Hands-on
                    </p>
                  </div>
                </div>

                {/* 2. Format / Cohort Selection */}
                {availableBatches.length > 0 && (
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center justify-between">
                      <span>Choose Learning Track</span>
                      <span className="text-[11px] font-semibold text-[#2563EB]">Live Mentor Support</span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div
                        onClick={() => setSelectedFormat('live')}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          selectedFormat === 'live'
                            ? 'border-[#2563EB] bg-blue-50/50 ring-2 ring-[#2563EB]/20 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800">Live Cohort Batch</span>
                          <span className="w-4 h-4 rounded-full border flex items-center justify-center">
                            {selectedFormat === 'live' && <span className="w-2 h-2 rounded-full bg-[#2563EB]" />}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1">
                          Live interactive weekend classes, Q&A, and dedicated mentor labs.
                        </p>
                      </div>

                      <div
                        onClick={() => setSelectedFormat('self_paced')}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          selectedFormat === 'self_paced'
                            ? 'border-[#2563EB] bg-blue-50/50 ring-2 ring-[#2563EB]/20 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800">Self-Paced Track</span>
                          <span className="w-4 h-4 rounded-full border flex items-center justify-center">
                            {selectedFormat === 'self_paced' && <span className="w-2 h-2 rounded-full bg-[#2563EB]" />}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1">
                          Learn on your schedule with full on-demand access to all modules & labs.
                        </p>
                      </div>
                    </div>

                    {/* Batch Radio Options if Live is selected */}
                    {selectedFormat === 'live' && (
                      <div className="pt-2 space-y-2">
                        <span className="text-[11px] font-bold text-slate-500 block">
                          Select Available Batch Schedule:
                        </span>
                        {availableBatches.map(batch => {
                          const isSelected = selectedBatchId === batch.id;
                          const seatsLeft = Math.max(1, batch.totalSeats - batch.occupiedSeats);

                          return (
                            <div
                              key={batch.id}
                              onClick={() => setSelectedBatchId(batch.id)}
                              className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-[#2563EB] bg-white shadow-xs ring-1 ring-[#2563EB]/30'
                                  : 'border-slate-200/80 bg-slate-50/50 hover:bg-white'
                              }`}
                            >
                              <div className="space-y-0.5">
                                <div className="text-xs font-bold text-slate-800 flex items-center gap-2">
                                  <span>{batch.batchName}</span>
                                  {batch.status === 'filling_fast' && (
                                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-black uppercase">
                                      {seatsLeft} Seats Left
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500 flex items-center gap-2 font-medium">
                                  <Calendar className="w-3 h-3 text-[#2563EB]" />
                                  <span>Starts {batch.startDate}</span>
                                  <span>•</span>
                                  <span>{batch.schedulePattern}</span>
                                </div>
                              </div>

                              <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-[#2563EB] bg-[#2563EB] text-white' : 'border-slate-300'
                              }`}>
                                {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Student Billing Information */}
                <div className="space-y-3 pt-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                    Student Billing Details
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">Full Legal Name *</span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        placeholder="e.g. Jason Jones"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] text-xs font-medium text-slate-800"
                        required
                      />
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">Email for Course &amp; Invoice *</span>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="jason.jones@amizent.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] text-xs font-medium text-slate-800"
                        required
                      />
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">WhatsApp / Phone Number *</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] text-xs font-medium text-slate-800"
                        required
                      />
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">State / Province (For GST/Tax)</span>
                      <input
                        type="text"
                        value={stateRegion}
                        onChange={e => setStateRegion(e.target.value)}
                        placeholder="Maharashtra"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] text-xs font-medium text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Payment Gateway Selection */}
                <div className="space-y-3 pt-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                    Select Payment Gateway
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      onClick={() => {
                        setGateway('RAZORPAY');
                        setCurrency('INR');
                      }}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        gateway === 'RAZORPAY'
                          ? 'border-[#2563EB] bg-blue-50/50 ring-2 ring-[#2563EB]/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>Razorpay (India)</span>
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase">
                          UPI / QR
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Google Pay, PhonePe, Paytm UPI, Netbanking &amp; Rupay/Visa/Mastercard.
                      </p>
                    </div>

                    <div
                      onClick={() => {
                        setGateway('STRIPE');
                        setCurrency('USD');
                      }}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        gateway === 'STRIPE'
                          ? 'border-[#2563EB] bg-blue-50/50 ring-2 ring-[#2563EB]/20 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>Stripe (International)</span>
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-blue-100 text-[#2563EB] text-[9px] font-black uppercase">
                          USD ($)
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        International credit cards, Apple Pay, Google Pay &amp; global debit cards.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column (5 cols): Order Summary, Coupon & Pay Button */}
              <div className="lg:col-span-5 bg-[#F9FBFE] border border-slate-200/90 rounded-2xl p-5 sm:p-6 space-y-5">
                
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/70">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
                    Order Price Summary
                  </h3>
                  
                  {/* Currency switcher pill */}
                  <div className="flex items-center bg-white border border-slate-200 rounded-full p-0.5 text-[10px] font-black">
                    <button
                      type="button"
                      onClick={() => setCurrency('INR')}
                      className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                        currency === 'INR' ? 'bg-[#2563EB] text-white' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      INR (₹)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency('USD')}
                      className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                        currency === 'USD' ? 'bg-[#2563EB] text-white' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      USD ($)
                    </button>
                  </div>
                </div>

                {/* Coupon Code Input */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-600 block">Have a promo or referral code?</span>
                  
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                      <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                        <Tag className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Code "{appliedCoupon}" applied</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveCoupon}
                        className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={e => setCouponCode(e.target.value)}
                        placeholder="WELCOME10 or AMZ2026"
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-200 uppercase text-xs font-bold text-slate-800 focus:outline-none focus:border-[#2563EB]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                  )}

                  {couponMessage && (
                    <p className="text-[11px] text-emerald-600 font-semibold">{couponMessage}</p>
                  )}
                  {couponError && (
                    <p className="text-[11px] text-rose-600 font-semibold">{couponError}</p>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2.5 pt-2 text-xs border-t border-slate-200/70">
                  <div className="flex items-center justify-between text-slate-600 font-medium">
                    <span>Course Tuition:</span>
                    <span className="text-slate-800 font-bold">
                      {currency === 'INR' ? '₹' : '$'}{basePrice.toLocaleString()}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex items-center justify-between text-emerald-600 font-semibold">
                      <span>Discount ({appliedCoupon}):</span>
                      <span>-{currency === 'INR' ? '₹' : '$'}{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  {currency === 'INR' ? (
                    <>
                      <div className="flex items-center justify-between text-slate-500 font-medium text-[11px]">
                        <span>CGST (9%):</span>
                        <span>₹{Math.round(taxAmount / 2).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-500 font-medium text-[11px]">
                        <span>SGST (9%):</span>
                        <span>₹{Math.round(taxAmount / 2).toLocaleString()}</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-between text-slate-500 font-medium text-[11px]">
                      <span>Cross-Border Tax / VAT:</span>
                      <span>$0.00 (Export of Service)</span>
                    </div>
                  )}

                  {/* Total */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-300/80 text-sm font-black text-[#0F172A]">
                    <span>Total Payable:</span>
                    <span className="text-base sm:text-lg text-[#2563EB]">
                      {currency === 'INR' ? '₹' : '$'}{totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Terms agreement */}
                <div className="pt-2">
                  <label className="flex items-start gap-2.5 text-[11px] text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={e => setAgreedToTerms(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <span>
                      I agree to the <strong className="text-slate-800">AmIzent Learner Agreement</strong> and acknowledge the <strong className="text-slate-800">7-Day Refund Policy</strong> (full refund if &lt;20% completed).
                    </span>
                  </label>
                </div>

                {/* Complete Payment Button */}
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleProcessPayment}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 active:scale-98"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{processingStep || 'Processing...'}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>
                        Pay {currency === 'INR' ? '₹' : '$'}{totalAmount.toLocaleString()} via {gateway === 'RAZORPAY' ? 'Razorpay' : 'Stripe'}
                      </span>
                    </>
                  )}
                </button>

                <div className="text-center">
                  <span className="text-[10px] text-slate-400 font-medium">
                    🛡 Guaranteed Safe Checkout with 256-bit SSL encryption
                  </span>
                </div>

              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};
