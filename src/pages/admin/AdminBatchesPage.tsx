import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { BatchStatusLabel } from '../../components/ui/StatusText';
import { useToast } from '../../components/ui/ToastProvider';
import { Batch, BatchStatus } from '../../types/academy';

export const AdminBatchesPage: React.FC = () => {
  const { state, addBatch, updateBatch, deleteBatch } = useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Batch | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Batch | null>(null);

  const [form, setForm] = useState<Omit<Batch, 'id'>>({
    name: '',
    courseId: state.courses[0]?.id || '',
    courseName: state.courses[0]?.title || '',
    startDate: '2027-01-15',
    timings: 'Mon–Fri · 4:00 PM – 7:00 PM',
    capacity: 36,
    enrolledCount: 0,
    status: 'Open',
    room: 'Room A-101',
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      courseId: state.courses[0]?.id || '',
      courseName: state.courses[0]?.title || '',
      startDate: '2027-01-15',
      timings: 'Mon–Fri · 4:00 PM – 7:00 PM',
      capacity: 36,
      enrolledCount: 0,
      status: 'Open',
      room: 'Room A-101',
    });
    setModalOpen(true);
  };

  const openEdit = (batch: Batch) => {
    setEditing(batch);
    setForm({ ...batch });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.timings.trim()) {
      showToast('Batch name and timings are required.', 'error');
      return;
    }
    const course = state.courses.find((c) => c.id === form.courseId);
    const payload = { ...form, courseName: course?.title || form.courseName };

    if (editing) {
      updateBatch({ ...payload, id: editing.id });
      showToast(`Updated batch "${payload.name}".`, 'success');
    } else {
      addBatch(payload);
      showToast(`Created batch "${payload.name}".`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Batches">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Batch Schedule & Capacity</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Manage classroom cohorts, start dates, timings, and seat occupancy.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Batch</span>
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <th className="py-3 px-4">Batch Name</th>
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Start Date</th>
                  <th className="py-3 px-4">Timings & Room</th>
                  <th className="py-3 px-4">Occupancy</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.batches.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#172033]">{b.name}</td>
                    <td className="py-3.5 px-4 text-xs text-[#64748B]">{b.courseName}</td>
                    <td className="py-3.5 px-4 text-xs font-mono text-[#172033] tabular-nums">
                      {b.startDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-xs text-[#172033]">{b.timings}</p>
                      <p className="text-xs text-[#64748B]">{b.room}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-mono text-[#172033] tabular-nums">
                      {b.enrolledCount} / {b.capacity}
                    </td>
                    <td className="py-3.5 px-4">
                      <BatchStatusLabel status={b.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(b)}
                          className="p-1.5 text-[#64748B] hover:text-[#173B73] hover:bg-slate-100 rounded-lg"
                          aria-label={`Edit ${b.name}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(b)}
                          className="p-1.5 text-[#64748B] hover:text-red-600 hover:bg-red-50 rounded-lg"
                          aria-label={`Delete ${b.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Batch' : 'Add New Batch'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Batch Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Course</label>
              <select
                value={form.courseId}
                onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              >
                {state.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Start Date</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Timings *</label>
              <input
                type="text"
                value={form.timings}
                onChange={(e) => setForm({ ...form, timings: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Room</label>
              <input
                type="text"
                value={form.room}
                onChange={(e) => setForm({ ...form, room: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Capacity</label>
              <input
                type="number"
                min={1}
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Enrolled</label>
              <input
                type="number"
                min={0}
                value={form.enrolledCount}
                onChange={(e) => setForm({ ...form, enrolledCount: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as BatchStatus })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            >
              <option value="Open">Open</option>
              <option value="Filling Fast">Filling Fast</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Full">Full</option>
            </select>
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
              className="px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg"
            >
              {editing ? 'Save Batch' : 'Create Batch'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteBatch(deleteTarget.id);
            showToast(`Removed batch "${deleteTarget.name}".`, 'info');
          }
        }}
        title="Delete Batch"
        description={`Delete batch "${deleteTarget?.name}"?`}
        confirmLabel="Delete Batch"
      />
    </DashboardLayout>
  );
};
