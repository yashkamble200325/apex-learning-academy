import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { GENERATED_IMAGES, IMAGE_PRESET_OPTIONS } from '../../data/mockData';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { SmartImage } from '../../components/ui/SmartImage';
import { useToast } from '../../components/ui/ToastProvider';
import { Achievement } from '../../types/academy';

export const AdminResultsPage: React.FC = () => {
  const { state, addAchievement, updateAchievement, deleteAchievement } = useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Achievement | null>(null);

  const [form, setForm] = useState<Omit<Achievement, 'id' | 'isDemo'>>({
    studentName: '',
    exam: 'JEE',
    rankOrScore: '',
    year: '2026',
    courseName: 'JEE (Main & Advanced)',
    description: '',
    image: GENERATED_IMAGES.heroCampus,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      studentName: '',
      exam: 'JEE',
      rankOrScore: '',
      year: '2026',
      courseName: 'JEE (Main & Advanced)',
      description: '',
      image: GENERATED_IMAGES.heroCampus,
    });
    setModalOpen(true);
  };

  const openEdit = (item: Achievement) => {
    setEditing(item);
    setForm({
      studentName: item.studentName,
      exam: item.exam,
      rankOrScore: item.rankOrScore,
      year: item.year,
      courseName: item.courseName,
      description: item.description,
      image: item.image,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.rankOrScore.trim()) {
      showToast('Student name and demo score/rank are required.', 'error');
      return;
    }
    if (editing) {
      updateAchievement({ ...form, id: editing.id, isDemo: true });
      showToast('Updated demo achievement record.', 'success');
    } else {
      addAchievement(form);
      showToast('Added new demo achievement record.', 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Results & Achievements">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Results & Achievements (Demo)</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              All records below are clearly labeled as fictional demonstration results on the public
              website.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Demo Result</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.achievements.map((ach) => (
            <div
              key={ach.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                <SmartImage
                  src={ach.image}
                  alt={ach.studentName}
                  fallbackTitle={ach.studentName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-amber-700 font-medium">
                  {ach.exam} · {ach.year} · Demo Content
                </p>
                <p className="text-xl font-bold text-[#173B73] mt-1 tabular-nums">
                  {ach.rankOrScore}
                </p>
                <h2 className="text-base font-semibold text-[#172033] mt-0.5">{ach.studentName}</h2>
                <p className="text-xs text-[#2563EB] mt-0.5">{ach.courseName}</p>
                <p className="text-sm text-[#64748B] mt-2 flex-1 line-clamp-2">{ach.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(ach)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#173B73] bg-slate-100 hover:bg-slate-200 rounded-lg"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(ach)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    aria-label={`Delete ${ach.studentName}`}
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
        title={editing ? 'Edit Demo Result' : 'Add Demo Result'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">
                Student Name (Fictional) *
              </label>
              <input
                type="text"
                value={form.studentName}
                onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Examination</label>
              <select
                value={form.exam}
                onChange={(e) =>
                  setForm({ ...form, exam: e.target.value as Achievement['exam'] })
                }
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              >
                <option value="JEE">JEE</option>
                <option value="NEET">NEET</option>
                <option value="MHT-CET">MHT-CET</option>
                <option value="Class 12 Boards">Class 12 Boards</option>
                <option value="Foundation">Foundation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">
                Rank / Score (Demo Label) *
              </label>
              <input
                type="text"
                value={form.rankOrScore}
                onChange={(e) => setForm({ ...form, rankOrScore: e.target.value })}
                placeholder="e.g. 99.10 Percentile (Demo)"
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Year</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Course</label>
            <input
              type="text"
              value={form.courseName}
              onChange={(e) => setForm({ ...form, courseName: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Image</label>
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
            <label className="block text-xs font-medium text-[#172033] mb-1">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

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
              className="px-4 py-2 text-sm font-medium text-white bg-[#173B73] rounded-lg"
            >
              {editing ? 'Save Result' : 'Add Result'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteAchievement(deleteTarget.id);
            showToast('Deleted demo achievement.', 'info');
          }
        }}
        title="Delete Demo Result"
        description={`Delete achievement record for ${deleteTarget?.studentName}?`}
        confirmLabel="Delete"
      />
    </DashboardLayout>
  );
};
