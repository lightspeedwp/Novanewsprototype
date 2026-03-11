import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ArticleCardProps } from '../../types';
import { HeroSlideCard } from '../common/HeroSlideCard';

/** Hero slider for featured articles — falls back to single hero if ≤1 featured */
export const HeroSlider = ({ articles: rawArticles }: { articles: ArticleCardProps[] }) => {
  // Filter out any falsy/undefined entries defensively
  const articles = rawArticles.filter((a): a is ArticleCardProps => a != null && a.id != null);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Create a stable key from article IDs to detect real changes (not reference changes)
  const articlesKey = articles.map(a => a.id).join(',');

  // Reset slide index when articles array changes (e.g. category switch)
  useEffect(() => {
    setCurrent(0);
  }, [articlesKey]);

  const goTo = useCallback((index: number) => {
    setCurrent((index + articles.length) % articles.length);
  }, [articles.length]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    if (isPaused || articles.length <= 1) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, isPaused, articles.length]);

  if (articles.length <= 1) {
    const a = articles[0];
    return a && a.id != null ? (
      <div className="relative mb-3 overflow-hidden rounded-lg md:h-[440px] shadow-sm dark:shadow-[var(--shadow-dark-200)]">
        <HeroSlideCard
          id={a.id} title={a.title} excerpt={a.excerpt}
          category={a.category} image={a.image} date={a.date}
          author={a.author} readTime={a.readTime} fillHeight
        />
      </div>
    ) : null;
  }

  // Safety clamp — protects against stale index during render before effect fires
  const safeIndex = current < articles.length ? current : 0;
  const slide = articles[safeIndex];

  if (!slide) return null;

  return (
    <div
      className="relative mb-3 group/slider overflow-hidden rounded-lg md:h-[440px] shadow-sm dark:shadow-[var(--shadow-dark-200)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <HeroSlideCard
        key={slide.id}
        id={slide.id} title={slide.title} excerpt={slide.excerpt}
        category={slide.category} image={slide.image} date={slide.date}
        author={slide.author} readTime={slide.readTime} fillHeight
      >
        {/* Navigation arrows — overlaid on image */}
        <button
          onClick={(e) => { e.preventDefault(); prev(); }}
          className="absolute left-3 bottom-3 w-10 h-10 rounded-md bg-black/50 text-white/80 flex items-center justify-center hover:bg-black/70 hover:text-white transition-colors backdrop-blur-sm z-10 p-2"
          aria-label="Vorige artikel"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={(e) => { e.preventDefault(); next(); }}
          className="absolute right-3 bottom-3 w-10 h-10 rounded-md bg-black/50 text-white/80 flex items-center justify-center hover:bg-black/70 hover:text-white transition-colors backdrop-blur-sm z-10 p-2"
          aria-label="Volgende artikel"
        >
          <ChevronRight size={22} />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {articles.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                idx === current
                  ? 'w-6 bg-brand-red'
                  : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Gaan na artikel ${idx + 1}`}
            />
          ))}
        </div>
      </HeroSlideCard>
    </div>
  );
};
