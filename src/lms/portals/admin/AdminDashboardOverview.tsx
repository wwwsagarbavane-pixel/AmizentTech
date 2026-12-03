import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  Plus, 
  ExternalLink, 
  ArrowUpRight, 
  CheckCircle2, 
  FileEdit, 
  Activity, 
  Sparkles,
  FileCheck2,
  MessageSquare,
  Share2
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsView, LmsCourse, LmsAdminActivity, LmsWhatsAppGroup } from '../../types/lmsTypes';

interface AdminDashboardOverviewProps {
  onNavigate: (view: LmsView, courseId?: string) => void;
}

export const AdminDashboardOverview: React.FC<AdminDashboardOverviewProps> = ({ onNavigate }) => {
  const [courses] = useState<LmsCourse[]>(() => LmsStorage.getCourses());
  const [students] = useState(() => LmsStorage.getStudents());
  const [enrollments] = useState(() => LmsStorage.getEnrollments());
  const [whatsappGroups] = useState<LmsWhatsAppGroup[]>(() => LmsStorage.getWhatsAppGroups());
  const [activities] = useState<LmsAdminActivity[]>(() => LmsStorage.getAdminActivities());

  // Metrics
  const totalCourses = courses.length;
  const publishedCourses = courses.filter(c => c.status === 'published' || !c.status).length;
  const draftCourses = courses.filter(c => c.status === 'draft').length;
  const totalStudents = students.length;
  const totalEnrollmentsCount = enrollments.length;
  const activeWhatsAppCount = whatsappGroups.filter(g => g.status === 'active').length;

  const recentCourses = courses.slice(0, 4);
  const recentActivities = activities.slice(0, 5);
  const activeGroups = whatsappGroups.slice(0, 3);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header Banner */}
      <div className="rounded-[32px] bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E3A8A] text-white p-6 sm:p-8 shadow-[0_15px_45px_rgba(15,23,42,0.12)] border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        {/* Glow ambient */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-[#93C5FD] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>Master Governance Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            AmIzent LMS Control Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-normal leading-relaxed">
            Manage course curriculum, upload modules and chapters, supervise course WhatsApp communities, and oversee student admissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
          <button
            onClick={() => onNavigate('admin_course_create')}
            className="px-5 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add New Course</span>
          </button>
          
          <button
            onClick={() => onNavigate('admin_whatsapp_groups')}
            className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Manage WhatsApp</span>
          </button>
        </div>
      </div>

      {/* 2. KPI Summary Cards Strip (6 Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        
        {/* Total Courses */}
        <div 
          onClick={() => onNavigate('admin_courses')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md hover:border-[#2563EB] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#475569]">Total Courses</span>
            <BookOpen className="w-4 h-4 text-[#1D4ED8] group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">{totalCourses}</div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">Full curriculum catalog</div>
        </div>

        {/* Published Courses */}
        <div 
          onClick={() => onNavigate('admin_courses')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md hover:border-emerald-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">Published</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">{publishedCourses}</div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">Live on Student Portal</div>
        </div>

        {/* Draft Courses */}
        <div 
          onClick={() => onNavigate('admin_courses')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md hover:border-amber-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700">Drafts</span>
            <FileEdit className="w-4 h-4 text-amber-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-700 tracking-tight">{draftCourses}</div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">In curriculum review</div>
        </div>

        {/* Total Students */}
        <div 
          onClick={() => onNavigate('admin_students')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md hover:border-indigo-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700">Total Students</span>
            <GraduationCap className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-indigo-700 tracking-tight">{totalStudents}</div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">Active verified learners</div>
        </div>

        {/* Total Enrollments */}
        <div 
          onClick={() => onNavigate('admin_enrollments')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md hover:border-[#2563EB] transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#1D4ED8]">Enrollments</span>
            <FileCheck2 className="w-4 h-4 text-[#1D4ED8] group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#1D4ED8] tracking-tight">{totalEnrollmentsCount}</div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">Course admissions</div>
        </div>

        {/* WhatsApp Groups */}
        <div 
          onClick={() => onNavigate('admin_whatsapp_groups')}
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#C8D7E8] shadow-sm hover:shadow-md hover:border-emerald-400 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">WhatsApp Groups</span>
            <MessageSquare className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">{activeWhatsAppCount}</div>
          <div className="text-[11px] text-[#475569] font-semibold mt-1">Active course cohorts</div>
        </div>

      </div>

      {/* 3. Main Dashboard Sections Grid: Recent Courses & Course WhatsApp Communities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Recent Courses Table (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#C8D7E8] p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-[#0F172A] tracking-tight">Recent Courses</h2>
              <p className="text-xs text-[#475569] font-medium">Latest active curriculum tracks</p>
            </div>
            <button
              onClick={() => onNavigate('admin_courses')}
              className="text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 font-bold">Course</th>
                  <th className="pb-3 font-bold">Category</th>
                  <th className="pb-3 font-bold">Status</th>
                  <th className="pb-3 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentCourses.map(course => (
                  <tr key={course.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <img 
                          src={course.thumbnail} 
                          alt={course.title} 
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200/80 shrink-0" 
                        />
                        <div className="min-w-0 max-w-[200px]">
                          <p className="font-bold text-slate-900 truncate">{course.title}</p>
                          <p className="text-[11px] text-slate-400 truncate">{course.instructorName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-semibold text-[11px]">
                        {course.category}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        course.status === 'draft' 
                          ? 'bg-amber-50 text-amber-600 border border-amber-200' 
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${course.status === 'draft' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                        {course.status === 'draft' ? 'Draft' : 'Published'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => onNavigate('admin_course_edit', course.id)}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#2563EB] font-bold text-[11px] transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: WhatsApp Communities (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-[#0F172A] tracking-tight">WhatsApp Communities</h2>
              <p className="text-xs text-slate-400">Course-linked study and mentorship groups</p>
            </div>
            <button
              onClick={() => onNavigate('admin_whatsapp_groups')}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
            >
              <span>Manage</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {activeGroups.map(grp => (
              <div 
                key={grp.id}
                className="p-3.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] hover:bg-white hover:border-emerald-200 hover:shadow-xs transition-all space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider block">
                      {grp.courseTitle}
                    </span>
                    <h3 className="text-xs font-bold text-[#0F172A] truncate mt-0.5">
                      {grp.groupName}
                    </h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    grp.status === 'active' 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {grp.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/50">
                  <span className="text-[10px] font-mono text-slate-400 truncate max-w-[170px]">
                    {grp.inviteUrl}
                  </span>
                  <a
                    href={grp.inviteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1"
                  >
                    <span>Test Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 4. Recent Activity Feed */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#0F172A] tracking-tight">Recent Activity Log</h2>
              <p className="text-xs text-slate-400">Real-time audit log of curriculum changes and cohort group updates</p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {recentActivities.map(act => (
            <div key={act.id} className="py-3 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-900">{act.title}</p>
                  <p className="text-[11px] text-slate-500">{act.description}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] text-slate-400 block font-medium">{act.timestamp}</span>
                <span className="text-[10px] font-semibold text-slate-600 block">{act.adminName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
