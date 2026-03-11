import React from 'react';
import { Link } from 'react-router';
import { Trophy, ArrowRight } from 'lucide-react';
import { Competition } from '../../data/competitions';
import { CompetitionStatusBadge } from '../common/CompetitionStatusBadge';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CompetitionRelatedProps {
  relatedCompetitions: Competition[];
}

export const CompetitionRelated: React.FC<CompetitionRelatedProps> = ({ relatedCompetitions }) => {
  if (!relatedCompetitions || relatedCompetitions.length === 0) return null;

  return (
    <section className="bg-white dark:bg-background border-t border-gray-200 dark:border-border py-12">
      <div className="alignwide">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-normal text-brand-navy dark:text-foreground font-heading flex items-center gap-2" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)', fontSize: 'var(--text-h2)' }}>
            <Trophy size={22} className="text-custom-primary" />
            Meer kompetisies
          </h2>
          <Link
            to="/kompetisies"
            className="text-custom-primary font-bold text-sm hover:underline flex items-center gap-1"
          >
            Sien alles <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedCompetitions.map((comp) => (
            <Link
              key={comp.id}
              to={`/kompetisies/${comp.slug}`}
              className="group bg-gray-50 dark:bg-card rounded-xl border border-gray-200 dark:border-border overflow-hidden hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-400)] transition-shadow"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <ImageWithFallback
                  src={comp.imageUrl}
                  alt={comp.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <CompetitionStatusBadge status={comp.status} size="sm" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-normal text-lg mb-2 text-brand-navy dark:text-foreground group-hover:text-custom-primary transition-colors line-clamp-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                  {comp.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                  {comp.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-border">
                  <span className="text-xs font-bold text-gray-500">
                    Sluit: {comp.closingDate}
                  </span>
                  <span className="text-custom-primary text-sm font-bold flex items-center gap-1">
                    Skryf in <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
