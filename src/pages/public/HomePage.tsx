import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  BookOpen,
  Check,
  Users,
  Lightbulb,
  ClipboardCheck,
  MessageCircleQuestion,
  CalendarRange,
  Expand,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { GENERATED_IMAGES } from '../../data/mockData';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { SmartImage } from '../../components/ui/SmartImage';
import { AdmissionEnquiryForm } from '../../components/forms/AdmissionEnquiryForm';
import { GalleryLightbox } from '../../components/ui/GalleryLightbox';
import { AnimatedCounter, RevealSection, StaggerCard } from '../../components/ui/MotionPrimitives';

const WHY_CHOOSE_US = [
  {
    icon: GraduationCap,
    title: 'Experienced Faculty',
    detail:
      'Senior Physics, Chemistry, Mathematics, and Biology educators from IIT, NIT, and ICT Mumbai backgrounds.',
  },
  {
    icon: Users,
    title: 'Personal Attention',
    detail:
      'Controlled cohorts of 30–40 students so every learner’s weekly notebooks and test accuracy are tracked closely.',
  },
  {
    icon: Lightbulb,
    title: 'Concept-Based Learning',
    detail:
      'Concepts are built logically from NCERT and first principles before introducing competitive speed techniques.',
  },
  {
    icon: ClipboardCheck,
    title: 'Regular Assessments',
    detail:
      'Weekly CBT and OMR diagnostics paired with Monday error-analysis reviews and parent progress scorecards.',
  },
  {
    icon: MessageCircleQuestion,
    title: 'Doubt-Solving Sessions',
    detail:
      'Dedicated evening doubt clinics and a quiet study lounge ensuring questions are resolved the very same day.',
  },
  {
    icon: CalendarRange,
    title: 'Structured Study Plans',
    detail:
      'Integrated schedules aligning Class 11–12 Board derivations with JEE, NEET, and MHT-CET problem sets.',
  },
];

const METHODOLOGY_STEPS = [
  {
    number: '01',
    title: 'Understand Concepts.',
    description:
      'Interactive classroom lectures focus on physical intuition, derivations, and why every formula holds before solving problems.',
  },
  {
    number: '02',
    title: 'Practice Regularly.',
    description:
      'Graded Daily Practice Problem (DPP) sheets and NCERT workbooks build steady speed and written accuracy after each class.',
  },
  {
    number: '03',
    title: 'Evaluate Progress.',
    description:
      'Weekly CBT/OMR mock examinations diagnose topic-level weaknesses, negative marking patterns, and time management.',
  },
  {
    number: '04',
    title: 'Improve Performance.',
    description:
      'One-on-one faculty clinics and targeted revision cycles turn weak chapters into reliable scoring strengths.',
  },
];

const GALLERY_FILTERS = ['All', 'Classrooms', 'Labs', 'Library', 'Campus', 'Seminars'];

export const HomePage: React.FC = () => {
  const { state } = useAcademy();
  const { settings, courses, faculty, achievements, testimonials, gallery, batches } = state;

  const publishedCourses = courses.filter((c) => c.published);
  const featuredFaculty = faculty.slice(0, 4);
  const publishedGallery = useMemo(() => gallery.filter((g) => g.published), [gallery]);
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredGallery = useMemo(() => {
    const items =
      galleryCategory === 'All'
        ? publishedGallery
        : publishedGallery.filter((g) => g.category === galleryCategory);
    return items.slice(0, 6);
  }, [publishedGallery, galleryCategory]);

  return (
    <PublicLayout>
      {/* HERO SECTION */}
      <section className="bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] tracking-wide mb-4">
                <span className="w-6 h-[2px] bg-[#F59E0B]" aria-hidden="true" />
                <span>Admissions Open · Navi Mumbai</span>
              </div>

              <h1 className="text-[clamp(2.25rem,4vw,3.4rem)] font-bold tracking-tight text-[#172033] leading-[1.1] max-w-xl">
                {settings.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] mt-5 leading-relaxed max-w-xl">
                {settings.heroSubheadline}
              </p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#admission-enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#173B73] bg-[#F8FAFC] border border-slate-300 hover:border-[#2563EB] hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Enquire Now</span>
                </a>
              </motion.div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#64748B]">
                <span className="inline-flex items-center gap-1.5 text-[#172033]">
                  <Check className="w-4 h-4 text-[#2563EB]" /> Experienced Faculty
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#172033]">
                  <Check className="w-4 h-4 text-[#2563EB]" /> Personal Attention
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#172033]">
                  <Check className="w-4 h-4 text-[#2563EB]" /> Structured Learning
                </span>
              </div>
            </motion.div>

            {/* Right Side: Teacher Classroom Photo + Overlapping Students Study Photo + Static Info Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative pb-8 sm:pb-10 lg:pl-6">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                  <SmartImage
                    src={GENERATED_IMAGES.heroTeacherClassroom}
                    alt="Senior faculty explaining Wave Optics on whiteboard to Indian students at Apex Learning Academy"
                    fallbackTitle="Classroom Instruction at Apex Learning Academy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlapping Student Discussion Photo */}
                <div className="hidden sm:block absolute left-0 bottom-0 w-48 md:w-56 aspect-[4/3] rounded-xl overflow-hidden border-4 border-white shadow-lg bg-slate-100">
                  <SmartImage
                    src={GENERATED_IMAGES.studentsDiscussion}
                    alt="Indian science students discussing mathematics problems together"
                    fallbackTitle="Peer Study Session"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Small Static Editorial Info Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:right-4 sm:bottom-2 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-md max-w-[240px]">
                  <p className="text-xs font-semibold text-[#173B73]">
                    Learn. Practice. Achieve.
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {settings.tagline} · Vashi Campus
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 01. INSTITUTE INTRODUCTION (SPLIT LAYOUT) */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <SmartImage
                  src={GENERATED_IMAGES.studyLibrary}
                  alt="Students studying quietly inside Apex Learning Academy library and doubt-solving center"
                  fallbackTitle="Apex Study Library"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
                01 · ABOUT THE INSTITUTE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                An Established Academic Culture Built Around Student Clarity.
              </h2>
              <p className="text-base text-[#64748B] mt-4 leading-relaxed max-w-prose">
                Located in Sector 17, Vashi, {settings.instituteName} guides students from Vashi,
                Nerul, Kharghar, Seawoods, Belapur, and Panvel through crucial secondary and junior
                college years.
              </p>
              <p className="text-base text-[#64748B] mt-3 leading-relaxed max-w-prose">
                Rather than crowding hundreds of students into impersonal halls, our faculty team
                keeps batch sizes disciplined, tracks daily practice sheets closely, and works with
                parents transparently throughout the academic year.
              </p>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#173B73] bg-white border border-slate-300 hover:border-[#173B73] rounded-lg transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 02. WHY CHOOSE US (6 FEATURES) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-10">
            <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
              02 · WHY CHOOSE US
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
              Six Pillars of Disciplined Classroom Coaching
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Consistent exam readiness comes from strong fundamentals, regular feedback, and
              accessible teachers.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <StaggerCard key={item.title} delay={idx * 0.04}>
                  <div className="h-full bg-[#F8FAFC] border border-slate-200 hover:border-[#2563EB]/50 hover:bg-white hover:shadow-sm rounded-xl p-6 transition-all duration-200">
                    <div className="w-10 h-10 rounded-lg bg-[#173B73]/8 text-[#173B73] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#172033]">{item.title}</h3>
                    <p className="text-sm text-[#64748B] mt-2 leading-relaxed">{item.detail}</p>
                  </div>
                </StaggerCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03. COURSES SECTION */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
                03 · ACADEMIC PROGRAMMES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                Courses Designed for Boards & Entrance Success
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173B73] hover:text-[#2563EB] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View all {publishedCourses.length} courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedCourses.map((course, idx) => (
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
                    <h3 className="text-lg font-semibold text-[#172033]">{course.title}</h3>
                    <p className="text-sm text-[#64748B] mt-2 leading-relaxed flex-1">
                      {course.shortDescription}
                    </p>
                    <p className="text-xs text-[#172033] mt-4 font-medium">
                      {course.subjects.join(' · ')}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#64748B]">{course.batchSize}</span>
                      <Link
                        to={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173B73] group-hover:text-[#2563EB] whitespace-nowrap shrink-0 transition-colors"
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
        </div>
      </section>

      {/* 04. TEACHING METHODOLOGY (EDITORIAL SPLIT) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
                04 · TEACHING METHODOLOGY
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                A Proven Four-Step Academic Cycle
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-3 max-w-xl">
                Every chapter follows a structured rhythm from first-principles classroom teaching
                through diagnostic error correction.
              </p>

              <div className="mt-8 relative space-y-6">
                <div
                  className="hidden sm:block absolute left-4 top-4 bottom-4 w-px bg-slate-200"
                  aria-hidden="true"
                />
                {METHODOLOGY_STEPS.map((step) => (
                  <div key={step.number} className="relative flex items-start gap-4">
                    <div className="relative z-10 w-8 h-8 rounded-full bg-[#173B73] text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                      {step.number}
                    </div>
                    <div className="pb-1">
                      <h3 className="text-base font-semibold text-[#172033]">{step.title}</h3>
                      <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
                <SmartImage
                  src={GENERATED_IMAGES.mathTeaching}
                  alt="Faculty mentor explaining calculus derivations on a glass whiteboard to attentive students"
                  fallbackTitle="Classroom Concept Mentoring"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 05. FACULTY SECTION */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
                05 · FACULTY MENTORS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                Dedicated Subject Heads & Mentors
              </h2>
            </div>
            <Link
              to="/faculty"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173B73] hover:text-[#2563EB] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Meet all {faculty.length} faculty members</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFaculty.map((member, idx) => (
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
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base font-semibold text-[#172033]">{member.name}</h3>
                    <p className="text-xs font-medium text-[#2563EB] mt-0.5">{member.role}</p>
                    <p className="text-xs text-[#64748B] mt-2">{member.qualification}</p>
                    <p className="text-xs text-[#172033] font-medium mt-2">
                      {member.specialization}
                    </p>
                    <div className="mt-auto pt-3 border-t border-slate-100 text-xs text-[#64748B] tabular-nums">
                      {member.experienceYears}+ Years Teaching Experience
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* 06. RESULTS & ACHIEVEMENTS (ANIMATED COUNTERS + DEMO LABELED CARDS) */}
      <section className="py-16 lg:py-20 bg-[#173B73] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono font-medium text-amber-400 tracking-wide mb-2">
                06 · RESULTS & ACADEMIC OVERVIEW (DEMO SHOWCASE)
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Illustrative Achievements & Institute Highlights
              </h2>
            </div>
            <Link
              to="/results"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View all demo results</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          {/* Animated Counters using only existing dataset counts */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-white/15">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={publishedCourses.length} />
              </p>
              <p className="text-sm text-slate-300 mt-1">Published Academic Programmes</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={faculty.length} />
              </p>
              <p className="text-sm text-slate-300 mt-1">Senior Subject Faculty Mentors</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white">
                <AnimatedCounter target={batches.length} />
              </p>
              <p className="text-sm text-slate-300 mt-1">Structured Classroom Batches</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-amber-400">
                <AnimatedCounter target={achievements.length} />
              </p>
              <p className="text-sm text-slate-300 mt-1">Demo Showcase Achievements</p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/10 border border-white/20 text-xs sm:text-sm text-amber-100">
            <strong>Demonstration Notice:</strong> The student names, percentiles, and scores shown
            below are fictional demonstration examples created strictly for website showcase
            purposes—not verified historical results.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.slice(0, 3).map((ach, idx) => (
              <StaggerCard key={ach.id} delay={idx * 0.05}>
                <article className="h-full bg-white text-[#172033] rounded-xl overflow-hidden flex flex-col border border-white/20">
                  <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={ach.image}
                      alt={`${ach.studentName} demo achievement`}
                      fallbackTitle={ach.studentName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-[#64748B] flex items-center gap-2 mb-1.5">
                      <span className="font-semibold text-[#2563EB]">{ach.exam}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{ach.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 font-medium">Demo Result</span>
                    </div>
                    <p className="text-2xl font-bold text-[#173B73] tabular-nums">
                      {ach.rankOrScore}
                    </p>
                    <h3 className="text-base font-semibold text-[#172033] mt-1">
                      {ach.studentName}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{ach.courseName}</p>
                    <p className="text-sm text-[#64748B] mt-3 leading-relaxed flex-1">
                      {ach.description}
                    </p>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* 07. TESTIMONIALS (DEMO LABELED) */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10">
            <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
              07 · TESTIMONIALS (DEMO CONTENT)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
              Parent & Student Experiences (Demo Showcase)
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((item, idx) => (
              <StaggerCard key={item.id} delay={idx * 0.05}>
                <blockquote className="h-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-amber-700 mb-3">
                      Demo Testimonial · {item.course}
                    </p>
                    <p className="text-sm text-[#172033] leading-relaxed">“{item.quote}”</p>
                  </div>
                  <footer className="mt-6 pt-4 border-t border-slate-100">
                    <p className="text-sm font-semibold text-[#172033]">{item.studentName}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{item.roleLabel}</p>
                    <p className="text-xs font-medium text-[#2563EB] mt-1">{item.outcome}</p>
                  </footer>
                </blockquote>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* 08. GALLERY WITH CATEGORY FILTERS & LIGHTBOX */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono font-medium text-[#2563EB] tracking-wide mb-2">
                08 · CAMPUS & CLASSROOM GALLERY
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172033]">
                Inside Our Classrooms, Labs & Study Library
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173B73] hover:text-[#2563EB] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Open full gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="mb-8 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setGalleryCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  galleryCategory === cat
                    ? 'bg-white text-[#173B73] shadow-xs'
                    : 'text-[#64748B] hover:text-[#172033]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#2563EB] hover:shadow-md transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-slate-900/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#2563EB] font-medium">{item.category}</p>
                  <p className="text-sm font-semibold text-[#172033] mt-0.5 truncate">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 09. ADMISSION ENQUIRY SECTION */}
      <section id="admission-enquiry" className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <SmartImage
                  src={GENERATED_IMAGES.heroCampus}
                  alt="Apex Learning Academy Sector 17 Vashi study hall"
                  fallbackTitle="Vashi Study Hall"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[#173B73] text-white">
                <div>
                  <p className="text-xs font-mono font-medium text-amber-400 tracking-wide mb-2">
                    09 · ADMISSIONS DESK
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    Visit Our Vashi Campus or Request a Counseling Callback
                  </h2>
                  <p className="text-sm text-slate-200 mt-2.5 leading-relaxed">
                    Meet subject mentors, review batch schedules, and plan your target exam track.
                  </p>

                  <ul className="mt-6 space-y-3.5 text-sm">
                    <li className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                      <span>{settings.address}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="tabular-nums">{settings.phone} (Demo)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{settings.email}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                      <span>{settings.officeHours}</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 space-y-2 text-xs text-slate-200">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Morning, afternoon, and evening cohorts across Navi Mumbai</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Printed DPP & NCERT companion modules included</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AdmissionEnquiryForm />
            </div>
          </RevealSection>
        </div>
      </section>

      <GalleryLightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </PublicLayout>
  );
};
