import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { GENERATED_IMAGES } from '../../data/mockData';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { useToast } from '../../components/ui/ToastProvider';
import { Testimonial } from '../../types/academy';

export const AdminTestimonialsPage: React.FC = () => {
  const { state, addTestimonial, updateTestimonial, deleteTestimonial } = useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);

  const [form, setForm] = useState<Omit<Testimonial, 'id' | 'isDemo'>>({
    studentName: '',
    roleLabel: '',
    course: 'JEE (Main & Advanced)',
    quote: '',
    outcome: '',
    year: '2026',
    image: GENERATED_IMAGES.facultyMale,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      studentName: '',
      roleLabel: 'Student · Navi Mumbai (Demo)',
      course: state.courses[0]?.title || 'JEE (Main & Advanced)',
      quote: '',
      outcome: 'Demo Showcase Outcome',
      year: '2026',
      image: GENERATED_IMAGES.facultyMale,
    });
    setModalOpen(true);
  };

  const openEdit = (item: Testimonial) => {
    setEditing(item);
    setForm({
      studentName: item.studentName,
      roleLabel: item.roleLabel,
      course: item.course,
      quote: item.quote,
      outcome: item.outcome,
      year: item.year,
      image: item.image,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.quote.trim()) {
      showToast('Student/Parent name and testimonial quote are required.', 'error');
      return;
    }
    if (editing) {
      updateTestimonial({ ...form, id: editing.id, isDemo: true });
      showToast('Updated demo testimonial.', 'success');
    } else {
      addTestimonial(form);
      showToast('Added demo testimonial.', 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Testimonials">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Testimonials (Demo Content)</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Manage student and parent demonstration testimonials shown on the website.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Demo Testimonial</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-amber-700 font-medium mb-2">
                  Demo Testimonial · {t.course}
                </p>
                <p className="text-sm text-[#172033] leading-relaxed">“{t.quote}”</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#172033]">{t.studentName}</p>
                  <p className="text-xs text-[#64748B]">{t.roleLabel}</p>
                  <p className="text-xs text-[#2563EB] font-medium mt-0.5">{t.outcome}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(t)}
                    className="p-1.5 text-slate-500 hover:text-[#173B73] hover:bg-slate-100 rounded-lg"
                    aria-label={`Edit testimonial from ${t.studentName}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(t)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    aria-label={`Delete testimonial from ${t.studentName}`}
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
        title={editing ? 'Edit Demo Testimonial' : 'Add Demo Testimonial'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">
                Student / Parent Name *
              </label>
              <input
                type="text"
                value={form.studentName}
                onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Role & Area</label>
              <input
                type="text"
                value={form.roleLabel}
                onChange={(e) => setForm({ ...form, roleLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Course</label>
              <select
                value={form.course}
                onChange={(e) => setForm({ ...form, course: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              >
                {state.courses.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">
                Demo Outcome Summary
              </label>
              <input
                type="text"
                value={form.outcome}
                onChange={(e) => setForm({ ...form, outcome: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Testimonial Quote *
            </label>
            <textarea
              rows={3}
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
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
              {editing ? 'Save Testimonial' : 'Add Testimonial'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteTestimonial(deleteTarget.id);
            showToast('Deleted testimonial.', 'info');
          }
        }}
        title="Delete Testimonial"
        description={`Delete demo testimonial from ${deleteTarget?.studentName}?`}
        confirmLabel="Delete"
      />
    </DashboardLayout>
  );
};
