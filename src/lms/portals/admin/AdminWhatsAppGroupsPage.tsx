import React, { useState } from 'react';
import { 
  MessageSquare, 
  Plus, 
  ExternalLink, 
  FileEdit, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Share2,
  Users,
  AlertCircle
} from 'lucide-react';
import { LmsStorage } from '../../storage/lmsStorage';
import { LmsWhatsAppGroup, LmsCourse, LmsView } from '../../types/lmsTypes';

export const AdminWhatsAppGroupsPage: React.FC = () => {
  const [groups, setGroups] = useState<LmsWhatsAppGroup[]>(() => LmsStorage.getWhatsAppGroups());
  const [courses] = useState<LmsCourse[]>(() => LmsStorage.getCourses());
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState<LmsWhatsAppGroup | null>(null);

  // Form
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [groupName, setGroupName] = useState('');
  const [inviteUrl, setInviteUrl] = useState('https://chat.whatsapp.com/amizent-official-cohort');
  const [description, setDescription] = useState('Official batch discussions, mentor AMAs, code reviews, and assignment support.');
  const [status, setStatus] = useState<'active' | 'inactive'>('active');

  const handleOpenAdd = () => {
    setEditingGroup(null);
    setSelectedCourseId(courses[0]?.id || '');
    setGroupName('');
    setInviteUrl('https://chat.whatsapp.com/amizent-official-cohort');
    setDescription('Official batch discussions, mentor AMAs, code reviews, and assignment support.');
    setStatus('active');
    setShowAddModal(true);
  };

  const handleOpenEdit = (group: LmsWhatsAppGroup) => {
    setEditingGroup(group);
    setSelectedCourseId(group.courseId);
    setGroupName(group.groupName);
    setInviteUrl(group.inviteUrl);
    setDescription(group.description);
    setStatus(group.status);
    setShowAddModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim() || !inviteUrl.trim()) return;

    const course = courses.find(c => c.id === selectedCourseId);
    const courseTitle = course?.title || 'Specialized Track';

    const groupPayload: LmsWhatsAppGroup = {
      id: editingGroup ? editingGroup.id : `wag_${Date.now()}`,
      courseId: selectedCourseId,
      courseTitle,
      groupName: groupName.trim(),
      inviteUrl: inviteUrl.trim(),
      description: description.trim(),
      status,
      createdDate: editingGroup ? editingGroup.createdDate : 'Feb 2026'
    };

    if (editingGroup) {
      LmsStorage.updateWhatsAppGroup(groupPayload);
    } else {
      LmsStorage.addWhatsAppGroup(groupPayload);
    }

    LmsStorage.addAdminActivity({
      id: `act_${Date.now()}`,
      type: 'whatsapp_added',
      title: editingGroup ? 'WhatsApp Group Updated' : 'WhatsApp Group Created',
      description: `"${groupPayload.groupName}" linked to ${courseTitle}.`,
      timestamp: 'Just now',
      adminName: 'Admin Vance'
    });

    setGroups(LmsStorage.getWhatsAppGroups());
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this WhatsApp group?')) {
      LmsStorage.deleteWhatsAppGroup(id);
      setGroups(LmsStorage.getWhatsAppGroups());
    }
  };

  const handleToggleStatus = (group: LmsWhatsAppGroup) => {
    const nextStatus = group.status === 'active' ? 'inactive' : 'active';
    const updated = { ...group, status: nextStatus as 'active' | 'inactive' };
    LmsStorage.updateWhatsAppGroup(updated);
    setGroups(LmsStorage.getWhatsAppGroups());
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-3xl border border-[#C8D7E8] shadow-[0_4px_20px_rgba(18,69,127,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-black uppercase text-emerald-700 tracking-wider">
              Student Community Linkage
            </span>
          </div>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight mt-1.5">
            WhatsApp Group Link Management
          </h1>
          <p className="text-xs text-[#475569] font-medium mt-0.5">
            Connect students to dedicated course cohorts, mentor Q&A channels, and peer study groups.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add WhatsApp Group</span>
        </button>
      </div>

      {/* WhatsApp Groups Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((group) => {
          const isActive = group.status === 'active';
          return (
            <div
              key={group.id}
              className={`p-5 rounded-3xl border bg-white shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${
                isActive ? 'border-[#C8D7E8]' : 'opacity-70 border-slate-300 bg-slate-50/70'
              }`}
            >
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 fill-emerald-100" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#475569]">
                      WhatsApp Community
                    </span>
                  </div>

                  <button
                    onClick={() => handleToggleStatus(group)}
                    title="Click to toggle active state"
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                      isActive 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-600' : 'bg-slate-500'}`} />
                    <span>{isActive ? 'Active' : 'Inactive'}</span>
                  </button>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-[#1D4ED8] block truncate">
                    {group.courseTitle}
                  </span>
                  <h3 className="text-sm font-black text-[#0F172A] tracking-tight mt-0.5">
                    {group.groupName}
                  </h3>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                  {group.description}
                </p>
              </div>

              {/* URL & Controls */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] font-mono text-slate-600 truncate flex items-center justify-between">
                  <span className="truncate">{group.inviteUrl}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={group.inviteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <span>Test Invite Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(group)}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 cursor-pointer"
                      title="Edit Group"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(group.id)}
                      className="p-1.5 rounded-lg border border-rose-200 text-rose-500 hover:bg-rose-50 cursor-pointer"
                      title="Delete Group"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full space-y-4 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-black text-slate-900">
                {editingGroup ? 'Edit WhatsApp Group' : 'Add Course WhatsApp Group'}
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5 text-xs">
              
              {/* Select Course */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">Select Associated Course *</label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none font-semibold text-slate-800"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              {/* Group Name */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">WhatsApp Group Name *</label>
                <input
                  type="text"
                  required
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="e.g. AmIzent - AI Agents Batch 2026"
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none font-semibold text-slate-800"
                />
              </div>

              {/* Invite URL */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">WhatsApp Invite Link *</label>
                <input
                  type="url"
                  required
                  value={inviteUrl}
                  onChange={(e) => setInviteUrl(e.target.value)}
                  placeholder="https://chat.whatsapp.com/..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none font-semibold text-slate-800"
                />
              </div>

              {/* Description */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">Group Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short note for students about what is shared in this group..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none font-medium text-slate-800"
                />
              </div>

              {/* Status */}
              <div>
                <label className="font-bold text-slate-700 block mb-1">Group Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none font-semibold text-slate-800"
                >
                  <option value="active">Active (Visible to Enrolled Students)</option>
                  <option value="inactive">Inactive (Hidden from Students)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer transition-colors shadow-md"
                >
                  {editingGroup ? 'Save Changes' : 'Create WhatsApp Group'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-3 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
