import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';

const safeExternalUrl = (url: string): string => {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : '#';
  } catch {
    return '#';
  }
};

export const PublicFooter: React.FC = () => {
  const { state } = useAcademy();
  const { settings, courses } = state;
  const publishedCourses = courses.filter((c) => c.published).slice(0, 6);

  return (
    <footer className="bg-[#172033] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-lg font-bold text-white tracking-tight">
              <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="7" fill="#2563EB" />
                <path
                  d="M16 6.5L7.5 24.5H11.4L13.1 20.5H18.9L20.6 24.5H24.5L16 6.5ZM14.4 17.3L16 13.3L17.6 17.3H14.4Z"
                  fill="#FFFFFF"
                />
                <rect x="10" y="25.5" width="12" height="2" rx="1" fill="#F59E0B" />
              </svg>
              <span>{settings.instituteName}</span>
            </Link>
            <p className="text-sm text-amber-400 font-medium mt-2">{settings.tagline}</p>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Structured classroom coaching for JEE, NEET, MHT-CET, Class 11–12 Science, and
              Foundation scholars in Navi Mumbai.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={safeExternalUrl(settings.socialLinks.facebook)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apex Learning Academy on Facebook"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#2563EB] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={safeExternalUrl(settings.socialLinks.instagram)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apex Learning Academy on Instagram"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#2563EB] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={safeExternalUrl(settings.socialLinks.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apex Learning Academy on LinkedIn"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#2563EB] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={safeExternalUrl(settings.socialLinks.youtube)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apex Learning Academy on YouTube"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#2563EB] text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3.5">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Academy
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white transition-colors">
                  Faculty Mentors
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-white transition-colors">
                  Demo Results
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Campus Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Enquiry
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-amber-400 hover:text-amber-300 transition-colors">
                  Admin / Staff Portal Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3.5">Academic Programmes</h3>
            <ul className="space-y-2.5 text-sm">
              {publishedCourses.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3.5">Contact Information (Demo)</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="tabular-nums">{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{settings.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{settings.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-3xl leading-relaxed">{settings.footerNote}</p>
          <p className="whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} {settings.instituteName} (Demo)
          </p>
        </div>
      </div>
    </footer>
  );
};
