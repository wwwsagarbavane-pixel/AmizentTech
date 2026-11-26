import React, { useState, useEffect, useRef } from 'react';
import { NavPage } from '../../types';
import {
  ArrowRight,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  Layers,
  Cpu,
  Cloud,
  Shield,
  Terminal,
  Award,
  BarChart3,
  Building2,
  Users,
  BookOpen,
  FileText,
  Calendar,
  ExternalLink,
  Laptop,
  CheckCircle2,
  Video,
  Play,
  GraduationCap,
  Search,
  LogIn
} from 'lucide-react';

interface HeaderProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  brandMode?: 'PAYROT' | 'AMIZENT';
  onToggleBrand?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  brandMode = 'AMIZENT',
  onToggleBrand
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isPayrot = brandMode === 'PAYROT';
  const firstTabLabel = isPayrot ? 'Payrot' : 'AmIzent';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (menuName: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-2.5 sm:py-3.5 border-none ${scrolled || activeDropdown
        ? 'bg-white/95 backdrop-blur-2xl shadow-[0_4px_25px_rgba(18,69,127,0.08)]'
        : 'bg-transparent'
        }`}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo on Left: Exact AmIzent Tech Services Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer select-none group py-1"
          >
            <img
              src="/amizent-logo.png"
              alt="AmIzent Tech Services"
              className="h-8 sm:h-9 md:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </div>

          {/* Center Navigation Links: Why AmIzent, Solutions, Courses, For Learners */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14px] sm:text-[15px] font-medium text-[#0B1B2B]">

            {/* 1. Why AmIzent */}
            <div
              className="relative py-2.5"
              onMouseEnter={() => handleMouseEnter('why')}
            >
              <button
                onClick={() => handleNavClick('about')}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 relative font-medium ${activeDropdown === 'why' ? 'text-[#0B1B2B] font-semibold' : 'text-[#0B1B2B] hover:text-[#2563EB]'
                  }`}
              >
                <span>{firstTabLabel}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2.5] ${activeDropdown === 'why' ? 'rotate-180 text-[#0B1B2B]' : 'text-[#0B1B2B]/75'
                  }`} />
                {activeDropdown === 'why' && (
                  <span className="absolute -bottom-2.5 left-0 right-0 h-[3px] bg-[#2563EB] rounded-t-sm" />
                )}
              </button>
            </div>

            {/* 2. Solutions */}
            <div
              className="relative py-2.5"
              onMouseEnter={() => handleMouseEnter('solutions')}
            >
              <button
                onClick={() => handleNavClick('solutions')}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 relative font-medium ${activeDropdown === 'solutions' ? 'text-[#0B1B2B] font-semibold' : 'text-[#0B1B2B] hover:text-[#2563EB]'
                  }`}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2.5] ${activeDropdown === 'solutions' ? 'rotate-180 text-[#0B1B2B]' : 'text-[#0B1B2B]/75'
                  }`} />
                {activeDropdown === 'solutions' && (
                  <span className="absolute -bottom-2.5 left-0 right-0 h-[3px] bg-[#2563EB] rounded-t-sm" />
                )}
              </button>
            </div>

            {/* 3. Courses */}
            <div
              className="relative py-2.5"
              onMouseEnter={() => handleMouseEnter('learn')}
            >
              <button
                onClick={() => handleNavClick('learning')}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 relative font-medium ${activeDropdown === 'learn' ? 'text-[#0B1B2B] font-semibold' : 'text-[#0B1B2B] hover:text-[#2563EB]'
                  }`}
              >
                <span>Courses</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2.5] ${activeDropdown === 'learn' ? 'rotate-180 text-[#0B1B2B]' : 'text-[#0B1B2B]/75'
                  }`} />
                {activeDropdown === 'learn' && (
                  <span className="absolute -bottom-2.5 left-0 right-0 h-[3px] bg-[#2563EB] rounded-t-sm" />
                )}
              </button>
            </div>

            {/* 4. For Learners */}
            <div
              className="relative py-2.5"
              onMouseEnter={() => handleMouseEnter('individuals')}
            >
              <button
                onClick={() => handleNavClick('services')}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 relative font-medium ${activeDropdown === 'individuals' ? 'text-[#0B1B2B] font-semibold' : 'text-[#0B1B2B] hover:text-[#2563EB]'
                  }`}
              >
                <span>For Learners</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2.5] ${activeDropdown === 'individuals' ? 'rotate-180 text-[#0B1B2B]' : 'text-[#0B1B2B]/75'
                  }`} />
                {activeDropdown === 'individuals' && (
                  <span className="absolute -bottom-2.5 left-0 right-0 h-[3px] bg-[#2563EB] rounded-t-sm" />
                )}
              </button>
            </div>

          </nav>

          {/* Right Action: Search, Contact Option, LMS Portal & Log In */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Icon */}
            <button
              onClick={() => handleNavClick('learning')}
              title="Search courses & topics"
              className="p-2 rounded-full text-[#0B1B2B] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Contact Sales button (matching reference) */}
            <button
              onClick={() => handleNavClick('contact')}
              className="px-4 py-1.5 rounded-full border border-[#0B1B2B] hover:bg-[#0B1B2B] hover:text-white text-[#0B1B2B] text-xs font-bold transition-all cursor-pointer"
            >
              Contact sales
            </button>

            {/* Log in Button */}
            <button
              onClick={() => handleNavClick('lms')}
              className="px-5 py-2 rounded-full bg-[#12457F] hover:bg-[#1E75E8] text-white text-xs font-bold shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Log in</span>
            </button>
          </div>

          {/* Mobile Actions: Clean & Spacious (No cramped Demo button) */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              onClick={() => handleNavClick('lms')}
              className="px-4 py-2 rounded-full bg-[#12457F] hover:bg-[#1E75E8] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Log in</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-2xl bg-white/60 hover:bg-white text-[#0B1B2B] shadow-2xs border border-slate-200/60 transition-all cursor-pointer active:scale-95"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* MEGA DROPDOWNS (AmIzent Tech Services Branding & Real Capabilities)       */}
      {/* ========================================================================= */}
      {activeDropdown && (
        <div
          className="hidden lg:block absolute top-full left-0 right-0 pt-2 px-4 transition-all duration-300 animate-in fade-in slide-in-from-top-2"
          onMouseEnter={() => {
            if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
        >
          <div className="max-w-6xl mx-auto bg-white rounded-3xl p-8 shadow-[0_25px_70px_rgba(37,99,235,0.14)] border border-slate-100 ring-1 ring-black/5">

            {/* 1. WHY AMIZENT DROPDOWN */}
            {activeDropdown === 'why' && (
              <div className="grid grid-cols-12 gap-8 text-left">

                {/* Column 1: Enterprise AI & Agentic Systems */}
                <div className="col-span-4 space-y-4 border-r border-slate-100 pr-6">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Cpu className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Applied AI &amp; Agentic Systems</span>
                  </div>
                  <div className="space-y-4">
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        Forward Deployed AI Engineering
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Build production AI systems: LLM APIs, RAG, and MCP tool contracts
                      </div>
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        Autonomous Multi-Agent Swarms
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Choreograph agentic loops, task routing, and human-in-the-loop controls
                      </div>
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        Defensive Guardrails &amp; LLMOps
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Evaluation harnesses, safety guardrails, cost telemetry, and observability
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 2: Data Engineering & Lakehouse */}
                <div className="col-span-4 space-y-4 border-r border-slate-100 pr-6">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Data Engineering &amp; Lakehouse</span>
                  </div>
                  <div className="space-y-4">
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        Databricks Lakehouse &amp; GenAI
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Apache Spark, Delta Lake, Unity Catalog governance &amp; medallion pipelines
                      </div>
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        Snowflake Modelling &amp; Cortex AI
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Data Vault 2.0, Cortex Search, Cortex Analyst &amp; Talk-to-Your-Data
                      </div>
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        Cloud Practice Sandboxes
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Hands-on virtual lab sandboxes with step-by-step practical guidance
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 3: SAP Enterprise Cloud */}
                <div className="col-span-4 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Building2 className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>SAP Enterprise Cloud</span>
                  </div>
                  <div className="space-y-4">
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        S/4HANA Embedded Analytics
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Real-time operational reporting with ABAP CDS Views &amp; custom Fiori apps
                      </div>
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        SAP Datasphere &amp; Business Data Cloud
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Enterprise data fabric, federation, data products &amp; SAC integration
                      </div>
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="cursor-pointer group">
                      <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] transition-colors">
                        SAP Joule Studio &amp; Business AI
                      </div>
                      <div className="text-[11px] text-[#5A7394] mt-0.5">
                        Custom Joule skills, agent-to-agent workflows &amp; SAP BTP AI Core
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* 2. SOLUTIONS DROPDOWN */}
            {activeDropdown === 'solutions' && (
              <div className="grid grid-cols-12 gap-8 text-left">

                {/* Column 1: Solutions we provide (7 cols) */}
                <div className="col-span-7 space-y-4 border-r border-slate-100 pr-8">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Solutions We Deliver</span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { title: 'Applied AI & Forward Deployed Engineering', desc: 'Deploy production LLM architectures, RAG pipelines, and agent tools' },
                      { title: 'Databricks Lakehouse & GenAI Solutions', desc: 'Architect governed medallion data pipelines and AI on Databricks' },
                      { title: 'Snowflake Data Modelling & Cortex AI', desc: 'Modern data warehousing, Data Vault 2.0 & natural-language analytics' },
                      { title: 'SAP S/4HANA & Clean-Core Modernization', desc: 'ABAP CDS Views, SAP Datasphere, SAC and side-by-side BTP apps' },
                      { title: 'Enterprise Cohort Training & Mentorship', desc: 'Custom enterprise upskilling tracks with live mentor support' }
                    ].map((item) => (
                      <div
                        key={item.title}
                        onClick={() => handleNavClick('solutions')}
                        className="cursor-pointer group hover:bg-[#F0F6FE] p-2.5 rounded-2xl transition-colors"
                      >
                        <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB] flex items-center justify-between">
                          <span>{item.title}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#2563EB]" />
                        </div>
                        <div className="text-[11px] text-[#5A7394] mt-0.5">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Who We Serve (5 cols) */}
                <div className="col-span-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Building2 className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Who We Serve</span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { title: 'Enterprise Organizations', desc: 'Scalable technical upskilling and workforce modernization' },
                      { title: 'High-Growth Tech Squads', desc: 'Targeted agile training in AI agents, Databricks, and Cloud' },
                      { title: 'Universities & Campuses', desc: 'Institutional partnerships, campus seminars, and verified certs' },
                      { title: 'Working Professionals', desc: 'Career-transition tracks into elite AI and cloud engineering roles' }
                    ].map((item) => (
                      <div
                        key={item.title}
                        onClick={() => handleNavClick('solutions')}
                        className="cursor-pointer group hover:bg-[#F0F6FE] p-2.5 rounded-2xl transition-colors"
                      >
                        <div className="text-xs font-black text-[#122443] group-hover:text-[#2563EB]">{item.title}</div>
                        <div className="text-[11px] text-[#5A7394] mt-0.5">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* 3. COURSES DROPDOWN */}
            {activeDropdown === 'learn' && (
              <div className="max-w-3xl mx-auto text-left space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-blue-50">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB]">
                    <Terminal className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Certified Engineering Programs</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-bold">8 Comprehensive Syllabi</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'ai-engineering-fde', title: 'AI Engineering & Forward Deployed Engineering (FDE)' },
                    { id: 'databricks-data-genai', title: 'Data Engineering & Generative AI on Databricks' },
                    { id: 'genai-practitioner', title: 'Generative AI Practitioner: Claude & OpenAI' },
                    { id: 'sap-analytics-cloud', title: 'SAP Analytics Cloud: Reporting & Planning' },
                    { id: 'sap-datasphere-bdc', title: 'SAP Business Data Cloud & Datasphere' },
                    { id: 'sap-joule-business-ai', title: 'SAP Joule Studio & Business AI' },
                    { id: 'sap-s4hana-embedded-analytics', title: 'S/4HANA Embedded Analytics with CDS Views' },
                    { id: 'snowflake-modelling-ai', title: 'Snowflake Data Modelling & AI' }
                  ].map((c) => (
                    <div
                      key={c.id}
                      onClick={() => handleNavClick('learning')}
                      className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#122443] hover:text-[#2563EB] hover:bg-[#F0F6FE] cursor-pointer transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate pr-2">{c.title}</span>
                      <ArrowRight className="w-3 h-3 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-medium">
                    Hands-on cloud sandboxes, cohort cohorts &amp; verified certificates
                  </span>
                  <button
                    onClick={() => handleNavClick('learning')}
                    className="text-xs font-black text-[#2563EB] hover:text-[#1D4ED8] flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
                  >
                    <span>Explore All Courses</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* 4. FOR LEARNERS DROPDOWN */}
            {activeDropdown === 'individuals' && (
              <div className="max-w-2xl mx-auto grid grid-cols-2 gap-8 text-left">

                {/* Column 1: Learning Pathways */}
                <div className="space-y-4 border-r border-slate-100 pr-6">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Learning Pathways</span>
                  </div>
                  <div className="space-y-3 text-xs font-bold text-[#122443]">
                    <div onClick={() => handleNavClick('learning')} className="hover:text-[#2563EB] cursor-pointer py-1 flex items-center justify-between group">
                      <span>Working Professionals Track</span>
                      <ArrowRight className="w-3 h-3 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div onClick={() => handleNavClick('learning')} className="hover:text-[#2563EB] cursor-pointer py-1 flex items-center justify-between group">
                      <span>College &amp; Graduate Cohorts</span>
                      <ArrowRight className="w-3 h-3 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div onClick={() => handleNavClick('contact')} className="hover:text-[#2563EB] cursor-pointer py-1 flex items-center justify-between group">
                      <span>Schedule Seminar / Webinar</span>
                      <ArrowRight className="w-3 h-3 text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>

                {/* Column 2: What You Get */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2563EB] pb-2 border-b border-blue-50">
                    <Award className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>AmIzent Advantages</span>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#F0F6FE] border border-blue-100/60">
                      <div className="font-bold text-[#2563EB]">Hands-on Cloud Sandboxes</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Real cloud infrastructure labs with no local setup required</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="font-bold text-[#0F172A]">Verified Certificate</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Shareable digital credentials for LinkedIn and resume</div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MOBILE ACCORDION DRAWER                                                   */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-2xl border-t border-slate-100 shadow-2xl py-6 px-6 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-4">
          <div className="space-y-4 text-left">

            {/* 1. Why AmIzent */}
            <div className="border-b border-slate-100 pb-3">
              <div
                onClick={() => setMobileExpandedSection(mobileExpandedSection === 'why' ? null : 'why')}
                className="flex items-center justify-between text-sm font-black text-[#122443] cursor-pointer py-1"
              >
                <span>Why AmIzent</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpandedSection === 'why' ? 'rotate-180 text-[#1E75E8]' : 'text-slate-400'}`} />
              </div>
              {mobileExpandedSection === 'why' && (
                <div className="pl-3 pt-2 space-y-2 text-xs text-[#5A7394]">
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Courses &amp; Learning Paths</div>
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Hands-on Cloud Labs &amp; Sandboxes</div>
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Skill IQ™ &amp; Certification Prep</div>
                  <div onClick={() => handleNavClick('services')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">SAP &amp; Cloud ProServ Consulting</div>
                </div>
              )}
            </div>

            {/* 2. Solutions */}
            <div className="border-b border-slate-100 pb-3">
              <div
                onClick={() => setMobileExpandedSection(mobileExpandedSection === 'solutions' ? null : 'solutions')}
                className="flex items-center justify-between text-sm font-black text-[#122443] cursor-pointer py-1"
              >
                <span>Solutions</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpandedSection === 'solutions' ? 'rotate-180 text-[#1E75E8]' : 'text-slate-400'}`} />
              </div>
              {mobileExpandedSection === 'solutions' && (
                <div className="pl-3 pt-2 space-y-2 text-xs text-[#5A7394]">
                  <div onClick={() => handleNavClick('solutions')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">AI Academy &amp; AI Ready</div>
                  <div onClick={() => handleNavClick('solutions')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Cloud Ready &amp; Secure Ready</div>
                  <div onClick={() => handleNavClick('solutions')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">SAP S/4HANA Clean-Core Transformation</div>
                  <div onClick={() => handleNavClick('solutions')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Enterprise &amp; Small Business Tracks</div>
                </div>
              )}
            </div>

            {/* 3. Courses */}
            <div className="border-b border-slate-100 pb-3">
              <div
                onClick={() => setMobileExpandedSection(mobileExpandedSection === 'learn' ? null : 'learn')}
                className="flex items-center justify-between text-sm font-black text-[#122443] cursor-pointer py-1"
              >
                <span>Courses</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpandedSection === 'learn' ? 'rotate-180 text-[#1E75E8]' : 'text-slate-400'}`} />
              </div>
              {mobileExpandedSection === 'learn' && (
                <div className="pl-3 pt-2 space-y-2 text-xs text-[#5A7394]">
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Artificial Intelligence</div>
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Cloud Computing (AWS, Azure, GCP)</div>
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Data &amp; Modern Data Estates</div>
                  <div onClick={() => handleNavClick('learning')} className="py-1 hover:text-[#1E75E8] cursor-pointer font-bold">Cybersecurity &amp; DevSecOps</div>
                </div>
              )}
            </div>

            {/* 4. For Learners */}
            <div className="border-b border-slate-100 pb-3">
              <div
                onClick={() => handleNavClick('services')}
                className="flex items-center justify-between text-sm font-black text-[#122443] cursor-pointer py-1"
              >
                <span>For Learners</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Mobile CTA */}
            <div className="pt-2">
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 rounded-full bg-[#1E75E8] text-white text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
              >
                <span>Contact Sales / Request Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </header>
  );
};
