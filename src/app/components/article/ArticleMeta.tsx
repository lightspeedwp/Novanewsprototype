import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, Info, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { AuthorLink } from '../common/AuthorLink';
import { getCategorySlug } from '../../utils/navigation';

interface ArticleMetaProps {
  isSponsored: boolean;
  sponsorSlug: string;
  sponsorName: string;
  author: string;
  category: string;
  date: string;
}

export const ArticleMeta = ({ isSponsored, sponsorSlug, sponsorName, author, category, date }: ArticleMetaProps) => (
  <div className="flex flex-col gap-2.5">
    <div className="flex items-center gap-1.5 text-xs text-foreground dark:text-gray-300">
      {isSponsored ? (
         <>
           <span className="font-bold text-white bg-gray-600 px-2 py-0.5 rounded uppercase text-[10px]">Geborg</span>
           <span>Deur</span>
           <Link to={`/geborg/${sponsorSlug}`} className="font-bold text-brand-navy dark:text-foreground hover:underline flex items-center gap-1">
             {sponsorName}
             <ArrowRight size={10} />
           </Link>
         </>
      ) : (
        <>
          <span>deur</span>
          <span className="font-bold text-brand-navy dark:text-foreground">
            <AuthorLink authorName={author} />
          </span>
          <span>in</span>
          <Link to={`/${getCategorySlug(category)}`} className="font-bold text-brand-navy dark:text-foreground hover:underline">
            {category}
          </Link>
        </>
      )}
      <span className="flex-1">op {date}</span>
    </div>
    
    <p className="text-xs text-gray-500 dark:text-gray-400">
      Laas opgedateer op {date}
    </p>
  </div>
);

interface SponsorDisclosureProps {
  sponsorName: string;
  sponsorLogo: string;
  sponsorLink: string;
}

export const SponsorDisclosure = ({ sponsorName, sponsorLogo, sponsorLink }: SponsorDisclosureProps) => (
  <div className="flex items-start gap-3 bg-gray-50 dark:bg-card border border-gray-200 dark:border-border rounded-lg p-4 mb-5">
    <Info size={16} className="text-gray-400 dark:text-gray-500 shrink-0 mt-0.5" />
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-3 mb-1">
        {sponsorLogo && (
          <div className="w-8 h-8 rounded bg-white dark:bg-card border border-gray-200 dark:border-border p-1 flex items-center justify-center shrink-0">
            <ImageWithFallback src={sponsorLogo} alt={sponsorName} className="w-full h-full object-contain" />
          </div>
        )}
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Hierdie is geborgde inhoud, geskep in samewerking met <strong className="text-brand-navy dark:text-foreground">{sponsorName}</strong>.
          {sponsorLink && (
            <>
              {' '}
              <a href={sponsorLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-brand-red hover:underline">
                Besoek {sponsorName} <ExternalLink size={10} />
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  </div>
);