import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  FileEdit, 
  Eye, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Users, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsCourse, LmsView } from '../../types/lmsTypes';

interface AdminCoursesPageProps {
  onNavigate: (view: LmsView, courseId?: string) => void;
  onPreviewCourse: (courseId: string) => void;
}

export const AdminCoursesPage: React.FC<AdminCoursesPageProps> = ({ 
  onNavigate,
  onPreviewCourse
}) => {
  const [courses, setCourses] = useState<LmsCourse[]>(() => LmsStorage.getCourses());
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteCandidate, setDeleteCandidate] = useState<LmsCourse | null>(null);

  // Filter logic
  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                          c.instructorName.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || c.category === categoryFilter;
    const courseStatus = c.status || 'published';
    const matchesStatus = statusFilter === 'all' || courseStatus === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = Array.from(new Set(courses.map(c => c.category)));

  // Actions
  const handleTogglePublish = (courseId: string) => {
    const updated = LmsStorage.toggleCoursePublish(courseId);
    if (updated) {
      setCourses(LmsStorage.getCourses());
      LmsStorage.addAdminActivity({
        id: `act_${Date.now()}`,
        type: updated.status === 'published' ? 'course_published' : 'course_updated',
        title: updated.status === 'published' ? 'Course Published' : 'Course Moved to Draft',
        description: `Status for "${updated.title}" changed to ${updated.status}.`,
        timestamp: 'Just now',
        adminName: 'Admin Vance'
      });
    }
  };

  const handleDeleteCourse = (courseId: string) => {
    const courseToDelete = courses.find(c => c.id === courseId);
    LmsStorage.deleteCourse(courseId);
    setCourses(LmsStorage.getCourses());
    setDeleteCandidate(null);

    if (courseToDelete) {
      LmsStorage.addAdminActivity({
        id: `act_${Date.now()}`,
        type: 'course_updated',
        title: 'Course Deleted',
        description: `Course "${courseToDelete.title}" was removed from the catalog.`,
        timestamp: 'Just now',
        adminName: 'Admin Vance'
      });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
              Curriculum Control
            </span>
          </div>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight mt-0.5">
            Course Management
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Manage course information, modules, chapters, lesson videos, and publishing state.
          </p>
        </div>

        <button
          onClick={() => onNavigate('admin_course_create')}
          className="px-5 py-3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ Add New Course</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs">
          <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
          <input
            type="text"
            placeholder="Search courses by title or instructor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border-none outline-none font-medium text-slate-800 placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white outline-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6 font-black">Course Information</th>
                <th className="py-4 px-4 font-black">Category & Level</th>
                <th className="py-4 px-4 font-black">Instructor</th>
                <th className="py-4 px-4 font-black">Enrolled</th>
                <th className="py-4 px-4 font-black">Status</th>
                <th className="py-4 px-4 font-black">Created</th>
                <th className="py-4 px-6 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCourses.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                    No courses found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredCourses.map((course) => {
                  const isPublished = (course.status || 'published') === 'published';
                  return (
                    <tr key={course.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Course Thumbnail & Title */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200/80 shrink-0"
                          />
                          <div className="min-w-0 max-w-[240px]">
                            <p className="font-bold text-slate-900 truncate">{course.title}</p>
                            <p className="text-[11px] text-slate-400 truncate mt-0.5">
                              {course.modules.length} Modules • {course.totalLessons} Chapters
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category & Level */}
                      <td className="py-4 px-4">
                        <div className="space-y-1">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px] inline-block">
                            {course.category}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-medium">
                            {course.level}
                          </span>
                        </div>
                      </td>

                      {/* Instructor */}
                      <td className="py-4 px-4 font-medium text-slate-700">
                        {course.instructorName}
                      </td>

                      {/* Students Enrolled */}
                      <td className="py-4 px-4 font-semibold text-slate-900">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>{course.enrolledCount.toLocaleString()}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleTogglePublish(course.id)}
                          title={`Click to ${isPublished ? 'unpublish' : 'publish'}`}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                            isPublished
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isPublished ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          <span>{isPublished ? 'Published' : 'Draft'}</span>
                        </button>
                      </td>

                      {/* Created Date */}
                      <td className="py-4 px-4 text-slate-400 text-[11px]">
                        {course.createdDate || 'Feb 2026'}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View Preview */}
                          <button
                            onClick={() => onPreviewCourse(course.id)}
                            title="Preview Course as Student"
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] text-slate-600 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => onNavigate('admin_course_edit', course.id)}
                            title="Edit Course Curriculum"
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-[#2563EB] hover:bg-blue-50 text-[#2563EB] transition-colors cursor-pointer"
                          >
                            <FileEdit className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => setDeleteCandidate(course)}
                            title="Delete Course"
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-rose-400 hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-sm w-full space-y-4 shadow-2xl border border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-[#0B1B2B]">Confirm Course Deletion</h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-1">
                Are you sure you want to delete <strong className="text-slate-900">"{deleteCandidate.title}"</strong>? This will permanently remove its modules and chapter curriculum.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleDeleteCourse(deleteCandidate.id)}
                className="flex-1 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Delete Course
              </button>
              <button
                type="button"
                onClick={() => setDeleteCandidate(null)}
                className="flex-1 py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
