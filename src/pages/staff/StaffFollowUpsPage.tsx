import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EnquiryDetailModal } from '../../components/dashboard/EnquiryDetailModal';
import { useToast } from '../../components/ui/ToastProvider';
import { Enquiry, EnquiryFollowUp } from '../../types/academy';

type TabKey = 'upcoming' | 'overdue' | 'completed';

interface FollowUpRow {
  enquiry: Enquiry;
  followUp: EnquiryFollowUp;
}

export const StaffFollowUpsPage: React.FC = () => {
  const { state, currentUser, completeEnquiryFollowUp } = useAcademy();
  const { showToast } = useToast();

  const [tab, setTab] = useState<TabKey>('upcoming');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [completingKey, setCompletingKey] = useState<string | null>(null);
  const [outcome, setOutcome] = useState('');

  const todayStr = new Date().toISOString().slice(0, 10);

  const categorized = useMemo(() => {
    const upcoming: FollowUpRow[] = [];
    const overdue: FollowUpRow[] = [];
    const completed: FollowUpRow[] = [];

    if (!currentUser?.staffId) return { upcoming, overdue, completed };

    const myEnquiries = state.enquiries.filter(
      (e) => e.assignedStaffId === currentUser.staffId
    );

    for (const enq of myEnquiries) {
      for (const fu of enq.followUps) {
        if (fu.completed) {
          completed.push({ enquiry: enq, followUp: fu });
        } else if (fu.scheduledDate < todayStr) {
          overdue.push({ enquiry: enq, followUp: fu });
        } else {
          upcoming.push({ enquiry: enq, followUp: fu });
        }
      }
    }

    upcoming.sort((a, b) => a.followUp.scheduledDate.localeCompare(b.followUp.scheduledDate));
    overdue.sort((a, b) => a.followUp.scheduledDate.localeCompare(b.followUp.scheduledDate));
    completed.sort((a, b) => b.followUp.scheduledDate.localeCompare(a.followUp.scheduledDate));

    return { upcoming, overdue, completed };
  }, [state.enquiries, currentUser, todayStr]);

  const activeRows = categorized[tab];

  const handleMarkDone = (enquiryId: string, followUpId: string) => {
    if (!outcome.trim()) {
      showToast('Enter a brief call outcome first.', 'error');
      return;
    }
    completeEnquiryFollowUp(
      enquiryId,
      followUpId,
      outcome.trim(),
      currentUser?.name || 'Staff'
    );
    setCompletingKey(null);
    setOutcome('');
    showToast('Follow-up marked as completed.', 'success');
  };

  return (
    <DashboardLayout role="staff" pageTitle="My Follow-ups">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#172033]">My Follow-up Tasks</h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Track upcoming, overdue, and completed follow-up calls for your assigned enquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setTab('upcoming')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums ${
              tab === 'upcoming'
                ? 'bg-white text-[#173B73] shadow-sm'
                : 'text-[#64748B] hover:text-[#172033]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Upcoming ({categorized.upcoming.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('overdue')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums ${
              tab === 'overdue'
                ? 'bg-white text-red-600 shadow-sm'
                : 'text-[#64748B] hover:text-[#172033]'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Overdue ({categorized.overdue.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('completed')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums ${
              tab === 'completed'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-[#64748B] hover:text-[#172033]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Completed ({categorized.completed.length})</span>
          </button>
        </div>

        <div className="space-y-3">
          {activeRows.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-[#64748B]">
              No {tab} follow-ups at the moment.
            </div>
          ) : (
            activeRows.map(({ enquiry, followUp }) => {
              const key = `${enquiry.id}-${followUp.id}`;
              return (
                <div
                  key={key}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-mono font-medium text-[#173B73] tabular-nums">
                        {followUp.scheduledDate}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{enquiry.courseName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{enquiry.mobile}</span>
                    </div>
                    <h2 className="text-base font-semibold text-[#172033]">
                      {enquiry.studentName}{' '}
                      <span className="text-xs font-normal text-[#64748B]">
                        (Parent: {enquiry.parentName})
                      </span>
                    </h2>
                    <p className="text-sm text-[#64748B]">{followUp.note}</p>
                    {followUp.outcome && (
                      <p className="text-xs text-emerald-700 font-medium">
                        Outcome: {followUp.outcome}
                      </p>
                    )}

                    {completingKey === key && !followUp.completed && (
                      <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                          type="text"
                          value={outcome}
                          onChange={(e) => setOutcome(e.target.value)}
                          placeholder="Enter call summary or next step..."
                          className="px-3 py-1.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded-lg min-w-[240px]"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleMarkDone(enquiry.id, followUp.id)}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-emerald-600 rounded-lg"
                          >
                            Confirm Complete
                          </button>
                          <button
                            type="button"
                            onClick={() => setCompletingKey(null)}
                            className="px-2.5 py-1.5 text-xs text-[#64748B]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!followUp.completed && completingKey !== key && (
                      <button
                        type="button"
                        onClick={() => setCompletingKey(key)}
                        className="px-3.5 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg whitespace-nowrap"
                      >
                        Mark Complete
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedEnquiry(enquiry)}
                      className="px-3.5 py-2 text-xs font-medium text-[#173B73] bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap"
                    >
                      Open Enquiry
                    </button>
                  </div>
                </div>
              );
            })
          )}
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
