import React, { useState } from 'react';
import { Calendar, CheckCircle2, MessageSquarePlus, Phone, Mail, User, History } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { Enquiry, EnquiryStatus } from '../../types/academy';
import { Modal } from '../ui/Modal';
import { EnquiryStatusLabel } from '../ui/StatusText';
import { useToast } from '../ui/ToastProvider';

const ALL_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Interested',
  'Follow-up Required',
  'Admission Confirmed',
  'Not Interested',
];

interface EnquiryDetailModalProps {
  enquiry: Enquiry | null;
  onClose: () => void;
  canAssignStaff: boolean;
  actorName: string;
}

export const EnquiryDetailModal: React.FC<EnquiryDetailModalProps> = ({
  enquiry,
  onClose,
  canAssignStaff,
  actorName,
}) => {
  const {
    state,
    updateEnquiryStatus,
    assignEnquiryStaff,
    addEnquiryNote,
    scheduleEnquiryFollowUp,
    completeEnquiryFollowUp,
  } = useAcademy();
  const { showToast } = useToast();

  const [noteText, setNoteText] = useState('');
  const [followUpDate, setFollowUpDate] = useState('2026-12-10');
  const [followUpNote, setFollowUpNote] = useState('');
  const [completingId, setCompletingId] = useState<string | null>(null);
  const [outcomeText, setOutcomeText] = useState('');

  if (!enquiry) return null;

  const liveEnquiry = state.enquiries.find((e) => e.id === enquiry.id) || enquiry;
  const activeStaff = state.staff.filter((s) => s.active);

  const handleStatusChange = (status: EnquiryStatus) => {
    updateEnquiryStatus(liveEnquiry.id, status, actorName);
    showToast(`Status updated to ${status}.`, 'success');
  };

  const handleAssignStaff = (staffId: string) => {
    assignEnquiryStaff(liveEnquiry.id, staffId || null, actorName);
    showToast('Counselor assignment updated.', 'success');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addEnquiryNote(liveEnquiry.id, noteText.trim(), actorName);
    setNoteText('');
    showToast('Internal note saved.', 'success');
  };

  const handleScheduleFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpDate || !followUpNote.trim()) {
      showToast('Please select a date and enter a follow-up note.', 'error');
      return;
    }
    scheduleEnquiryFollowUp(liveEnquiry.id, followUpDate, followUpNote.trim(), actorName);
    setFollowUpNote('');
    showToast('Follow-up scheduled.', 'success');
  };

  const handleCompleteFollowUp = (followUpId: string) => {
    if (!outcomeText.trim()) {
      showToast('Please enter a brief outcome before completing.', 'error');
      return;
    }
    completeEnquiryFollowUp(liveEnquiry.id, followUpId, outcomeText.trim(), actorName);
    setCompletingId(null);
    setOutcomeText('');
    showToast('Follow-up marked as completed.', 'success');
  };

  return (
    <Modal
      open={Boolean(enquiry)}
      onClose={onClose}
      title={liveEnquiry.studentName}
      subtitle={`Enquiry ${liveEnquiry.id.toUpperCase()} · Submitted ${new Date(
        liveEnquiry.createdAt
      ).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Core Info & Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-5 border-b border-slate-200">
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-[#172033]">
              <User className="w-4 h-4 text-[#64748B]" />
              <span>
                Parent: <strong className="font-medium">{liveEnquiry.parentName}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#172033] tabular-nums">
              <Phone className="w-4 h-4 text-[#64748B]" />
              <span>{liveEnquiry.mobile}</span>
            </div>
            <div className="flex items-center gap-2 text-[#172033]">
              <Mail className="w-4 h-4 text-[#64748B]" />
              <span>{liveEnquiry.email}</span>
            </div>
            <p className="text-xs text-[#64748B] pt-1">
              Course: <span className="text-[#172033] font-medium">{liveEnquiry.courseName}</span> ·{' '}
              {liveEnquiry.qualification}
            </p>
            <p className="text-xs text-[#64748B]">
              Preferred Batch:{' '}
              <span className="text-[#172033] font-medium">{liveEnquiry.preferredBatch}</span>
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">
                Enquiry Status
              </label>
              <div className="flex items-center justify-between gap-3">
                <select
                  value={liveEnquiry.status}
                  onChange={(e) => handleStatusChange(e.target.value as EnquiryStatus)}
                  className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                >
                  {ALL_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <EnquiryStatusLabel status={liveEnquiry.status} />
              </div>
            </div>

            {canAssignStaff && (
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Assigned Counselor
                </label>
                <select
                  value={liveEnquiry.assignedStaffId || ''}
                  onChange={(e) => handleAssignStaff(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="">Unassigned</option>
                  {activeStaff.map((staff) => (
                    <option key={staff.id} value={staff.id}>
                      {staff.name} ({staff.role})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <h4 className="text-xs font-semibold text-[#64748B] uppercase tracking-wide mb-1.5">
            Student / Parent Message
          </h4>
          <p className="text-sm text-[#172033] bg-[#F8FAFC] border border-slate-200 rounded-lg p-3.5">
            {liveEnquiry.message}
          </p>
        </div>

        {/* Follow-up Scheduling & List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-[#172033] flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-[#2563EB]" />
              Schedule Follow-up
            </h4>
            <form onSubmit={handleScheduleFollowUp} className="space-y-3 bg-[#F8FAFC] p-3.5 rounded-lg border border-slate-200">
              <div>
                <label className="block text-xs font-medium text-[#172033] mb-1">
                  Follow-up Date
                </label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:border-[#2563EB] focus:outline-none tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#172033] mb-1">
                  Action Plan / Reminder
                </label>
                <input
                  type="text"
                  value={followUpNote}
                  onChange={(e) => setFollowUpNote(e.target.value)}
                  placeholder="e.g. Call parent to confirm demo class"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-3.5 py-2 text-xs font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors"
              >
                Add Follow-up Task
              </button>
            </form>

            <div className="mt-4 space-y-2.5">
              {liveEnquiry.followUps.length === 0 ? (
                <p className="text-xs text-[#64748B]">No follow-up tasks scheduled yet.</p>
              ) : (
                liveEnquiry.followUps.map((fu) => (
                  <div
                    key={fu.id}
                    className="p-3 rounded-lg border border-slate-200 bg-white text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-medium text-[#173B73] tabular-nums">
                        {fu.scheduledDate}
                      </span>
                      {fu.completed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setCompletingId(fu.id)}
                          className="text-[#2563EB] hover:underline font-medium"
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                    <p className="text-[#172033]">{fu.note}</p>
                    {fu.outcome && (
                      <p className="text-[#64748B]">Outcome: {fu.outcome}</p>
                    )}

                    {completingId === fu.id && !fu.completed && (
                      <div className="pt-2 border-t border-slate-100 space-y-2">
                        <input
                          type="text"
                          value={outcomeText}
                          onChange={(e) => setOutcomeText(e.target.value)}
                          placeholder="Enter call outcome..."
                          className="w-full px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCompleteFollowUp(fu.id)}
                            className="px-2.5 py-1 bg-emerald-600 text-white rounded text-xs font-medium"
                          >
                            Save Outcome
                          </button>
                          <button
                            type="button"
                            onClick={() => setCompletingId(null)}
                            className="px-2.5 py-1 text-[#64748B] text-xs"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Internal Notes & Activity History */}
          <div className="space-y-5">
            <div>
              <h4 className="text-sm font-semibold text-[#172033] flex items-center gap-2 mb-3">
                <MessageSquarePlus className="w-4 h-4 text-[#2563EB]" />
                Internal Counselor Notes
              </h4>
              <form onSubmit={handleAddNote} className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Add an internal counseling note..."
                  className="flex-1 px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Save Note
                </button>
              </form>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {liveEnquiry.notes.length === 0 ? (
                  <p className="text-xs text-[#64748B]">No internal notes recorded yet.</p>
                ) : (
                  liveEnquiry.notes.map((n) => (
                    <div
                      key={n.id}
                      className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs"
                    >
                      <p className="text-[#172033]">{n.text}</p>
                      <p className="text-[#64748B] mt-1">
                        {n.author} · {new Date(n.createdAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#172033] flex items-center gap-2 mb-2.5">
                <History className="w-4 h-4 text-[#64748B]" />
                Activity History
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto border-t border-slate-100 pt-2">
                {liveEnquiry.history.map((h) => (
                  <div key={h.id} className="text-xs flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[#172033]">{h.action}</p>
                      <p className="text-[#64748B]">by {h.actor}</p>
                    </div>
                    <span className="text-[#64748B] whitespace-nowrap tabular-nums">
                      {new Date(h.timestamp).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
