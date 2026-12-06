import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, ShieldAlert } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { useToast } from '../../components/ui/ToastProvider';

export const LoginPage: React.FC = () => {
  const { state, currentUser, login, logout } = useAcademy();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const res = login(email, password);
    if (!res.ok || !res.user) {
      setError(res.error || 'Authentication failed.');
      return;
    }

    showToast(`Signed in as ${res.user.name} (${res.user.role}).`, 'success');
    navigate(res.user.role === 'admin' ? '/admin/dashboard' : '/staff/dashboard');
  };

  const fillDemoCredentials = (role: 'admin' | 'staff') => {
    setError('');
    if (role === 'admin') {
      setEmail('admin@apexdemo.com');
      const adminUser = state.users.find((u) => u.role === 'admin');
      setPassword(adminUser?.password || 'Demo@123');
    } else {
      setEmail('staff@apexdemo.com');
      const staffUser = state.users.find((u) => u.role === 'staff');
      setPassword(staffUser?.password || 'Demo@123');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#173B73] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {state.settings.instituteName}</span>
        </Link>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <svg
              viewBox="0 0 32 32"
              className="w-10 h-10 shrink-0"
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
            <div>
              <h1 className="text-xl font-bold text-[#172033]">Academic Portal Login</h1>
              <p className="text-xs text-[#64748B]">{state.settings.instituteName} · Admin & Staff</p>
            </div>
          </div>

          <div className="mt-4 p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Simulated Authentication:</strong> This is a frontend-only demonstration login
              persisted in browser localStorage—not production security or backend authentication.
            </p>
          </div>

          {currentUser && (
            <div className="mt-4 p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs">
              <div>
                <p className="font-semibold text-[#172033]">
                  Active session: {currentUser.name}
                </p>
                <p className="text-[#64748B]">Role: {currentUser.role.toUpperCase()}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={currentUser.role === 'admin' ? '/admin/dashboard' : '/staff/dashboard'}
                  className="px-2.5 py-1.5 bg-[#173B73] text-white rounded font-medium"
                >
                  Open
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="px-2.5 py-1.5 border border-slate-200 text-[#64748B] rounded hover:bg-white"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-[#172033] mb-1.5">
                Demo Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@apexdemo.com or staff@apexdemo.com"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-[#172033] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#172033]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors"
            >
              Sign In to Demo Portal
            </button>
          </form>

          {/* Quick Demo Credentials Reference */}
          <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
            <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide">
              Demo Credentials (Click to Auto-Fill)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => fillDemoCredentials('admin')}
                className="text-left p-3 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] transition-colors"
              >
                <p className="text-xs font-semibold text-[#173B73]">Admin Account</p>
                <p className="text-xs text-[#64748B] font-mono mt-0.5 truncate">
                  admin@apexdemo.com
                </p>
                <p className="text-xs text-[#64748B] font-mono">Pass: Demo@123</p>
              </button>

              <button
                type="button"
                onClick={() => fillDemoCredentials('staff')}
                className="text-left p-3 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#2563EB] transition-colors"
              >
                <p className="text-xs font-semibold text-[#173B73]">Staff Account</p>
                <p className="text-xs text-[#64748B] font-mono mt-0.5 truncate">
                  staff@apexdemo.com
                </p>
                <p className="text-xs text-[#64748B] font-mono">Pass: Demo@123</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
