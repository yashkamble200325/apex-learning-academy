import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, GraduationCap, Users } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { AdmissionEnquiryForm } from '../../components/forms/AdmissionEnquiryForm';
import { BatchStatusLabel } from '../../components/ui/StatusText';
import { RevealSection } from '../../components/ui/MotionPrimitives';

export const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state } = useAcademy();

  const course = state.courses.find((c) => c.slug === slug && c.published);

  if (!course) {
    return (
      <PublicLayout>
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-[#172033]">Course Not Found</h1>
          <p className="text-sm text-[#64748B] mt-2">
            The requested course may have been unpublished or moved.
          </p>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#173B73] rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </Link>
        </div>
      </PublicLayout>
    );
  }

  const courseBatches = state.batches.filter((b) => b.courseId === course.id);

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#173B73] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Courses</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
                {course.category} · {course.duration}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
                {course.title}
              </h1>
              <p className="text-base text-[#64748B] mt-4 leading-relaxed max-w-2xl">
                {course.overview}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Schedule</p>
                    <p className="text-sm font-medium text-[#172033] mt-0.5">{course.scheduleSummary}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Cohort Size</p>
                    <p className="text-sm font-medium text-[#172033] mt-0.5">{course.batchSize}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Eligibility</p>
                    <p className="text-sm font-medium text-[#172033] mt-0.5">{course.eligibility}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                <SmartImage
                  src={course.image}
                  alt={course.title}
                  fallbackTitle={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Subjects & Highlights */}
            <RevealSection className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-1.5">
                01 · Academic Scope
              </p>
              <h2 className="text-xl font-bold text-[#172033]">Subjects Covered</h2>
              <p className="text-sm text-[#173B73] font-semibold mt-2">
                {course.subjects.join('  ·  ')}
              </p>

              <h3 className="text-base font-semibold text-[#172033] mt-6 mb-3 pt-5 border-t border-slate-100">
                Programme Highlights
              </h3>
              <ul className="space-y-2.5">
                {course.highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>

            {/* Curriculum Outline */}
            <RevealSection className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs" delay={0.05}>
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-1.5">
                02 · Syllabus Plan
              </p>
              <h2 className="text-xl font-bold text-[#172033] mb-5">
                Structured Curriculum Roadmap
              </h2>
              <div className="divide-y divide-slate-200">
                {course.curriculum.map((mod, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="text-xs font-mono font-bold text-[#2563EB] bg-blue-50 border border-blue-100 rounded-md px-2 py-1 shrink-0 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#173B73]">{mod.module}</h3>
                      <p className="text-sm text-[#64748B] mt-1 leading-relaxed">{mod.topics}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>

            {/* Active Batches */}
            <RevealSection className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs" delay={0.08}>
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-1.5">
                03 · Schedules
              </p>
              <h2 className="text-xl font-bold text-[#172033] mb-4">
                Upcoming & Active Batches
              </h2>
              {courseBatches.length === 0 ? (
                <p className="text-sm text-[#64748B]">
                  Batch dates are announced during counseling. Submit an enquiry for upcoming
                  schedules.
                </p>
              ) : (
                <div className="space-y-3">
                  {courseBatches.map((batch) => (
                    <div
                      key={batch.id}
                      className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#172033]">{batch.name}</p>
                        <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                          Starts {batch.startDate} · {batch.timings} · {batch.room}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-xs font-medium text-[#64748B] tabular-nums">
                          {batch.enrolledCount}/{batch.capacity} Seats
                        </span>
                        <BatchStatusLabel status={batch.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </RevealSection>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <AdmissionEnquiryForm defaultCourseId={course.id} compact />
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
