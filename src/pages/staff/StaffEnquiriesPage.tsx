import React, { useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { SearchFilterBar } from '../../components/ui/SearchFilterBar';
import { Pagination } from '../../components/ui/Pagination';
import { EnquiryStatusLabel } from '../../components/ui/StatusText';
import { EnquiryDetailModal } from '../../components/dashboard/EnquiryDetailModal';
import { Enquiry } from '../../types/academy';

export const StaffEnquiriesPage: React.FC = () => {
  const { state, currentUser } = useAcademy();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const myEnquiries = useMemo(() => {
    if (!currentUser?.staffId) return [];
    return state.enquiries.filter((e) => e.assignedStaffId === currentUser.staffId);
  }, [state.enquiries, currentUser]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return myEnquiries
      .filter((enq) => {
        const matchesStatus = statusFilter === 'All' || enq.status === statusFilter;
        const matchesSearch =
          !q ||
          enq.studentName.toLowerCase().includes(q) ||
          enq.parentName.toLowerCase().includes(q) ||
          enq.mobile.includes(q);
        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [myEnquiries, search, statusFilter]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  return (
    <DashboardLayout role="staff" pageTitle="My Enquiries">
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-[#172033]">My Assigned Enquiries</h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Update enquiry stages, record counselor notes, and schedule follow-up calls.
          </p>
        </div>

        <SearchFilterBar
          search={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          searchPlaceholder="Search student, parent, or mobile..."
          filters={[
            {
              label: 'Status',
              value: statusFilter,
              onChange: (v) => {
                setStatusFilter(v);
                setPage(1);
              },
              options: [
                { label: 'All Statuses', value: 'All' },
                { label: 'New', value: 'New' },
                { label: 'Contacted', value: 'Contacted' },
                { label: 'Interested', value: 'Interested' },
                { label: 'Follow-up Required', value: 'Follow-up Required' },
                { label: 'Admission Confirmed', value: 'Admission Confirmed' },
                { label: 'Not Interested', value: 'Not Interested' },
              ],
            },
          ]}
        />

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {paginated.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#64748B]">
              No assigned enquiries match your filter criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    <th className="py-3 px-4">Student & Parent</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Course</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Next Follow-up</th>
                    <th className="py-3 px-4 text-right">Action</th>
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
                        <p className="text-xs text-[#64748B]">{enq.email}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-[#172033]">{enq.courseName}</td>
                      <td className="py-3.5 px-4">
                        <EnquiryStatusLabel status={enq.status} />
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-[#64748B] tabular-nums">
                        {enq.nextFollowUpDate || '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedEnquiry(enq)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#173B73] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Update</span>
                        </button>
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
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </div>
      </div>

      <EnquiryDetailModal
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        canAssignStaff={false}
        actorName={currentUser?.name || 'Staff'}
      />
    </DashboardLayout>
  );
};
