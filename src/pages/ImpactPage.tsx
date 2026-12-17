import React, { useState } from 'react';
import { BookOpen, HeartPulse, Info, Leaf, MapPin, Users } from 'lucide-react';
import {
  IMPACT_ALLOCATION_DEMO,
  IMPACT_STATS,
  IMPACT_YEARLY_DEMO,
} from '../data/ngoData';
import type { PageRoute } from '../types/ngo';
import { PageHero } from '../components/PageHero';

interface ImpactPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const iconMap = {
  Users,
  MapPin,
  BookOpen,
  HeartPulse,
};

const HIGHLIGHTS = [
  {
    category: 'Community Development Highlights (Demo)',
    icon: Users,
    title: 'Shared Neighborhood Hubs & Water Resilience',
    points: [
      '35 illustrative community centers collaborating on local maintenance.',
      'Cooperative food garden plots supporting family nutrition workshops.',
      'Participatory town-hall planning sessions led by neighborhood councils.',
    ],
  },
  {
    category: 'Education & Healthcare Initiatives (Demo)',
    icon: BookOpen,
    title: 'Welcoming Classrooms & Preventive Care',
    points: [
      '18 sample primary school reading corners and teacher peer-mentoring circles.',
      '9 illustrative neighborhood clinics offering child wellness screenings.',
      'Bilingual textbook kits and preventive hygiene education sessions.',
    ],
  },
  {
    category: 'Environmental Activities (Demo)',
    icon: Leaf,
    title: 'Reforestation & Youth Climate Stewardship',
    points: [
      '14,000+ sample native tree saplings nurtured across school green belts.',
      'School eco-clubs practicing rainwater conservation and composting.',
      'Watershed protection demonstrations alongside local smallholder farmers.',
    ],
  },
];

export const ImpactPage: React.FC<ImpactPageProps> = ({ onNavigate }) => {
  const [selectedYear, setSelectedYear] = useState<string>('2026');
  const maxReached = 14000;

  return (
    <div>
      <PageHero
        kicker="Our Impact · Sample Demonstration Data"
        title="Visualizing Transparent Community Progress"
        subtitle="All metrics, charts, and regional highlights on this page are fictional sample demonstration data illustrating how impact reporting can be presented."
      />

      {/* Explicit Sample Data Notice */}
      <div className="bg-[#F0F6FC] border-b border-[#155CA6]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-sm text-[#0B2A4A]">
          <Info className="w-5 h-5 text-[#155CA6] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Sample Demonstration Data Notice:</strong> The figures, charts, and
            highlights below are illustrative concept data created by SUFIAN TECHNOLOGY.
            They do not represent verified real-world NGO audits or field outcomes.
          </p>
        </div>
      </div>

      {/* Headline Sample Stats */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_STATS.map((stat) => {
              const Icon = iconMap[stat.iconName];
              return (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#155CA6]">
                      Sample Metric
                    </span>
                    <Icon className="w-5 h-5 text-[#155CA6]" aria-hidden="true" />
                  </div>
                  <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2A4A] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="font-display font-bold text-base text-[#0B2A4A]">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-500">{stat.context}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Frontend Charts */}
      <section className="bg-[#F4F7FA] border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Bar Chart: Sample Multi-Year Reach */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
                  Sample Demonstration Chart
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B2A4A] mt-1">
                  Illustrative People Reached by Year
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                Click a bar to inspect
              </span>
            </div>

            {/* Clean CSS + SVG Bar Chart */}
            <div className="grid grid-cols-5 gap-3 sm:gap-5 items-end h-60 pt-6 pb-2 border-b border-slate-200">
              {IMPACT_YEARLY_DEMO.map((row) => {
                const heightPct = Math.round((row.reached / maxReached) * 100);
                const isSelected = selectedYear === row.year;
                return (
                  <button
                    key={row.year}
                    type="button"
                    onClick={() => setSelectedYear(row.year)}
                    className="group flex flex-col items-center justify-end h-full focus-visible:outline-2 focus-visible:outline-[#155CA6] rounded-md"
                  >
                    <span
                      className={`text-xs font-mono font-semibold tabular-nums mb-2 transition-colors ${
                        isSelected ? 'text-[#0B2A4A]' : 'text-slate-500'
                      }`}
                    >
                      {row.label}
                    </span>
                    <div className="w-full max-w-[56px] flex-1 flex items-end">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t-lg transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#155CA6]'
                            : 'bg-slate-200 group-hover:bg-[#1E73BE]/60'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-5 gap-3 sm:gap-5 pt-3 text-center">
              {IMPACT_YEARLY_DEMO.map((row) => (
                <span
                  key={row.year}
                  className={`text-xs font-mono font-semibold tabular-nums ${
                    selectedYear === row.year ? 'text-[#155CA6]' : 'text-slate-600'
                  }`}
                >
                  {row.year}
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
              Selected Sample Year (<strong className="font-mono">{selectedYear}</strong>):{' '}
              <strong className="tabular-nums">
                {IMPACT_YEARLY_DEMO.find((y) => y.year === selectedYear)?.label}
              </strong>{' '}
              illustrative community participants across partner programs (sample demo data).
            </p>
          </div>

          {/* Sector Allocation Progress Indicators */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
                Sample Resource Distribution
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B2A4A] mt-1">
                Program Focus Breakdown (Demo)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Illustrative allocation across five community pillars.
              </p>
            </div>

            <div className="space-y-4">
              {IMPACT_ALLOCATION_DEMO.map((item) => (
                <div key={item.sector} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#0B2A4A]">{item.sector}</span>
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {item.percent}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="text-sm font-bold text-[#155CA6] hover:text-[#0B2A4A] transition-colors"
              >
                Inspect Program Details →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Thematic Highlights */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-2">
              Sector Highlights · Sample Data
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B2A4A]">
              How Communities Benefit Across Focus Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.title}
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-7 space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#155CA6] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold text-[#155CA6]">
                    {block.category}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B2A4A]">
                    {block.title}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#155CA6] font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
