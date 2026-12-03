import React, { useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  Search, 
  CheckCircle2, 
  XCircle, 
  BookOpen, 
  Plus, 
  Trash2, 
  UserCheck, 
  Mail, 
  Phone, 
  Eye, 
  ShieldCheck,
  Calendar,
  Layers
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsUser, LmsCourse } from '../../types/lmsTypes';

export const AdminStudentsPage: React.FC = () => {
  const [students, setStudents] = useState<LmsUser[]>(() => LmsStorage.getStudents());
  const [courses] = useState<LmsCourse[]>(() => LmsStorage.getCourses());
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Modal for Viewing & Managing Student Enrollments
  const [selectedStudent, setSelectedStudent] = useState<LmsUser | null>(null);
  const [courseToAssign, setCourseToAssign] = useState(courses[0]?.id || '');

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.email.toLowerCase().includes(search.toLowerCase());
    const studentStatus = s.status || 'active';
    const matchesStatus = statusFilter === 'all' || studentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleToggleStatus = (student: LmsUser) => {
    const nextStatus = (student.status || 'active') === 'active' ? 'inactive' : 'active';
    LmsStorage.updateStudentStatus(student.id, nextStatus);
    setStudents(LmsStorage.getStudents());

    if (selectedStudent?.id === student.id) {
      setSelectedStudent({ ...selectedStudent, status: nextStatus });
    }
  };

  const handleEnrollCourse = () => {
    if (!selectedStudent || !courseToAssign) return;
    LmsStorage.enrollUserInCourse(selectedStudent.id, courseToAssign);
    
    // Refresh
    const updatedUsers = LmsStorage.getStudents();
    setStudents(updatedUsers);
    const updatedCurrent = updatedUsers.find(u => u.id === selectedStudent.id) || null;
    setSelectedStudent(updatedCurrent);

    const course = courses.find(c => c.id === courseToAssign);
    LmsStorage.addAdminActivity({
      id: `act_${Date.now()}`,
      type: 'student_enrolled',
      title: 'Course Enrollment Granted',
      description: `Enrolled ${selectedStudent.name} into "${course?.title}".`,
      timestamp: 'Just now',
      adminName: 'Admin Vance'
    });
  };

  const handleUnenrollCourse = (courseId: string) => {
    if (!selectedStudent) return;
    if (confirm('Are you sure you want to unenroll this student from the course?')) {
      LmsStorage.unenrollUserFromCourse(selectedStudent.id, courseId);
      const updatedUsers = LmsStorage.getStudents();
      setStudents(updatedUsers);
      const updatedCurrent = updatedUsers.find(u => u.id === selectedStudent.id) || null;
      setSelectedStudent(updatedCurrent);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#C8D7E8] shadow-[0_4px_20px_rgba(18,69,127,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[10px] font-black uppercase text-[#1D4ED8] tracking-wider">
              Student Identity &amp; Cohort Directory
            </span>
          </div>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight mt-1.5">
            Student Management
          </h1>
          <p className="text-xs text-[#475569] font-medium mt-0.5">
            Manage student access credentials, verify account states, and manage course enrollments.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#C8D7E8] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md flex items-center rounded-xl border border-slate-300 bg-[#F8FBFF] focus-within:bg-white focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/15 px-3.5 py-2 text-xs transition-all">
          <Search className="w-4 h-4 text-[#2563EB] shrink-0 mr-2" />
          <input
            type="text"
            placeholder="Search student by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border-none outline-none font-semibold text-[#0F172A] placeholder:text-slate-400"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-[#0F172A] bg-white hover:border-[#2563EB] outline-none cursor-pointer"
        >
          <option value="all">All Account Statuses</option>
          <option value="active">Active Accounts</option>
          <option value="inactive">Suspended / Inactive</option>
        </select>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-3xl border border-[#C8D7E8] shadow-[0_4px_24px_rgba(18,69,127,0.06)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F1F6FC] border-b border-[#D6E2F0] text-[10px] font-black text-[#334155] uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 font-black">Student Details</th>
                <th className="py-4 px-4 font-black">Email & Phone</th>
                <th className="py-4 px-4 font-black">Enrolled Tracks</th>
                <th className="py-4 px-4 font-black">Enrollment Date</th>
                <th className="py-4 px-4 font-black">Status</th>
                <th className="py-4 px-6 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-semibold">
                    No students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const isActive = (student.status || 'active') === 'active';
                  return (
                    <tr key={student.id} className="hover:bg-[#F8FBFF] transition-colors">
                      {/* Name & Avatar */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={student.avatar}
                            alt={student.name}
                            className="w-10 h-10 rounded-full object-cover border border-slate-300 shrink-0 shadow-sm"
                          />
                          <div>
                            <p className="font-bold text-[#0F172A]">{student.name}</p>
                            <span className="text-[10px] text-[#475569] font-semibold block">
                              ID: {student.id.replace('user_', '')}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="py-4 px-4 text-[#334155]">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 font-semibold">
                            <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                            <span>{student.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-[#475569] font-medium">
                            <Phone className="w-3 h-3 text-slate-500" />
                            <span>{student.phone || '+1 (555) 234-8900'}</span>
                          </div>
                        </div>
                      </td>

                      {/* Enrolled Courses count */}
                      <td className="py-4 px-4">
                        <button
                          onClick={() => setSelectedStudent(student)}
                          className="px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] hover:bg-blue-100 text-[#1D4ED8] font-bold text-[11px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{student.enrolledCourseIds.length} Courses</span>
                        </button>
                      </td>

                      {/* Joined Date */}
                      <td className="py-4 px-4 text-[#475569] font-semibold text-[11px]">
                        {student.joinedDate || 'Jan 2026'}
                      </td>

                      {/* Status Toggle */}
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleToggleStatus(student)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          <span>{isActive ? 'Active' : 'Inactive'}</span>
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => setSelectedStudent(student)}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 hover:border-[#2563EB] text-[#2563EB] font-bold text-xs hover:bg-blue-50 transition-colors cursor-pointer"
                        >
                          Manage Enrollment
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

      {/* Student Details & Course Enrollment Management Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h2 className="text-base font-black text-slate-900">{selectedStudent.name}</h2>
                  <p className="text-xs text-slate-400">{selectedStudent.email}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Quick Profile Summary */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Account Status</span>
                <span className={`font-bold capitalize ${(selectedStudent.status || 'active') === 'active' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {selectedStudent.status || 'active'}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Skill IQ Score</span>
                <span className="font-bold text-[#2563EB]">{selectedStudent.skillIq} IQ</span>
              </div>
            </div>

            {/* Currently Enrolled Courses */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Enrolled Courses ({selectedStudent.enrolledCourseIds.length})
              </h3>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selectedStudent.enrolledCourseIds.length === 0 ? (
                  <p className="text-xs text-slate-400 py-3 text-center">No courses currently assigned.</p>
                ) : (
                  selectedStudent.enrolledCourseIds.map(cId => {
                    const c = courses.find(course => course.id === cId);
                    return (
                      <div
                        key={cId}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between text-xs"
                      >
                        <div className="min-w-0 max-w-[280px]">
                          <p className="font-bold text-slate-900 truncate">{c?.title || cId}</p>
                          <span className="text-[10px] text-slate-400">{c?.category || 'Specialization'}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleUnenrollCourse(cId)}
                          className="p-1 rounded text-slate-400 hover:text-rose-500 cursor-pointer"
                          title="Unenroll from course"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Assign New Course Dropdown */}
            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <label className="font-bold text-slate-700 block">Assign Course to Student</label>
              <div className="flex items-center gap-2">
                <select
                  value={courseToAssign}
                  onChange={(e) => setCourseToAssign(e.target.value)}
                  className="flex-1 p-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none font-semibold text-slate-800 text-xs"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleEnrollCourse}
                  className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs cursor-pointer shadow-xs shrink-0"
                >
                  Enroll
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleToggleStatus(selectedStudent)}
                className={`text-xs font-bold ${
                  (selectedStudent.status || 'active') === 'active' 
                    ? 'text-rose-600 hover:underline' 
                    : 'text-emerald-600 hover:underline'
                } cursor-pointer`}
              >
                {(selectedStudent.status || 'active') === 'active' ? 'Suspend Student Account' : 'Reactivate Student Account'}
              </button>

              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
