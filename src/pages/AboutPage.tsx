import React from 'react';
import { ArrowRight, Compass, Eye, HeartHandshake, ShieldCheck } from 'lucide-react';
import { IMAGES, LEADERSHIP_PLACEHOLDERS } from '../data/ngoData';
import type { PageRoute } from '../types/ngo';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Transparency & Accountability',
    description:
      'Every program model prioritizes clear reporting, ethical resource stewardship, and open community communication.',
  },
  {
    icon: HeartHandshake,
    title: 'Community Ownership',
    description:
      'Initiatives are designed alongside neighborhood leaders, educators, and families so solutions endure locally.',
  },
  {
    icon: Compass,
    title: 'Practical Sustainability',
    description:
      'Investments focus on durable skills, local maintenance capacity, and long-term environmental care.',
  },
  {
    icon: Eye,
    title: 'Inclusive Dignity',
    description:
      'Programs welcome every child, youth, and family with respect, equity, and cultural sensitivity.',
  },
];

const APPROACH_STEPS = [
  {
    step: '01. Listening & Co-Design',
    detail:
      'Collaborate with local schools, clinics, and neighborhood committees to identify community-defined priorities.',
  },
  {
    step: '02. Local Resource Mobilization',
    detail:
      'Pair local craftsmanship, trained mentors, and educational materials with targeted program support.',
  },
  {
    step: '03. Shared Implementation',
    detail:
      'Deliver classrooms, wellness outreach, and youth workshops with active volunteer and family participation.',
  },
  {
    step: '04. Ongoing Stewardship',
    detail:
      'Review illustrative outcomes collaboratively and transition daily maintenance to empowered community stewards.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHero
        kicker="About Us · Unofficial Concept Demo"
        title="Creating Opportunities. Building Lasting Community Trust."
        subtitle="Hope for Tomorrow NGO is an illustrative non-profit identity designed to demonstrate clear storytelling, institutional credibility, and people-centered design."
      />

      {/* Organization Overview */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
                Organization Overview (Demo Concept)
              </p>
              <h2 className="font-display text-3xl font-bold text-[#0B2A4A]">
                A Modern Framework for Community Impact
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Hope for Tomorrow NGO presents a fictional international non-governmental
                organization devoted to strengthening primary education, preventive
                healthcare, environmental stewardship, and youth skills.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Created as a portfolio showcase by SUFIAN TECHNOLOGY, this concept
                demonstrates how contemporary NGOs can communicate complex fieldwork with
                warmth, clarity, and editorial restraint.
              </p>
              <div className="rounded-xl bg-[#F0F6FC] border border-[#155CA6]/15 p-4 text-xs text-[#0B2A4A] leading-relaxed">
                <strong>Concept Notice:</strong> Hope for Tomorrow NGO is not a real
                registered charity. All profiles, locations, and figures on this page are
                illustrative demonstration content.
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[300px]">
              <div className="h-full rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={IMAGES.education}
                  alt="Educator mentoring students inside a bright sunlit classroom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F4F7FA] border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
              Our Mission
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0B2A4A]">
              Partnering With Communities for Everyday Opportunity
            </h2>
            <p className="text-slate-600 leading-relaxed">
              To work alongside underserved neighborhoods in strengthening inclusive
              education, basic wellness services, sustainable land practices, and youth
              livelihood training—guided by local priorities and mutual respect.
            </p>
          </div>

          <div className="bg-[#0B2A4A] text-white rounded-2xl p-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F6C927]">
              Our Vision
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              Together for a Better, Self-Reliant Tomorrow
            </h2>
            <p className="text-slate-200 leading-relaxed">
              A world where every child learns in a safe, encouraging classroom, families
              enjoy accessible preventive healthcare, and young adults lead thriving,
              environmentally resilient communities.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-2">
              Guiding Principles
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B2A4A]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-6 rounded-2xl bg-[#F4F7FA] border border-slate-200 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#155CA6] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0B2A4A]">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#F4F7FA] border-y border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-2">
              How We Work (Illustrative Model)
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B2A4A]">
              Our Community-Led Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-2"
              >
                <h3 className="font-display font-bold text-lg text-[#0B2A4A]">
                  {item.step}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section (Illustrative Placeholder Profiles) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
              Governance Showcase · Illustrative Placeholder Profiles
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B2A4A]">
              Leadership Structure (Demo Placeholders)
            </h2>
            <p className="text-sm text-slate-600">
              To maintain transparency in this concept design, these cards represent
              fictional placeholder leadership roles rather than real individuals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_PLACEHOLDERS.map((leader) => (
              <div
                key={leader.id}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 flex flex-col space-y-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0B2A4A] text-[#F6C927] font-display font-bold text-lg flex items-center justify-center">
                  {leader.initials}
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#155CA6]">
                    {leader.department}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                    {leader.placeholderName}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">{leader.role}</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0B2A4A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Explore How Our Programs Translate Vision Into Action
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Review all five illustrative initiative areas or test our volunteer and
              donation demo tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F6C927] hover:bg-[#E5B411] text-[#0B2A4A] font-display font-bold text-sm transition-colors"
            >
              <span>Our Programs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('get-involved')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/40 hover:bg-white hover:text-[#0B2A4A] text-white font-display font-semibold text-sm transition-colors"
            >
              <span>Get Involved</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
