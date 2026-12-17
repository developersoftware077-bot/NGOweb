import React, { useState } from 'react';
import { Heart, Mail, Menu, Phone, X } from 'lucide-react';
import { DEMO_CONTACT, NAV_ITEMS } from '../data/ngoData';
import type { PageRoute } from '../types/ngo';
import { NgoLogoMark } from './BrandMark';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
  onDonateClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onDonateClick,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Static non-sticky concept demo notice & illustrative contact bar */}
      <div className="bg-[#0B2A4A] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="font-medium tracking-wide text-[#F6C927]">
            UNOFFICIAL DEMO WEBSITE — CONCEPT DESIGN
          </p>
          <div className="hidden md:flex items-center gap-5 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#F6C927]" aria-hidden="true" />
              <span>{DEMO_CONTACT.email}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#F6C927]" aria-hidden="true" />
              <span>{DEMO_CONTACT.phone}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Sticky main navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
          {/* Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155CA6] rounded-md"
          >
            <NgoLogoMark className="w-9 h-9 shrink-0" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0B2A4A]">
              Hope for Tomorrow NGO
            </span>
          </button>

          {/* Desktop navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#155CA6] ${
                    isActive
                      ? 'text-[#155CA6] font-semibold'
                      : 'text-slate-600 hover:text-[#0B2A4A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#155CA6] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Primary CTA & Mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDonateClick();
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#155CA6] hover:bg-[#0B2A4A] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155CA6]"
            >
              <Heart className="w-4 h-4 fill-current text-[#F6C927]" aria-hidden="true" />
              <span>Donate Now</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B2A4A] hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#155CA6]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-[#F0F6FC] text-[#155CA6] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 mt-3 border-t border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDonateClick();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#155CA6] hover:bg-[#0B2A4A] text-white text-base font-semibold transition-colors min-h-[44px]"
              >
                <Heart className="w-4 h-4 fill-current text-[#F6C927]" aria-hidden="true" />
                <span>Donate Now (Demo)</span>
              </button>
              <p className="text-xs text-slate-500 px-1">
                Demo Contact: {DEMO_CONTACT.email} · {DEMO_CONTACT.phone}
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
