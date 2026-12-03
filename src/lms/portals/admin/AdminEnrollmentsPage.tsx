import React, { useState } from 'react';
import { 
  FileCheck2, 
  Search, 
  BookOpen, 
  GraduationCap, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Award,
  Filter,
  Plus
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsEnrollment, LmsCourse, LmsUser } from '../../types/lmsTypes';

export const AdminEnrollmentsPage: React.FC = () => {
  const [enrollments, setEnrollments] = useState<LmsEnrollment[]>(() => LmsStorage.getEnrollments());
  const [courses] = useState<LmsCourse[]>(() => LmsStorage.getCourses());
  const [users] = useState<LmsUser[]>(() => LmsStorage.getUsers());
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');

  const filteredEnrollments = enrollments.filter(enr => {
    const student = users.find(u => u.id === enr.userId);
    const course = courses.find(c => c.id === enr.courseId);
    
    const studentName = student?.name || '';
    const studentEmail = student?.email || '';
    const courseTitle = course?.title || '';

    const matchesSearch = studentName.toLowerCase().includes(search.toLowerCase()) || 
                          studentEmail.toLowerCase().includes(search.toLowerCase()) ||
                          courseTitle.toLowerCase().includes(search.toLowerCase());

    const matchesCourse = courseFilter === 'all' || enr.courseId === courseFilter;
    return matchesSearch && matchesCourse;
  });

  const handleRevoke = (userId: string, courseId: string) => {
    if (confirm('Revoke this course enrollment?')) {
      LmsStorage.unenrollUserFromCourse(userId, courseId);
      setEnrollments(LmsStorage.getEnrollments());
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
              Admissions &amp; Progress Registry
            </span>
          </div>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight mt-0.5">
            Course Enrollments
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Supervise global student course enrollments, chapter completion percentages, and certificate grants.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#C8D7E8] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md flex items-center rounded-xl border border-slate-300 bg-[#F8FBFF] focus-within:bg-white focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/15 px-3.5 py-2 text-xs transition-all">
          <Search className="w-4 h-4 text-[#2563EB] shrink-0 mr-2" />
          <input
            type="text"
            placeholder="Search enrollment by student or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border-none outline-none font-semibold text-[#0F172A] placeholder:text-slate-400"
          />
        </div>

        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0F172A] bg-white hover:border-[#2563EB] outline-none cursor-pointer"
        >
          <option value="all">All Courses</option>
          {courses.map(c => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      {/* Enrollments Table */}
      <div className="bg-white rounded-3xl border border-[#C8D7E8] shadow-[0_4px_24px_rgba(18,69,127,0.06)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F1F6FC] border-b border-[#D6E2F0] text-[10px] font-black text-[#334155] uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 font-black">Student</th>
                <th className="py-4 px-4 font-black">Enrolled Course</th>
                <th className="py-4 px-4 font-black">Progress</th>
                <th className="py-4 px-4 font-black">Enrolled Date</th>
                <th className="py-4 px-4 font-black">Certificate</th>
                <th className="py-4 px-6 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {filteredEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-semibold">
                    No enrollments found.
                  </td>
                </tr>
              ) : (
                filteredEnrollments.map((enr) => {
                  const student = users.find(u => u.id === enr.userId);
                  const course = courses.find(c => c.id === enr.courseId);

                  return (
                    <tr key={enr.id} className="hover:bg-[#F8FBFF] transition-colors">
                      {/* Student */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={student?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                            alt={student?.name || 'Student'}
                            className="w-9 h-9 rounded-full object-cover border border-slate-300 shrink-0 shadow-sm"
                          />
                          <div>
                            <p className="font-bold text-[#0F172A]">{student?.name || 'Verified Learner'}</p>
                            <p className="text-[11px] text-[#475569] font-medium">{student?.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Course */}
                      <td className="py-4 px-4">
                        <div className="min-w-0 max-w-[240px]">
                          <p className="font-bold text-[#0F172A] truncate">{course?.title || enr.courseId}</p>
                          <span className="text-[10px] text-[#1D4ED8] font-bold block">{course?.category}</span>
                        </div>
                      </td>

                      {/* Progress */}
                      <td className="py-4 px-4">
                        <div className="w-28 space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span className="text-[#0F172A]">{enr.progressPercent}%</span>
                            <span className="text-[#475569] text-[10px]">
                              {enr.completedLessonIds.length} done
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#059669]"
                              style={{ width: `${enr.progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Enrolled Date */}
                      <td className="py-4 px-4 text-[#475569] font-semibold text-[11px]">
                        {enr.enrolledAt}
                      </td>

                      {/* Certificate */}
                      <td className="py-4 px-4">
                        {enr.certificateId ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px] inline-flex items-center gap-1">
                            <Award className="w-3 h-3 text-emerald-600" />
                            <span>Issued</span>
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400">In Progress</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleRevoke(enr.userId, enr.courseId)}
                          className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                          title="Revoke Enrollment"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

    </div>
  );
};
