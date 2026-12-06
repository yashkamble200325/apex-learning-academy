import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { SearchFilterBar } from '../../components/ui/SearchFilterBar';
import { RevealSection, StaggerCard } from '../../components/ui/MotionPrimitives';

const CATEGORIES = ['All', 'Entrance Exams', 'Board & Science', 'Foundation'];

export const CoursesPage: React.FC = () => {
  const { state } = useAcademy();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const publishedCourses = useMemo(
    () => state.courses.filter((c) => c.published),
    [state.courses]
  );

  const filtered = useMemo(() => {
    return publishedCourses.filter((course) => {
      const matchesCategory = category === 'All' || course.category === category;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.subjects.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [publishedCourses, category, search]);

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
              ACADEMIC PROGRAMMES
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
              Courses at {state.settings.instituteName}
            </h1>
            <p className="text-base text-[#64748B] mt-2 max-w-2xl">
              Explore our published classroom courses across competitive entrance tracks, Class 11–12
              Science Boards, and Foundation batches.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      category === cat
                        ? 'bg-white text-[#173B73] shadow-xs'
                        : 'text-[#64748B] hover:text-[#172033]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <SearchFilterBar
                search={search}
                onSearchChange={setSearch}
                searchPlaceholder="Search courses by title, subject (Physics, Biology, Maths)..."
              />
            </div>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-base font-semibold text-[#172033]">
                No courses match your search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('All');
                }}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#173B73] rounded-lg"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course, idx) => (
                <StaggerCard key={course.id} delay={idx * 0.04}>
                  <article className="group h-full bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-md hover:border-[#2563EB]/50 transition-all duration-200">
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                      <SmartImage
                        src={course.image}
                        alt={course.title}
                        fallbackTitle={course.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="text-xs text-[#64748B] flex items-center gap-2 mb-2">
                        <span className="font-medium text-[#2563EB]">{course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.duration}</span>
                      </div>
                      <h2 className="text-xl font-semibold text-[#172033]">{course.title}</h2>
                      <p className="text-sm text-[#64748B] mt-2 leading-relaxed flex-1">
                        {course.shortDescription}
                      </p>
                      <p className="text-xs text-[#172033] mt-4 font-medium">
                        Subjects: {course.subjects.join(' · ')}
                      </p>
                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-[#64748B]">{course.batchSize}</span>
                        <Link
                          to={`/courses/${course.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173B73] group-hover:text-[#2563EB] transition-colors"
                        >
                          <span>View Course</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};
