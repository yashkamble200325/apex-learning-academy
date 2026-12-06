import React, { useMemo, useState } from 'react';
import { useAcademy } from '../../context/AcademyContext';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { AnimatedCounter, RevealSection, StaggerCard } from '../../components/ui/MotionPrimitives';

const EXAMS = ['All', 'JEE', 'NEET', 'MHT-CET', 'Class 12 Boards', 'Foundation'];

export const ResultsPage: React.FC = () => {
  const { state } = useAcademy();
  const [selectedExam, setSelectedExam] = useState('All');

  const filteredAchievements = useMemo(() => {
    if (selectedExam === 'All') return state.achievements;
    return state.achievements.filter((a) => a.exam === selectedExam);
  }, [state.achievements, selectedExam]);

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <p className="text-xs font-mono font-medium text-amber-600 tracking-wide mb-2">
              DEMONSTRATION DATA · FICTIONAL SHOWCASE RESULTS
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
              Results & Student Achievements (Demo Showcase)
            </h1>
            <p className="text-base text-[#64748B] mt-2 max-w-2xl">
              Browse sample student achievements and parent testimonials. All figures shown on this
              page are fictional demonstration content.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 px-6 rounded-xl bg-[#173B73] text-white">
              <div>
                <p className="text-2xl font-bold">
                  <AnimatedCounter target={state.achievements.length} />
                </p>
                <p className="text-xs text-slate-300 mt-0.5">Demo Result Records</p>
              </div>
              <div>
                <p className="text-2xl font-bold">
                  <AnimatedCounter target={state.courses.filter((c) => c.published).length} />
                </p>
                <p className="text-xs text-slate-300 mt-0.5">Exam & Board Tracks</p>
              </div>
              <div>
                <p className="text-2xl font-bold">
                  <AnimatedCounter target={state.faculty.length} />
                </p>
                <p className="text-xs text-slate-300 mt-0.5">Subject Mentors</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-400">
                  <AnimatedCounter target={state.testimonials.length} />
                </p>
                <p className="text-xs text-slate-300 mt-0.5">Demo Testimonials</p>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950">
              <strong>Demo Content Disclosure:</strong> None of the percentiles, ranks, or student
              names listed below represent verified real-world examination outcomes. They serve as
              editable showcase records managed from the Admin Dashboard.
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
              {EXAMS.map((exam) => (
                <button
                  key={exam}
                  type="button"
                  onClick={() => setSelectedExam(exam)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedExam === exam
                      ? 'bg-white text-[#173B73] shadow-xs'
                      : 'text-[#64748B] hover:text-[#172033]'
                  }`}
                >
                  {exam}
                </button>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#172033] mb-6">
            Demo Achievement Records ({filteredAchievements.length})
          </h2>

          {filteredAchievements.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-[#64748B]">
              No demo achievement records found for {selectedExam}.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((ach, idx) => (
                <StaggerCard key={ach.id} delay={idx * 0.04}>
                  <article className="h-full bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:shadow-sm transition-shadow">
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <SmartImage
                        src={ach.image}
                        alt={`${ach.studentName} demo achievement`}
                        fallbackTitle={ach.studentName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="text-xs text-[#64748B] flex items-center gap-2 mb-2">
                        <span className="font-semibold text-[#2563EB]">{ach.exam}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{ach.year}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-700 font-medium">Demo Result</span>
                      </div>
                      <p className="text-2xl font-bold text-[#173B73] tabular-nums">
                        {ach.rankOrScore}
                      </p>
                      <h3 className="text-lg font-semibold text-[#172033] mt-1">
                        {ach.studentName}
                      </h3>
                      <p className="text-xs font-medium text-[#2563EB] mt-0.5">{ach.courseName}</p>
                      <p className="text-sm text-[#64748B] mt-3 leading-relaxed flex-1">
                        {ach.description}
                      </p>
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-mono font-medium text-[#2563EB] mb-1">
              DEMONSTRATION TESTIMONIALS
            </p>
            <h2 className="text-2xl font-bold text-[#172033]">
              Student & Parent Feedback (Demo)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-amber-700 mb-2">
                    Demo Testimonial · {item.course}
                  </p>
                  <p className="text-sm text-[#172033] leading-relaxed">“{item.quote}”</p>
                </div>
                <footer className="mt-5 pt-4 border-t border-slate-200">
                  <p className="text-sm font-semibold text-[#172033]">{item.studentName}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{item.roleLabel}</p>
                  <p className="text-xs font-medium text-[#2563EB] mt-1">{item.outcome}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
