import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { DEMO_CONTACT, NAV_ITEMS, PROGRAMS } from '../data/ngoData';
import type { PageRoute } from '../types/ngo';
import { NgoLogoMark, SufianTechMark } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#071D34] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand summary */}
            <div className="lg:col-span-4 space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#F6C927] rounded-md"
              >
                <div className="bg-white rounded-lg p-1.5">
                  <NgoLogoMark className="w-8 h-8" />
                </div>
                <div>
                  <span className="block font-display font-bold text-lg text-white">
                    Hope for Tomorrow NGO
                  </span>
                  <span className="block text-xs text-[#F6C927]">
                    Together for a Better Tomorrow
                  </span>
                </div>
              </button>
              <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
                Empowering Communities. Transforming Lives. Hope for Tomorrow NGO is an
                illustrative demonstration organization created to showcase modern,
                accessible NGO web design.
              </p>
              <p className="text-xs font-medium text-amber-200/90 border border-amber-400/30 bg-amber-500/10 rounded-md px-3 py-2 inline-block">
                UNOFFICIAL DEMO WEBSITE — CONCEPT DESIGN
              </p>
            </div>

            {/* Navigation links */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-semibold text-sm text-white mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-slate-300 hover:text-[#F6C927] transition-colors text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Programs links */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-semibold text-sm text-white mb-4">
                Illustrative Programs
              </h3>
              <ul className="space-y-2.5 text-sm">
                {PROGRAMS.map((program) => (
                  <li key={program.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate('programs', program.id)}
                      className="text-slate-300 hover:text-[#F6C927] transition-colors text-left"
                    >
                      {program.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Demo contact details */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-semibold text-sm text-white mb-4">
                Demo Contact Details
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F6C927] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{DEMO_CONTACT.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F6C927] shrink-0" aria-hidden="true" />
                  <span>{DEMO_CONTACT.email}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#F6C927] shrink-0" aria-hidden="true" />
                  <span>{DEMO_CONTACT.phone}</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                All forms, donation figures, and contact details on this site are
                non-transactional demonstration placeholders.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom attribution strip */}
        <div className="bg-[#051526] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
            <p className="text-center sm:text-left">
              Stronger Communities. A Brighter Future. · Fictional Demo Concept — Not a
              Registered Charity
            </p>
            <div className="inline-flex items-center gap-2 text-slate-200 font-medium shrink-0">
              <SufianTechMark className="w-5 h-5 text-white" />
              <span>Website Concept by SUFIAN TECHNOLOGY</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0B2A4A] hover:bg-[#155CA6] text-white border border-white/20 shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#F6C927]"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
};
