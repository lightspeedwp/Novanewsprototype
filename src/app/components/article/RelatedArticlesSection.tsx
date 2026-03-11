import React from 'react';
import { ArticleLink } from '../common/ArticleLink';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface RelatedArticlesSectionProps {
  relatedArticles: any[];
}

export const RelatedArticlesSection = ({ relatedArticles }: RelatedArticlesSectionProps) => {
  if (relatedArticles.length === 0) return null;

  return (
    <div className="bg-white dark:bg-background border-t border-gray-200 dark:border-border py-8">
      <div className="alignwide">
        {/* V2: uppercase section label → Inter SemiBold H6 style */}
        <h2
          className="font-inter font-semibold text-brand-navy dark:text-foreground uppercase border-b-2 border-brand-red pb-2 inline-block mb-6"
          style={{ fontSize: 'var(--text-h6)', letterSpacing: 'var(--ls-h6)' }}
        >
          Verwante artikels
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((relatedArticle) => (
            <ArticleLink
              key={relatedArticle.id} 
              id={relatedArticle.id}
              title={relatedArticle.title}
              className="block group"
            >
              <article className="flex flex-col gap-3">
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 dark:bg-muted">
                  <ImageWithFallback 
                    src={relatedArticle.imageUrl} 
                    alt={relatedArticle.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  <span className="absolute top-2 left-2 bg-brand-red text-white text-[10px] font-bold px-2 py-0.5 uppercase">
                    {relatedArticle.category}
                  </span>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-base font-normal text-brand-navy dark:text-foreground mb-2 leading-tight group-hover:text-brand-red transition-colors line-clamp-3 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                    {relatedArticle.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 line-clamp-2">
                    {relatedArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>{relatedArticle.author}</span>
                    <span>•</span>
                    <span>{relatedArticle.date}</span>
                  </div>
                </div>
              </article>
            </ArticleLink>
          ))}
        </div>
      </div>
    </div>
  );
};