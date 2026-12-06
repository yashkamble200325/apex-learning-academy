import React, { createContext, useContext, useEffect, useState } from 'react';
import { GENERATED_IMAGES, INITIAL_ACADEMY_STATE } from '../data/mockData';
import {
  AcademyState,
  Achievement,
  Batch,
  Course,
  DemoUserAccount,
  Enquiry,
  EnquiryStatus,
  FacultyMember,
  GalleryItem,
  StaffMember,
  Testimonial,
  WebsiteSettings,
} from '../types/academy';

const STORAGE_KEY = 'apex_academy_state_v1';
const AUTH_STORAGE_KEY = 'apex_academy_auth_v1';

interface NewEnquiryInput {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  courseId: string;
  courseName: string;
  qualification: string;
  preferredBatch: string;
  message: string;
}

interface AcademyContextValue {
  state: AcademyState;
  currentUser: DemoUserAccount | null;
  login: (email: string, password: string) => { ok: boolean; user?: DemoUserAccount; error?: string };
  logout: () => void;
  updateCurrentUserProfile: (updates: Partial<Pick<DemoUserAccount, 'name' | 'phone' | 'bio' | 'title'>>) => void;
  changeCurrentUserPassword: (currentPassword: string, newPassword: string) => { ok: boolean; error?: string };

  // Enquiries
  submitPublicEnquiry: (input: NewEnquiryInput) => Enquiry;
  updateEnquiryStatus: (enquiryId: string, status: EnquiryStatus, actor: string) => void;
  assignEnquiryStaff: (enquiryId: string, staffId: string | null, actor: string) => void;
  addEnquiryNote: (enquiryId: string, text: string, actor: string) => void;
  scheduleEnquiryFollowUp: (enquiryId: string, scheduledDate: string, note: string, actor: string) => void;
  completeEnquiryFollowUp: (enquiryId: string, followUpId: string, outcome: string, actor: string) => void;
  deleteEnquiry: (enquiryId: string) => void;

  // Courses
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (courseId: string) => void;
  toggleCoursePublish: (courseId: string) => void;

  // Faculty
  addFaculty: (member: Omit<FacultyMember, 'id'>) => void;
  updateFaculty: (member: FacultyMember) => void;
  deleteFaculty: (facultyId: string) => void;

  // Batches
  addBatch: (batch: Omit<Batch, 'id'>) => void;
  updateBatch: (batch: Batch) => void;
  deleteBatch: (batchId: string) => void;

  // Achievements
  addAchievement: (item: Omit<Achievement, 'id' | 'isDemo'>) => void;
  updateAchievement: (item: Achievement) => void;
  deleteAchievement: (id: string) => void;

  // Gallery
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  toggleGalleryPublish: (id: string) => void;

  // Testimonials
  addTestimonial: (item: Omit<Testimonial, 'id' | 'isDemo'>) => void;
  updateTestimonial: (item: Testimonial) => void;
  deleteTestimonial: (id: string) => void;

  // Staff
  addStaff: (member: Omit<StaffMember, 'id'>) => void;
  updateStaff: (member: StaffMember) => void;
  toggleStaffActive: (staffId: string) => void;
  deleteStaff: (staffId: string) => void;

  // Website Settings
  updateSettings: (settings: WebsiteSettings) => void;
  resetDemoData: () => void;
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

function upgradeLegacyImages(parsed: AcademyState): AcademyState {
  const mapImg = (img: string) => {
    if (img === 'svg:academic-hall') return GENERATED_IMAGES.studentsDiscussion;
    if (img === 'svg:test-center') return GENERATED_IMAGES.mathTeaching;
    return img;
  };
  return {
    ...parsed,
    courses: parsed.courses.map((c) => ({ ...c, image: mapImg(c.image) })),
    gallery: parsed.gallery.map((g) => ({ ...g, image: mapImg(g.image) })),
  };
}

function loadInitialState(): AcademyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AcademyState;
      if (parsed && Array.isArray(parsed.courses) && Array.isArray(parsed.enquiries)) {
        return upgradeLegacyImages(parsed);
      }
    }
  } catch {
    // Fallback to initial state if storage is corrupt or unavailable
  }
  return INITIAL_ACADEMY_STATE;
}

function loadInitialUserId(): string | null {
  try {
    return localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AcademyState>(loadInitialState);
  const [currentUserId, setCurrentUserId] = useState<string | null>(loadInitialUserId);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    try {
      if (currentUserId) {
        localStorage.setItem(AUTH_STORAGE_KEY, currentUserId);
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUserId]);

  const currentUser = state.users.find((u) => u.id === currentUserId) ?? null;

  const login = (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = state.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!matched) {
      return { ok: false, error: 'Invalid demo email or password. Please use the provided demo credentials.' };
    }
    if (matched.role === 'staff' && matched.staffId) {
      const staffRecord = state.staff.find((s) => s.id === matched.staffId);
      if (staffRecord && !staffRecord.active) {
        return { ok: false, error: 'This demo staff account is currently deactivated by Admin.' };
      }
    }
    setCurrentUserId(matched.id);
    return { ok: true, user: matched };
  };

  const logout = () => {
    setCurrentUserId(null);
  };

  const updateCurrentUserProfile = (
    updates: Partial<Pick<DemoUserAccount, 'name' | 'phone' | 'bio' | 'title'>>
  ) => {
    if (!currentUserId) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUserId ? { ...u, ...updates } : u)),
    }));
  };

  const changeCurrentUserPassword = (currentPassword: string, newPassword: string) => {
    if (!currentUser) return { ok: false, error: 'No active session.' };
    if (currentUser.password !== currentPassword) {
      return { ok: false, error: 'Current password does not match.' };
    }
    if (newPassword.length < 6) {
      return { ok: false, error: 'New password must be at least 6 characters.' };
    }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, password: newPassword } : u)),
    }));
    return { ok: true };
  };

  const submitPublicEnquiry = (input: NewEnquiryInput): Enquiry => {
    const now = new Date().toISOString();
    const newEnquiry: Enquiry = {
      id: `enq-${Date.now().toString().slice(-6)}`,
      ...input,
      assignedStaffId: null,
      assignedStaffName: 'Unassigned',
      status: 'New',
      createdAt: now,
      nextFollowUpDate: null,
      followUps: [],
      notes: [],
      history: [
        {
          id: `hist-${Date.now()}`,
          action: 'Enquiry submitted via Public Website',
          actor: input.studentName,
          timestamp: now,
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      enquiries: [newEnquiry, ...prev.enquiries],
    }));
    return newEnquiry;
  };

  const updateEnquiryStatus = (enquiryId: string, status: EnquiryStatus, actor: string) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((enq) =>
        enq.id === enquiryId
          ? {
              ...enq,
              status,
              history: [
                {
                  id: `hist-${Date.now()}`,
                  action: `Status updated to "${status}"`,
                  actor,
                  timestamp: now,
                },
                ...enq.history,
              ],
            }
          : enq
      ),
    }));
  };

  const assignEnquiryStaff = (enquiryId: string, staffId: string | null, actor: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const staffMember = staffId ? prev.staff.find((s) => s.id === staffId) : undefined;
      const staffName = staffMember ? staffMember.name : 'Unassigned';
      return {
        ...prev,
        enquiries: prev.enquiries.map((enq) =>
          enq.id === enquiryId
            ? {
                ...enq,
                assignedStaffId: staffId,
                assignedStaffName: staffName,
                history: [
                  {
                    id: `hist-${Date.now()}`,
                    action: staffId ? `Assigned to ${staffName}` : 'Unassigned staff member',
                    actor,
                    timestamp: now,
                  },
                  ...enq.history,
                ],
              }
            : enq
        ),
      };
    });
  };

  const addEnquiryNote = (enquiryId: string, text: string, actor: string) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((enq) =>
        enq.id === enquiryId
          ? {
              ...enq,
              notes: [
                {
                  id: `note-${Date.now()}`,
                  text,
                  author: actor,
                  createdAt: now,
                },
                ...enq.notes,
              ],
              history: [
                {
                  id: `hist-${Date.now()}`,
                  action: 'Added internal counselor note',
                  actor,
                  timestamp: now,
                },
                ...enq.history,
              ],
            }
          : enq
      ),
    }));
  };

  const scheduleEnquiryFollowUp = (
    enquiryId: string,
    scheduledDate: string,
    note: string,
    actor: string
  ) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((enq) =>
        enq.id === enquiryId
          ? {
              ...enq,
              nextFollowUpDate: scheduledDate,
              followUps: [
                {
                  id: `fu-${Date.now()}`,
                  scheduledDate,
                  note,
                  completed: false,
                  createdBy: actor,
                  createdAt: now,
                },
                ...enq.followUps,
              ],
              history: [
                {
                  id: `hist-${Date.now()}`,
                  action: `Scheduled follow-up for ${scheduledDate}`,
                  actor,
                  timestamp: now,
                },
                ...enq.history,
              ],
            }
          : enq
      ),
    }));
  };

  const completeEnquiryFollowUp = (
    enquiryId: string,
    followUpId: string,
    outcome: string,
    actor: string
  ) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((enq) => {
        if (enq.id !== enquiryId) return enq;
        const updatedFollowUps = enq.followUps.map((f) =>
          f.id === followUpId ? { ...f, completed: true, outcome } : f
        );
        const remainingPending = updatedFollowUps
          .filter((f) => !f.completed)
          .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
        return {
          ...enq,
          followUps: updatedFollowUps,
          nextFollowUpDate: remainingPending[0]?.scheduledDate ?? null,
          history: [
            {
              id: `hist-${Date.now()}`,
              action: `Completed follow-up: ${outcome}`,
              actor,
              timestamp: now,
            },
            ...enq.history,
          ],
        };
      }),
    }));
  };

  const deleteEnquiry = (enquiryId: string) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== enquiryId),
    }));
  };

  // Courses CRUD
  const addCourse = (course: Omit<Course, 'id'>) => {
    setState((prev) => ({
      ...prev,
      courses: [{ ...course, id: `course-${Date.now()}` }, ...prev.courses],
    }));
  };

  const updateCourse = (course: Course) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === course.id ? course : c)),
    }));
  };

  const deleteCourse = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
    }));
  };

  const toggleCoursePublish = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...c, published: !c.published } : c
      ),
    }));
  };

  // Faculty CRUD
  const addFaculty = (member: Omit<FacultyMember, 'id'>) => {
    setState((prev) => ({
      ...prev,
      faculty: [{ ...member, id: `fac-${Date.now()}` }, ...prev.faculty],
    }));
  };

  const updateFaculty = (member: FacultyMember) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.map((f) => (f.id === member.id ? member : f)),
    }));
  };

  const deleteFaculty = (facultyId: string) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.filter((f) => f.id !== facultyId),
    }));
  };

  // Batches CRUD
  const addBatch = (batch: Omit<Batch, 'id'>) => {
    setState((prev) => ({
      ...prev,
      batches: [{ ...batch, id: `batch-${Date.now()}` }, ...prev.batches],
    }));
  };

  const updateBatch = (batch: Batch) => {
    setState((prev) => ({
      ...prev,
      batches: prev.batches.map((b) => (b.id === batch.id ? batch : b)),
    }));
  };

  const deleteBatch = (batchId: string) => {
    setState((prev) => ({
      ...prev,
      batches: prev.batches.filter((b) => b.id !== batchId),
    }));
  };

  // Achievements CRUD
  const addAchievement = (item: Omit<Achievement, 'id' | 'isDemo'>) => {
    setState((prev) => ({
      ...prev,
      achievements: [{ ...item, id: `ach-${Date.now()}`, isDemo: true }, ...prev.achievements],
    }));
  };

  const updateAchievement = (item: Achievement) => {
    setState((prev) => ({
      ...prev,
      achievements: prev.achievements.map((a) => (a.id === item.id ? item : a)),
    }));
  };

  const deleteAchievement = (id: string) => {
    setState((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  // Gallery CRUD
  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      gallery: [{ ...item, id: `gal-${Date.now()}` }, ...prev.gallery],
    }));
  };

  const updateGalleryItem = (item: GalleryItem) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === item.id ? item : g)),
    }));
  };

  const deleteGalleryItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  const toggleGalleryPublish = (id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === id ? { ...g, published: !g.published } : g)),
    }));
  };

  // Testimonials CRUD
  const addTestimonial = (item: Omit<Testimonial, 'id' | 'isDemo'>) => {
    setState((prev) => ({
      ...prev,
      testimonials: [{ ...item, id: `test-${Date.now()}`, isDemo: true }, ...prev.testimonials],
    }));
  };

  const updateTestimonial = (item: Testimonial) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) => (t.id === item.id ? item : t)),
    }));
  };

  const deleteTestimonial = (id: string) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  };

  // Staff CRUD
  const addStaff = (member: Omit<StaffMember, 'id'>) => {
    setState((prev) => ({
      ...prev,
      staff: [{ ...member, id: `staff-${Date.now()}` }, ...prev.staff],
    }));
  };

  const updateStaff = (member: StaffMember) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.map((s) => (s.id === member.id ? member : s)),
      enquiries: prev.enquiries.map((e) =>
        e.assignedStaffId === member.id ? { ...e, assignedStaffName: member.name } : e
      ),
    }));
  };

  const toggleStaffActive = (staffId: string) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.map((s) => (s.id === staffId ? { ...s, active: !s.active } : s)),
    }));
  };

  const deleteStaff = (staffId: string) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.filter((s) => s.id !== staffId),
      enquiries: prev.enquiries.map((e) =>
        e.assignedStaffId === staffId
          ? { ...e, assignedStaffId: null, assignedStaffName: 'Unassigned' }
          : e
      ),
    }));
  };

  const updateSettings = (settings: WebsiteSettings) => {
    setState((prev) => ({ ...prev, settings }));
  };

  const resetDemoData = () => {
    setState(INITIAL_ACADEMY_STATE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ACADEMY_STATE));
  };

  return (
    <AcademyContext.Provider
      value={{
        state,
        currentUser,
        login,
        logout,
        updateCurrentUserProfile,
        changeCurrentUserPassword,
        submitPublicEnquiry,
        updateEnquiryStatus,
        assignEnquiryStaff,
        addEnquiryNote,
        scheduleEnquiryFollowUp,
        completeEnquiryFollowUp,
        deleteEnquiry,
        addCourse,
        updateCourse,
        deleteCourse,
        toggleCoursePublish,
        addFaculty,
        updateFaculty,
        deleteFaculty,
        addBatch,
        updateBatch,
        deleteBatch,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        toggleGalleryPublish,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addStaff,
        updateStaff,
        toggleStaffActive,
        deleteStaff,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used within AcademyProvider');
  }
  return ctx;
}
