import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { NewsArticle } from '../types/ngo';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  article: NewsArticle | null;
  relatedArticles: NewsArticle[];
  onClose: () => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  relatedArticles,
  onClose,
  onSelectArticle,
}) => {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-[#155CA6]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-[#0B2A4A] hover:bg-slate-200/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <h2
            id="article-modal-title"
            className="font-display text-2xl sm:text-3xl font-bold text-[#0B2A4A] leading-tight"
          >
            {article.title}
          </h2>

          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 text-slate-700 leading-relaxed text-base max-w-prose">
            {article.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-xs sm:text-sm bg-[#F0F6FC] border border-[#155CA6]/20 rounded-lg px-4 py-3 text-[#0B2A4A] font-medium'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="font-display text-lg font-bold text-[#0B2A4A] mb-4">
                Related Demo Stories
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedArticles.slice(0, 2).map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectArticle(rel)}
                    className="group text-left p-4 rounded-xl border border-slate-200 hover:border-[#155CA6] bg-slate-50/70 hover:bg-white transition-colors"
                  >
                    <p className="text-xs text-slate-500 mb-1">
                      {rel.category} · {rel.date}
                    </p>
                    <p className="font-display font-semibold text-sm text-[#0B2A4A] group-hover:text-[#155CA6] transition-colors line-clamp-2 mb-2">
                      {rel.title}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#155CA6]">
                      Read Story <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
