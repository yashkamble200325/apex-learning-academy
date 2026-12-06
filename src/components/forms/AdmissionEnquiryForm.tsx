import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { useToast } from '../ui/ToastProvider';

interface AdmissionEnquiryFormProps {
  defaultCourseId?: string;
  compact?: boolean;
}

interface FormErrors {
  studentName?: string;
  parentName?: string;
  mobile?: string;
  email?: string;
  courseId?: string;
  qualification?: string;
}

export const AdmissionEnquiryForm: React.FC<AdmissionEnquiryFormProps> = ({
  defaultCourseId = '',
  compact = false,
}) => {
  const { state, submitPublicEnquiry } = useAcademy();
  const { showToast } = useToast();

  const publishedCourses = state.courses.filter((c) => c.published);

  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState(defaultCourseId || publishedCourses[0]?.id || '');
  const [qualification, setQualification] = useState('');
  const [preferredBatch, setPreferredBatch] = useState('Morning Batch (7:30 AM)');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    if (defaultCourseId) {
      setCourseId(defaultCourseId);
    }
  }, [defaultCourseId]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!studentName.trim() || studentName.trim().length < 2) {
      next.studentName = 'Please enter the student’s full name.';
    }
    if (!parentName.trim() || parentName.trim().length < 2) {
      next.parentName = 'Please enter parent or guardian name.';
    }
    const cleanPhone = mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!courseId) {
      next.courseId = 'Select a target course.';
    }
    if (!qualification.trim()) {
      next.qualification = 'Enter current class or qualification.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please correct the highlighted fields in the enquiry form.', 'error');
      return;
    }

    const selectedCourse = state.courses.find((c) => c.id === courseId);
    const created = submitPublicEnquiry({
      studentName: studentName.trim(),
      parentName: parentName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      courseId,
      courseName: selectedCourse?.title || 'General Science Enquiry',
      qualification: qualification.trim(),
      preferredBatch,
      message: message.trim() || 'Requested admission counseling call.',
    });

    setSubmittedRefId(created.id.toUpperCase());
    showToast('Admission enquiry recorded in the demo counseling desk.', 'success');
    setStudentName('');
    setParentName('');
    setMobile('');
    setEmail('');
    setQualification('');
    setMessage('');
    setErrors({});
  };

  if (submittedRefId) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-semibold text-[#172033]">Enquiry Submitted Successfully</h3>
        <p className="text-sm text-[#64748B] mt-2 max-w-md mx-auto leading-relaxed">
          Thank you for enquiring with {state.settings.instituteName}. Your reference number is{' '}
          <span className="font-mono font-medium text-[#173B73]">{submittedRefId}</span>. You can
          inspect and manage this enquiry live inside the Admin Dashboard.
        </p>
        <p className="text-xs text-[#64748B] mt-3">
          Note: This is a frontend demonstration form stored locally in your browser.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRefId(null)}
          className="mt-6 px-4 py-2 text-sm font-medium text-[#173B73] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-slate-200 rounded-xl ${compact ? 'p-5' : 'p-6 sm:p-8'}`}
    >
      <div className="mb-5">
        <h3 className="text-xl font-semibold text-[#172033]">Admission Enquiry Form</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Submit student details to schedule an academic counseling session (Demo submission).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-student" className="block text-xs font-medium text-[#172033] mb-1.5">
            Student Full Name *
          </label>
          <input
            id="enq-student"
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. Aarav Deshmukh"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
          />
          {errors.studentName && <p className="text-xs text-red-600 mt-1">{errors.studentName}</p>}
        </div>

        <div>
          <label htmlFor="enq-parent" className="block text-xs font-medium text-[#172033] mb-1.5">
            Parent / Guardian Name *
          </label>
          <input
            id="enq-parent"
            type="text"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="e.g. Rajesh Deshmukh"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
          />
          {errors.parentName && <p className="text-xs text-red-600 mt-1">{errors.parentName}</p>}
        </div>

        <div>
          <label htmlFor="enq-mobile" className="block text-xs font-medium text-[#172033] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="enq-mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none tabular-nums"
          />
          {errors.mobile && <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-medium text-[#172033] mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enq-course" className="block text-xs font-medium text-[#172033] mb-1.5">
            Target Course *
          </label>
          <select
            id="enq-course"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
          >
            <option value="">Select a course</option>
            {publishedCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          {errors.courseId && <p className="text-xs text-red-600 mt-1">{errors.courseId}</p>}
        </div>

        <div>
          <label htmlFor="enq-qual" className="block text-xs font-medium text-[#172033] mb-1.5">
            Current Class / Qualification *
          </label>
          <input
            id="enq-qual"
            type="text"
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            placeholder="e.g. Class 10 CBSE / Class 11 HSC"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
          />
          {errors.qualification && (
            <p className="text-xs text-red-600 mt-1">{errors.qualification}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-batch" className="block text-xs font-medium text-[#172033] mb-1.5">
            Preferred Batch Timing
          </label>
          <select
            id="enq-batch"
            value={preferredBatch}
            onChange={(e) => setPreferredBatch(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
          >
            <option value="Morning Batch (7:30 AM)">Morning Batch (7:30 AM)</option>
            <option value="Afternoon Batch (2:00 PM)">Afternoon Batch (2:00 PM)</option>
            <option value="Evening Batch (4:00 PM)">Evening Batch (4:00 PM)</option>
            <option value="Weekend Intensive">Weekend Intensive</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="block text-xs font-medium text-[#172033] mb-1.5">
            Questions or Academic Notes
          </label>
          <textarea
            id="enq-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share board preference, scholarship test interest, or preferred callback time..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#64748B]">
          Demo form: submissions appear immediately in the Admin Enquiries desk.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>Submit Enquiry</span>
        </button>
      </div>
    </form>
  );
};
