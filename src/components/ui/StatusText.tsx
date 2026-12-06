import React from 'react';
import {
  CheckCircle2,
  Clock,
  PhoneCall,
  Sparkles,
  CircleDot,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { BatchStatus, EnquiryStatus } from '../../types/academy';

export const EnquiryStatusLabel: React.FC<{ status: EnquiryStatus }> = ({ status }) => {
  switch (status) {
    case 'New':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-xs font-medium text-[#2563EB] whitespace-nowrap">
          <CircleDot className="w-3.5 h-3.5 shrink-0" />
          <span>New</span>
        </span>
      );
    case 'Contacted':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 whitespace-nowrap">
          <PhoneCall className="w-3.5 h-3.5 shrink-0" />
          <span>Contacted</span>
        </span>
      );
    case 'Interested':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-200 text-xs font-medium text-indigo-700 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>Interested</span>
        </span>
      );
    case 'Follow-up Required':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>Follow-up Required</span>
        </span>
      );
    case 'Admission Confirmed':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Admission Confirmed</span>
        </span>
      );
    case 'Not Interested':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600 whitespace-nowrap">
          <XCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Not Interested</span>
        </span>
      );
  }
};

export const BatchStatusLabel: React.FC<{ status: BatchStatus }> = ({ status }) => {
  switch (status) {
    case 'Open':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Open</span>
        </span>
      );
    case 'Filling Fast':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800 whitespace-nowrap">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Filling Fast</span>
        </span>
      );
    case 'Full':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 border border-red-200 text-xs font-medium text-red-700 whitespace-nowrap">
          <XCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Full</span>
        </span>
      );
    case 'Upcoming':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-xs font-medium text-[#2563EB] whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>Upcoming</span>
        </span>
      );
  }
};
