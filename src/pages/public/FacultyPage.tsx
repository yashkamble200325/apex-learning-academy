import React, { useMemo, useState } from 'react';
import { useAcademy } from '../../context/AcademyContext';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { SearchFilterBar } from '../../components/ui/SearchFilterBar';
import { RevealSection, StaggerCard } from '../../components/ui/MotionPrimitives';

export const FacultyPage: React.FC = () => {
  const { state } = useAcademy();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.faculty;
    return state.faculty.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.role.toLowerCase().includes(q) ||
        f.specialization.toLowerCase().includes(q) ||
        f.qualification.toLowerCase().includes(q)
    );
  }, [state.faculty, search]);

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
              ACADEMIC LEADERSHIP
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
              Faculty Mentors & Subject Heads
            </h1>
            <p className="text-base text-[#64748B] mt-2 max-w-2xl">
              Experienced educators guiding students across Physics, Chemistry, Mathematics, Biology,
              and Foundation sciences in Navi Mumbai.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchFilterBar
                search={search}
                onSearchChange={setSearch}
                searchPlaceholder="Search faculty by name, subject, or qualification..."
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
                No faculty profiles match your search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((member, idx) => (
                <StaggerCard key={member.id} delay={idx * 0.04}>
                  <article className="h-full bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:shadow-sm transition-shadow">
                    <div className="aspect-square bg-slate-100 overflow-hidden">
                      <SmartImage
                        src={member.image}
                        alt={member.name}
                        fallbackTitle={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="text-xs text-[#64748B] flex items-center gap-2 mb-1.5">
                        <span className="tabular-nums">{member.experienceYears}+ Years Experience</span>
                        <span aria-hidden="true">·</span>
                        <span>{member.qualification}</span>
                      </div>
                      <h2 className="text-xl font-semibold text-[#172033]">{member.name}</h2>
                      <p className="text-sm font-medium text-[#2563EB] mt-0.5">{member.role}</p>
                      <p className="text-xs font-medium text-[#173B73] mt-3">
                        Specialization: {member.specialization}
                      </p>
                      <p className="text-sm text-[#64748B] mt-2.5 leading-relaxed flex-1">
                        {member.bio}
                      </p>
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
