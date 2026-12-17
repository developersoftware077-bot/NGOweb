import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  HeartPulse,
  Leaf,
  Sparkles,
  Users,
} from 'lucide-react';
import { PROGRAMS } from '../data/ngoData';
import type { PageRoute } from '../types/ngo';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface ProgramsPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const iconMap = {
  BookOpen,
  Users,
  HeartPulse,
  Leaf,
  Sparkles,
};

export const ProgramsPage: React.FC<ProgramsPageProps> = ({ onNavigate }) => {
  const jumpToProgram = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <PageHero
        kicker="Our Programs · Illustrative Demo Material"
        title="Five Core Pillars Supporting Sustainable Communities"
        subtitle="Explore detailed demonstration blueprints for Education, Community Development, Healthcare, Environmental Conservation, and Youth Empowerment."
      />

      {/* Quick anchor navigation strip */}
      <div className="bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-2">
            Jump to program:
          </span>
          {PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => jumpToProgram(program.id)}
              className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#155CA6] text-xs font-semibold text-[#0B2A4A] transition-colors whitespace-nowrap"
            >
              {program.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed editorial program sections */}
      <div className="divide-y divide-slate-200 bg-white">
        {PROGRAMS.map((program, index) => {
          const Icon = iconMap[program.iconName];
          const isReversed = index % 2 === 1;

          return (
            <section
              key={program.id}
              id={program.id}
              className={`py-16 lg:py-20 scroll-mt-20 ${
                index % 2 === 1 ? 'bg-[#F4F7FA]/60' : 'bg-white'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Editorial top split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div
                    className={`lg:col-span-6 min-h-[280px] ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="h-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={program.image}
                        alt={program.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center space-y-4 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#F0F6FC] border border-[#155CA6]/20 text-[#155CA6] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#155CA6]">
                        0{index + 1}. Illustrative Demo Program · {program.sampleReach}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl font-bold text-[#0B2A4A]">
                      {program.title}
                    </h2>

                    <p className="text-slate-600 leading-relaxed text-base">
                      {program.description}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('get-involved', 'volunteer-form')}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#155CA6] hover:text-[#0B2A4A] transition-colors"
                      >
                        <span>Volunteer Interest for {program.shortTitle}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Objectives, Sample Activities, Expected Outcomes */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                    <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                      Objectives
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {program.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#155CA6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                    <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                      Sample Activities
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {program.activities.map((act) => (
                        <li key={act} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#155CA6] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                    <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                      Expected Outcomes
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {program.outcomes.map((out) => (
                        <li key={out} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
