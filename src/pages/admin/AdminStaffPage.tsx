import React, { useState } from 'react';
import { Plus, Pencil, Trash2, UserCheck, UserX } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { useToast } from '../../components/ui/ToastProvider';
import { StaffMember } from '../../types/academy';

export const AdminStaffPage: React.FC = () => {
  const { state, addStaff, updateStaff, toggleStaffActive, deleteStaff } = useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<StaffMember | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StaffMember | null>(null);

  const [form, setForm] = useState<Omit<StaffMember, 'id'>>({
    name: '',
    email: '',
    phone: '',
    role: 'Admissions Counselor',
    department: 'Admissions Desk',
    active: true,
    joinedDate: '2026-12-01',
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      email: '',
      phone: '',
      role: 'Admissions Counselor',
      department: 'Admissions Desk',
      active: true,
      joinedDate: '2026-12-01',
    });
    setModalOpen(true);
  };

  const openEdit = (member: StaffMember) => {
    setEditing(member);
    setForm({ ...member });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      showToast('Name and email are required.', 'error');
      return;
    }
    if (editing) {
      updateStaff({ ...form, id: editing.id });
      showToast(`Updated staff profile for ${form.name}.`, 'success');
    } else {
      addStaff(form);
      showToast(`Added staff member ${form.name}.`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Staff Management">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Staff & Counselor Management</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Manage admissions counselors, activate/deactivate accounts, and monitor enquiry load.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Staff Member</span>
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  <th className="py-3 px-4">Staff Member</th>
                  <th className="py-3 px-4">Role & Department</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Assigned Enquiries</th>
                  <th className="py-3 px-4">Account Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.staff.map((member) => {
                  const assignedCount = state.enquiries.filter(
                    (e) => e.assignedStaffId === member.id
                  ).length;

                  return (
                    <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#172033]">{member.name}</p>
                        <p className="text-xs text-[#64748B] tabular-nums">
                          Joined {member.joinedDate}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs font-medium text-[#172033]">{member.role}</p>
                        <p className="text-xs text-[#64748B]">{member.department}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs text-[#172033]">{member.email}</p>
                        <p className="text-xs text-[#64748B] tabular-nums">{member.phone}</p>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#173B73] tabular-nums">
                        {assignedCount}
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => {
                            toggleStaffActive(member.id);
                            showToast(
                              member.active
                                ? `Deactivated ${member.name}.`
                                : `Activated ${member.name}.`,
                              'info'
                            );
                          }}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                            member.active ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          {member.active ? (
                            <>
                              <UserCheck className="w-3.5 h-3.5" /> Active
                            </>
                          ) : (
                            <>
                              <UserX className="w-3.5 h-3.5" /> Inactive
                            </>
                          )}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(member)}
                            className="p-1.5 text-[#64748B] hover:text-[#173B73] hover:bg-slate-100 rounded-lg"
                            aria-label={`Edit ${member.name}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(member)}
                            className="p-1.5 text-[#64748B] hover:text-red-600 hover:bg-red-50 rounded-lg"
                            aria-label={`Delete ${member.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Staff Member' : 'Add Staff Member'}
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
              <label className="block text-xs font-medium text-[#172033] mb-1">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Role</label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Department</label>
            <input
              type="text"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-[#172033]">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
              className="rounded border-slate-300"
            />
            <span>Active Account (eligible for enquiry assignment)</span>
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
              className="px-4 py-2 text-sm font-medium text-white bg-[#173B73] rounded-lg"
            >
              {editing ? 'Save Staff' : 'Add Staff'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteStaff(deleteTarget.id);
            showToast(`Removed staff member ${deleteTarget.name}.`, 'info');
          }
        }}
        title="Remove Staff Member"
        description={`Remove ${deleteTarget?.name}? Any enquiries currently assigned to them will become Unassigned.`}
        confirmLabel="Remove Staff"
      />
    </DashboardLayout>
  );
};
