import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';

const NAV_ITEMS = [
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Results', to: '/results' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const PublicHeader: React.FC = () => {
  const { state, currentUser } = useAcademy();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const portalTarget =
    currentUser?.role === 'admin'
      ? '/admin/dashboard'
      : currentUser?.role === 'staff'
      ? '/staff/dashboard'
      : '/login';

  const portalLabel = currentUser ? 'Dashboard' : 'Portal';

  const handleEnquiryClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('admission-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#admission-enquiry');
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b transition-shadow duration-200 ${
        scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Institute Crest + Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[#173B73] whitespace-nowrap shrink-0"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-8 h-8 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="7" fill="#173B73" />
            <path
              d="M16 6.5L7.5 24.5H11.4L13.1 20.5H18.9L20.6 24.5H24.5L16 6.5ZM14.4 17.3L16 13.3L17.6 17.3H14.4Z"
              fill="#FFFFFF"
            />
            <rect x="10" y="25.5" width="12" height="2" rx="1" fill="#F59E0B" />
          </svg>
          <span>{state.settings.instituteName}</span>
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#64748B]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline-link whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#173B73] ${
                  isActive ? 'nav-underline-active text-[#173B73] font-semibold' : ''
                }`
              }
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to={portalTarget}
            className={({ isActive }) =>
              `nav-underline-link whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#173B73] ${
                isActive ? 'nav-underline-active text-[#173B73] font-semibold' : ''
              }`
            }
          >
            {portalLabel}
          </NavLink>
        </nav>

        {/* Zone 3: Admissions Enquiry Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleEnquiryClick}
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#173B73] hover:bg-[#102A54] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 shadow-xs"
          >
            Admissions Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 text-[#172033] hover:bg-slate-100 rounded-lg transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-slate-100 text-[#173B73]' : 'text-[#172033] hover:bg-slate-50'
                }`
              }
            >
              Home
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-slate-100 text-[#173B73]' : 'text-[#172033] hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to={portalTarget}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-slate-100 text-[#173B73]' : 'text-[#172033] hover:bg-slate-50'
                }`
              }
            >
              {currentUser ? 'Open Dashboard' : 'Admin / Staff Login'}
            </NavLink>
            <div className="pt-3 mt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleEnquiryClick}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg"
              >
                Admissions Enquiry
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
