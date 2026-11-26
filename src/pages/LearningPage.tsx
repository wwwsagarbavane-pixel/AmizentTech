import React, { useState } from 'react';
import { NavPage } from '../types';
import { learningPathsData } from '../data/learningData';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { AILearningMockup } from '../components/home/AILearningMockup';
import { CourseCurriculumDetailPage } from './CourseCurriculumDetailPage';
import { 
  Sparkles, 
  Compass, 
  BookOpen, 
  Code2, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
  ChevronDown,
  Phone,
  Play,
  X,
  Check
} from 'lucide-react';

interface LearningPageProps {
  onNavigate: (page: NavPage) => void;
}

// High-resolution SaaS course banners
const PATH_SAAS_IMAGES: Record<string, string> = {
  'ai-engineering-fde': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
  'databricks-data-genai': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  'genai-practitioner': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
  'sap-analytics-cloud': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  'sap-datasphere-bdc': 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
  'sap-joule-business-ai': 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
  'sap-s4hana-embedded-analytics': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
  'snowflake-modelling-ai': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
  'ai-ml-engineering': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
  'sap-clean-core-s4hana': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
  'cloud-devops': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
  'fullstack-modern': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
  'data-analytics-bi': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  'cybersecurity-defense': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
  'tech-leadership': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800'
};

const PATH_CARD_META: Record<string, { badge1: string; badge2: string; headline: string; nextBatch: string; videoUrl: string }> = {
  'ai-engineering-fde': {
    badge1: 'AI & FORWARD DEPLOYED',
    badge2: 'ALL DEGREES / PROS',
    headline: 'AI Engineering and Forward Deployed Engineering (FDE)',
    nextBatch: 'Starts soon',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'databricks-data-genai': {
    badge1: 'DATA & LAKEHOUSE',
    badge2: 'DELTA LAKE & SPARK',
    headline: 'Data Engineering and Generative AI on Databricks',
    nextBatch: 'Starts Monday',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'genai-practitioner': {
    badge1: 'PRACTITIONER TRACK',
    badge2: 'CLAUDE & OPENAI',
    headline: 'Generative AI Practitioner: From Prompts to Agents',
    nextBatch: 'Starts this weekend',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'sap-analytics-cloud': {
    badge1: 'SAP CLOUD ANALYTICS',
    badge2: 'REPORTING & PLANNING',
    headline: 'SAP Analytics Cloud: Reporting and Planning',
    nextBatch: 'Starts soon',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'sap-datasphere-bdc': {
    badge1: 'ENTERPRISE DATA FABRIC',
    badge2: 'BDC & DATASPHERE',
    headline: 'SAP Business Data Cloud and SAP Datasphere',
    nextBatch: 'Starts next week',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'sap-joule-business-ai': {
    badge1: 'SAP BUSINESS AI',
    badge2: 'JOULE STUDIO & BTP',
    headline: 'SAP Joule Studio and SAP Business AI',
    nextBatch: 'Starts 20th Dec',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'sap-s4hana-embedded-analytics': {
    badge1: 'S/4HANA EMBEDDED',
    badge2: 'CDS VIEWS & FIORI',
    headline: 'S/4HANA Embedded Analytics with CDS Views',
    nextBatch: 'Starts Monday',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'snowflake-modelling-ai': {
    badge1: 'SNOWFLAKE & CORTEX',
    badge2: 'DATA VAULT & AI',
    headline: 'Snowflake Data Modelling and AI',
    nextBatch: 'Starts next week',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'ai-ml-engineering': {
    badge1: 'AI & FORWARD DEPLOYED',
    badge2: 'ALL DEGREES / PROS',
    headline: 'AI Engineering and Forward Deployed Engineering (FDE)',
    nextBatch: 'Starts soon',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  },
  'sap-clean-core-s4hana': {
    badge1: 'S/4HANA EMBEDDED',
    badge2: 'CDS VIEWS & FIORI',
    headline: 'S/4HANA Embedded Analytics with CDS Views',
    nextBatch: 'Starts Monday',
    videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
  }
};

const PATH_TO_COURSE_ID: Record<string, string> = {
  'ai-engineering-fde': 'course_ai_agents',
  'databricks-data-genai': 'course_databricks_genai',
  'genai-practitioner': 'course_genai_practitioner',
  'sap-analytics-cloud': 'course_sap_analytics_cloud',
  'sap-datasphere-bdc': 'course_sap_datasphere',
  'sap-joule-business-ai': 'course_sap_joule_business_ai',
  'sap-s4hana-embedded-analytics': 'course_sap_s4hana',
  'snowflake-modelling-ai': 'course_snowflake_modelling_ai',
  'ai-ml-engineering': 'course_ai_agents',
  'sap-clean-core-s4hana': 'course_sap_s4hana',
  'cloud-devops': 'course_databricks_genai',
  'fullstack-modern': 'course_genai_practitioner',
  'data-analytics-bi': 'course_snowflake_modelling_ai',
  'cybersecurity-defense': 'course_sap_datasphere',
  'tech-leadership': 'course_sap_joule_business_ai'
};

export const LearningPage: React.FC<LearningPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSyllabusPath, setSelectedSyllabusPath] = useState<any | null>(null);
  const [selectedDemoVideoPath, setSelectedDemoVideoPath] = useState<any | null>(null);
  const [selectedCurriculumCourseId, setSelectedCurriculumCourseId] = useState<string | null>(null);
  
  // Callback Request Modal State
  const [callbackPath, setCallbackPath] = useState<any | null>(null);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    setCallbackSuccess(true);
    setTimeout(() => {
      setCallbackPath(null);
      setCallbackSuccess(false);
      setCallbackPhone('');
      setCallbackName('');
    }, 2000);
  };

  const categories = [
    'All', 
    'Artificial Intelligence', 
    'Data & AI Engineering', 
    'Enterprise ERP & Cloud'
  ];

  const filteredPaths = selectedCategory === 'All'
    ? learningPathsData
    : learningPathsData.filter(p => p.category === selectedCategory);

  if (selectedCurriculumCourseId) {
    return (
      <div className="w-full pt-20 bg-[#F4F8FC]">
        <CourseCurriculumDetailPage
          courseId={selectedCurriculumCourseId}
          onBack={() => {
            setSelectedCurriculumCourseId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onEnroll={() => onNavigate('lms')}
          onRequestCallback={() => onNavigate('contact')}
        />
      </div>
    );
  }

  return (
    <div className="w-full pt-24 sm:pt-28 pb-20 bg-[#F6F9FD]">
      
      {/* ========================================================================= */}
      {/* 1. PRIMARY COURSES SHOWCASE: Immediate Cards Display at Top              */}
      {/* ========================================================================= */}
      <section className="pt-4 sm:pt-6 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header & Categories */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3FF] border border-[#BFDBFE] text-xs font-black text-[#2563EB] uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Certified Engineering Programs</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0B1B2B] tracking-tight">
                Explore Courses
              </h1>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#2563EB] text-white shadow-md'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid: 6 Course Cards matching modern SaaS layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9">
            {filteredPaths.map((path) => {
              const courseImg = PATH_SAAS_IMAGES[path.id] || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800';
              const cardMeta = PATH_CARD_META[path.id] || {
                badge1: 'CERTIFIED PROGRAM',
                badge2: 'ALL ROLES',
                headline: path.title,
                nextBatch: 'Starts soon',
                videoUrl: 'https://www.youtube-nocookie.com/embed/aircAruvnKk?autoplay=1&mute=0&rel=0'
              };

              return (
                <div
                  key={path.id}
                  className="relative group transition-all duration-300"
                >
                  {/* Subtle accent blur behind card */}
                  <div className="w-32 h-32 rounded-full bg-blue-400/10 absolute -top-4 -right-4 -z-10 pointer-events-none blur-2xl group-hover:bg-blue-400/20 transition-all duration-300" />

                  {/* Main Card Container (Pure White SaaS Style) */}
                  <div className="bg-white rounded-[28px] p-5 sm:p-6 shadow-[0_15px_40px_rgba(20,50,90,0.06)] border border-slate-100 flex flex-col justify-between h-full hover:shadow-[0_25px_60px_rgba(37,99,235,0.14)] hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
                    
                    <div>
                      {/* Large SaaS Course Banner Image at Top */}
                      <div 
                        onClick={() => {
                          const cId = PATH_TO_COURSE_ID[path.id] || 'course_ai_agents';
                          setSelectedCurriculumCourseId(cId);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-slate-900 mb-4 cursor-pointer group/img"
                      >
                        <img
                          src={courseImg}
                          alt={path.title}
                          className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/25 pointer-events-none" />

                        {/* Floating Category & Duration Pills */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                          <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider border border-white/20">
                            {path.category}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2563EB] text-[10px] font-bold shadow-xs">
                            {path.durationWeeks || '12 Weeks'}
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
                          onClick={() => {
                            const cId = PATH_TO_COURSE_ID[path.id] || 'course_ai_agents';
                            setSelectedCurriculumCourseId(cId);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-lg sm:text-[19px] font-black text-[#0F172A] leading-snug group-hover:text-[#2563EB] transition-colors cursor-pointer line-clamp-2"
                        >
                          {cardMeta.headline}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                          {path.title}
                        </p>
                      </div>
                    </div>

                    <div>
                      {/* Next Batch Row */}
                      <div className="flex items-center justify-between pb-4 border-b border-slate-100 text-xs mb-4">
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                            NEXT BATCH
                          </div>
                          <div className="text-sm font-black text-[#0F172A]">
                            {cardMeta.nextBatch}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons: Explore Curriculum & Demo Video */}
                      <div className="space-y-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            const cId = PATH_TO_COURSE_ID[path.id] || 'course_ai_agents';
                            setSelectedCurriculumCourseId(cId);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full py-3.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-[0_6px_20px_rgba(37,99,235,0.25)] transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Explore Curriculum</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedDemoVideoPath(path)}
                          className="w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] text-[#0F172A] hover:text-[#2563EB] hover:bg-blue-50/50 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                        >
                          <Play className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>Demo Video</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. The 4-Stage Capability Pipeline                                        */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#DCE7F2] border-t border-b border-[#C8D7E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B58A6] bg-[#EAF1F8] px-3 py-1 rounded-full border border-[#C8D7E8]">
              Proven Methodology
            </span>
            <h2 className="text-3xl font-extrabold text-[#12457F] mt-3">
              The 4-Stage Upskilling Cycle
            </h2>
            <p className="text-sm text-[#4A607A] mt-2">
              Every learner progresses through a systematic cadence ensuring retention and autonomy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#F8FBFF] border border-[#C8D7E8] rounded-2xl p-6 shadow-sm">
              <div className="text-2xl font-black text-[#8FAAC8] mb-2">01</div>
              <h3 className="text-lg font-bold text-[#12457F] mb-1">Discover</h3>
              <p className="text-xs text-[#4A607A] leading-relaxed">
                Objective skill assessments uncover exact competency baselines and highlight blind spots without pressure.
              </p>
            </div>

            <div className="bg-[#F8FBFF] border border-[#C8D7E8] rounded-2xl p-6 shadow-sm">
              <div className="text-2xl font-black text-[#1B58A6] mb-2">02</div>
              <h3 className="text-lg font-bold text-[#12457F] mb-1">Learn</h3>
              <p className="text-xs text-[#4A607A] leading-relaxed">
                Expert-led modular sessions and architectural breakdowns distill complex concepts into clear visual models.
              </p>
            </div>

            <div className="bg-[#F8FBFF] border border-[#C8D7E8] rounded-2xl p-6 shadow-sm">
              <div className="text-2xl font-black text-[#12457F] mb-2">03</div>
              <h3 className="text-lg font-bold text-[#12457F] mb-1">Practice</h3>
              <p className="text-xs text-[#4A607A] leading-relaxed">
                Hands-on sandboxes and code checkpoint challenges allow immediate tactile application of learned patterns.
              </p>
            </div>

            <div className="bg-[#F8FBFF] border border-[#C8D7E8] rounded-2xl p-6 shadow-sm">
              <div className="text-2xl font-black text-[#1B58A6] mb-2">04</div>
              <h3 className="text-lg font-bold text-[#12457F] mb-1">Grow</h3>
              <p className="text-xs text-[#4A607A] leading-relaxed">
                Production-grade capstones and verified capability metrics prove readiness for high-stakes enterprise projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. Interactive Clixie Mockup Showcase                                     */}
      {/* ========================================================================= */}
      <AILearningMockup />

      {/* ========================================================================= */}
      {/* DEMO VIDEO MODAL (Interactive Player)                                     */}
      {/* ========================================================================= */}
      {selectedDemoVideoPath && (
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
                <h3 className="text-lg sm:text-xl font-black text-white">{selectedDemoVideoPath.title}</h3>
              </div>
              <button
                onClick={() => setSelectedDemoVideoPath(null)}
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
                title={`${selectedDemoVideoPath.title} Demo Video`}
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
                    const p = selectedDemoVideoPath;
                    setSelectedDemoVideoPath(null);
                    setSelectedSyllabusPath(p);
                  }}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View Full Curriculum</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedDemoVideoPath(null);
                    onNavigate('contact');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-lg transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Enroll in Next Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SYLLABUS MODAL (Full Modules & Chapters Breakdown)                        */}
      {/* ========================================================================= */}
      {selectedSyllabusPath && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
          <div className="bg-white rounded-[32px] max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50">
              <div>
                <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">{selectedSyllabusPath.category}</span>
                <h3 className="text-xl font-black text-[#0B1B2B] mt-1">{selectedSyllabusPath.title}</h3>
                <span className="text-xs text-slate-500 font-medium">{selectedSyllabusPath.durationWeeks} • {selectedSyllabusPath.level}</span>
              </div>
              <button 
                onClick={() => setSelectedSyllabusPath(null)}
                className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm text-slate-600 leading-relaxed">{selectedSyllabusPath.description}</p>
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Curriculum Stages</h4>
                <div className="space-y-3">
                  {selectedSyllabusPath.learningStages.map((stg: any) => (
                    <div key={stg.stage} className="p-4 rounded-2xl bg-[#F8FBFF] border border-slate-200/80">
                      <span className="text-xs font-black text-[#2563EB]">{stg.stage} Stage</span>
                      <p className="text-xs text-slate-600 mt-1">{stg.details}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Technologies Covered</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSyllabusPath.technologies.map((tech: string) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  const p = selectedSyllabusPath;
                  setSelectedSyllabusPath(null);
                  setSelectedDemoVideoPath(p);
                }}
                className="py-3 px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Watch Demo Video</span>
              </button>
              <button
                onClick={() => setSelectedSyllabusPath(null)}
                className="py-3 px-5 rounded-full bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* REQUEST CALLBACK MODAL (Matching Reference Image)                        */}
      {/* ========================================================================= */}
      {callbackPath && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-2xl w-full max-w-md p-6 sm:p-7 space-y-5 animate-in zoom-in-95">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#EBF4FF] text-[#2563EB] flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <h3 className="text-base font-black text-[#0B1B2B]">Request Callback</h3>
              </div>
              <button
                type="button"
                onClick={() => setCallbackPath(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {callbackSuccess ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-lg font-black text-[#0B1B2B]">Request Received!</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Our admissions counsellor will call you shortly regarding <strong>{callbackPath.title}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/60">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Selected Course
                  </div>
                  <div className="text-sm font-black text-[#0B1B2B] mt-0.5">
                    {callbackPath.title}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={callbackName}
                    onChange={(e) => setCallbackName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Phone Number (WhatsApp preferred)
                  </label>
                  <input
                    type="tel"
                    required
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-black uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                  >
                    Submit Callback Request
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
