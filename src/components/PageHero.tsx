import React from 'react';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export const PageHero: React.FC<PageHeroProps> = ({ kicker, title, subtitle }) => {
  return (
    <section className="bg-gradient-to-br from-[#071D34] via-[#0B2A4A] to-[#155CA6] text-white py-14 sm:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#F6C927]">
            {kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};
