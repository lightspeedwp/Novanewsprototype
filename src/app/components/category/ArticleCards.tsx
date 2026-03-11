import React from 'react';
import { ArticleCardProps } from '../../types';
import { ArticleLink } from '../common/ArticleLink';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export const ArticleCard = ({ id, title, excerpt, category, image, date, author, readTime, sponsored, sponsorName, sponsorLogo }: ArticleCardProps) => (
  <ArticleLink id={id} title={title} className="block group">
    <article className="flex flex-col sm:flex-row gap-4 sm:gap-5 border-b border-gray-300 dark:border-input last:border-b-0 hover:bg-gray-50/50 dark:hover:bg-muted/50 transition-colors relative px-[0px] py-[16px]">
      {/* Thumbnail - Square 185x185 on desktop (approx w-48), full width on mobile */}
      <div className="flex-shrink-0 w-full sm:w-48 h-60 sm:h-48 bg-gray-200 dark:bg-secondary overflow-hidden relative">
        <ImageWithFallback 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        {sponsored && sponsorLogo && (
          <div className="absolute bottom-0 right-0 bg-white p-1 rounded-tl shadow-sm w-8 h-8 flex items-center justify-center">
             <ImageWithFallback src={sponsorLogo} alt="Sponsor" className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 mb-1">
          {sponsored ? (
            <span className="inline-block bg-brand-navy text-white text-[10px] font-bold px-2 py-0.5 uppercase rounded">
              Geborg
            </span>
          ) : (
             <span className="hidden"></span>
          )}
        </div>

        {/* Title - 24px Roboto Serif SemiBold like NovaNews */}
        <h3
          className="text-xl sm:text-2xl font-normal text-contrast dark:text-foreground line-clamp-2 group-hover:text-brand-red dark:group-hover:text-primary transition-colors font-heading"
          style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}
        >
          {title}
        </h3>
        
        {/* Excerpt - 16px Inter Regular like NovaNews */}
        <p className="text-contrast dark:text-gray-300 text-sm sm:text-base leading-6 line-clamp-3 flex-grow">
          {excerpt}
        </p>
        
        {/* Author and meta info */}
        <div className="flex items-center gap-1.5 text-xs text-contrast dark:text-gray-400 mt-auto flex-wrap">
          {sponsored ? (
             <>
               <span>Deur</span>
               <span className="font-bold text-brand-navy dark:text-foreground">{sponsorName}</span>
             </>
          ) : (
             <>
               <span>deur</span>
               <span className="font-bold text-brand-navy dark:text-foreground">{author}</span>
               <span>in</span>
               <span className="font-bold text-brand-navy dark:text-foreground">{category}</span>
               <span className="flex-1 min-w-fit">op {date}</span>
             </>
          )}
        </div>
      </div>
    </article>
  </ArticleLink>
);

export const CompactArticleCard = ({ id, title, category, date }: { id: number; title: string; category: string; date: string }) => (
  <ArticleLink id={id} title={title} className="block group py-4 border-b border-gray-100 dark:border-secondary last:border-0 hover:bg-gray-50 dark:hover:bg-secondary transition-colors px-4 -mx-4">
    <div className="flex items-start gap-3">
      <span className="inline-block bg-gray-100 dark:bg-secondary text-brand-red dark:text-primary text-[10px] font-bold px-2 py-1 uppercase rounded shrink-0 mt-0.5">
        {category}
      </span>
      <div className="flex-1 min-w-0">
        <h4 className="font-normal text-sm text-brand-navy dark:text-foreground group-hover:text-brand-red dark:group-hover:text-primary transition-colors leading-snug mb-1 line-clamp-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
          {title}
        </h4>
        <span className="text-xs text-gray-500 dark:text-gray-400">{date}</span>
      </div>
    </div>
  </ArticleLink>
);

export const PopularArticleCard = ({ id, title, category, time }: { id: number; title: string; category: string; time: string }) => (
  <ArticleLink id={id} title={title} className="block group py-3 border-b border-gray-100 dark:border-secondary last:border-0 hover:bg-gray-50 dark:hover:bg-secondary transition-colors">
    <h4 className="font-normal text-sm text-brand-navy dark:text-foreground group-hover:text-brand-red dark:group-hover:text-primary transition-colors leading-snug mb-1 line-clamp-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
      {title}
    </h4>
    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
      <span className="text-[10px] font-bold text-brand-red dark:text-primary uppercase">{category}</span>
      <span>•</span>
      <span>{time}</span>
    </div>
  </ArticleLink>
);
