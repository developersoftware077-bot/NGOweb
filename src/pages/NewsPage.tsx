import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { FEATURED_STORY, NEWS_ARTICLES } from '../data/ngoData';
import type { NewsArticle } from '../types/ngo';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface NewsPageProps {
  onOpenArticle: (article: NewsArticle) => void;
}

const CATEGORIES = ['All', 'Education', 'Community', 'Healthcare', 'Events'] as const;

export const NewsPage: React.FC<NewsPageProps> = ({ onOpenArticle }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      <PageHero
        kicker="News & Stories · Illustrative Editorial Demo"
        title="Field Updates, Community Stories & Sample Events"
        subtitle="Filter by category, search topics, and open full editorial views using local frontend state. All articles and dates are sample demonstration content."
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Featured Article Banner */}
          <article className="rounded-2xl border border-slate-200 bg-[#F4F7FA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 min-h-[260px]">
              <ResilientImage
                src={FEATURED_STORY.image}
                alt={FEATURED_STORY.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold text-[#155CA6]">
                  Featured Demo Story
                </span>
                <span aria-hidden="true">·</span>
                <span>{FEATURED_STORY.category}</span>
                <span aria-hidden="true">·</span>
                <span>{FEATURED_STORY.date}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2A4A] leading-snug">
                {FEATURED_STORY.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">{FEATURED_STORY.excerpt}</p>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(FEATURED_STORY)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B2A4A] hover:bg-[#155CA6] text-white font-display font-semibold text-sm transition-colors"
                >
                  <span>Read Full Feature</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
              role="group"
              aria-label="Filter articles by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-[#0B2A4A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0B2A4A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="news-search" className="sr-only">
                Search demo articles
              </label>
              <input
                id="news-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search demo articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm text-[#0B2A4A] placeholder:text-slate-400 focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/15"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center space-y-3">
              <p className="font-display font-bold text-lg text-[#0B2A4A]">
                No matching demo articles found
              </p>
              <p className="text-sm text-slate-600">
                Try clearing your search term or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-[#155CA6] text-white text-sm font-semibold hover:bg-[#0B2A4A] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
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
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#155CA6]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B2A4A] leading-snug mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155CA6] hover:text-[#0B2A4A] transition-colors self-start"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
