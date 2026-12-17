import React, { useState } from 'react';
import { CheckCircle2, Handshake, Heart, Sparkles, Users } from 'lucide-react';
import { DonationPanel } from '../components/DonationPanel';
import { PageHero } from '../components/PageHero';

interface VolunteerErrors {
  fullName?: string;
  email?: string;
  interest?: string;
  message?: string;
}

export const GetInvolvedPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Quality Education');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<VolunteerErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: VolunteerErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!interest) {
      nextErrors.interest = 'Please select an area of interest.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedNotice(null);
      return;
    }

    setSubmittedNotice(
      'Thank you for your interest. This is a demonstration form and your information has not been sent or stored.'
    );
    setFullName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div>
      <PageHero
        kicker="Get Involved · Interactive Concept Demo"
        title="Ways to Support, Partner & Volunteer"
        subtitle="Explore volunteer opportunities, organizational partnerships, and our visual donation demo. No personal data is collected or transmitted."
      />

      {/* Four Engagement Pathways */}
      <section className="bg-white py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-3">
            <Users className="w-7 h-7 text-[#155CA6]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#0B2A4A]">
              Volunteer With Us
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Contribute mentoring, educational coordination, or community garden support
              in our illustrative program model.
            </p>
          </div>

          <div
            id="partner-section"
            className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-3 scroll-mt-24"
          >
            <Handshake className="w-7 h-7 text-[#155CA6]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#0B2A4A]">
              Become a Partner
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Schools, foundations, and civic groups can collaborate on shared community
              infrastructure and skill workshops.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-3">
            <Sparkles className="w-7 h-7 text-[#155CA6]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#0B2A4A]">
              Support Our Mission
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Amplify awareness for inclusive learning, preventive rural care, and
              grassroots reforestation efforts.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-3">
            <Heart className="w-7 h-7 text-[#155CA6]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#0B2A4A]">
              Donate (Demo)
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Preview our interactive giving selector below. All amounts are visual
              demonstration placeholders only.
            </p>
          </div>
        </div>
      </section>

      {/* Volunteer Interest Form & Donation Demo */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Volunteer Form */}
          <div
            id="volunteer-form"
            className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 scroll-mt-24"
          >
            <div className="mb-6 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
                Demonstration Form · No Data Stored
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B2A4A]">
                Volunteer Interest Form
              </h2>
              <p className="text-sm text-slate-600">
                Complete the fields below to test frontend validation and demo feedback.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="vol-name"
                  className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="vol-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="Enter sample name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0B2A4A] focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
                />
                {errors.fullName && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vol-email"
                  className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="vol-email"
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

              <div>
                <label
                  htmlFor="vol-interest"
                  className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                >
                  Area of Interest
                </label>
                <select
                  id="vol-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0B2A4A] bg-white focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
                >
                  <option value="Quality Education">Quality Education</option>
                  <option value="Community Development">Community Development</option>
                  <option value="Better Healthcare">Better Healthcare</option>
                  <option value="Environmental Conservation">
                    Environmental Conservation
                  </option>
                  <option value="Youth Empowerment">Youth Empowerment</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="vol-message"
                  className="block text-sm font-medium text-[#0B2A4A] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="vol-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share how you would like to participate (demo only)..."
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
                className="w-full px-6 py-3.5 rounded-xl bg-[#0B2A4A] hover:bg-[#155CA6] text-white font-display font-bold text-sm transition-colors min-h-[48px]"
              >
                Submit Volunteer Interest (Demo)
              </button>
            </form>
          </div>

          {/* Interactive Donation Demo */}
          <div id="donate-section" className="lg:col-span-6 scroll-mt-24">
            <DonationPanel />
          </div>
        </div>
      </section>
    </div>
  );
};
