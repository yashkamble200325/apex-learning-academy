import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, CheckCircle2, Send } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { AdmissionEnquiryForm } from '../../components/forms/AdmissionEnquiryForm';
import { useToast } from '../../components/ui/ToastProvider';
import { RevealSection } from '../../components/ui/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const { state } = useAcademy();
  const { settings } = state;
  const { showToast } = useToast();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactBody, setContactBody] = useState('');
  const [contactErrors, setContactErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    body?: string;
  }>({});
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof contactErrors = {};
    if (!contactName.trim()) errs.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!contactSubject.trim()) errs.subject = 'Enter a message subject.';
    if (!contactBody.trim() || contactBody.trim().length < 10) {
      errs.body = 'Please enter at least 10 characters.';
    }
    setContactErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setContactSent(true);
    showToast('Demo contact message recorded.', 'success');
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactBody('');
  };

  return (
    <PublicLayout>
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-2">
            Counseling & Campus Desk
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172033]">
            Contact {settings.instituteName}
          </h1>
          <p className="text-base text-[#64748B] mt-3 max-w-2xl leading-relaxed">
            Reach our Navi Mumbai counseling desk using the demonstration contact details below, or
            submit an admission enquiry directly.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Contact Info + General Contact Form */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] mb-1.5">
                  Campus Information
                </p>
                <h2 className="text-xl font-bold text-[#172033]">
                  Campus Address & Demo Contact Info
                </h2>
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3">
                  Demo Contact Information: Phone and email shown are fictional demonstration
                  placeholders.
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172033]">Navi Mumbai Center</p>
                      <p className="text-[#64748B] mt-0.5">{settings.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172033]">Counseling Helpline (Demo)</p>
                      <p className="text-[#64748B] mt-0.5 tabular-nums">{settings.phone}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172033]">Admissions Email (Demo)</p>
                      <p className="text-[#64748B] mt-0.5">{settings.email}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#172033]">Visiting Hours</p>
                      <p className="text-[#64748B] mt-0.5">{settings.officeHours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 text-xs text-[#64748B]">
                Easily reachable from Vashi Railway Station (5 min walk) and Palm Beach Road.
              </div>
            </div>

            <div className="lg:col-span-7">
              {contactSent ? (
                <div className="h-full bg-white border border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-3" />
                  <h3 className="text-xl font-semibold text-[#172033]">Message Received (Demo)</h3>
                  <p className="text-sm text-[#64748B] mt-2 max-w-md">
                    Your general contact message has been acknowledged in this frontend demo. For
                    admissions tracking inside the dashboard, use the Admission Enquiry Form below.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSent(false)}
                    className="mt-5 px-4 py-2 text-sm font-medium text-[#173B73] bg-slate-100 rounded-lg hover:bg-slate-200"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 h-full flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-xl font-semibold text-[#172033]">General Contact Form</h2>
                    <p className="text-sm text-[#64748B] mt-1">
                      Have a general question about campus timings, faculty meetings, or careers?
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#172033] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                        />
                        {contactErrors.name && (
                          <p className="text-xs text-red-600 mt-1">{contactErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#172033] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                        />
                        {contactErrors.email && (
                          <p className="text-xs text-red-600 mt-1">{contactErrors.email}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-medium text-[#172033] mb-1.5"
                        >
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
                        />
                        {contactErrors.subject && (
                          <p className="text-xs text-red-600 mt-1">{contactErrors.subject}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="contact-body"
                          className="block text-xs font-medium text-[#172033] mb-1.5"
                        >
                          Message *
                        </label>
                        <textarea
                          id="contact-body"
                          rows={4}
                          value={contactBody}
                          onChange={(e) => setContactBody(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y"
                        />
                        {contactErrors.body && (
                          <p className="text-xs text-red-600 mt-1">{contactErrors.body}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </RevealSection>

          {/* Dedicated Admission Enquiry Form */}
          <div>
            <AdmissionEnquiryForm />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
