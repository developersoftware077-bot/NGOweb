import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Handshake,
  Heart,
  HeartPulse,
  Leaf,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  FEATURED_STORY,
  IMAGES,
  IMPACT_STATS,
  NEWS_ARTICLES,
  PROGRAMS,
} from '../data/ngoData';
import type { NewsArticle, PageRoute } from '../types/ngo';
import { DonationPanel } from '../components/DonationPanel';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
  onOpenArticle: (article: NewsArticle) => void;
}

const iconMap = {
  BookOpen,
  Users,
  HeartPulse,
  Leaf,
  Sparkles,
  MapPin,
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenArticle }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!emailValid) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please enter a valid email address format (e.g., name@example.org).');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterMessage('Thank you! This is a demonstration form. No subscription has been recorded.');
    setNewsletterEmail('');
  };

  const scrollToDonation = () => {
    const el = document.getElementById('home-donation-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B2A4A] overflow-hidden">
        {/* Background photography positioned so subject on right stays clear */}
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.hero}
            alt="Smiling primary school children in blue uniforms in a sunlit community schoolyard"
            loading="eager"
            className="w-full h-full object-cover object-[72%_22%]"
          />
          {/* Editorial blue gradient scrim matching reference aesthetic */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#082240]/95 via-[#0F3F73]/80 to-[#155CA6]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#082240]/70 via-transparent to-transparent lg:hidden"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#F6C927]">
              Hope for Tomorrow NGO · Concept Showcase
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.1] tracking-tight">
              Together for a{' '}
              <span className="text-[#F6C927]">Better Tomorrow</span>
            </h1>
            <p className="font-display text-lg sm:text-xl font-semibold text-blue-100">
              Empowering Communities. Transforming Lives.
            </p>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              We work alongside communities to create opportunities, improve lives and build
              a sustainable future for generations to come.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F6C927] hover:bg-[#E5B411] text-[#0B2A4A] font-display font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToDonation}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/80 hover:bg-white hover:text-[#0B2A4A] text-white font-display font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C927]"
              >
                <span>Support Our Mission</span>
              </button>
            </div>
          </div>
        </div>

        {/* Soft curved architectural arch matching visual reference */}
        <div className="relative h-10 sm:h-14 w-full overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="absolute bottom-0 w-full h-full fill-white"
          >
            <path d="M0,48 C420,90 1020,10 1440,56 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* 2. QUICK PROGRAM PILLARS STRIP (matches reference floating cards) */}
      <section aria-label="Core program areas" className="bg-white pt-4 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {PROGRAMS.map((program) => {
              const Icon = iconMap[program.iconName];
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => onNavigate('programs', program.id)}
                  className="group flex flex-col items-center text-center p-5 rounded-xl bg-white border border-slate-200 hover:border-[#155CA6] hover:bg-[#F0F6FC]/50 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#155CA6]"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F0F6FC] text-[#155CA6] group-hover:bg-[#155CA6] group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="font-display font-semibold text-sm text-[#0B2A4A]">
                    {program.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SAMPLE IMPACT STATISTICS SECTION */}
      <section className="bg-[#F4F7FA] border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6]">
                Sample Demo Data · Illustrative Figures Only
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2A4A] mt-1">
                Illustrative Community Reach
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('impact')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155CA6] hover:text-[#0B2A4A] transition-colors self-start sm:self-auto"
            >
              <span>View Impact Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_STATS.map((stat) => {
              const Icon = iconMap[stat.iconName];
              return (
                <div
                  key={stat.id}
                  className="bg-white rounded-xl border border-slate-200 p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F0F6FC] text-[#155CA6] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-3xl font-extrabold text-[#0B2A4A] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="font-semibold text-sm text-slate-800 mt-0.5">
                      {stat.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{stat.context}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Image column */}
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={IMAGES.community}
                  alt="Volunteers and community members working together at a neighborhood center"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-2">
                  About Hope for Tomorrow NGO (Demo Concept)
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2A4A] leading-tight">
                  Creating Opportunities. Changing Lives.
                </h2>
              </div>

              <p className="text-slate-600 leading-relaxed text-base">
                Hope for Tomorrow NGO models how a community-first international organization
                communicates its mission, transparency, and local partnerships. Every element
                demonstrates a people-centered approach built around dignity and shared
                stewardship.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="p-5 rounded-xl bg-[#F4F7FA] border border-slate-200">
                  <h3 className="font-display font-bold text-base text-[#0B2A4A] mb-1.5">
                    Who We Are
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A fictional demonstration NGO illustrating collaborative grassroots
                    partnerships across education, health, and sustainability.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F7FA] border border-slate-200">
                  <h3 className="font-display font-bold text-base text-[#0B2A4A] mb-1.5">
                    Our Mission
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    To partner with local leaders in strengthening schools, neighborhood
                    health access, and climate resilience.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F7FA] border border-slate-200">
                  <h3 className="font-display font-bold text-base text-[#0B2A4A] mb-1.5">
                    Our Vision
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Self-reliant communities where every child learns safely and every
                    family thrives with dignity.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#F4F7FA] border border-slate-200">
                  <h3 className="font-display font-bold text-base text-[#0B2A4A] mb-1.5">
                    Our Core Values
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Transparency, local leadership, inclusive dignity, and measurable
                    long-term stewardship.
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#155CA6] hover:text-[#0B2A4A] transition-colors"
                >
                  <span>Read Full About Us Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR PROGRAMS (5 distinct cards, 5 distinct photos) */}
      <section className="bg-[#F4F7FA] border-y border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-2">
                Our Core Programs · Illustrative Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2A4A]">
                Programs Built Around Community Needs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#155CA6] text-sm font-semibold text-[#0B2A4A] transition-colors self-start md:self-auto"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROGRAMS.map((program) => {
              const Icon = iconMap[program.iconName];
              return (
                <article
                  key={program.id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#155CA6]/60 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F0F6FC] text-[#155CA6] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0B2A4A]">
                        {program.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                      {program.summary}
                    </p>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500 tabular-nums">
                        {program.sampleReach}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('programs', program.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155CA6] hover:text-[#0B2A4A] transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* 6th Grid Slot: Program Overview Callout Card so 3-column grid is perfectly balanced */}
            <div className="rounded-2xl bg-[#0B2A4A] text-white p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F6C927]">
                  Illustrative Approach
                </p>
                <h3 className="font-display text-2xl font-bold leading-snug">
                  Co-Designed With Local Communities
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Every demonstration initiative emphasizes local ownership, clear
                  objectives, and sustainable outcomes rather than short-term relief.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => onNavigate('programs')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F6C927] hover:bg-[#E5B411] text-[#0B2A4A] font-display font-bold text-sm transition-colors"
                >
                  <span>View Full Program Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED STORY (Illustrative Demo Content) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 min-h-[280px]">
              <ResilientImage
                src={FEATURED_STORY.image}
                alt={FEATURED_STORY.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold text-[#155CA6]">
                  Featured Illustrative Demo Story
                </span>
                <span aria-hidden="true">·</span>
                <span>{FEATURED_STORY.date}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2A4A] leading-snug">
                {FEATURED_STORY.title}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {FEATURED_STORY.excerpt}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(FEATURED_STORY)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B2A4A] hover:bg-[#155CA6] text-white font-display font-semibold text-sm transition-colors"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS & EVENTS + MAKE A DIFFERENCE CARD (Reference Layout Match) */}
      <section className="bg-white pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2A4A]">
              Latest News &amp; Events
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155CA6] hover:text-[#0B2A4A] transition-colors whitespace-nowrap"
            >
              <span>View All News</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
            {/* 3 News Articles (9 columns) */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {NEWS_ARTICLES.slice(0, 3).map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#155CA6]/60 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#155CA6]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0B2A4A] leading-snug mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155CA6] hover:text-[#0B2A4A] transition-colors self-start"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Navy "Make a Difference" Callout Card (3 columns - matching reference right column) */}
            <div className="lg:col-span-3 rounded-2xl bg-[#0B2A4A] text-white p-7 flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <Heart className="w-7 h-7 text-[#F6C927]" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold text-white">
                  Make a Difference
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Your support helps communities expand classrooms, clean spaces, and
                  preventive care.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToDonation}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F6C927] hover:bg-[#E5B411] text-[#0B2A4A] font-display font-bold text-sm transition-colors"
              >
                <span>Donate Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-slate-300">
                Visual demo pledge — no real charge
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GET INVOLVED + INTERACTIVE DONATION DEMO */}
      <section
        id="home-donation-section"
        className="bg-[#F4F7FA] border-t border-slate-200 py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Get Involved paths */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-2">
                  Get Involved
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2A4A]">
                  Join Us in Building Stronger Communities
                </h2>
                <p className="text-slate-600 mt-3 leading-relaxed">
                  Explore the four ways visitors can engage with Hope for Tomorrow NGO in
                  this demonstration experience.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('get-involved', 'volunteer-form')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-[#155CA6] transition-colors space-y-2"
                >
                  <Users className="w-6 h-6 text-[#155CA6]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                    Volunteer
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Share time and skills with local community hubs.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('get-involved', 'partner-section')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-[#155CA6] transition-colors space-y-2"
                >
                  <Handshake className="w-6 h-6 text-[#155CA6]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                    Partner With Us
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Collaborate as a civic, school, or organizational ally.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('programs')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-[#155CA6] transition-colors space-y-2"
                >
                  <Sparkles className="w-6 h-6 text-[#155CA6]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                    Support Our Mission
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Advocate for education, wellness, and conservation.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('get-involved', 'donate-section')}
                  className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-[#155CA6] transition-colors space-y-2"
                >
                  <Heart className="w-6 h-6 text-[#155CA6]" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base text-[#0B2A4A]">
                    Make a Donation
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Preview our interactive sample giving module.
                  </p>
                </button>
              </div>
            </div>

            {/* Interactive Donation Demo */}
            <div className="lg:col-span-6">
              <DonationPanel />
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION DEMO SECTION */}
      <section className="bg-[#155CA6] text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-lg space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F6C927]">
                Newsletter Demo
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Stay Connected With Our Concept Updates
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                Test our frontend email validation below. Because this is a demonstration
                site, no email address is recorded or transmitted.
              </p>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="w-full lg:max-w-md space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') {
                      setNewsletterStatus('idle');
                      setNewsletterMessage('');
                    }
                  }}
                  placeholder="Enter email address (demo)"
                  className="flex-1 px-4 py-3 rounded-xl bg-white text-[#0B2A4A] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F6C927] min-h-[48px]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#F6C927] hover:bg-[#E5B411] text-[#0B2A4A] font-display font-bold text-sm whitespace-nowrap shrink-0 transition-colors min-h-[48px]"
                >
                  Subscribe
                </button>
              </div>

              {newsletterStatus === 'error' && (
                <p role="alert" className="text-xs font-medium text-amber-200">
                  {newsletterMessage}
                </p>
              )}

              {newsletterStatus === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-lg bg-[#0B2A4A]/70 border border-white/20 px-3.5 py-2.5 text-xs text-white"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#F6C927] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{newsletterMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
