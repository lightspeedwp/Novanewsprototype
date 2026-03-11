import React from 'react';
import { Link } from 'react-router';
import { BookOpen, Calendar, Eye, Crown } from 'lucide-react';
import { Button } from '../ui/button';
import { OwnedEdition } from '../../data/mockUserAccess';

export const EditionCard = ({
  edition,
  viewMode,
}: {
  edition: OwnedEdition;
  viewMode: 'grid' | 'list';
}) => {
  if (viewMode === 'list') {
    return (
      <Link
        to={`/e-uitgawe/${edition.id}`}
        className="group flex items-center gap-4 bg-white dark:bg-card rounded-lg border border-gray-200 dark:border-border hover:border-primary p-3 transition-[border-color,box-shadow] hover:shadow-md"
      >
        {/* Small thumbnail */}
        <div className="w-16 h-20 sm:w-20 sm:h-26 rounded overflow-hidden shrink-0 bg-gray-100 dark:bg-muted relative">
          <div className="bg-brand-navy text-center py-0.5">
            <span className="text-white text-[7px] font-normal font-heading tracking-wide" style={{ fontVariationSettings: "var(--fvs-h4)" }}>DIE PAPIER</span>
          </div>
          <img
            src={edition.coverImage}
            alt={edition.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-normal text-sm text-gray-800 dark:text-foreground group-hover:text-primary transition-colors truncate font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
            {edition.title}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
            <Calendar size={10} />
            {edition.date}
          </p>
          <p className="text-xs text-gray-400 mt-1 line-clamp-1 hidden sm:block">
            {edition.description}
          </p>
        </div>

        {/* Badge + action */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              edition.acquiredVia === 'subscription'
                ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
            }`}
          >
            {edition.acquiredVia === 'subscription' ? 'INTEKENING' : 'GEKOOP'}
          </span>
          <Button
            size="sm"
            className="h-7 text-xs bg-brand-navy hover:bg-brand-navy-light dark:hover:bg-brand-navy-light text-white"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = `/e-uitgawe/${edition.id}`;
            }}
          >
            <Eye size={12} className="mr-1" />
            Lees
          </Button>
        </div>
      </Link>
    );
  }

  // Grid mode
  return (
    <div className="group flex flex-col">
      <Link
        to={`/e-uitgawe/${edition.id}`}
        className="block relative aspect-[3/4] bg-white dark:bg-card rounded-lg overflow-hidden shadow-lg mb-3 border-2 border-gray-100 dark:border-border group-hover:border-primary transition-[border-color]"
      >
        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex flex-col">
          {/* Header */}
          <div className="bg-brand-navy p-2.5 text-center">
            <h3 className="text-white font-normal text-sm md:text-lg font-heading leading-tight" style={{ fontVariationSettings: "var(--fvs-h3)", letterSpacing: 'var(--ls-h3)' }}>
              DIE PAPIER
            </h3>
            <p className="text-white/70 text-[9px] md:text-[10px] truncate">{edition.title}</p>
          </div>

          {/* Cover */}
          <div className="flex-1 overflow-hidden relative">
            <img
              src={edition.coverImage}
              alt={edition.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Badge */}
            <div
              className={`absolute top-2 right-2 text-[9px] font-bold px-2 py-1 rounded shadow-sm ${
                edition.acquiredVia === 'subscription'
                  ? 'bg-amber-400 text-amber-900'
                  : 'bg-green-500 text-white'
              }`}
            >
              {edition.acquiredVia === 'subscription' ? (
                <span className="flex items-center gap-1">
                  <Crown size={10} /> INTEKENING
                </span>
              ) : (
                'GEKOOP'
              )}
            </div>
          </div>

          {/* Date strip */}
          <div className="bg-gray-100 dark:bg-muted p-2 text-center border-t border-gray-200 dark:border-border">
            <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm font-bold flex items-center justify-center gap-1">
              <Calendar size={12} />
              {edition.date}
            </p>
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <span className="text-white font-bold text-lg flex items-center gap-2">
            <BookOpen size={20} />
            Lees
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-1">
        <h3 className="font-normal text-gray-800 dark:text-foreground text-sm md:text-base group-hover:text-primary transition-colors line-clamp-2 mb-1 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
          <Link to={`/e-uitgawe/${edition.id}`}>{edition.title}</Link>
        </h3>

        <div className="mt-auto pt-2 flex items-center gap-2">
          <Button
            className="w-full h-9 text-xs bg-brand-navy hover:bg-brand-navy-light dark:hover:bg-brand-navy-light text-white"
            onClick={() => (window.location.href = `/e-uitgawe/${edition.id}`)}
          >
            <Eye size={14} className="mr-1" />
            Lees Nou
          </Button>
        </div>
      </div>
    </div>
  );
};
