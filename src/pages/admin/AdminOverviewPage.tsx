import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { ArrowRight, Calendar } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EnquiryStatusLabel } from '../../components/ui/StatusText';
import { EnquiryDetailModal } from '../../components/dashboard/EnquiryDetailModal';
import { Enquiry } from '../../types/academy';

const STATUS_COLORS: Record<string, string> = {
  New: '#2563EB',
  Contacted: '#64748B',
  Interested: '#4F46E5',
  'Follow-up Required': '#F59E0B',
  'Admission Confirmed': '#16A34A',
  'Not Interested': '#94A3B8',
};

export const AdminOverviewPage: React.FC = () => {
  const { state, currentUser } = useAcademy();
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const stats = useMemo(() => {
    const enq = state.enquiries;
    const totalFollowUps = enq.reduce(
      (acc, e) => acc + e.followUps.filter((f) => !f.completed).length,
      0
    );
    return {
      total: enq.length,
      newCount: enq.filter((e) => e.status === 'New').length,
      contacted: enq.filter((e) => e.status === 'Contacted').length,
      interested: enq.filter((e) => e.status === 'Interested').length,
      followUps: totalFollowUps,
      confirmed: enq.filter((e) => e.status === 'Admission Confirmed').length,
      staffCount: state.staff.filter((s) => s.active).length,
      publishedCourses: state.courses.filter((c) => c.published).length,
    };
  }, [state.enquiries, state.staff, state.courses]);

  const trendData = useMemo(() => {
    const base = [
      { period: 'Nov W2', enquiries: 4 },
      { period: 'Nov W3', enquiries: 6 },
      { period: 'Nov W4', enquiries: 8 },
      { period: 'Dec W1', enquiries: Math.max(5, state.enquiries.length) },
    ];
    return base;
  }, [state.enquiries.length]);

  const statusChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of state.enquiries) {
      counts[e.status] = (counts[e.status] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: STATUS_COLORS[name] || '#2563EB',
    }));
  }, [state.enquiries]);

  const courseChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of state.enquiries) {
      const shortName = e.courseName.split('(')[0].trim();
      counts[shortName] = (counts[shortName] || 0) + 1;
    }
    return Object.entries(counts).map(([course, count]) => ({ course, count }));
  }, [state.enquiries]);

  const recentEnquiries = useMemo(
    () =>
      [...state.enquiries]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    [state.enquiries]
  );

  const upcomingFollowUps = useMemo(() => {
    const list: {
      enquiry: Enquiry;
      followUpId: string;
      date: string;
      note: string;
    }[] = [];
    for (const enq of state.enquiries) {
      for (const fu of enq.followUps) {
        if (!fu.completed) {
          list.push({
            enquiry: enq,
            followUpId: fu.id,
            date: fu.scheduledDate,
            note: fu.note,
          });
        }
      }
    }
    return list.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  }, [state.enquiries]);

  const kpiCards = [
    { label: 'Total Enquiries', value: stats.total, accent: 'text-[#173B73]' },
    { label: 'New Enquiries', value: stats.newCount, accent: 'text-[#2563EB]' },
    { label: 'Contacted', value: stats.contacted, accent: 'text-[#172033]' },
    { label: 'Interested', value: stats.interested, accent: 'text-indigo-700' },
    { label: 'Pending Follow-ups', value: stats.followUps, accent: 'text-amber-600' },
    { label: 'Confirmed Admissions', value: stats.confirmed, accent: 'text-emerald-700' },
    { label: 'Active Staff', value: stats.staffCount, accent: 'text-[#173B73]' },
    { label: 'Published Courses', value: stats.publishedCourses, accent: 'text-[#173B73]' },
  ];

  return (
    <DashboardLayout role="admin" pageTitle="Overview">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Admissions & Academy Overview</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Live demonstration metrics stored locally in browser state.
            </p>
          </div>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Manage All Enquiries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 8 KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpiCards.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 hover:border-slate-300 transition-colors"
            >
              <p className="text-xs font-medium text-[#64748B]">{kpi.label}</p>
              <p className={`text-2xl sm:text-3xl font-bold mt-2 tabular-nums ${kpi.accent}`}>
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enquiry Trend */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#172033]">Enquiry Volume Trend</h2>
            <p className="text-xs text-[#64748B] mb-4">Weekly inbound demonstration enquiries</p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="period" tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      borderColor: '#E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="enquiries"
                    stroke="#2563EB"
                    strokeWidth={2}
                    fill="#2563EB"
                    fillOpacity={0.14}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status Distribution */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#172033]">Status Distribution</h2>
            <p className="text-xs text-[#64748B] mb-2">Current funnel stage breakdown</p>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={2}
                  >
                    {statusChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      borderColor: '#E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
              {statusChartData.map((entry) => (
                <div key={entry.name} className="flex items-center justify-between text-xs">
                  <span className="truncate text-[#64748B] flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-sm shrink-0"
                      style={{ backgroundColor: entry.color }}
                    />
                    <span className="truncate">{entry.name}</span>
                  </span>
                  <span className="font-mono font-medium text-[#172033] tabular-nums">
                    {entry.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Course-wise Enquiries */}
          <div className="min-w-0 bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#172033]">Course-wise Enquiries</h2>
            <p className="text-xs text-[#64748B] mb-4">Distribution by academic track</p>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={courseChartData}
                  margin={{ top: 8, right: 8, left: -24, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="course"
                    tick={{ fontSize: 10, fill: '#64748B' }}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                  />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      borderColor: '#E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" fill="#173B73" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Enquiries & Upcoming Follow-ups */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#172033]">Recent Enquiries</h2>
              <Link
                to="/admin/enquiries"
                className="text-xs font-medium text-[#2563EB] hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-[#64748B] bg-[#F8FAFC]">
                    <th className="py-2.5 px-4 font-medium">Student</th>
                    <th className="py-2.5 px-4 font-medium">Course</th>
                    <th className="py-2.5 px-4 font-medium">Counselor</th>
                    <th className="py-2.5 px-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentEnquiries.map((enq) => (
                    <tr
                      key={enq.id}
                      onClick={() => setSelectedEnquiry(enq)}
                      className="hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#172033]">{enq.studentName}</p>
                        <p className="text-xs text-[#64748B] tabular-nums">{enq.mobile}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#64748B]">{enq.courseName}</td>
                      <td className="py-3 px-4 text-xs text-[#172033]">{enq.assignedStaffName}</td>
                      <td className="py-3 px-4">
                        <EnquiryStatusLabel status={enq.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#172033]">Upcoming Follow-ups</h2>
              <Calendar className="w-4 h-4 text-[#64748B]" />
            </div>
            <div className="divide-y divide-slate-100">
              {upcomingFollowUps.length === 0 ? (
                <p className="p-6 text-sm text-[#64748B]">No pending follow-ups.</p>
              ) : (
                upcomingFollowUps.map((item) => (
                  <button
                    key={item.followUpId}
                    type="button"
                    onClick={() => setSelectedEnquiry(item.enquiry)}
                    className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#172033] truncate">
                        {item.enquiry.studentName}
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">{item.note}</p>
                      <p className="text-xs text-[#2563EB] mt-0.5">
                        Assigned: {item.enquiry.assignedStaffName}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-medium text-amber-700 whitespace-nowrap shrink-0 tabular-nums">
                      {item.date}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <EnquiryDetailModal
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        canAssignStaff
        actorName={currentUser?.name || 'Admin'}
      />
    </DashboardLayout>
  );
};
