import React from 'react';
import { ArticleLink } from '../common/ArticleLink';

interface SidebarRelatedArticlesProps {
  relatedArticles: any[];
}

export const SidebarRelatedArticles = ({ relatedArticles }: SidebarRelatedArticlesProps) => {
  if (relatedArticles.length === 0) return null;

  return (
    <div className="bg-white dark:bg-card border border-gray-100 dark:border-border rounded-lg p-6 shadow-sm dark:shadow-[var(--shadow-dark-200)]">
      <h3 className="text-lg font-normal text-brand-navy dark:text-foreground mb-4 border-b border-brand-red pb-2 inline-block font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
        Verwante artikels
      </h3>
      <ul className="space-y-4">
        {relatedArticles.map((item, i) => (
          <li key={i} className="group cursor-pointer">
            <ArticleLink id={item.id} title={item.title} className="block">
              <span className="text-xs text-brand-red font-bold uppercase block mb-1">{item.category}</span>
              <h4 className="font-medium text-sm text-gray-800 dark:text-gray-300 group-hover:text-brand-red transition-colors leading-snug line-clamp-2">
                {item.title}
              </h4>
            </ArticleLink>
          </li>
        ))}
      </ul>
    </div>
  );
};