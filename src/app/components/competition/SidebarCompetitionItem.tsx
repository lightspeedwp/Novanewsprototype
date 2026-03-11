import React from 'react';
import { Link } from 'react-router';
import { Gift } from 'lucide-react';
import { Competition } from '../../data/competitions';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { CompetitionStatusBadge } from '../common/CompetitionStatusBadge';

export const SidebarCompetitionItem = ({ comp, isCurrent }: { comp: Competition; isCurrent: boolean }) => {
  return (
    <Link
      to={`/kompetisies/${comp.slug}`}
      className={`block rounded-lg border p-3 transition-[border-color,background-color] ${
        isCurrent
          ? 'border-custom-primary bg-red-50/40 dark:bg-red-950/20'
          : 'border-gray-100 dark:border-border hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm'
      }`}
    >
      <div className="flex gap-3">
        <div className="w-16 h-16 rounded overflow-hidden shrink-0">
          <ImageWithFallback
            src={comp.imageUrl}
            alt={comp.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-xs font-normal leading-snug line-clamp-2 mb-1 font-heading ${
            isCurrent ? 'text-custom-primary' : 'text-brand-navy dark:text-foreground'
          }`} style={{ fontVariationSettings: "var(--fvs-h4)", letterSpacing: 'var(--ls-h4)' }}>
            {comp.title}
          </h4>
          <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
            <Gift size={10} className="text-custom-primary" />
            <span className="font-bold">{comp.prizeValue}</span>
            <span>&middot;</span>
            <CompetitionStatusBadge status={comp.status} size="sm" className="!text-[10px] !px-1.5 !py-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
};
