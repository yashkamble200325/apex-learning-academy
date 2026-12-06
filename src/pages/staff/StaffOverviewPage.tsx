import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EnquiryStatusLabel } from '../../components/ui/StatusText';
import { EnquiryDetailModal } from '../../components/dashboard/EnquiryDetailModal';
import { Enquiry } from '../../types/academy';

export const StaffOverviewPage: React.FC = () => {
  const { state, currentUser } = useAcademy();
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const myEnquiries = useMemo(() => {
    if (!currentUser?.staffId) return [];
    return state.enquiries.filter((e) => e.assignedStaffId === currentUser.staffId);
  }, [state.enquiries, currentUser]);

  const todayStr = new Date().toISOString().slice(0, 10);

  const followUpMetrics = useMemo(() => {
    let upcoming = 0;
    let overdue = 0;
    let completed = 0;
    const pendingList: { enquiry: Enquiry; id: string; date: string; note: string }[] = [];

    for (const enq of myEnquiries) {
      for (const fu of enq.followUps) {
        if (fu.completed) {
          completed += 1;
        } else {
          if (fu.scheduledDate < todayStr) overdue += 1;
          else upcoming += 1;
          pendingList.push({
            enquiry: enq,
            id: fu.id,
            date: fu.scheduledDate,
            note: fu.note,
          });
        }
      }
    }
    return {
      upcoming,
      overdue,
      completed,
      pendingList: pendingList.sort((a, b) => a.date.localeCompare(b.date)),
    };
  }, [myEnquiries, todayStr]);

  const confirmedCount = myEnquiries.filter(
    (e) => e.status === 'Admission Confirmed'
  ).length;

  return (
    <DashboardLayout role="staff" pageTitle="Overview">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">
              Welcome, {currentUser?.name}
            </h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Showing only admission enquiries assigned to your counselor account.
            </p>
          </div>
          <Link
            to="/staff/enquiries"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <span>Open My Enquiries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Staff KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <p className="text-xs font-medium text-[#64748B]">Assigned Enquiries</p>
            <p className="text-3xl font-bold text-[#173B73] mt-2 tabular-nums">
              {myEnquiries.length}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <p className="text-xs font-medium text-[#64748B]">Upcoming Follow-ups</p>
            <p className="text-3xl font-bold text-[#2563EB] mt-2 tabular-nums">
              {followUpMetrics.upcoming}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <p className="text-xs font-medium text-[#64748B]">Overdue Follow-ups</p>
            <p className="text-3xl font-bold text-red-600 mt-2 tabular-nums">
              {followUpMetrics.overdue}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
            <p className="text-xs font-medium text-[#64748B]">Confirmed Admissions</p>
            <p className="text-3xl font-bold text-emerald-700 mt-2 tabular-nums">
              {confirmedCount}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Assigned Enquiries */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#172033]">My Assigned Enquiries</h2>
              <Link
                to="/staff/enquiries"
                className="text-xs font-medium text-[#2563EB] hover:underline"
              >
                Manage all
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {myEnquiries.length === 0 ? (
                <p className="p-6 text-sm text-[#64748B]">
                  No enquiries are currently assigned to your account.
                </p>
              ) : (
                myEnquiries.slice(0, 5).map((enq) => (
                  <button
                    key={enq.id}
                    type="button"
                    onClick={() => setSelectedEnquiry(enq)}
                    className="w-full text-left px-5 py-3.5 hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#172033]">{enq.studentName}</p>
                      <p className="text-xs text-[#64748B] truncate mt-0.5">
                        {enq.courseName} · {enq.mobile}
                      </p>
                    </div>
                    <EnquiryStatusLabel status={enq.status} />
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Pending Follow-ups */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#172033]">My Follow-up Queue</h2>
              <Link
                to="/staff/follow-ups"
                className="text-xs font-medium text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Open Queue</span>
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {followUpMetrics.pendingList.length === 0 ? (
                <p className="p-6 text-sm text-[#64748B]">All assigned follow-ups are complete.</p>
              ) : (
                followUpMetrics.pendingList.slice(0, 5).map((item) => {
                  const isOverdue = item.date < todayStr;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedEnquiry(item.enquiry)}
                      className="w-full text-left px-5 py-3.5 hover:bg-slate-50 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#172033]">
                          {item.enquiry.studentName}
                        </p>
                        <p className="text-xs text-[#64748B] line-clamp-1">{item.note}</p>
                      </div>
                      <span
                        className={`text-xs font-mono font-medium whitespace-nowrap tabular-nums ${
                          isOverdue ? 'text-red-600' : 'text-amber-700'
                        }`}
                      >
                        {item.date} {isOverdue ? '(Overdue)' : ''}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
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
