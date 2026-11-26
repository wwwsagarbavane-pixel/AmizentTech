import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Video, 
  FileText, 
  Link as LinkIcon, 
  Check, 
  Eye, 
  Save, 
  Upload, 
  ChevronDown, 
  ChevronUp, 
  GripVertical, 
  Clock, 
  Sparkles,
  BookOpen,
  Layers,
  Image as ImageIcon
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsCourse, LmsModule, LmsLesson, LmsView } from '../../types/lmsTypes';

interface AdminCourseEditorPageProps {
  courseIdToEdit?: string | null;
  onBack: () => void;
  onPreview: (courseId: string) => void;
  onSaved: () => void;
}

export const AdminCourseEditorPage: React.FC<AdminCourseEditorPageProps> = ({
  courseIdToEdit,
  onBack,
  onPreview,
  onSaved
}) => {
  const isEditing = Boolean(courseIdToEdit);

  // Form State
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [thumbnail, setThumbnail] = useState('/images/students/student-1.jpg');
  const [category, setCategory] = useState('Full Stack & Cloud Architecture');
  const [instructorName, setInstructorName] = useState('Dr. Elena Rostova');
  const [instructorTitle, setInstructorTitle] = useState('Principal AI Systems Architect');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Enterprise'>('Enterprise');
  const [durationHours, setDurationHours] = useState(48);
  const [eligibility, setEligibility] = useState('Post 12th / Intermediate, 1st - 4th Year B.Tech');
  const [priceUSD, setPriceUSD] = useState(0);
  const [badge, setBadge] = useState('LIMITED SEATS AVAILABLE');
  const [modules, setModules] = useState<LmsModule[]>([]);
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [notification, setNotification] = useState<string | null>(null);

  // Load existing course if editing
  useEffect(() => {
    if (courseIdToEdit) {
      const existing = LmsStorage.getCourseById(courseIdToEdit);
      if (existing) {
        setTitle(existing.title);
        setShortDescription(existing.shortDescription || '');
        setDescription(existing.description || '');
        setThumbnail(existing.thumbnail);
        setCategory(existing.category);
        setInstructorName(existing.instructorName);
        setInstructorTitle(existing.instructorTitle || 'Course Instructor');
        setLevel(existing.level);
        setDurationHours(existing.durationHours);
        setEligibility(existing.eligibility || 'Post 12th / Intermediate, 1st - 4th Year B.Tech');
        setPriceUSD(existing.priceUSD || 0);
        setBadge(existing.badge || 'LIMITED SEATS AVAILABLE');
        setModules(existing.modules || []);
        setStatus(existing.status || 'published');
      }
    } else {
      // Default initial module & chapter for new course
      setModules([
        {
          id: `mod_${Date.now()}_1`,
          title: 'Module 1: Foundations & Systems Architecture',
          duration: '6h 30m',
          lessons: [
            {
              id: `les_${Date.now()}_1`,
              title: 'Chapter 1: Core Concepts & Architecture Blueprint',
              durationMinutes: 45,
              type: 'video',
              videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
              summary: 'Comprehensive introduction to core fundamentals and architectural principles.',
              resources: [
                { name: 'Architecture_Blueprint.pdf', type: 'pdf', url: '#' }
              ]
            }
          ]
        }
      ]);
    }
  }, [courseIdToEdit]);

  // Module actions
  const handleAddModule = () => {
    const modNumber = modules.length + 1;
    const newMod: LmsModule = {
      id: `mod_${Date.now()}`,
      title: `Module ${modNumber}: Advanced Implementation & Real-World Labs`,
      duration: '4h 15m',
      lessons: [
        {
          id: `les_${Date.now()}`,
          title: `Chapter 1: Hands-on Laboratory Walkthrough`,
          durationMinutes: 30,
          type: 'video',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
          summary: 'Hands-on practical walkthrough and code examples.',
          resources: [
            { name: 'Lab_Guide_Notes.pdf', type: 'pdf', url: '#' }
          ]
        }
      ]
    };
    setModules([...modules, newMod]);
  };

  const handleDeleteModule = (modIndex: number) => {
    setModules(modules.filter((_, idx) => idx !== modIndex));
  };

  const handleUpdateModuleTitle = (modIndex: number, newTitle: string) => {
    const updated = [...modules];
    updated[modIndex].title = newTitle;
    setModules(updated);
  };

  const handleUpdateModuleDescription = (modIndex: number, newDescription: string) => {
    const updated = [...modules];
    updated[modIndex].description = newDescription;
    setModules(updated);
  };

  const handleMoveModule = (modIndex: number, direction: 'up' | 'down') => {
    if (direction === 'up' && modIndex === 0) return;
    if (direction === 'down' && modIndex === modules.length - 1) return;

    const targetIndex = direction === 'up' ? modIndex - 1 : modIndex + 1;
    const updated = [...modules];
    const temp = updated[modIndex];
    updated[modIndex] = updated[targetIndex];
    updated[targetIndex] = temp;
    setModules(updated);
  };

  // Chapter actions
  const handleAddChapter = (modIndex: number) => {
    const updated = [...modules];
    const chapNumber = updated[modIndex].lessons.length + 1;
    const newChap: LmsLesson = {
      id: `les_${Date.now()}_${chapNumber}`,
      title: `Chapter ${chapNumber}: Deep Dive & Case Analysis`,
      durationMinutes: 40,
      type: 'video',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      summary: 'Detailed step-by-step walkthrough of enterprise best practices.',
      description: 'Comprehensive chapter guide with architectural notes and examples.',
      pdfUrl: '',
      externalResourceUrl: '',
      resources: [
        { name: 'Lecture_Slides.pdf', type: 'pdf', url: '#' }
      ]
    };
    updated[modIndex].lessons.push(newChap);
    setModules(updated);
  };

  const handleDeleteChapter = (modIndex: number, chapIndex: number) => {
    const updated = [...modules];
    updated[modIndex].lessons = updated[modIndex].lessons.filter((_, idx) => idx !== chapIndex);
    setModules(updated);
  };

  const handleMoveChapter = (modIndex: number, chapIndex: number, direction: 'up' | 'down') => {
    const lessons = [...modules[modIndex].lessons];
    if (direction === 'up' && chapIndex === 0) return;
    if (direction === 'down' && chapIndex === lessons.length - 1) return;

    const targetIdx = direction === 'up' ? chapIndex - 1 : chapIndex + 1;
    const temp = lessons[chapIndex];
    lessons[chapIndex] = lessons[targetIdx];
    lessons[targetIdx] = temp;

    const updated = [...modules];
    updated[modIndex].lessons = lessons;
    setModules(updated);
  };

  const handleUpdateChapter = (modIndex: number, chapIndex: number, field: keyof LmsLesson, val: any) => {
    const updated = [...modules];
    updated[modIndex].lessons[chapIndex] = {
      ...updated[modIndex].lessons[chapIndex],
      [field]: val
    };
    setModules(updated);
  };

  // Save Logic
  const handleSave = (publishState: 'published' | 'draft') => {
    if (!title.trim()) {
      alert('Please enter a course title.');
      return;
    }

    const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);

    const targetCourseId = courseIdToEdit || `course_${Date.now()}`;
    const coursePayload: LmsCourse = {
      id: targetCourseId,
      title: title.trim(),
      category,
      format: 'blended',
      level,
      instructorName,
      instructorTitle,
      instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
      durationHours: Number(durationHours) || 40,
      totalLessons,
      rating: 4.9,
      reviewsCount: 142,
      enrolledCount: isEditing ? (LmsStorage.getCourseById(targetCourseId)?.enrolledCount || 240) : 18,
      priceUSD: Number(priceUSD) || 0,
      isFree: priceUSD === 0,
      thumbnail,
      badge,
      shortDescription: shortDescription || title,
      description: description || shortDescription || title,
      learningOutcomes: [
        'Master end-to-end production architecture with hands-on labs',
        'Deploy scalable solutions compliant with industry standards',
        'Build real-world capstone portfolio projects verified by mentors'
      ],
      modules,
      tags: [category, level, 'Certified Track'],
      skillIqGain: 45,
      status: publishState,
      eligibility,
      createdDate: isEditing ? (LmsStorage.getCourseById(targetCourseId)?.createdDate || 'Feb 2026') : 'Feb 2026',
      updatedDate: 'Just now'
    };

    if (isEditing) {
      LmsStorage.updateCourse(coursePayload);
    } else {
      LmsStorage.addCourse(coursePayload);
    }

    LmsStorage.addAdminActivity({
      id: `act_${Date.now()}`,
      type: publishState === 'published' ? 'course_published' : 'course_updated',
      title: isEditing 
        ? (publishState === 'published' ? 'Course Updated & Published' : 'Course Saved as Draft') 
        : (publishState === 'published' ? 'New Course Published' : 'New Course Saved as Draft'),
      description: `Course "${coursePayload.title}" saved with ${modules.length} modules and ${totalLessons} chapters.`,
      timestamp: 'Just now',
      adminName: 'Admin Vance'
    });

    setNotification(`Course successfully ${publishState === 'published' ? 'published' : 'saved as draft'}!`);
    setTimeout(() => {
      onSaved();
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-5 rounded-3xl border border-slate-100 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-[10px] font-black uppercase text-[#2563EB] tracking-wider">
              {isEditing ? 'Course Editor' : 'Course Studio Wizard'}
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
              {isEditing ? `Edit: ${title || 'Course'}` : 'Upload & Create New Course'}
            </h1>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {courseIdToEdit && (
            <button
              onClick={() => onPreview(courseIdToEdit)}
              className="px-4 py-2 rounded-full border border-slate-200 hover:border-slate-300 bg-white text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>Preview</span>
            </button>
          )}

          <button
            onClick={() => handleSave('draft')}
            className="px-4 py-2 rounded-full border border-amber-200 bg-amber-50 hover:bg-amber-100 text-xs font-bold text-amber-700 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save as Draft</span>
          </button>

          <button
            onClick={() => handleSave('published')}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Publish Course</span>
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Basic Information Section */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <BookOpen className="w-5 h-5 text-[#2563EB]" />
          <h2 className="text-base font-black text-[#0F172A] tracking-tight">
            1. Basic Course Information
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Title */}
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold text-slate-700">Course Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Master Full Stack Java & Cloud Architecture"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none transition-all"
            />
          </div>

          {/* Short Description */}
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold text-slate-700">Short Description / Catchphrase</label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Learn like top IITians and achieve high-paid software jobs"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none transition-all"
            />
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] outline-none"
            >
              <option value="Generative AI & Architecture">Generative AI & Architecture</option>
              <option value="Full Stack & Cloud Architecture">Full Stack & Cloud Architecture</option>
              <option value="Enterprise ERP & S/4HANA">Enterprise ERP & S/4HANA</option>
              <option value="Cloud Security & Zero Trust">Cloud Security & Zero Trust</option>
              <option value="Data Science & ML Engineering">Data Science & ML Engineering</option>
            </select>
          </div>

          {/* Course Level */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Course Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as any)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] outline-none"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>

          {/* Instructor Name */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Instructor Name</label>
            <input
              type="text"
              value={instructorName}
              onChange={(e) => setInstructorName(e.target.value)}
              placeholder="e.g. Dr. Elena Rostova"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] outline-none"
            />
          </div>

          {/* Course Duration */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Total Duration (Hours)</label>
            <input
              type="number"
              value={durationHours}
              onChange={(e) => setDurationHours(Number(e.target.value))}
              placeholder="48"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] outline-none"
            />
          </div>

          {/* Eligibility Badge */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Eligibility Badge / Target Audience</label>
            <input
              type="text"
              value={eligibility}
              onChange={(e) => setEligibility(e.target.value)}
              placeholder="POST 12TH / INTERMEDIATE, 1ST, 2ND, 3RD YEAR"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] outline-none"
            />
          </div>

          {/* Price */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Course Price ($ USD)</label>
            <input
              type="number"
              value={priceUSD}
              onChange={(e) => setPriceUSD(Number(e.target.value))}
              placeholder="0 (Free for enrolled students)"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#2563EB] outline-none"
            />
          </div>

          {/* Thumbnail / Student Portrait Image Selection */}
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              Course Thumbnail / Student Image (Choose Preset or Enter URL)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[
                '/images/students/student-1.jpg',
                '/images/students/student-2.jpg',
                '/images/students/student-3.jpg',
                '/images/students/student-4.jpg',
                '/images/students/student-5.jpg',
                '/images/students/student-6.jpg'
              ].map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setThumbnail(imgSrc)}
                  className={`relative rounded-xl overflow-hidden border-2 transition-all p-0.5 cursor-pointer ${
                    thumbnail === imgSrc ? 'border-[#2563EB] scale-105 shadow-sm' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={imgSrc} alt={`Preset ${idx + 1}`} className="w-full h-14 object-cover rounded-lg" />
                  {thumbnail === imgSrc && (
                    <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#2563EB] text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="Or enter custom image URL"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-700 outline-none"
            />
          </div>

          {/* Full Description */}
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold text-slate-700">Full Description & Learning Objectives</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of the course content, curriculum prerequisites, and career outcomes..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:border-[#2563EB] focus:bg-white outline-none transition-all"
            />
          </div>

        </div>
      </div>

      {/* 2. Course Content: Modules & Chapters Builder */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#2563EB]" />
            <div>
              <h2 className="text-base font-black text-[#0F172A] tracking-tight">
                2. Course Curriculum (Modules & Chapters)
              </h2>
              <p className="text-xs text-slate-400">
                Organize learning structure with video URLs, chapter durations, and PDF/notes.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddModule}
            className="px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-100 text-[#2563EB] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Module</span>
          </button>
        </div>

        {/* Modules List */}
        <div className="space-y-5">
          {modules.map((mod, modIdx) => (
            <div 
              key={mod.id}
              className="p-5 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] space-y-4"
            >
              {/* Module Header Bar */}
              <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200/80 shadow-2xs space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 text-[#2563EB] text-xs font-black flex items-center justify-center shrink-0">
                      {modIdx + 1}
                    </span>
                    <input
                      type="text"
                      value={mod.title}
                      onChange={(e) => handleUpdateModuleTitle(modIdx, e.target.value)}
                      placeholder={`Module ${modIdx + 1} Title`}
                      className="w-full bg-transparent border-none text-xs sm:text-sm font-bold text-slate-900 outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {/* Reorder Buttons */}
                    <button
                      type="button"
                      disabled={modIdx === 0}
                      onClick={() => handleMoveModule(modIdx, 'up')}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      title="Move Module Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={modIdx === modules.length - 1}
                      onClick={() => handleMoveModule(modIdx, 'down')}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      title="Move Module Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>

                    {/* Delete Module */}
                    <button
                      type="button"
                      onClick={() => handleDeleteModule(modIdx)}
                      className="p-1.5 rounded-lg border border-rose-200 text-rose-500 hover:bg-rose-50 cursor-pointer ml-1"
                      title="Delete Module"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Module Description */}
                <div>
                  <input
                    type="text"
                    value={mod.description || ''}
                    onChange={(e) => handleUpdateModuleDescription(modIdx, e.target.value)}
                    placeholder="Module Description (e.g., Core foundations, system architectures and hands-on practice)..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-700 outline-none focus:bg-white focus:border-[#2563EB]"
                  />
                </div>
              </div>

              {/* Chapters inside this Module */}
              <div className="pl-2 sm:pl-4 space-y-3">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Chapters &amp; Lesson Content ({mod.lessons.length})</span>
                  <button
                    type="button"
                    onClick={() => handleAddChapter(modIdx)}
                    className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ Add Chapter</span>
                  </button>
                </div>

                {mod.lessons.map((chap, chapIdx) => (
                  <div 
                    key={chap.id}
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs space-y-3"
                  >
                    {/* Chapter Header: Title, Up/Down, Duration, Delete */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Video className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <input
                          type="text"
                          value={chap.title}
                          onChange={(e) => handleUpdateChapter(modIdx, chapIdx, 'title', e.target.value)}
                          placeholder="Chapter Title..."
                          className="w-full bg-transparent border-none text-xs font-bold text-slate-900 outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Chapter Up/Down Reorder */}
                        <button
                          type="button"
                          disabled={chapIdx === 0}
                          onClick={() => handleMoveChapter(modIdx, chapIdx, 'up')}
                          className="p-1 rounded border border-slate-200 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                          title="Move Chapter Up"
                        >
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={chapIdx === mod.lessons.length - 1}
                          onClick={() => handleMoveChapter(modIdx, chapIdx, 'down')}
                          className="p-1 rounded border border-slate-200 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                          title="Move Chapter Down"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </button>

                        <div className="flex items-center gap-1 text-[11px] text-slate-500 ml-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <input
                            type="number"
                            value={chap.durationMinutes}
                            onChange={(e) => handleUpdateChapter(modIdx, chapIdx, 'durationMinutes', Number(e.target.value))}
                            className="w-12 px-1 py-0.5 rounded border border-slate-200 text-center font-bold text-slate-800 text-xs"
                          />
                          <span>min</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteChapter(modIdx, chapIdx)}
                          className="p-1 rounded text-slate-400 hover:text-rose-500 cursor-pointer ml-1"
                          title="Delete Chapter"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Chapter Description / Summary */}
                    <div>
                      <input
                        type="text"
                        value={chap.summary || ''}
                        onChange={(e) => handleUpdateChapter(modIdx, chapIdx, 'summary', e.target.value)}
                        placeholder="Chapter short summary / description (e.g. Comprehensive walkthrough of container networking)..."
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs font-medium text-slate-700 outline-none focus:bg-white focus:border-[#2563EB]"
                      />
                    </div>

                    {/* Media inputs: Video URL, PDF Notes, External Link */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 border-t border-slate-100 text-xs">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                          Video MP4 / Embed URL
                        </label>
                        <input
                          type="text"
                          value={chap.videoUrl || ''}
                          onChange={(e) => handleUpdateChapter(modIdx, chapIdx, 'videoUrl', e.target.value)}
                          placeholder="https://.../video.mp4"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50/50 outline-none focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                          PDF Notes / Slide URL
                        </label>
                        <input
                          type="text"
                          value={chap.pdfUrl || chap.resources?.[0]?.url || ''}
                          onChange={(e) => {
                            const url = e.target.value;
                            handleUpdateChapter(modIdx, chapIdx, 'pdfUrl', url);
                            const res = [{ name: `${chap.title} - Notes`, type: 'pdf' as const, url }];
                            handleUpdateChapter(modIdx, chapIdx, 'resources', res);
                          }}
                          placeholder="https://.../notes.pdf"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50/50 outline-none focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                          External Learning Link
                        </label>
                        <input
                          type="text"
                          value={chap.externalResourceUrl || ''}
                          onChange={(e) => handleUpdateChapter(modIdx, chapIdx, 'externalResourceUrl', e.target.value)}
                          placeholder="https://github.com/... or docs"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50/50 outline-none focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Save & Publish Float Strip */}
      <div className="sticky bottom-4 z-30 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${status === 'published' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          <span className="text-xs font-bold text-slate-700">
            Current Status: <strong className="capitalize">{status}</strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => handleSave('draft')}
            className="px-4 py-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold cursor-pointer"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave('published')}
            className="px-6 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-md cursor-pointer active:scale-95"
          >
            Save &amp; Publish
          </button>
        </div>
      </div>

    </div>
  );
};
