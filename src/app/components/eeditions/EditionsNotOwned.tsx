import React from 'react';
import { Link } from 'react-router';
import { BookOpen } from 'lucide-react';
import { Button } from '../ui/button';
import { LATEST_EDITIONS } from '../../data/eEditions';

export const EditionsNotOwned = ({ ownedIds }: { ownedIds: string[] }) => {
  const notOwned = LATEST_EDITIONS.filter((e) => !ownedIds.includes(e.id));

  if (notOwned.length === 0) return null;

  return (
    <section className="mt-4 bg-white dark:bg-card rounded-xl border border-gray-200 dark:border-border p-6 md:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div>
          <h3 className="text-xl font-normal text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>
            Ouer uitgawes beskikbaar
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {notOwned.length} uitgawes wat nie in jou biblioteek is nie
          </p>
        </div>
        <Link to="/e-uitgawes">
          <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white text-xs">
            Bekyk alles in winkel
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {notOwned.map((edition) => (
          <Link
            key={edition.id}
            to={`/e-uitgawe/${edition.id}`}
            className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-gray-200 dark:border-border hover:border-primary transition-[border-color]"
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex flex-col">
              <div className="bg-brand-navy p-2 text-center">
                <h3 className="text-white font-normal text-[10px] md:text-xs font-heading tracking-widest">
                  DIE PAPIER
                </h3>
              </div>
              <div className="flex-1 overflow-hidden relative">
                <img
                  src={edition.coverImage}
                  alt={edition.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
            
            {/* Hover state */}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center">
              <BookOpen className="text-white mb-2" size={24} />
              <span className="text-white font-bold text-sm leading-tight mb-1">{edition.title}</span>
              <span className="text-primary font-bold text-sm">Koop nou</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
