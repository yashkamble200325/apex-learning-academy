import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { GENERATED_IMAGES } from '../../data/mockData';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { RevealSection, StaggerCard } from '../../components/ui/MotionPrimitives';

const PILLARS = [
  {
    number: '01',
    title: 'Concept Before Formula',
    description:
      'Every topic begins with physical intuition and core mathematical reasoning so unfamiliar exam questions never intimidate students.',
  },
  {
    number: '02',
    title: 'Controlled Batch Size',
    description:
      'We cap classroom strength at 30–40 learners per batch, preserving direct faculty interaction and individualized error tracking.',
  },
  {
    number: '03',
    title: 'Integrated Board & Entrance Alignment',
    description:
      'Class 11 and 12 Board derivations are mapped directly alongside JEE, NEET, and MHT-CET problem solving to avoid duplicate workload.',
  },
  {
    number: '04',
    title: 'Calm Parent Communication',
    description:
      'Bi-monthly mentor check-ins share realistic academic diagnostics rather than inflated promises.',
  },
];

export const AboutPage: React.FC = () => {
  const { state } = useAcademy();
  const { settings } = state;

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
                ABOUT {settings.instituteName.toUpperCase()}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
                {settings.tagline}
              </h1>
              <p className="text-base text-[#64748B] mt-4 leading-relaxed max-w-prose">
                Located in Sector 17, Vashi, Navi Mumbai, {settings.instituteName} is a structured
                science and competitive-exam coaching academy built around academic discipline,
                transparent mentoring, and consistent assessment.
              </p>
              <p className="text-base text-[#64748B] mt-3 leading-relaxed max-w-prose">
                Our programmes span Foundation courses (Class 8–10), Class 11 & 12 Science Board
                mentoring, and targeted entrance tracks for JEE, NEET, and MHT-CET.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors"
                >
                  <span>Browse Programmes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#173B73] bg-[#F8FAFC] border border-slate-300 hover:border-[#173B73] rounded-lg transition-colors"
                >
                  <span>Contact Admissions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                <SmartImage
                  src={GENERATED_IMAGES.studyLibrary}
                  alt="Apex Learning Academy study library and doubt-solving center"
                  fallbackTitle="Vashi Academic Library"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-10">
            <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
              ACADEMIC PHILOSOPHY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
              Our Four Academic Pillars
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Consistent student outcomes come from daily academic habits rather than last-minute
              cramming.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar, idx) => (
              <StaggerCard key={pillar.number} delay={idx * 0.04}>
                <div className="h-full bg-white border border-slate-200 rounded-xl p-6 hover:border-[#2563EB]/50 transition-colors">
                  <p className="text-xs font-mono font-semibold text-[#2563EB] mb-2">
                    {pillar.number}
                  </p>
                  <h3 className="text-lg font-semibold text-[#172033]">{pillar.title}</h3>
                  <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="lg:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-white">
              <SmartImage
                src={GENERATED_IMAGES.scienceLab}
                alt="Students working inside Apex Learning Academy science laboratory"
                fallbackTitle="Science Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#172033]">
                Navi Mumbai Campus Facilities (Demo Overview)
              </h2>
              <p className="text-sm text-[#64748B] mt-2 max-w-xl">
                Designed to support both classroom instruction and focused independent study.
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#172033]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Ergonomic classrooms with acoustic clarity</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Physics & Chemistry practical lab</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Silent reading library open until 8:00 PM</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>CBT simulation desks for JEE & MHT-CET</span>
                </li>
              </ul>

              <div className="mt-6">
                <Link
                  to="/gallery"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors"
                >
                  <span>Inspect Campus Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </PublicLayout>
  );
};
