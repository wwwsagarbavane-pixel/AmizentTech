import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  GraduationCap,
  MessageCircle,
  Play,
  Sparkles,
  Star,
  User,
  Users
} from 'lucide-react';
import { LmsView } from '../../types/lmsTypes';

interface CourseCardMeta {
  id: string;
  title: string;
  headline: string;
  category: string;
  level: string;
  instructorName: string;
  instructorTitle: string;
  instructorAvatar: string;
  duration: string;
  lessons: string;
  rating: number;
  reviewsCount: number;
  enrolledCount: string;
  priceDisplay: string;
  badge1: string;
  badge2: string;
  nextBatch: string;
  seatsLeft: number;
  schedule: string;
  image: string;
  fallbackImage: string;
  whatsappUrl: string;
  whatsappGroupName: string;
  outcomes: string[];
  steps: string[];
}

const COURSE_REGISTRY: Record<string, CourseCardMeta> = {
  course_ai_agents: {
    id: 'course_ai_agents',
    title: 'Autonomous Enterprise AI & Multi-Agent Systems',
    headline: 'Learn like top IITians and achieve high-paid software jobs',
    category: 'Generative AI & Architecture',
    level: 'Enterprise',
    instructorName: 'Dr. Elena Rostova',
    instructorTitle: 'Principal AI Systems Architect, AmIzent',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    duration: '16.5 Hours',
    lessons: '18 Lessons',
    rating: 4.95,
    reviewsCount: 428,
    enrolledCount: '1,840+ enrolled',
    priceDisplay: '$499 (Scholarships Available)',
    badge1: 'POST 12TH / INTERMEDIATE',
    badge2: '1ST, 2ND, 3RD YEAR',
    nextBatch: 'Starts soon',
    seatsLeft: 4,
    schedule: 'Weekend & Evening Cohort',
    image: '/images/students/student-1.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    whatsappUrl: 'https://chat.whatsapp.com/invite/AmIzentAIAgentsOfficial',
    whatsappGroupName: 'AmIzent GenAI & Agents Cohort 2026',
    outcomes: [
      'Design reliable multi-agent swarms with LangGraph & stateful checkpoints',
      'Integrate Model Context Protocol (MCP) securely with enterprise ERP',
      'Implement defensive guardrails against prompt injections & hallucinations',
      'Evaluate agent cost, latency, and reasoning traces in cloud sandboxes'
    ],
    steps: [
      'Click "Explore Course in LMS" below to inspect syllabus modules & lesson previews.',
      'Check course prerequisites, learning outcomes, and technical requirements.',
      'Click "Enroll Now" to immediately add this track to your learner dashboard.',
      'Access high-definition video lectures, interactive lab sandboxes, and quizzes.',
      'Join the dedicated batch WhatsApp community for mentor Q&A and doubt-solving.'
    ]
  },
  course_sap_s4hana: {
    id: 'course_sap_s4hana',
    title: 'SAP S/4HANA Clean-Core Modernization & BTP',
    headline: 'Master Enterprise SAP S/4HANA & BTP for global tech careers',
    category: 'Enterprise ERP & Cloud',
    level: 'Enterprise',
    instructorName: 'Rajesh K. Mehta',
    instructorTitle: 'SAP Fellow & Chief Enterprise Architect',
    instructorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    duration: '24.0 Hours',
    lessons: '22 Lessons',
    rating: 4.92,
    reviewsCount: 310,
    enrolledCount: '1,420+ enrolled',
    priceDisplay: '$699 (Enterprise Track)',
    badge1: 'GRADUATES & IT PROS',
    badge2: 'ALL DEGREES ELIGIBLE',
    nextBatch: 'Starts Monday',
    seatsLeft: 6,
    schedule: 'Flexible Batch',
    image: '/images/students/student-2.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    whatsappUrl: 'https://chat.whatsapp.com/invite/AmIzentSAPHanaBTPGroup',
    whatsappGroupName: 'SAP S/4HANA Clean-Core Global Community',
    outcomes: [
      'Architect side-by-side extensions on SAP BTP without touching core ERP code',
      'Migrate monolithic custom Z-transactions to ABAP Cloud & RAP',
      'Establish clean-core governance metrics and technical debt dashboards'
    ],
    steps: [
      'Click "Explore Course in LMS" to review Clean-Core modules and SAP BTP architecture.',
      'Review prerequisites in ERP systems and ABAP fundamentals.',
      'Click "Enroll Now" to unlock hands-on BTP tenant sandbox exercises.',
      'Complete end-to-end modernization labs and project evaluations.',
      'Join the SAP Clean-Core WhatsApp group to network with global ERP specialists.'
    ]
  },
  course_cloud_security: {
    id: 'course_cloud_security',
    title: 'Multi-Cloud Zero-Trust Architecture & Threat Modeling',
    headline: 'Become a certified Cloud Architect & land high-paying DevOps roles',
    category: 'Cybersecurity & Cloud',
    level: 'Advanced',
    instructorName: 'Sarah Jenkins',
    instructorTitle: 'Cloud Security Director & CISSP',
    instructorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    duration: '18.0 Hours',
    lessons: '16 Lessons',
    rating: 4.88,
    reviewsCount: 295,
    enrolledCount: '1,180+ enrolled',
    priceDisplay: '$399 (Advanced Tier)',
    badge1: 'COLLEGE & WORKING PROS',
    badge2: '1ST, 2ND, 3RD, 4TH YEAR',
    nextBatch: 'Starts this weekend',
    seatsLeft: 5,
    schedule: 'Weekend Cohort',
    image: '/images/students/student-3.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600',
    whatsappUrl: 'https://chat.whatsapp.com/invite/AmIzentCloudSecurityDevSecOps',
    whatsappGroupName: 'Zero-Trust Cloud Architects Guild',
    outcomes: [
      'Build automated IAM privilege boundary enforcements across AWS & Azure',
      'Deploy Zero-Trust network access (ZTNA) and mTLS service mesh policies',
      'Automate SIEM threat ingestion with serverless cloud functions'
    ],
    steps: [
      'Click "Explore Course in LMS" to preview threat modeling and identity labs.',
      'Verify requirements for cloud CLI and container environments.',
      'Click "Enroll Now" to gain access to virtual cloud lab environments.',
      'Follow step-by-step security drills and earn your Zero-Trust Pass credential.',
      'Join the WhatsApp Architects Guild for peer code reviews and live assistance.'
    ]
  },
  course_clixie_interactive: {
    id: 'course_clixie_interactive',
    title: 'Clixie-Grade Interactive AI Learning Engineering',
    headline: 'Architect next-gen interactive media, LLMs & full-stack web platforms',
    category: 'Learning Tech & Frontend',
    level: 'Intermediate',
    instructorName: 'Jason Jones',
    instructorTitle: 'Lead Educational Technologist',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    duration: '12.0 Hours',
    lessons: '14 Lessons',
    rating: 4.90,
    reviewsCount: 180,
    enrolledCount: '940+ enrolled',
    priceDisplay: '₹0 / 100% Free Tier',
    badge1: 'ASPIRING DEVELOPERS',
    badge2: 'ANY DEGREE / 2024-2027',
    nextBatch: 'Starts 20th Dec',
    seatsLeft: 7,
    schedule: 'Weekday Evening',
    image: '/images/students/student-4.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600',
    whatsappUrl: 'https://chat.whatsapp.com/invite/AmIzentClixieDevs',
    whatsappGroupName: 'Interactive Web & EdTech Builders',
    outcomes: [
      'Synchronize interactive HTML widgets over HTML5 video timelines',
      'Build real-time student response analytics engines',
      'Package courses with verifiable completion cryptography'
    ],
    steps: [
      'Click "Explore Course in LMS" to launch the free course overview.',
      'Review frontend TypeScript and media API modules.',
      'Click "Start Learning" for immediate instant enrollment (₹0 Free Tier).',
      'Build your own interactive video checkpoint widget capstone.',
      'Share your projects in the developer WhatsApp group for mentor feedback.'
    ]
  },
  course_live_genai: {
    id: 'course_live_genai',
    title: 'Live Masterclass: Generative AI Agents in Production',
    headline: 'Master production Generative AI swarms and autonomous agent workflows',
    category: 'Generative AI & Architecture',
    level: 'Enterprise',
    instructorName: 'Dr. Elena Rostova',
    instructorTitle: 'Principal AI Systems Architect, AmIzent',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    duration: '6.0 Hours',
    lessons: '4 Live Sessions',
    rating: 4.98,
    reviewsCount: 154,
    enrolledCount: '620+ enrolled',
    priceDisplay: '$299 (Live Masterclass)',
    badge1: 'FINAL YEAR & TECH LEADS',
    badge2: 'WEEKEND COHORT',
    nextBatch: 'Starts soon',
    seatsLeft: 3,
    schedule: 'Live Interactive Masterclass',
    image: '/images/students/student-5.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600',
    whatsappUrl: 'https://chat.whatsapp.com/invite/AmIzentLiveGenAIMasterclass',
    whatsappGroupName: 'GenAI Live Cohort VIP Lounge',
    outcomes: [
      'Live code review of multi-agent architectures with Dr. Rostova',
      'Troubleshoot latency, token serialization, and distributed state in real time',
      'Exclusive breakout rooms and live collaborative architecture sprints'
    ],
    steps: [
      'Click "Explore Course in LMS" to check live session times and agenda.',
      'Confirm seat availability (cohort limited to maintain live interaction quality).',
      'Click "Enroll Now" to receive Google Meet / Zoom classroom credentials.',
      'Attend weekend live coding sessions and ask questions in real time.',
      'Join the VIP WhatsApp group for post-session code drops and recordings.'
    ]
  },
  course_clean_abap: {
    id: 'course_clean_abap',
    title: 'Modern Clean ABAP Cloud & BTP Extensibility',
    headline: 'Master ABAP Cloud, RAP & Event Mesh for enterprise modernization',
    category: 'Enterprise ERP & Cloud',
    level: 'Advanced',
    instructorName: 'Rajesh K. Mehta',
    instructorTitle: 'SAP Fellow & Chief Enterprise Architect',
    instructorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    duration: '20.0 Hours',
    lessons: '18 Lessons',
    rating: 4.90,
    reviewsCount: 180,
    enrolledCount: '890+ enrolled',
    priceDisplay: '$449 (Modernization Cohort)',
    badge1: 'SAP DEVELOPERS',
    badge2: 'EXPERIENCED & FRESHERS',
    nextBatch: 'Starts next week',
    seatsLeft: 5,
    schedule: 'Weekend Masterclass',
    image: '/images/students/student-6.jpg',
    fallbackImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    whatsappUrl: 'https://chat.whatsapp.com/invite/AmIzentCleanABAPCloud',
    whatsappGroupName: 'Clean ABAP Cloud Innovators',
    outcomes: [
      'Master ABAP Cloud programming model and RESTful Application Programming (RAP)',
      'Event-driven architectures using SAP Event Mesh on BTP',
      'Automated code inspection and clean-core migration tooling'
    ],
    steps: [
      'Click "Explore Course in LMS" to inspect ABAP Cloud modules & code samples.',
      'Review your ABAP/OOP prerequisites and SAP development tools setup.',
      'Click "Enroll Now" to access cloud sandbox instances and exercise workbooks.',
      'Complete the capstone RAP service implementation.',
      'Join the WhatsApp community for expert peer review and certification prep.'
    ]
  }
};

interface ZoelCourseCardProps {
  courseId: string;
  onNavigateToView?: (view: LmsView) => void;
}

const ZoelCourseCard: React.FC<ZoelCourseCardProps> = ({
  courseId,
  onNavigateToView
}) => {
  const course = COURSE_REGISTRY[courseId] || COURSE_REGISTRY.course_ai_agents;
  const [imgSrc, setImgSrc] = useState(course.image);
  const [showProcess, setShowProcess] = useState(true);

  const handleOpenCourse = () => {
    if (onNavigateToView) {
      onNavigateToView('explore_courses');
    } else {
      window.location.hash = '#/lms';
    }
  };

  return (
    <div className="my-3.5 rounded-2xl bg-white border border-[#DCE7F2] shadow-[0_12px_32px_rgba(18,69,127,0.08)] overflow-hidden transition-all hover:shadow-[0_16px_40px_rgba(18,69,127,0.12)] max-w-xl">
      {/* Visual Screenshot / Preview Banner */}
      <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-gradient-to-tr from-[#12457F] via-[#1E75E8] to-[#0A2540]">
        <img
          src={imgSrc}
          alt={course.title}
          onError={() => setImgSrc(course.fallbackImage)}
          className="w-full h-full object-cover object-center brightness-95 hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#12457F]/30 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[#12457F] font-black text-[10px] tracking-wide uppercase shadow-xs">
              {course.badge1}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#12457F]/85 backdrop-blur-md text-white font-bold text-[9px] uppercase tracking-wide border border-white/20">
              {course.badge2}
            </span>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-white font-black text-[10px] uppercase shadow-xs flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>{course.priceDisplay}</span>
          </span>
        </div>

        {/* Bottom Banner Title & Schedule */}
        <div className="absolute bottom-3 left-3 right-3 text-white pointer-events-none">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-md bg-[#1E75E8] text-[9.5px] font-bold uppercase tracking-wider">
              {course.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300">
              <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
              <span>{course.rating} ({course.reviewsCount})</span>
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-black leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Course Info & Details Body */}
      <div className="p-4 sm:p-5 space-y-3.5">
        <p className="text-xs text-[#334D6E] font-medium leading-relaxed">
          {course.headline}
        </p>

        {/* Instructor & Meta Pill Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-2 border-y border-[#EBF2FA] text-[11px] text-[#4A607A]">
          <div className="flex items-center gap-2">
            <img
              src={course.instructorAvatar}
              alt={course.instructorName}
              className="w-6 h-6 rounded-full object-cover border border-[#C8D7E8]"
            />
            <span className="font-bold text-[#172B4D]">{course.instructorName}</span>
          </div>

          <div className="flex items-center gap-3 font-semibold">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#1E75E8]" />
              {course.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-[#1E75E8]" />
              {course.lessons}
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
              <Flame className="w-3.5 h-3.5 fill-emerald-500" />
              {course.seatsLeft} seats left
            </span>
          </div>
        </div>

        {/* Action Buttons: LMS Direct Link + WhatsApp Cohort */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={handleOpenCourse}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#12457F] to-[#1E75E8] hover:brightness-110 text-white text-xs font-black shadow-sm transition-all cursor-pointer group"
          >
            <span>Explore Course in LMS</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <a
            href={course.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Join Batch WhatsApp</span>
          </a>
        </div>

        {/* Step-by-Step Enrollment & Learning Process */}
        <div className="rounded-xl bg-[#F8FBFF] border border-[#DCE7F2] p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#12457F]">
              <GraduationCap className="w-4 h-4 text-[#1E75E8]" />
              <span>Step-by-Step Learning Process:</span>
            </div>
            <button
              type="button"
              onClick={() => setShowProcess((prev) => !prev)}
              className="text-[10px] font-bold text-[#1E75E8] hover:underline cursor-pointer"
            >
              {showProcess ? 'Hide Steps' : 'Show Steps'}
            </button>
          </div>

          {showProcess && (
            <ol className="space-y-1.5 pt-1 text-[11px] text-[#172B4D]">
              {course.steps.map((st, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <span className="w-4 h-4 rounded-full bg-[#12457F] text-white flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
};

interface ZoelMarkdownProps {
  text: string;
  onNavigateToView?: (view: LmsView) => void;
}

function renderInlineFormatting(line: string): React.ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#12457F]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded-md bg-[#EBF4FF] border border-[#DCE7F2] text-[#12457F] font-mono text-[11px]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export const ZoelMarkdown: React.FC<ZoelMarkdownProps> = ({ text, onNavigateToView }) => {
  // Check if text contains [COURSE_CARD:course_id] or :::course[course_id]:::
  const segments = text.split(/(\[COURSE_CARD:[a-zA-Z0-9_\-]+\]|:::course\[[a-zA-Z0-9_\-]+\]:::)/gi);

  const renderedSegments: React.ReactNode[] = [];

  segments.forEach((seg, segIdx) => {
    const cardMatch =
      seg.match(/\[COURSE_CARD:([a-zA-Z0-9_\-]+)\]/i) ||
      seg.match(/:::course\[([a-zA-Z0-9_\-]+)\]:::/i);

    if (cardMatch) {
      const courseId = cardMatch[1];
      renderedSegments.push(
        <ZoelCourseCard
          key={`course-${segIdx}-${courseId}`}
          courseId={courseId}
          onNavigateToView={onNavigateToView}
        />
      );
      return;
    }

    if (!seg.trim()) return;

    const lines = seg.split('\n');
    const blocks: React.ReactNode[] = [];
    let listItems: string[] = [];
    let listType: 'ul' | 'ol' | null = null;

    const flushList = (keyPrefix: number) => {
      if (listItems.length === 0 || !listType) return;
      const Tag = listType;
      blocks.push(
        <Tag
          key={`list-${segIdx}-${keyPrefix}`}
          className={`space-y-1.5 pl-4 my-1.5 ${
            listType === 'ol' ? 'list-decimal' : 'list-disc'
          } marker:text-[#1E75E8]`}
        >
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed text-[#172B4D]">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </Tag>
      );
      listItems = [];
      listType = null;
    };

    lines.forEach((rawLine, index) => {
      const line = rawLine.trim();
      if (!line) {
        flushList(index);
        return;
      }

      const orderedMatch = line.match(/^\d+[.)]\s+(.*)$/);
      const bulletMatch = line.match(/^[-*•]\s+(.*)$/);

      if (orderedMatch) {
        if (listType && listType !== 'ol') flushList(index);
        listType = 'ol';
        listItems.push(orderedMatch[1]);
        return;
      }

      if (bulletMatch) {
        if (listType && listType !== 'ul') flushList(index);
        listType = 'ul';
        listItems.push(bulletMatch[1]);
        return;
      }

      flushList(index);
      blocks.push(
        <p key={`p-${segIdx}-${index}`} className="leading-relaxed my-1 first:mt-0 last:mb-0 text-[#172B4D]">
          {renderInlineFormatting(line)}
        </p>
      );
    });

    flushList(lines.length);

    renderedSegments.push(
      <div key={`text-block-${segIdx}`} className="space-y-1 text-[13px] text-[#172B4D]">
        {blocks}
      </div>
    );
  });

  return <div className="space-y-2">{renderedSegments}</div>;
};
