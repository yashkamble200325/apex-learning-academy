export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Interested'
  | 'Follow-up Required'
  | 'Admission Confirmed'
  | 'Not Interested';

export type BatchStatus = 'Open' | 'Filling Fast' | 'Full' | 'Upcoming';

export type GalleryCategory = 'Campus' | 'Classrooms' | 'Labs' | 'Library' | 'Seminars';

export type UserRole = 'admin' | 'staff';

export interface CourseCurriculumItem {
  module: string;
  topics: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: 'Entrance Exams' | 'Board & Science' | 'Foundation';
  duration: string;
  eligibility: string;
  subjects: string[];
  highlights: string[];
  batchSize: string;
  scheduleSummary: string;
  shortDescription: string;
  overview: string;
  curriculum: CourseCurriculumItem[];
  image: string;
  published: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  experienceYears: number;
  specialization: string;
  bio: string;
  image: string;
  featured: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  active: boolean;
  joinedDate: string;
}

export interface EnquiryFollowUp {
  id: string;
  scheduledDate: string;
  note: string;
  completed: boolean;
  outcome?: string;
  createdBy: string;
  createdAt: string;
}

export interface EnquiryNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface EnquiryActivity {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
}

export interface Enquiry {
  id: string;
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  courseId: string;
  courseName: string;
  qualification: string;
  preferredBatch: string;
  message: string;
  assignedStaffId: string | null;
  assignedStaffName: string;
  status: EnquiryStatus;
  createdAt: string;
  nextFollowUpDate: string | null;
  followUps: EnquiryFollowUp[];
  notes: EnquiryNote[];
  history: EnquiryActivity[];
}

export interface Batch {
  id: string;
  name: string;
  courseId: string;
  courseName: string;
  startDate: string;
  timings: string;
  capacity: number;
  enrolledCount: number;
  status: BatchStatus;
  room: string;
}

export interface Achievement {
  id: string;
  studentName: string;
  exam: 'JEE' | 'NEET' | 'MHT-CET' | 'Class 12 Boards' | 'Foundation';
  rankOrScore: string;
  year: string;
  courseName: string;
  description: string;
  image: string;
  isDemo: true;
}

export interface Testimonial {
  id: string;
  studentName: string;
  roleLabel: string;
  course: string;
  quote: string;
  outcome: string;
  year: string;
  image: string;
  isDemo: true;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  published: boolean;
  date: string;
}

export interface WebsiteSettings {
  instituteName: string;
  tagline: string;
  logoMarkText: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaText: string;
  phone: string;
  email: string;
  address: string;
  officeHours: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
  footerNote: string;
  seoTitle: string;
  seoDescription: string;
}

export interface DemoUserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  staffId?: string;
  title: string;
  phone: string;
  bio: string;
}

export interface AcademyState {
  courses: Course[];
  faculty: FacultyMember[];
  staff: StaffMember[];
  enquiries: Enquiry[];
  batches: Batch[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  settings: WebsiteSettings;
  users: DemoUserAccount[];
}
