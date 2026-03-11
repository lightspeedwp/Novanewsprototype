import React from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ArticleLink } from '../common/ArticleLink';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SponsorArticlesSectionProps {
  isSponsored: boolean;
  sponsorArticles: any[];
  sponsorLogo: string;
  sponsorName: string;
  sponsorSlug: string;
}

export const SponsorArticlesSection = ({ isSponsored, sponsorArticles, sponsorLogo, sponsorName, sponsorSlug }: SponsorArticlesSectionProps) => {
  if (!isSponsored || sponsorArticles.length === 0) return null;

  return (
    <div className="bg-gray-50 dark:bg-background border-t border-gray-200 dark:border-border py-8">
      <div className="alignwide">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {sponsorLogo && (
              <div className="w-10 h-10 rounded-lg bg-white dark:bg-card border border-gray-200 dark:border-border p-1.5 flex items-center justify-center shrink-0">
                <ImageWithFallback src={sponsorLogo} alt={sponsorName} className="w-full h-full object-contain" />
              </div>
            )}
            <h2
              className="font-normal text-brand-navy dark:text-foreground font-heading"
              style={{
                fontVariationSettings: "var(--fvs-h2)",
                lineHeight: 'var(--lh-h2)',
                letterSpacing: 'var(--ls-h2)',
                fontSize: 'var(--text-h2)',
              }}
            >
              Meer van {sponsorName}
            </h2>
          </div>
          <Link
            to={`/geborg/${sponsorSlug}`}
            className="text-sm text-brand-red font-bold hover:underline flex items-center gap-1"
          >
            Sien alles <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sponsorArticles.map((sa) => (
            <ArticleLink key={sa.id} id={sa.id} title={sa.title} className="block group">
              <article className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 dark:bg-muted rounded-lg">
                  <ImageWithFallback
                    src={sa.imageUrl}
                    alt={sa.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2 left-2 bg-gray-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    Geborg
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-normal text-brand-navy dark:text-foreground mb-1 leading-tight group-hover:text-brand-red transition-colors line-clamp-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                    {sa.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-2">
                    {sa.excerpt}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{sa.date}</span>
                </div>
              </article>
            </ArticleLink>
          ))}
        </div>
      </div>
    </div>
  );
};