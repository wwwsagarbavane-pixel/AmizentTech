import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  BookOpen, 
  Clock, 
  Award, 
  ChevronRight,
  HelpCircle,
  Terminal,
  Send,
  Video,
  ExternalLink,
  MessageSquare,
  Calendar,
  Users,
  ShieldAlert,
  Lock,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsLesson, LmsView } from '../../types/lmsTypes';
import { ContentSecurityShield } from '../../components/security/ContentSecurityShield';


interface PlayerProps {
  courseId: string;
  onBack: () => void;
  onSelectView: (view: LmsView) => void;
}

export const CoursePlayerPage: React.FC<PlayerProps> = ({
  courseId,
  onBack,
  onSelectView
}) => {
  const { currentUser, theme } = useAuth();
  const isDark = theme === 'dark';

  const course = LmsStorage.getCourseById(courseId) || LmsStorage.getCourses()[0];
  const enrollments = currentUser ? LmsStorage.getUserEnrollments(currentUser.id) : [];
  const currentEnrollment = enrollments.find(e => e.courseId === course.id);
  const isEnrolled = Boolean(currentEnrollment) || (currentUser?.enrolledCourseIds || []).includes(course.id);
  const courseWhatsAppGroups = isEnrolled ? LmsStorage.getWhatsAppGroupsByCourseId(course.id) : [];

  // Active Lesson State
  const firstModule = course.modules[0];
  const firstLesson = firstModule?.lessons[0];
  const [activeLesson, setActiveLesson] = useState<LmsLesson>(firstLesson);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'resources' | 'quiz' | 'ai_assistant'>('overview');

  // Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // AI Assistant Mock Chat State
  const [chatMessages, setChatMessages] = useState<{ sender: 'ai' | 'user'; text: string }[]>([
    {
      sender: 'ai',
      text: `Hello ${currentUser?.name?.split(' ')[0] || 'Learner'}! I am your AmIzent AI Upskill Agent. Ask me anything about ${activeLesson?.title || 'this lesson'}.`
    }
  ]);
  const [userQuery, setUserQuery] = useState('');

  const completedLessonIds = currentEnrollment?.completedLessonIds || [];
  const isLessonCompleted = completedLessonIds.includes(activeLesson?.id || '');

  const handleMarkComplete = () => {
    if (currentUser && activeLesson) {
      LmsStorage.updateLessonProgress(currentUser.id, course.id, activeLesson.id);
      // Auto move to next lesson if available
      const allLessons = course.modules.flatMap(m => m.lessons);
      const currentIndex = allLessons.findIndex(l => l.id === activeLesson.id);
      if (currentIndex < allLessons.length - 1) {
        setActiveLesson(allLessons[currentIndex + 1]);
      }
    }
  };

  const handleQuizSubmit = () => {
    if (!activeLesson?.quiz) return;
    let correct = 0;
    activeLesson.quiz.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    const percentage = Math.round((correct / activeLesson.quiz.length) * 100);
    setQuizScore(percentage);
    setQuizSubmitted(true);
    if (percentage >= 70) {
      handleMarkComplete();
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim()) return;
    const q = userQuery;
    setUserQuery('');
    setChatMessages(prev => [...prev, { sender: 'user', text: q }]);

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: `Great question regarding "${activeLesson?.title || 'the curriculum'}". In enterprise systems, you should maintain strict decoupled interfaces, validate telemetry with structured schemas, and enforce circuit breakers to prevent cascade failures.`
        }
      ]);
    }, 600);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className={`flex items-center gap-2 text-xs font-bold transition-colors cursor-pointer ${
            isDark ? 'text-slate-300 hover:text-white' : 'text-[#12457F] hover:text-[#1E75E8]'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">
            Progress: <strong className="text-[#1E75E8]">{currentEnrollment?.progressPercent || 0}%</strong>
          </span>
          {currentEnrollment?.progressPercent === 100 && (
            <button
              onClick={() => onSelectView('certificates')}
              className="px-3 py-1 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 shadow-sm"
            >
              <Award className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Player Stage Left (8 cols) + Curriculum Drawer Right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Video & Lesson Content Stage */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* DRM Secured Video Player Container */}
          <ContentSecurityShield
            userEmail={currentUser?.email || 'learner@amizent.com'}
            userId={currentUser?.id || 'AMZ-STU-8821'}
            showWatermark={true}
            badgeLabel="AmIzent DRM Guard"
            className="w-full aspect-video rounded-3xl bg-black shadow-2xl border border-white/10 flex items-center justify-center"
          >
            {activeLesson?.videoUrl ? (
              <video
                src={activeLesson.videoUrl}
                controls
                controlsList="nodownload nofullscreen noplaybackrate"
                disablePictureInPicture
                disableRemotePlayback
                className="w-full h-full object-contain pointer-events-auto"
                poster={course.thumbnail}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={handleMarkComplete}
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  return false;
                }}
              />
            ) : (
              <div className="text-center p-8 space-y-3">
                <Terminal className="w-12 h-12 mx-auto text-[#1E75E8] opacity-80" />
                <h3 className="text-white text-base font-bold">Interactive Cloud Lab Environment</h3>
                <p className="text-white/60 text-xs max-w-md">Launch your isolated sandbox container to complete this exercise.</p>
                <button 
                  onClick={handleMarkComplete}
                  className="px-5 py-2 rounded-full bg-[#1E75E8] text-white text-xs font-bold"
                >
                  Start Cloud Terminal
                </button>
              </div>
            )}
          </ContentSecurityShield>

          {/* Lesson Metadata Bar */}
          <div className={`p-5 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isDark ? 'bg-[#181924] border-white/10 text-white' : 'bg-white border-[#DCE7F2] text-[#122443] shadow-sm'
          }`}>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E75E8]">
                {course.category}
              </span>
              <h2 className="text-lg font-black tracking-tight">{activeLesson?.title || 'Course Lesson'}</h2>
              <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  {activeLesson?.durationMinutes || 30} mins
                </span>
                <span>•</span>
                <span>Instructor: {course.instructorName}</span>
              </div>
            </div>

            <button
              onClick={handleMarkComplete}
              className={`px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                isLessonCompleted
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                  : 'bg-[#1E75E8] hover:bg-[#1665D8] text-white shadow-md'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isLessonCompleted ? 'Lesson Completed' : 'Mark as Complete'}</span>
            </button>
          </div>

          {/* Lesson Details Tabs */}
          <div className={`rounded-3xl border p-5 ${
            isDark ? 'bg-[#181924] border-white/10 text-white' : 'bg-white border-[#DCE7F2] text-[#122443] shadow-sm'
          }`}>
            <div className="flex border-b border-slate-200 dark:border-white/10 pb-2 gap-4">
              <button
                onClick={() => setActiveTab('overview')}
                className={`text-xs font-bold pb-2 transition-colors cursor-pointer ${
                  activeTab === 'overview' ? 'text-[#1E75E8] border-b-2 border-[#1E75E8]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Overview &amp; Notes
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`text-xs font-bold pb-2 transition-colors cursor-pointer ${
                  activeTab === 'resources' ? 'text-[#1E75E8] border-b-2 border-[#1E75E8]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Resources &amp; Code ({activeLesson?.resources?.length || 0})
              </button>
              {activeLesson?.quiz && activeLesson.quiz.length > 0 && (
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`text-xs font-bold pb-2 transition-colors cursor-pointer ${
                    activeTab === 'quiz' ? 'text-[#1E75E8] border-b-2 border-[#1E75E8]' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Knowledge Check Quiz
                </button>
              )}
              <button
                onClick={() => setActiveTab('ai_assistant')}
                className={`text-xs font-bold pb-2 transition-colors cursor-pointer flex items-center gap-1 ${
                  activeTab === 'ai_assistant' ? 'text-purple-500 border-b-2 border-purple-500' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>AI Mentor Chat</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="pt-4">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeLesson?.summary || course.description}
                  </p>
                  <div className="p-4 rounded-2xl bg-[#F0F5FD] dark:bg-white/5 border border-[#DCE7F2] dark:border-white/10">
                    <h4 className="text-xs font-bold text-[#12457F] dark:text-sky-300 mb-2">Key Takeaways</h4>
                    <ul className="text-xs space-y-1.5 list-disc list-inside text-slate-600 dark:text-slate-300">
                      <li>Understand architectural decoupling and schema isolation.</li>
                      <li>Deploy containerized workloads to enterprise Kubernetes clusters.</li>
                      <li>Observe live logs, audit telemetry, and circuit breaker metrics.</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'resources' && (
                <div className="space-y-3">
                  {(!activeLesson?.resources || activeLesson.resources.length === 0) ? (
                    <div className="text-center py-6 space-y-2">
                      <Lock className="w-6 h-6 mx-auto text-slate-400" />
                      <p className="text-xs text-slate-500 font-medium">Digital Rights Managed Material</p>
                      <p className="text-[11px] text-slate-400">All lecture slides, code files, and sandbox resources are stream-protected.</p>
                    </div>
                  ) : (
                    activeLesson.resources.map((res, i) => (
                      <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
                        <div className="flex items-center gap-2.5">
                          <FileText className="w-4 h-4 text-[#1E75E8]" />
                          <div>
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">{res.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">Stream Protected • Read Only</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            alert(`Opening "${res.name}" in AmIzent Secure Cloud Reader. Downloading or exporting raw files is disabled under DRM policy.`);
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#1E75E8]/10 text-[#1E75E8] text-[11px] font-bold flex items-center gap-1.5 hover:bg-[#1E75E8] hover:text-white transition-colors cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Secure Reader</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'quiz' && activeLesson?.quiz && (
                <div className="space-y-6">
                  {activeLesson.quiz.map((q, qIndex) => (
                    <div key={q.id} className="space-y-2">
                      <p className="text-xs font-bold">
                        {qIndex + 1}. {q.question}
                      </p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, optIndex) => (
                          <label
                            key={optIndex}
                            className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                              selectedAnswers[q.id] === optIndex
                                ? 'bg-[#1E75E8]/10 border-[#1E75E8] text-[#1E75E8] font-bold'
                                : 'border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={selectedAnswers[q.id] === optIndex}
                              onChange={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: optIndex }))}
                              className="accent-[#1E75E8]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                    <button
                      onClick={handleQuizSubmit}
                      className="px-5 py-2 rounded-full bg-[#1E75E8] hover:bg-[#1665D8] text-white text-xs font-bold cursor-pointer"
                    >
                      Submit Answers
                    </button>
                    {quizSubmitted && quizScore !== null && (
                      <span className={`text-xs font-bold ${quizScore >= 70 ? 'text-emerald-500' : 'text-amber-500'}`}>
                        Score: {quizScore}% {quizScore >= 70 ? '• Passed!' : '• Review and retry'}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'ai_assistant' && (
                <div className="space-y-4">
                  <div className="h-60 overflow-y-auto space-y-3 p-3 rounded-xl bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-[#1E75E8] text-white'
                            : isDark ? 'bg-white/10 text-white' : 'bg-white border border-[#DCE7F2] text-[#122443]'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Ask AmIzent AI mentor about this lesson..."
                      value={userQuery}
                      onChange={(e) => setUserQuery(e.target.value)}
                      className={`flex-1 px-4 py-2.5 rounded-xl border text-xs outline-none ${
                        isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-[#DCE7F2] text-[#122443]'
                      }`}
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#1E75E8] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Right Column: Course Curriculum Modules & Lessons Drawer + WhatsApp & Live Classes */}
        <div className={`lg:col-span-4 rounded-3xl border p-5 space-y-5 ${
          isDark ? 'bg-[#181924] border-white/10 text-white' : 'bg-white border-[#DCE7F2] text-[#122443] shadow-sm'
        }`}>
          <div>
            <span className="text-[10px] font-black uppercase text-[#1E75E8] tracking-wider">Course Syllabus</span>
            <h3 className="text-sm font-black tracking-tight">{course.title}</h3>
          </div>

          {/* Module List */}
          <div className="space-y-4">
            {course.modules.map((mod) => (
              <div key={mod.id} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                  <span>{mod.title}</span>
                  <span className="text-[10px] font-mono">{mod.duration}</span>
                </div>

                <div className="space-y-1">
                  {mod.lessons.map((les) => {
                    const isSelected = activeLesson?.id === les.id;
                    const isDone = completedLessonIds.includes(les.id);

                    return (
                      <button
                        key={les.id}
                        onClick={() => setActiveLesson(les)}
                        className={`w-full text-left p-3 rounded-xl flex items-center justify-between text-xs transition-all cursor-pointer ${
                          isSelected
                            ? isDark
                              ? 'bg-purple-600/30 text-white border border-purple-400'
                              : 'bg-[#EBF4FF] text-[#1E75E8] border border-[#1E75E8]'
                            : isDone
                              ? 'bg-slate-50 dark:bg-white/5 text-emerald-500 hover:bg-slate-100'
                              : 'hover:bg-slate-50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate pr-2">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          ) : (
                            <Play className="w-3.5 h-3.5 opacity-50 flex-shrink-0" />
                          )}
                          <span className="truncate">{les.title}</span>
                        </div>

                        <span className="text-[10px] font-mono opacity-50 flex-shrink-0">
                          {les.durationMinutes}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Student Integration: Join Your Course WhatsApp Group (only for enrolled students) */}
          {courseWhatsAppGroups.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                  <MessageSquare className="w-3 h-3 fill-current" />
                </div>
                <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">
                  Join Your Course WhatsApp Group
                </span>
              </div>

              {courseWhatsAppGroups.map(grp => (
                <div key={grp.id} className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-50/60 to-teal-50/40 border border-emerald-100 space-y-2">
                  <div>
                    <h4 className="text-xs font-black text-slate-900">
                      {grp.groupName}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                      {grp.description}
                    </p>
                  </div>

                  <a
                    href={grp.inviteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>Join WhatsApp Group</span>
                    <ExternalLink className="w-3 h-3 ml-auto opacity-75" />
                  </a>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
