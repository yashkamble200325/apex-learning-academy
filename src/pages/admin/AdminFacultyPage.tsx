import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { GENERATED_IMAGES, IMAGE_PRESET_OPTIONS } from '../../data/mockData';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { SmartImage } from '../../components/ui/SmartImage';
import { useToast } from '../../components/ui/ToastProvider';
import { FacultyMember } from '../../types/academy';

const emptyFaculty = (): Omit<FacultyMember, 'id'> => ({
  name: '',
  role: '',
  qualification: '',
  experienceYears: 5,
  specialization: '',
  bio: '',
  image: GENERATED_IMAGES.facultyMale,
  featured: true,
});

export const AdminFacultyPage: React.FC = () => {
  const { state, addFaculty, updateFaculty, deleteFaculty } = useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FacultyMember | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FacultyMember | null>(null);
  const [form, setForm] = useState<Omit<FacultyMember, 'id'>>(emptyFaculty);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyFaculty());
    setModalOpen(true);
  };

  const openEdit = (member: FacultyMember) => {
    setEditing(member);
    setForm({ ...member });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.role.trim() || !form.qualification.trim()) {
      showToast('Name, role, and qualification are required.', 'error');
      return;
    }
    if (editing) {
      updateFaculty({ ...form, id: editing.id });
      showToast(`Updated profile for ${form.name}.`, 'success');
    } else {
      addFaculty(form);
      showToast(`Added faculty member ${form.name}.`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Faculty">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Faculty Management</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Manage mentor profiles displayed on the homepage and Faculty directory.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Faculty</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.faculty.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-square bg-slate-100 overflow-hidden">
                <SmartImage
                  src={member.image}
                  alt={member.name}
                  fallbackTitle={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs text-[#64748B] flex items-center justify-between mb-1">
                  <span className="tabular-nums">{member.experienceYears} yrs exp</span>
                  <span>{member.featured ? 'Featured on Home' : 'Directory'}</span>
                </div>
                <h2 className="text-lg font-semibold text-[#172033]">{member.name}</h2>
                <p className="text-xs font-medium text-[#2563EB]">{member.role}</p>
                <p className="text-xs text-[#64748B] mt-2">{member.qualification}</p>
                <p className="text-xs text-[#172033] mt-1 font-medium">{member.specialization}</p>
                <p className="text-sm text-[#64748B] mt-2 line-clamp-2 flex-1">{member.bio}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(member)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#173B73] bg-slate-100 hover:bg-slate-200 rounded-lg"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(member)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    aria-label={`Delete ${member.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Faculty Profile' : 'Add Faculty Member'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Full Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Role / Title *</label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">
                Qualification *
              </label>
              <input
                type="text"
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">
                Experience (Years)
              </label>
              <input
                type="number"
                min={0}
                value={form.experienceYears}
                onChange={(e) => setForm({ ...form, experienceYears: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Specialization</label>
            <input
              type="text"
              value={form.specialization}
              onChange={(e) => setForm({ ...form, specialization: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Portrait Image</label>
            <select
              value={
                IMAGE_PRESET_OPTIONS.some((p) => p.value === form.image) ? form.image : 'custom'
              }
              onChange={(e) => {
                if (e.target.value !== 'custom') setForm({ ...form, image: e.target.value });
              }}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg mb-2"
            >
              {IMAGE_PRESET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
              <option value="custom">Custom URL</option>
            </select>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Faculty Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-[#172033]">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="rounded border-slate-300"
            />
            <span>Feature on Public Homepage</span>
          </label>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#172033] border border-slate-200 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg"
            >
              {editing ? 'Save Profile' : 'Add Faculty'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteFaculty(deleteTarget.id);
            showToast(`Removed faculty profile ${deleteTarget.name}.`, 'info');
          }
        }}
        title="Delete Faculty Profile"
        description={`Remove ${deleteTarget?.name} from the academy directory?`}
        confirmLabel="Remove"
      />
    </DashboardLayout>
  );
};
