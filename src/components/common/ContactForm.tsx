import React, { useState } from 'react';
import { ContactSubmission } from '../../types';
import { Button } from './Button';
import { CheckCircle2, AlertCircle, Send, Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactFormProps {
  initialServiceInterest?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialServiceInterest = 'Autonomous Enterprise AI & Multi-Agent Systems' }) => {
  const [formData, setFormData] = useState<ContactSubmission>({
    fullName: '',
    email: '',
    workEmail: '',
    phone: '',
    courseInterested: initialServiceInterest,
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactSubmission, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactSubmission, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    const emailValue = formData.email || formData.workEmail || '';
    if (!emailValue.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief message or requirements';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide a bit more detail (min 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate enterprise form dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#12457F', '#1B58A6', '#8FAAC8']
        });
      } catch (err) {
        // Safe fallback
      }
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      workEmail: '',
      phone: '',
      courseInterested: 'Autonomous Enterprise AI & Multi-Agent Systems',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#F8FBFF] border border-[#1B58A6] rounded-3xl p-8 sm:p-10 shadow-premium text-center space-y-5 animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h3 className="text-2xl font-extrabold text-[#12457F]">
          Request Successfully Submitted
        </h3>

        <p className="text-sm text-[#4A607A] max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-[#12457F]">{formData.fullName}</strong>. An AmIzent program advisor will contact you regarding <strong className="text-[#12457F]">{formData.courseInterested}</strong> at <strong className="text-[#12457F]">{formData.email}</strong> or <strong className="text-[#12457F]">{formData.phone}</strong> shortly.
        </p>

        <div className="pt-4 border-t border-[#C8D7E8]/70 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#F8FBFF] border border-[#C8D7E8] rounded-3xl p-6 sm:p-8 md:p-10 shadow-premium space-y-6">
      <div className="border-b border-[#C8D7E8]/70 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1F8] border border-[#C8D7E8] text-[11px] font-bold text-[#1B58A6] mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#1B58A6]" />
          <span>Priority Advisory Response</span>
        </div>
        <h3 className="text-2xl font-extrabold text-[#12457F]">
          Get in Touch
        </h3>
        <p className="text-sm text-[#4A607A] mt-1">
          Fill out the details below to discuss courses, enterprise seats, or custom training.
        </p>
      </div>

      <div className="space-y-4">
        {/* 1. Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#12457F] uppercase tracking-wider block">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Sarah Jenkins"
            className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#1B58A6]/30 transition-all ${
              errors.fullName ? 'border-rose-400 bg-rose-50/30' : 'border-[#C8D7E8] focus:border-[#1B58A6]'
            }`}
          />
          {errors.fullName && (
            <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* 2. Email Address */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#12457F] uppercase tracking-wider block">
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value, workEmail: e.target.value })}
            placeholder="e.g. s.jenkins@example.com"
            className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#1B58A6]/30 transition-all ${
              errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-[#C8D7E8] focus:border-[#1B58A6]'
            }`}
          />
          {errors.email && (
            <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email}
            </p>
          )}
        </div>

        {/* 3. Phone Number */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#12457F] uppercase tracking-wider block">
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="e.g. +1 (555) 234-5678 / +91 98765 43210"
            className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#1B58A6]/30 transition-all ${
              errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-[#C8D7E8] focus:border-[#1B58A6]'
            }`}
          />
          {errors.phone && (
            <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* 4. Course Interested In */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#12457F] uppercase tracking-wider block">
            Course Interested In <span className="text-rose-500">*</span>
          </label>
          <select
            value={formData.courseInterested}
            onChange={(e) => setFormData({ ...formData, courseInterested: e.target.value, serviceInterest: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#C8D7E8] text-sm text-[#14181F] focus:outline-none focus:border-[#1B58A6] focus:ring-2 focus:ring-[#1B58A6]/30 transition-all cursor-pointer font-medium"
          >
            <option value="Autonomous Enterprise AI & Multi-Agent Systems">
              Autonomous Enterprise AI &amp; Multi-Agent Systems
            </option>
            <option value="SAP S/4HANA Clean-Core Modernization & BTP">
              SAP S/4HANA Clean-Core Modernization &amp; BTP
            </option>
            <option value="Cloud Security, Zero-Trust Architecture & DevSecOps">
              Cloud Security, Zero-Trust Architecture &amp; DevSecOps
            </option>
            <option value="Advanced Full-Stack Engineering & Cloud Native">
              Advanced Full-Stack Engineering &amp; Cloud Native
            </option>
            <option value="Interactive Video Learning Technologies & Gamification">
              Interactive Video Learning Technologies &amp; Gamification
            </option>
            <option value="Clean ABAP Cloud & Extensibility on SAP BTP">
              Clean ABAP Cloud &amp; Extensibility on SAP BTP
            </option>
            <option value="Corporate / Custom Enterprise Upskilling Cohort">
              Corporate / Custom Enterprise Upskilling Cohort
            </option>
          </select>
        </div>

        {/* 5. Message */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#12457F] uppercase tracking-wider block">
            Message <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us about your learning goals, current background, timeline, or any specific questions..."
            className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#1B58A6]/30 transition-all ${
              errors.message ? 'border-rose-400 bg-rose-50/30' : 'border-[#C8D7E8] focus:border-[#1B58A6]'
            }`}
          />
          {errors.message && (
            <p className="text-xs text-rose-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* 6. Submit Request */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#12457F] to-[#1B58A6] hover:from-[#0B2B50] hover:to-[#12457F] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Submitting Request...</span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
