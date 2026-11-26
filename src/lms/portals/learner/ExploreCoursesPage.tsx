import React, { useState } from 'react';
import { 
  Search, 
  Star, 
  Clock, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Phone, 
  Video, 
  ChevronDown, 
  ChevronUp, 
  X, 
  Check, 
  Flame,
  FileCheck2,
  GraduationCap,
  Play
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LmsStorage } from '../../storage/lmsStorage';
import { CourseFormat, LmsCourse, LmsView } from '../../types/lmsTypes';

interface ExploreProps {
  onSelectCourse: (courseId: string) => void;
  onNavigateToPlayer: (courseId: string) => void;
  onSelectView: (view: LmsView) => void;
}

// High-resolution modern SaaS course banner graphics
const COURSE_SAAS_IMAGES: Record<string, string> = {
  course_ai_agents: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
  course_databricks_genai: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  course_genai_practitioner: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
  course_sap_analytics_cloud: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  course_sap_datasphere: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
  course_sap_joule_business_ai: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
  course_sap_s4hana: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
  course_snowflake_modelling_ai: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
  course_cloud_security: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
  course_clixie_interactive: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
  course_live_genai: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800',
  course_clean_abap: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
};

// Course Card Badges & Headlines matching AmIzent authentic curriculum
const COURSE_CARD_META: Record<string, { badge1: string; badge2: string; headline: string }> = {
  course_ai_agents: {
    badge1: 'AI & FORWARD DEPLOYED',
    badge2: 'ALL DEGREES / PROS',
    headline: 'AI Engineering and Forward Deployed Engineering (FDE)'
  },
  course_databricks_genai: {
    badge1: 'DATA & LAKEHOUSE',
    badge2: 'DELTA LAKE & SPARK',
    headline: 'Data Engineering and Generative AI on Databricks'
  },
  course_genai_practitioner: {
    badge1: 'PRACTITIONER TRACK',
    badge2: 'CLAUDE & OPENAI',
    headline: 'Generative AI Practitioner: From Prompts to Agents'
  },
  course_sap_analytics_cloud: {
    badge1: 'SAP CLOUD ANALYTICS',
    badge2: 'REPORTING & PLANNING',
    headline: 'SAP Analytics Cloud: Reporting and Planning'
  },
  course_sap_datasphere: {
    badge1: 'ENTERPRISE DATA FABRIC',
    badge2: 'BDC & DATASPHERE',
    headline: 'SAP Business Data Cloud and SAP Datasphere'
  },
  course_sap_joule_business_ai: {
    badge1: 'SAP BUSINESS AI',
    badge2: 'JOULE STUDIO & BTP',
    headline: 'SAP Joule Studio and SAP Business AI'
  },
  course_sap_s4hana: {
    badge1: 'S/4HANA EMBEDDED',
    badge2: 'CDS VIEWS & FIORI',
    headline: 'S/4HANA Embedded Analytics with CDS Views'
  },
  course_snowflake_modelling_ai: {
    badge1: 'SNOWFLAKE & CORTEX',
    badge2: 'DATA VAULT & AI',
    headline: 'Snowflake Data Modelling and AI'
  }
};

// Next batch schedule mock data
const COURSE_BATCH_INFO: Record<string, { nextBatch: string; seatsLeft: number; schedule: string }> = {
  course_ai_agents: { nextBatch: 'Starts soon', seatsLeft: 4, schedule: 'Weekend & Evening' },
  course_databricks_genai: { nextBatch: 'Starts Monday', seatsLeft: 5, schedule: 'Flexible Batch' },
  course_genai_practitioner: { nextBatch: 'Starts this weekend', seatsLeft: 6, schedule: 'Weekend Cohort' },
  course_sap_analytics_cloud: { nextBatch: 'Starts soon', seatsLeft: 4, schedule: 'Evening Batch' },
  course_sap_datasphere: { nextBatch: 'Starts next week', seatsLeft: 3, schedule: 'Masterclass Batch' },
  course_sap_joule_business_ai: { nextBatch: 'Starts 20th Dec', seatsLeft: 5, schedule: 'Weekend Masterclass' },
  course_sap_s4hana: { nextBatch: 'Starts Monday', seatsLeft: 6, schedule: 'Flexible Batch' },
  course_snowflake_modelling_ai: { nextBatch: 'Starts next week', seatsLeft: 4, schedule: 'Weekend & Evening' }
};

export const ExploreCoursesPage: React.FC<ExploreProps> = ({
  onSelectCourse,
  onNavigateToPlayer,
  onSelectView
}) => {
  const { currentUser } = useAuth();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedFormat, setSelectedFormat] = useState<CourseFormat | 'all'>('all');

  // Modal states
  const [callbackCourse, setCallbackCourse] = useState<LmsCourse | null>(null);
  const [callbackSuccess, setCallbackSuccess] = useState(false);
  const [demoCourse, setDemoCourse] = useState<LmsCourse | null>(null);
  const [demoSuccess, setDemoSuccess] = useState(false);

  // Form states for modals
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbTime, setCbTime] = useState('Morning (10 AM - 1 PM)');
  const [demoDate, setDemoDate] = useState('Saturday 10:00 AM');

  const courses = LmsStorage.getCourses();

  const categories = [
    'All',
    'Artificial Intelligence',
    'Data & AI Engineering',
    'Generative AI & Agentic Systems',
    'Enterprise ERP & Cloud'
  ];

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesFormat = selectedFormat === 'all' || c.format === selectedFormat;
    return matchesSearch && matchesCategory && matchesFormat;
  });

  const handleEnroll = (e: React.MouseEvent, courseId: string) => {
    e.stopPropagation();
    if (currentUser) {
      LmsStorage.enrollUserInCourse(currentUser.id, courseId);
      onNavigateToPlayer(courseId);
    }
  };

  const handleOpenCurriculum = (e: React.MouseEvent, course: LmsCourse) => {
    e.stopPropagation();
    onSelectCourse(course.id);
    onSelectView('course_details');
  };

  const handleOpenCallback = (e: React.MouseEvent, course: LmsCourse) => {
    e.stopPropagation();
    setCallbackCourse(course);
    setCallbackSuccess(false);
    setCbName(currentUser?.name || '');
    setCbPhone('');
  };

  const handleOpenDemo = (e: React.MouseEvent, course: LmsCourse) => {
    e.stopPropagation();
    setDemoCourse(course);
    setDemoSuccess(false);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbPhone.trim()) return;
    setCallbackSuccess(true);
    setTimeout(() => {
      setCallbackCourse(null);
      setCallbackSuccess(false);
    }, 2200);
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSuccess(true);
    setTimeout(() => {
      setDemoCourse(null);
      setDemoSuccess(false);
    }, 2200);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-[1700px] mx-auto select-none pb-16">
      
      {/* Header - Compact & Sleek */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-[#0B1B2B] tracking-tight">
              Explore Courses
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-[#EBF4FF] text-[#2B62EE] text-[10px] font-bold">
              {courses.length} Certified Tracks
            </span>
          </div>
          <p className="text-xs text-[#758EA8] font-medium mt-0.5">
            Self-paced deep-dives, live masterclasses, and blended enterprise sandboxes with verified certificates.
          </p>
        </div>
      </div>

      {/* Filters & Search Toolbar in Frosted Glass Pill */}
      <div className="bg-white/75 backdrop-blur-2xl rounded-[32px] p-5 sm:p-6 border border-white/90 shadow-[0_15px_40px_rgba(20,50,90,0.05),inset_0_1px_2px_rgba(255,255,255,0.95)] flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        
        {/* Search */}
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-slate-200/80 bg-white/80 text-[#0B1B2B] focus-within:border-[#2B62EE] w-full md:w-80 shadow-xs transition-all">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by skill, topic, tech..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border-none text-xs outline-none font-medium placeholder:text-slate-400"
          />
        </div>

        {/* Format Selector Pills (Black capsule for active) */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-[#F0F5FD]/80 backdrop-blur-md rounded-full border border-white/80">
          {(['all', 'blended', 'self_paced', 'live'] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setSelectedFormat(fmt)}
              className={`px-4 py-1.5 rounded-full text-xs font-black capitalize transition-all cursor-pointer ${
                selectedFormat === fmt
                  ? 'bg-[#0B1B2B] text-white shadow-xs'
                  : 'text-slate-500 hover:text-[#0B1B2B]'
              }`}
            >
              {fmt === 'all' ? 'All Formats' : fmt.replace('_', '-')}
            </button>
          ))}
        </div>

      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#2B62EE] to-[#1E56D0] text-white shadow-[0_6px_18px_rgba(43,98,238,0.25)]'
                : 'bg-white/80 backdrop-blur-md text-[#758EA8] hover:text-[#0B1B2B] border border-white/90 shadow-xs'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course Grid: Exact Cards matching reference screenshot media_1795669553606_3980969a.png */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9">
        {filteredCourses.map((course) => {
          const courseImg = COURSE_SAAS_IMAGES[course.id] || course.thumbnail || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800';
          const cardMeta = COURSE_CARD_META[course.id] || {
            badge1: 'CERTIFIED TRACK',
            badge2: 'ALL ROLES',
            headline: course.title
          };
          const batchInfo = COURSE_BATCH_INFO[course.id] || {
            nextBatch: 'Starts soon',
            seatsLeft: 5,
            schedule: 'Weekend Cohort'
          };

          return (
            <div
              key={course.id}
              className="relative group transition-all duration-300"
            >
              {/* 1. Mint Green Circle Accent Shape behind top-left */}
              <div className="w-28 h-28 rounded-full bg-[#6EE7B7]/45 absolute -top-5 -left-5 -z-10 pointer-events-none transition-transform group-hover:scale-110 duration-300" />

              {/* 2. Yellow Diagonal Stripes Accent Shape behind bottom-left */}
              <div className="absolute -bottom-5 -left-5 w-24 h-24 -z-10 pointer-events-none opacity-60">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-amber-400 stroke-current stroke-[4]">
                  <line x1="10" y1="90" x2="90" y2="10" />
                  <line x1="25" y1="95" x2="95" y2="25" />
                  <line x1="40" y1="100" x2="100" y2="40" />
                  <line x1="5" y1="75" x2="75" y2="5" />
                </svg>
              </div>

              {/* 3. Main Card Container (Pure White with Crisp Rounded Borders) */}
              <div className="bg-white rounded-[32px] p-6 sm:p-7 shadow-[0_15px_40px_rgba(20,50,90,0.06)] border border-slate-100 flex flex-col justify-between h-full hover:shadow-[0_25px_60px_rgba(37,99,235,0.12)] hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
                
                <div>
                  {/* Large SaaS Course Banner Image at Top */}
                  <div 
                    onClick={() => onSelectCourse(course.id)}
                    className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-slate-900 mb-4 cursor-pointer group/img"
                  >
                    <img
                      src={courseImg}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/25 pointer-events-none" />

                    {/* Floating Category & Duration Pills */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider border border-white/20">
                        {course.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2563EB] text-[10px] font-bold shadow-xs">
                        {course.durationHours}h Program
                      </span>
                    </div>

                    {/* Play Icon on Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <div className="w-11 h-11 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg transform group-hover/img:scale-110 transition-transform">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Course Headline / Title */}
                  <div className="mb-4">
                    <h3 
                      onClick={() => onSelectCourse(course.id)}
                      className="text-lg sm:text-[19px] font-black text-[#0F172A] leading-snug group-hover:text-[#2563EB] transition-colors cursor-pointer line-clamp-2"
                    >
                      {cardMeta.headline || course.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {course.shortDescription || course.description}
                    </p>
                  </div>
                </div>

                <div>
                  {/* Next Batch Row */}
                  <div className="flex items-center justify-between pb-5 border-b border-slate-100 text-xs mb-5">
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                        NEXT BATCH
                      </div>
                      <div className="text-sm font-black text-[#0F172A]">
                        {batchInfo.nextBatch}
                      </div>
                    </div>
                  </div>

                  {/* Two Action Buttons matching media_1795669553606_3980969a.png */}
                  <div className="space-y-2.5">
                    {/* Primary Button: Request Callback */}
                    <button
                      type="button"
                      onClick={(e) => handleOpenCallback(e, course)}
                      className="w-full py-3.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-[0_6px_20px_rgba(37,99,235,0.25)] transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <span>Request Callback</span>
                    </button>

                    {/* Secondary Button: Know More */}
                    <button
                      type="button"
                      onClick={(e) => handleOpenCurriculum(e, course)}
                      className="w-full py-3 px-4 rounded-xl bg-white border border-[#2563EB] text-[#2563EB] hover:bg-blue-50/50 font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <span>Know More</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* REQUEST CALLBACK MODAL                                                    */}
      {/* ========================================================================= */}
      {callbackCourse && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-2xl w-full max-w-md p-6 sm:p-7 space-y-5 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#EBF4FF] text-[#2563EB] flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[#0B1B2B]">Request a Callback</h3>
                  <p className="text-[11px] text-slate-400">Speak with an AmIzent program advisor</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCallbackCourse(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {callbackSuccess ? (
              <div className="text-center py-6 space-y-3 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-base font-black text-[#0B1B2B]">Callback Confirmed!</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Thank you! An enterprise advisor will call you at <strong>{cbPhone}</strong> during your preferred slot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Target Program</span>
                  <strong className="text-[#0B1B2B]">{callbackCourse.title}</strong>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0B1B2B] outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0B1B2B] outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Preferred Time Slot</label>
                  <select
                    value={cbTime}
                    onChange={(e) => setCbTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0B1B2B] outline-none focus:border-[#2563EB] bg-white cursor-pointer"
                  >
                    <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                    <option value="Afternoon (2 PM - 5 PM)">Afternoon (2 PM - 5 PM)</option>
                    <option value="Evening (6 PM - 9 PM)">Evening (6 PM - 9 PM)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  Confirm Callback Request
                </button>
              </form>
            )}

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DEMO VIDEO MODAL (Interactive Preview Player)                             */}
      {/* ========================================================================= */}
      {demoCourse && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
          <div className="bg-[#0B1528] rounded-[32px] max-w-3xl w-full border border-slate-700 shadow-2xl overflow-hidden text-white flex flex-col animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-4 bg-gradient-to-r from-[#0F1E36] to-[#0B1528]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-wider border border-blue-500/30">
                    Free Course Preview
                  </span>
                  <span className="text-xs text-slate-400 font-mono">15 Min Masterclass Preview</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-white">{demoCourse.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">Instructor: {demoCourse.instructorName}</p>
              </div>
              <button
                type="button"
                onClick={() => setDemoCourse(null)}
                className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Screen Area */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0"
                title={`${demoCourse.title} Demo Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Highlights & Actions */}
            <div className="p-5 sm:p-6 bg-[#0B1528] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Real architecture walkthrough</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Interactive code sandbox demo</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Verified course certificate</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    const c = demoCourse;
                    setDemoCourse(null);
                    if (c) {
                      onSelectCourse(c.id);
                      onSelectView('course_details');
                    }
                  }}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View Full Curriculum</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    const cId = demoCourse.id;
                    setDemoCourse(null);
                    handleEnroll(e, cId);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-lg transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Enroll in Course</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
