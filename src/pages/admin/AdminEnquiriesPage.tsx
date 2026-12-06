import React, { useMemo, useState } from 'react';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { SearchFilterBar } from '../../components/ui/SearchFilterBar';
import { Pagination } from '../../components/ui/Pagination';
import { EnquiryStatusLabel } from '../../components/ui/StatusText';
import { EnquiryDetailModal } from '../../components/dashboard/EnquiryDetailModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Modal } from '../../components/ui/Modal';
import { AdmissionEnquiryForm } from '../../components/forms/AdmissionEnquiryForm';
import { useToast } from '../../components/ui/ToastProvider';
import { Enquiry, EnquiryStatus } from '../../types/academy';

const STATUS_OPTIONS: { label: string; value: string }[] = [
  { label: 'All Statuses', value: 'All' },
  { label: 'New', value: 'New' },
  { label: 'Contacted', value: 'Contacted' },
  { label: 'Interested', value: 'Interested' },
  { label: 'Follow-up Required', value: 'Follow-up Required' },
  { label: 'Admission Confirmed', value: 'Admission Confirmed' },
  { label: 'Not Interested', value: 'Not Interested' },
];

export const AdminEnquiriesPage: React.FC = () => {
  const { state, currentUser, deleteEnquiry, updateEnquiryStatus } = useAcademy();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name' | 'status'>('newest');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const courseOptions = useMemo(() => {
    return [
      { label: 'All Courses', value: 'All' },
      ...state.courses.map((c) => ({ label: c.title, value: c.id })),
    ];
  }, [state.courses]);

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const nowMs = new Date('2026-12-06T23:59:59Z').getTime();

    const filtered = state.enquiries.filter((enq) => {
      const matchesSearch =
        !q ||
        enq.studentName.toLowerCase().includes(q) ||
        enq.parentName.toLowerCase().includes(q) ||
        enq.mobile.includes(q) ||
        enq.email.toLowerCase().includes(q);
      const matchesCourse = courseFilter === 'All' || enq.courseId === courseFilter;
      const matchesStatus = statusFilter === 'All' || enq.status === statusFilter;

      let matchesDate = true;
      if (dateFilter !== 'All') {
        const createdMs = new Date(enq.createdAt).getTime();
        const diffDays = (nowMs - createdMs) / (1000 * 60 * 60 * 24);
        if (dateFilter === '7d') matchesDate = diffDays <= 7;
        if (dateFilter === '30d') matchesDate = diffDays <= 30;
        if (dateFilter === 'today') matchesDate = diffDays <= 1.5;
      }

      return matchesSearch && matchesCourse && matchesStatus && matchesDate;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      if (sortBy === 'oldest') return a.createdAt.localeCompare(b.createdAt);
      if (sortBy === 'name') return a.studentName.localeCompare(b.studentName);
      return a.status.localeCompare(b.status);
    });
  }, [state.enquiries, search, courseFilter, statusFilter, dateFilter, sortBy]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, page]);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteEnquiry(deleteTarget.id);
    showToast(`Deleted enquiry for ${deleteTarget.studentName}.`, 'info');
    setDeleteTarget(null);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Admission Enquiries">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Admission Enquiries</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Search, assign counselors, log notes, and schedule follow-ups.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Walk-in Enquiry</span>
          </button>
        </div>

        <SearchFilterBar
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          searchPlaceholder="Search student, parent, mobile, or email..."
          filters={[
            {
              label: 'Course',
              value: courseFilter,
              onChange: (val) => {
                setCourseFilter(val);
                setPage(1);
              },
              options: courseOptions,
            },
            {
              label: 'Status',
              value: statusFilter,
              onChange: (val) => {
                setStatusFilter(val);
                setPage(1);
              },
              options: STATUS_OPTIONS,
            },
            {
              label: 'Date',
              value: dateFilter,
              onChange: (val) => {
                setDateFilter(val);
                setPage(1);
              },
              options: [
                { label: 'All Dates', value: 'All' },
                { label: 'Last 24 Hours', value: 'today' },
                { label: 'Last 7 Days', value: '7d' },
                { label: 'Last 30 Days', value: '30d' },
              ],
            },
            {
              label: 'Sort',
              value: sortBy,
              onChange: (val) => setSortBy(val as typeof sortBy),
              options: [
                { label: 'Newest First', value: 'newest' },
                { label: 'Oldest First', value: 'oldest' },
                { label: 'Student Name (A–Z)', value: 'name' },
                { label: 'Status', value: 'status' },
              ],
            },
          ]}
        />

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {paginated.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-base font-semibold text-[#172033]">No enquiries match your filters</p>
              <p className="text-sm text-[#64748B] mt-1">
                Try clearing search keywords or switching filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCourseFilter('All');
                  setStatusFilter('All');
                  setDateFilter('All');
                  setPage(1);
                }}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#173B73] rounded-lg"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    <th className="py-3 px-4">Student & Parent</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Course & Batch</th>
                    <th className="py-3 px-4">Assigned Staff</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Next Follow-up</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginated.map((enq) => (
                    <tr key={enq.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#172033]">{enq.studentName}</p>
                        <p className="text-xs text-[#64748B]">Parent: {enq.parentName}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs font-medium text-[#172033] tabular-nums">{enq.mobile}</p>
                        <p className="text-xs text-[#64748B] truncate max-w-[160px]">{enq.email}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs font-semibold text-[#172033]">{enq.courseName}</p>
                        <p className="text-xs text-[#64748B]">{enq.preferredBatch}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-[#172033]">{enq.assignedStaffName}</td>
                      <td className="py-3.5 px-4">
                        <div className="space-y-1.5">
                          <EnquiryStatusLabel status={enq.status} />
                          <select
                            aria-label={`Change status for ${enq.studentName}`}
                            value={enq.status}
                            onChange={(e) => {
                              updateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryStatus,
                                currentUser?.name || 'Admin'
                              );
                              showToast(`Updated ${enq.studentName} status.`, 'success');
                            }}
                            className="text-[11px] bg-[#F8FAFC] hover:bg-white border border-slate-200 rounded px-2 py-1 text-[#64748B] focus:border-[#2563EB] focus:outline-none block"
                          >
                            {STATUS_OPTIONS.filter((o) => o.value !== 'All').map((st) => (
                              <option key={st.value} value={st.value}>
                                {st.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-[#64748B] tabular-nums">
                        {enq.nextFollowUpDate || '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(enq)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#173B73] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Manage</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(enq)}
                            aria-label={`Delete enquiry for ${enq.studentName}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
          )}

          <Pagination
            page={page}
            pageSize={pageSize}
            totalItems={filteredAndSorted.length}
            onPageChange={setPage}
          />
        </div>
      </div>

      <EnquiryDetailModal
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        canAssignStaff
        actorName={currentUser?.name || 'Admin'}
      />

      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Record Walk-in / Phone Enquiry"
        maxWidthClass="max-w-2xl"
      >
        <AdmissionEnquiryForm compact />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Enquiry Record"
        description={`Are you sure you want to permanently remove the enquiry for ${deleteTarget?.studentName}? This cannot be undone.`}
        confirmLabel="Delete Enquiry"
      />
    </DashboardLayout>
  );
};
