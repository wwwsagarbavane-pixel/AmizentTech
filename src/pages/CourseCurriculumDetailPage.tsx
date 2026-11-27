import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  BookOpen, 
  Clock, 
  Users, 
  Layers, 
  Award, 
  CheckCircle2, 
  FileText, 
  ExternalLink, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  Check, 
  Terminal, 
  FolderGit2, 
  X,
  Share2,
  Bookmark,
  Calendar,
  Video,
  Lock,
  ArrowRight
} from 'lucide-react';
import { LmsStorage } from '../lms/storage/lmsStorage';
import { LmsCourse, LmsModule, LmsLesson, LmsBatch } from '../lms/types/lmsTypes';
import { CheckoutModal } from '../lms/components/checkout/CheckoutModal';

interface CourseCurriculumDetailPageProps {
  courseId: string;
  onBack: () => void;
  onEnroll?: (courseId: string) => void;
  onRequestCallback?: (courseTitle: string) => void;
}

export const CourseCurriculumDetailPage: React.FC<CourseCurriculumDetailPageProps> = ({
  courseId,
  onBack,
  onEnroll,
  onRequestCallback
}) => {
  // Fetch actual course from LmsStorage (reactive with fallback)
  const course = useMemo(() => {
    const found = LmsStorage.getCourseById(courseId);
    if (found) return found;

    // Fallback: search by title or return first published course
    const all = LmsStorage.getCourses();
    return all.find(c => c.id === courseId || c.title.toLowerCase().includes(courseId.toLowerCase())) || all[0];
  }, [courseId]);

  // Scroll to top whenever course detail page opens
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [courseId]);

  // Accordion state: map of module.id -> boolean
  // Initially expand the first module by default
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (course?.modules?.[0]) {
      initial[course.modules[0].id] = true;
    }
    return initial;
  });

  // Schedule Seminar / Webinar Modal State
  const [showSeminarModal, setShowSeminarModal] = useState(false);
  const [seminarName, setSeminarName] = useState('');
  const [seminarEmail, setSeminarEmail] = useState('');
  const [seminarPhone, setSeminarPhone] = useState('');
  const [sessionType, setSessionType] = useState<'webinar' | 'seminar'>('webinar');
  const [scheduledSlot, setScheduledSlot] = useState('Upcoming Saturday • 11:00 AM - 12:30 PM IST');
  const [customDate, setCustomDate] = useState('');
  const [customTime, setCustomTime] = useState('11:00');
  const [seminarNotes, setSeminarNotes] = useState('');
  const [isSubmittingSeminar, setIsSubmittingSeminar] = useState(false);
  const [seminarBooked, setSeminarBooked] = useState(false);

  // Checkout Modal State & Batch Integration
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedBatchForCheckout, setSelectedBatchForCheckout] = useState<string | undefined>();
  const [webinarReserved, setWebinarReserved] = useState(false);

  // Batches for this course
  const courseBatches = useMemo(() => {
    const list = LmsStorage.getBatchesByCourseId(course?.id || '');
    if (list.length > 0) return list;
    return [
      {
        id: `batch_${course?.id || 'cur'}_w`,
        courseId: course?.id || '',
        batchName: 'Weekend Live Cohort (Batch 26-W)',
        schedulePattern: 'Sat & Sun • 10:00 AM - 1:00 PM IST',
        startDate: '2026-03-07',
        endDate: '2026-05-16',
        totalSeats: 30,
        occupiedSeats: 22,
        status: 'filling_fast' as const
      },
      {
        id: `batch_${course?.id || 'cur'}_e`,
        courseId: course?.id || '',
        batchName: 'Evening Fast-Track (Batch 26-E)',
        schedulePattern: 'Mon, Wed, Fri • 8:00 PM - 10:00 PM IST',
        startDate: '2026-03-16',
        endDate: '2026-05-08',
        totalSeats: 25,
        occupiedSeats: 14,
        status: 'open' as const
      }
    ];
  }, [course?.id]);

  if (!course) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-[#F8FAFC]">
        <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Course Not Found</h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md">
          The requested course curriculum is not available or has not been published yet.
        </p>
        <button
          onClick={onBack}
          className="mt-6 px-6 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-bold hover:bg-[#1D4ED8] transition-colors"
        >
          Return to All Courses
        </button>
      </div>
    );
  }

  const modules = course.modules || [];
  const totalChapters = modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);

  // Toggle single module
  const toggleModule = (modId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [modId]: !prev[modId]
    }));
  };

  // Expand all / collapse all
  const allExpanded = modules.length > 0 && modules.every(m => expandedModules[m.id]);
  const toggleAll = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    modules.forEach(m => {
      updated[m.id] = nextState;
    });
    setExpandedModules(updated);
  };

  const handleEnrollClick = (batchId?: string | React.MouseEvent) => {
    if (typeof batchId === 'string') {
      setSelectedBatchForCheckout(batchId);
    }
    setShowCheckoutModal(true);
  };

  const handleScheduleSeminar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seminarName.trim() || !seminarPhone.trim()) {
      alert('Please enter your full name and phone number.');
      return;
    }
    setIsSubmittingSeminar(true);
    setTimeout(() => {
      const slot = scheduledSlot === 'custom' 
        ? `${customDate || 'Selected date'} at ${customTime || '11:00 AM'}` 
        : scheduledSlot;

      LmsStorage.addScheduledSeminar({
        courseId: course.id,
        courseTitle: course.title,
        studentName: seminarName.trim(),
        email: seminarEmail.trim() || 'student@amizent.com',
        phone: seminarPhone.trim(),
        sessionType,
        scheduledSlot: slot,
        customDate: scheduledSlot === 'custom' ? customDate : undefined,
        customTime: scheduledSlot === 'custom' ? customTime : undefined,
        notes: seminarNotes.trim()
      });
      setIsSubmittingSeminar(false);
      setSeminarBooked(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F172A] font-sans pb-20 selection:bg-[#2563EB] selection:text-white">
      
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#2563EB] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Courses</span>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-block text-xs font-semibold text-slate-400">
              {course.category}
            </span>
            <button
              onClick={() => setShowSeminarModal(true)}
              className="px-3.5 py-2 rounded-full border border-[#2563EB] bg-white text-[#2563EB] hover:bg-blue-50/60 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 shadow-2xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Seminar</span>
            </button>
            <button
              onClick={handleEnrollClick}
              className="px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-8">
        
        {/* ========================================================================= */}
        {/* SECTION A: HERO SECTION                                                   */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] border border-slate-200/80 p-6 sm:p-10 shadow-[0_15px_45px_rgba(20,50,90,0.05)] relative overflow-hidden">
          {/* Ambient luminous glow circles */}
          <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-blue-100/60 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-sky-100/60 blur-[90px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left 7 cols: Title, Metadata, CTA buttons */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#EBF4FF] text-[#2563EB] text-[11px] font-black tracking-wider uppercase">
                  {course.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-black tracking-wider uppercase">
                  {course.level} Level
                </span>
                {course.badge && (
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 text-[11px] font-black tracking-wider uppercase">
                    {course.badge}
                  </span>
                )}
              </div>

              {/* Title & Short Description */}
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] tracking-tight leading-[1.2]">
                  {course.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl">
                  {course.shortDescription || course.description}
                </p>
              </div>

              {/* 4 Quick Stat Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-[#F8FAFD] border border-slate-200/70">
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">Duration</span>
                  <div className="flex items-center gap-1.5 mt-0.5 font-bold text-xs sm:text-sm text-slate-800">
                    <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{course.durationHours} Hours</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#F8FAFD] border border-slate-200/70">
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">Modules</span>
                  <div className="flex items-center gap-1.5 mt-0.5 font-bold text-xs sm:text-sm text-slate-800">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{modules.length} Modules</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#F8FAFD] border border-slate-200/70">
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">Lessons</span>
                  <div className="flex items-center gap-1.5 mt-0.5 font-bold text-xs sm:text-sm text-slate-800">
                    <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{totalChapters} Chapters</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#F8FAFD] border border-slate-200/70">
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">Learners</span>
                  <div className="flex items-center gap-1.5 mt-0.5 font-bold text-xs sm:text-sm text-slate-800">
                    <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{course.enrolledCount?.toLocaleString() || '1,200+'}</span>
                  </div>
                </div>
              </div>

              {/* Instructor snippet */}
              <div className="flex items-center gap-3 pt-1">
                <img
                  src={course.instructorAvatar || 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250'}
                  alt={course.instructorName}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-100 shrink-0"
                />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">{course.instructorName}</div>
                  <div className="text-[11px] text-slate-500">{course.instructorTitle || 'Principal Technical Mentor'}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={handleEnrollClick}
                  className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white font-bold text-sm shadow-[0_8px_25px_rgba(37,99,235,0.3)] transition-all cursor-pointer active:scale-98"
                >
                  Enroll Now
                </button>

                <button
                  type="button"
                  onClick={() => setShowSeminarModal(true)}
                  className="px-6 py-3.5 rounded-full border-2 border-[#2563EB] bg-white text-[#2563EB] hover:bg-blue-50/70 font-bold text-sm transition-all cursor-pointer shadow-2xs flex items-center gap-2 active:scale-98"
                >
                  <Calendar className="w-4 h-4 text-[#2563EB]" />
                  <span>Schedule Seminar / Webinar</span>
                </button>
              </div>

            </div>

            {/* Right 5 cols: Large Course Banner Card & Video Preview Trigger */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-900 group">
                <img
                  src={course.bannerImage || course.thumbnail}
                  alt={course.title}
                  className="w-full h-64 sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent flex flex-col justify-end p-6 text-white space-y-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider self-start">
                    Verified Syllabus
                  </span>
                  <div className="text-sm font-bold text-slate-100">
                    Comprehensive Hands-on Curriculum
                  </div>
                  <div className="text-xs text-blue-150/90 font-medium pt-1 text-slate-200">
                    Interactive video lectures, practical labs &amp; materials unlocked upon course enrollment.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION A.2: LIVE COHORT BATCHES & DEMO WEBINAR BANNER (NEW PRD ALIGNMENT) */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          {/* 1. Free Demo Webinar Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 p-6 sm:p-7 text-white shadow-xl border border-blue-500/20">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Video className="w-3 h-3 text-blue-300" />
                    <span>Free Live Demo Webinar</span>
                  </span>
                  <span className="text-[11px] text-amber-300 font-bold">
                    • Saturday 6:00 PM - 7:30 PM IST
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black tracking-tight text-white">
                  Join Free Masterclass: Live Lab Architecture &amp; System Walkthrough
                </h3>
                <p className="text-xs text-slate-300 font-normal max-w-2xl">
                  Get a first-hand look at the live mentor lab setup, curriculum milestones, and industry interview preparation. Live Q&amp;A included.
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-3">
                {webinarReserved ? (
                  <div className="px-5 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Seat Confirmed • Calendar Link Sent</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setWebinarReserved(true);
                      LmsStorage.addScheduledSeminar({
                        courseId: course.id,
                        courseTitle: course.title,
                        studentName: LmsStorage.getCurrentUser()?.name || 'Guest Learner',
                        email: LmsStorage.getCurrentUser()?.email || 'learner@amizent.com',
                        phone: '+91 98765 43210',
                        sessionType: 'webinar',
                        scheduledSlot: 'Upcoming Saturday 6:00 PM IST'
                      });
                    }}
                    className="px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/30 transition-all cursor-pointer flex items-center gap-2 active:scale-98"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Reserve Free Seat (1-Click)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 2. Live Cohort Batches Card */}
          <div className="bg-white rounded-[32px] sm:rounded-[36px] border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider block">
                  Interactive Cohorts
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#0F172A] tracking-tight mt-0.5">
                  Upcoming Live Batches &amp; Seats Status
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Small batch sizes (max 30 seats) with dedicated doubt clearing and mock interviews.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200/60 self-start sm:self-auto">
                <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Next Cohort Starts March 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courseBatches.map(batch => {
                const seatsLeft = Math.max(1, batch.totalSeats - batch.occupiedSeats);
                const percentFull = Math.round((batch.occupiedSeats / batch.totalSeats) * 100);

                return (
                  <div
                    key={batch.id}
                    className="p-5 rounded-2xl border border-slate-200/80 bg-[#F9FBFE] hover:bg-white hover:border-blue-300 transition-all duration-200 shadow-2xs space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-[#0F172A]">
                          {batch.batchName}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          batch.status === 'filling_fast'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200/80'
                            : 'bg-emerald-100 text-emerald-800 border border-emerald-200/80'
                        }`}>
                          {seatsLeft} Seats Left
                        </span>
                      </div>

                      <div className="space-y-1 text-xs text-slate-600">
                        <div className="flex items-center gap-2 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>Starts: <strong className="text-slate-800">{batch.startDate}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 font-medium">
                          <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>Timing: <strong className="text-slate-800">{batch.schedulePattern}</strong></span>
                        </div>
                      </div>

                      {/* Seat Occupancy Progress Bar */}
                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>Cohort Fill Status:</span>
                          <span>{batch.occupiedSeats} / {batch.totalSeats} seats filled ({percentFull}%)</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              percentFull > 80 ? 'bg-amber-500' : 'bg-[#2563EB]'
                            }`}
                            style={{ width: `${percentFull}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEnrollClick(batch.id)}
                      className="w-full py-2.5 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 hover:border-[#2563EB] text-[#2563EB] font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-2xs"
                    >
                      <span>Lock Seat in this Batch</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION B: COURSE OVERVIEW                                                */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-8">
          <div>
            <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider block">
              Program Architecture
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight mt-1">
              Course Overview &amp; Learning Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* 1. About This Course */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-[#0F172A] uppercase tracking-wide flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2563EB]" />
                <span>About This Course</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {course.description || course.shortDescription}
              </p>
            </div>

            {/* 2. Who Should Join */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-[#0F172A] uppercase tracking-wide flex items-center gap-2">
                <Users className="w-4 h-4 text-[#2563EB]" />
                <span>Who Should Join This Course</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {course.eligibility || 'College Students (B.Tech / BE / BCA / MCA), early-career developers, working professionals looking to upskill, and aspiring enterprise cloud engineers.'}
              </p>
            </div>

            {/* 3. What You Will Learn / Learning Outcomes */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-[#0F172A] uppercase tracking-wide flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>What You Will Learn</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {(course.learningOutcomes || [
                  'Master end-to-end production architecture with hands-on labs',
                  'Deploy scalable solutions compliant with industry standards',
                  'Build real-world capstone portfolio projects verified by mentors'
                ]).map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                      ✓
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Skills You Will Develop & Tags */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-[#0F172A] uppercase tracking-wide flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <span>Skills You Will Develop</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {(course.tags || ['Enterprise Architecture', 'Cloud Services', 'Production Deployment', 'Clean-Core Standards']).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-[#2563EB] text-slate-700 text-xs font-semibold transition-colors border border-slate-200/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Course Prerequisites */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Prerequisites / Requirements:
                </span>
                <p className="text-xs text-slate-600">
                  Basic programming fundamentals in any language. All specialized architecture frameworks and tooling will be taught from the ground up.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION C: DETAILED CURRICULUM (MODULE-WISE & CHAPTER-WISE STRUCTURE)     */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-6">
          
          {/* Section Header with Expand/Collapse All toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider block">
                Syllabus Breakdown
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight mt-0.5">
                Detailed Course Curriculum
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                {modules.length} Modules • {totalChapters} Chapters • {course.durationHours} Hours Total Study Duration
              </p>
            </div>

            <button
              type="button"
              onClick={toggleAll}
              className="px-4 py-2 rounded-full border border-slate-200 hover:border-[#2563EB] text-xs font-bold text-slate-700 hover:text-[#2563EB] transition-colors cursor-pointer self-start sm:self-auto shadow-2xs"
            >
              {allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}
            </button>
          </div>

          {/* Module-wise Accordion List */}
          {modules.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              Curriculum modules are being finalized by the instructor. Check back soon.
            </div>
          ) : (
            <div className="space-y-4">
              {modules.map((mod, modIdx) => {
                const isExpanded = expandedModules[mod.id] ?? false;
                const chapterCount = mod.lessons?.length || 0;

                return (
                  <div
                    key={mod.id}
                    className={`rounded-2xl sm:rounded-3xl border transition-all duration-200 overflow-hidden ${
                      isExpanded 
                        ? 'border-[#BFDBFE] bg-white shadow-sm ring-1 ring-[#2563EB]/10' 
                        : 'border-slate-200/80 bg-[#F9FBFE] hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    {/* Module Accordion Header */}
                    <button
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer select-none transition-colors"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0 pr-4">
                        <div className={`w-8 sm:w-9 h-8 sm:h-9 rounded-xl flex items-center justify-center text-xs font-black shrink-0 transition-colors ${
                          isExpanded ? 'bg-[#2563EB] text-white shadow-xs' : 'bg-blue-100/70 text-[#2563EB]'
                        }`}>
                          {String(modIdx + 1).padStart(2, '0')}
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-[#0F172A] tracking-tight leading-snug">
                            {mod.title}
                          </h3>
                          {mod.description && (
                            <p className="text-xs text-slate-500 font-normal line-clamp-1 mt-0.5">
                              {mod.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline-block text-xs font-semibold text-slate-500">
                          {chapterCount} {chapterCount === 1 ? 'Chapter' : 'Chapters'}
                        </span>
                        {mod.duration && (
                          <span className="hidden md:inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            {mod.duration}
                          </span>
                        )}
                        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </button>

                    {/* Expandable Chapter List */}
                    {isExpanded && (
                      <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-1 border-t border-slate-100 divide-y divide-slate-100">
                        {mod.lessons.map((lesson, lessonIdx) => {
                          return (
                            <div 
                              key={lesson.id}
                              className="py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                            >
                              {/* Chapter Details */}
                              <div className="flex items-start gap-3 min-w-0 flex-1">
                                <div className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {modIdx + 1}.{lessonIdx + 1}
                                </div>
                                <div className="space-y-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-slate-900 text-xs sm:text-[13px]">
                                      {lesson.title}
                                    </span>
                                    {/* Content Type Badge */}
                                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] font-bold text-[10px] uppercase">
                                      {lesson.type || 'video'}
                                    </span>
                                  </div>
                                  <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-2">
                                    {lesson.summary || lesson.description || 'Hands-on module lecture with industry practical framework application.'}
                                  </p>
                                </div>
                              </div>

                              {/* Syllabus Duration & Unlocked in My Courses Badge */}
                              <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center pl-9 sm:pl-0">
                                {lesson.durationMinutes > 0 && (
                                  <span className="flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200/60 px-2.5 py-0.5 rounded-md">
                                    <Clock className="w-3 h-3 text-slate-400" />
                                    <span>{lesson.durationMinutes}m</span>
                                  </span>
                                )}
                                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 bg-slate-100/70 px-2.5 py-1 rounded-md border border-slate-200/50">
                                  <Lock className="w-3 h-3 text-slate-400" />
                                  <span>Unlocked in My Courses</span>
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* SECTION D: COURSE CTA SECTION                                             */}
        {/* ========================================================================= */}
        <div className="rounded-[32px] sm:rounded-[36px] bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E3A8A] text-white p-8 sm:p-12 shadow-xl border border-slate-800 text-center relative overflow-hidden space-y-5">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-3">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-[#93C5FD] text-xs font-black uppercase tracking-wider inline-block">
              Start Your Certification
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Ready to Master This Curriculum?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Join thousands of learners achieving top software and cloud engineering jobs. Enroll today to access all modules, hands-on labs, and verified certificates.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleEnrollClick}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white font-bold text-sm shadow-[0_8px_25px_rgba(37,99,235,0.4)] transition-all cursor-pointer active:scale-95"
            >
              Enroll Now in This Course
            </button>

            <button
              type="button"
              onClick={() => setShowSeminarModal(true)}
              className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm transition-all cursor-pointer flex items-center gap-2 active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Seminar / Webinar</span>
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* SCHEDULE SEMINAR & WEBINAR INTERACTIVE MODAL                              */}
      {/* ========================================================================= */}
      {showSeminarModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[32px] sm:rounded-[36px] border border-slate-100 shadow-2xl w-full max-w-lg p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#0B1B2B] tracking-tight">
                    Schedule Seminar / Webinar
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {course.title}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowSeminarModal(false);
                  setSeminarBooked(false);
                }}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {seminarBooked ? (
              <div className="py-6 text-center space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-black text-slate-900">
                    Seminar / Webinar Scheduled!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900">{seminarName}</strong>. Your session for <strong className="text-[#2563EB]">{course.title}</strong> has been confirmed.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-slate-200/80 text-left text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Session Format:</span>
                    <span className="font-bold text-slate-900 capitalize">{sessionType === 'webinar' ? 'Live Online Webinar' : 'Technical Seminar'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Scheduled Slot:</span>
                    <span className="font-bold text-[#2563EB]">{scheduledSlot === 'custom' ? `${customDate} at ${customTime}` : scheduledSlot}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Confirmation Sent To:</span>
                    <span className="font-bold text-slate-900">{seminarPhone}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowSeminarModal(false);
                    setSeminarBooked(false);
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleScheduleSeminar} className="space-y-4 text-left">
                {/* 1. Format Choice: Webinar vs Seminar */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">
                    Choose Session Format
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSessionType('webinar')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        sessionType === 'webinar'
                          ? 'border-[#2563EB] bg-blue-50/60 shadow-xs ring-1 ring-[#2563EB]'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold text-xs text-[#0B1B2B]">
                        <Video className={`w-3.5 h-3.5 ${sessionType === 'webinar' ? 'text-[#2563EB]' : 'text-slate-500'}`} />
                        <span>Live Webinar</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Interactive online session
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSessionType('seminar')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        sessionType === 'seminar'
                          ? 'border-[#2563EB] bg-blue-50/60 shadow-xs ring-1 ring-[#2563EB]'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold text-xs text-[#0B1B2B]">
                        <Users className={`w-3.5 h-3.5 ${sessionType === 'seminar' ? 'text-[#2563EB]' : 'text-slate-500'}`} />
                        <span>Campus Seminar</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        In-person tech workshop
                      </div>
                    </button>
                  </div>
                </div>

                {/* 2. Schedule Slot Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">
                    Select Preferred Schedule Slot
                  </label>
                  <select
                    value={scheduledSlot}
                    onChange={(e) => setScheduledSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-900 focus:bg-white focus:border-[#2563EB] outline-none transition-all"
                  >
                    <option value="Upcoming Saturday • 11:00 AM - 12:30 PM IST">📅 Upcoming Saturday • 11:00 AM - 12:30 PM IST</option>
                    <option value="Upcoming Sunday • 4:00 PM - 5:30 PM IST">📅 Upcoming Sunday • 4:00 PM - 5:30 PM IST</option>
                    <option value="Upcoming Wednesday • 7:00 PM - 8:30 PM IST">📅 Upcoming Wednesday • 7:00 PM - 8:30 PM IST</option>
                    <option value="custom">📅 Choose Custom Date &amp; Time</option>
                  </select>
                </div>

                {/* Custom Date & Time if selected */}
                {scheduledSlot === 'custom' && (
                  <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-blue-50/40 border border-blue-100 animate-in fade-in">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Select Date</label>
                      <input
                        type="date"
                        required
                        value={customDate}
                        onChange={(e) => setCustomDate(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Select Time</label>
                      <input
                        type="time"
                        required
                        value={customTime}
                        onChange={(e) => setCustomTime(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* 3. Attendee Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={seminarName}
                      onChange={(e) => setSeminarName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#2563EB] outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      value={seminarPhone}
                      onChange={(e) => setSeminarPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#2563EB] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={seminarEmail}
                    onChange={(e) => setSeminarEmail(e.target.value)}
                    placeholder="name@example.com (for calendar invite)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#2563EB] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700">Questions or Topics (Optional)</label>
                  <input
                    type="text"
                    value={seminarNotes}
                    onChange={(e) => setSeminarNotes(e.target.value)}
                    placeholder="e.g. Career switch, prerequisites, placement assistance..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#2563EB] outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmittingSeminar}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 disabled:opacity-60"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{isSubmittingSeminar ? 'Scheduling...' : 'Confirm & Schedule Seminar'}</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* AmIzent Enterprise Checkout Modal */}
      {showCheckoutModal && (
        <CheckoutModal
          course={course}
          isOpen={showCheckoutModal}
          initialBatchId={selectedBatchForCheckout}
          onClose={() => {
            setShowCheckoutModal(false);
            setSelectedBatchForCheckout(undefined);
          }}
          onSuccess={(order) => {
            setShowCheckoutModal(false);
            if (onEnroll) {
              onEnroll(course.id);
            }
          }}
        />
      )}

    </div>
  );
};
