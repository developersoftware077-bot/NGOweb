import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import { DEMO_CONTACT } from '../data/ngoData';
import { PageHero } from '../components/PageHero';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const DEMO_SOCIALS = [
  { id: 'facebook', label: 'Facebook (Demo)' },
  { id: 'x', label: 'X / Twitter (Demo)' },
  { id: 'linkedin', label: 'LinkedIn (Demo)' },
  { id: 'instagram', label: 'Instagram (Demo)' },
];

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [socialFeedback, setSocialFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: ContactErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedNotice(null);
      return;
    }

    setSubmittedNotice(
      'Thank you for testing our contact form. This is a demonstration interface and no message has been sent or stored.'
    );
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div>
      <PageHero
        kicker="Contact Us · Demo Information Only"
        title="Get in Touch With Hope for Tomorrow NGO"
        subtitle="All contact numbers, email addresses, office locations, and social channels on this page are non-operational placeholders for demonstration purposes."
      />

      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Demo Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-1">
                  Illustrative Placeholders
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B2A4A]">
                  Demo Contact Details
                </h2>
              </div>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FC] text-[#155CA6] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2A4A]">Demo Email</p>
                    <p className="text-slate-600">{DEMO_CONTACT.email}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FC] text-[#155CA6] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2A4A]">Demo Phone</p>
                    <p className="text-slate-600">{DEMO_CONTACT.phone}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FC] text-[#155CA6] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2A4A]">
                      Illustrative Office Address
                    </p>
                    <p className="text-slate-600">{DEMO_CONTACT.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FC] text-[#155CA6] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B2A4A]">Demo Hours</p>
                    <p className="text-slate-600">{DEMO_CONTACT.hours}</p>
                  </div>
                </li>
              </ul>

              {/* Non-operational demo social links */}
              <div className="pt-5 border-t border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Social Channels (Non-Operational Demo Placeholders)</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {DEMO_SOCIALS.map((social) => (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() =>
                        setSocialFeedback(
                          `${social.label} is a non-operational placeholder link in this concept demo.`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#155CA6] text-xs font-medium text-[#0B2A4A] transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#155CA6]" aria-hidden="true" />
                      <span>{social.label}</span>
                    </button>
                  ))}
                </div>
                {socialFeedback && (
                  <p role="status" className="text-xs text-[#155CA6] font-medium">
                    {socialFeedback}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-[#0B2A4A] text-slate-200 p-5 text-xs leading-relaxed">
              <Info className="w-5 h-5 text-[#F6C927] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                This website is an unofficial concept portfolio demonstration created by{' '}
                <strong className="text-white">SUFIAN TECHNOLOGY</strong>. No real-world
                correspondence is monitored at these placeholder addresses.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10">
            <div className="mb-6 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
                Frontend Validation Demo
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B2A4A]">
                Send a Demonstration Inquiry
              </h2>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter sample name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0B2A4A] focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="example@demo.org"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0B2A4A] focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Partnership, volunteering, or general demo inquiry"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0B2A4A] focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
                />
                {errors.subject && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Write a sample message (not transmitted or stored)..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0B2A4A] focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p>{submittedNotice}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#155CA6] hover:bg-[#0B2A4A] text-white font-display font-bold text-sm transition-colors min-h-[48px]"
              >
                Send Demo Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
