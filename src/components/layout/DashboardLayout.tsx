import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareMore,
  BookOpen,
  Users,
  CalendarClock,
  Trophy,
  Image as ImageIcon,
  Quote,
  UserCog,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  ChevronDown,
  ClipboardCheck,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { useToast } from '../ui/ToastProvider';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV: NavItem[] = [
  { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Admission Enquiries', to: '/admin/enquiries', icon: MessageSquareMore },
  { label: 'Courses', to: '/admin/courses', icon: BookOpen },
  { label: 'Faculty', to: '/admin/faculty', icon: Users },
  { label: 'Batches', to: '/admin/batches', icon: CalendarClock },
  { label: 'Results & Achievements', to: '/admin/results', icon: Trophy },
  { label: 'Gallery', to: '/admin/gallery', icon: ImageIcon },
  { label: 'Testimonials', to: '/admin/testimonials', icon: Quote },
  { label: 'Staff Management', to: '/admin/staff', icon: UserCog },
  { label: 'Website Settings', to: '/admin/settings', icon: Settings },
  { label: 'Profile & Security', to: '/admin/profile', icon: ShieldCheck },
];

const STAFF_NAV: NavItem[] = [
  { label: 'Overview', to: '/staff/dashboard', icon: LayoutDashboard },
  { label: 'My Enquiries', to: '/staff/enquiries', icon: MessageSquareMore },
  { label: 'My Follow-ups', to: '/staff/follow-ups', icon: ClipboardCheck },
  { label: 'My Profile', to: '/staff/profile', icon: ShieldCheck },
];

interface DashboardLayoutProps {
  role: 'admin' | 'staff';
  pageTitle: string;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  role,
  pageTitle,
  children,
}) => {
  const { state, currentUser, logout } = useAcademy();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const navItems = role === 'admin' ? ADMIN_NAV : STAFF_NAV;
  const profilePath = role === 'admin' ? '/admin/profile' : '/staff/profile';

  const handleLogout = () => {
    logout();
    showToast('Signed out of the demo portal.', 'info');
    navigate('/login');
  };

  const initials = (currentUser?.name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#173B73] text-white">
      <div className="px-5 h-16 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link to="/" className="inline-flex items-center gap-2.5 font-bold text-sm tracking-tight text-white truncate">
          <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#2563EB" />
            <path
              d="M16 6.5L7.5 24.5H11.4L13.1 20.5H18.9L20.6 24.5H24.5L16 6.5ZM14.4 17.3L16 13.3L17.6 17.3H14.4Z"
              fill="#FFFFFF"
            />
            <rect x="10" y="25.5" width="12" height="2" rx="1" fill="#F59E0B" />
          </svg>
          <span className="truncate">{state.settings.instituteName}</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1 text-slate-200 hover:text-white rounded"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 py-3 border-b border-white/10 text-xs font-medium text-amber-300/95">
        {role === 'admin' ? 'Admin Management Console (Demo)' : 'Staff Counseling Portal (Demo)'}
      </div>

      <nav aria-label="Dashboard navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span>Public Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-red-500/20 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              className="lg:hidden p-2 text-[#172033] hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
              <Link
                to={role === 'admin' ? '/admin/dashboard' : '/staff/dashboard'}
                className="text-[#64748B] hover:text-[#173B73] whitespace-nowrap"
              >
                {role === 'admin' ? 'Admin' : 'Staff'}
              </Link>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="font-semibold text-[#172033] truncate">{pageTitle}</span>
            </nav>
          </div>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((p) => !p)}
              aria-expanded={profileMenuOpen}
              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-[#173B73] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-[#172033] leading-tight">
                  {currentUser?.name || 'Demo User'}
                </p>
                <p className="text-xs text-[#64748B] leading-tight">{currentUser?.role.toUpperCase()}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-[#64748B]" />
            </button>

            {profileMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setProfileMenuOpen(false)}
                  aria-hidden="true"
                />
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-20">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-medium text-[#172033] truncate">
                      {currentUser?.name}
                    </p>
                    <p className="text-xs text-[#64748B] truncate">{currentUser?.email}</p>
                  </div>
                  <Link
                    to={profilePath}
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-4 py-2 text-sm text-[#172033] hover:bg-slate-50"
                  >
                    Profile & Security
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-4 py-2 text-sm text-[#172033] hover:bg-slate-50"
                  >
                    View Public Website
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
