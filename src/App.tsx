/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AcademyProvider, useAcademy } from './context/AcademyContext';
import { ToastProvider } from './components/ui/ToastProvider';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { CoursesPage } from './pages/public/CoursesPage';
import { CourseDetailPage } from './pages/public/CourseDetailPage';
import { FacultyPage } from './pages/public/FacultyPage';
import { ResultsPage } from './pages/public/ResultsPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { ContactPage } from './pages/public/ContactPage';
import { LoginPage } from './pages/public/LoginPage';

// Admin Pages
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';
import { AdminCoursesPage } from './pages/admin/AdminCoursesPage';
import { AdminFacultyPage } from './pages/admin/AdminFacultyPage';
import { AdminBatchesPage } from './pages/admin/AdminBatchesPage';
import { AdminResultsPage } from './pages/admin/AdminResultsPage';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage';
import { AdminTestimonialsPage } from './pages/admin/AdminTestimonialsPage';
import { AdminStaffPage } from './pages/admin/AdminStaffPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

// Staff & Shared Profile Pages
import { StaffOverviewPage } from './pages/staff/StaffOverviewPage';
import { StaffEnquiriesPage } from './pages/staff/StaffEnquiriesPage';
import { StaffFollowUpsPage } from './pages/staff/StaffFollowUpsPage';
import { ProfilePage } from './pages/ProfilePage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const ProtectedRoute: React.FC<{
  allowedRole: 'admin' | 'staff';
  children: React.ReactNode;
}> = ({ allowedRole, children }) => {
  const { currentUser } = useAcademy();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== allowedRole) {
    return (
      <Navigate
        to={currentUser.role === 'admin' ? '/admin/dashboard' : '/staff/dashboard'}
        replace
      />
    );
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CourseDetailPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Admin Dashboard Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/enquiries"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminEnquiriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/courses"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminCoursesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/faculty"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminFacultyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/batches"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminBatchesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/results"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminResultsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/gallery"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminGalleryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/testimonials"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminTestimonialsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/staff"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminStaffPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute allowedRole="admin">
              <ProfilePage role="admin" />
            </ProtectedRoute>
          }
        />

        {/* Staff Dashboard Routes */}
        <Route
          path="/staff/dashboard"
          element={
            <ProtectedRoute allowedRole="staff">
              <StaffOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff/enquiries"
          element={
            <ProtectedRoute allowedRole="staff">
              <StaffEnquiriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff/follow-ups"
          element={
            <ProtectedRoute allowedRole="staff">
              <StaffFollowUpsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff/profile"
          element={
            <ProtectedRoute allowedRole="staff">
              <ProfilePage role="staff" />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AcademyProvider>
        <ToastProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </ToastProvider>
      </AcademyProvider>
    </MotionConfig>
  );
}
