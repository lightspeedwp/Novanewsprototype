import React from 'react';
import { ArrowRight, ExternalLink, Calendar, User, Tag } from 'lucide-react';
import { Link } from 'react-router';

export interface CardData {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  category?: string;
  date?: string;
  author?: string;
  tags?: string[];
  href?: string;
  external?: boolean;
  badge?: string;
  badgeColor?: 'red' | 'blue' | 'green' | 'yellow' | 'purple';
}

interface CardProps {
  data: CardData;
  variant?: 'default' | 'horizontal' | 'minimal' | 'featured' | 'overlay';
  imagePosition?: 'top' | 'left' | 'right';
  elevation?: 'sm' | 'md' | 'lg';
}

/**
 * Card - Versatile content card with NovaNews branding
 */
export const Card = ({
  data,
  variant = 'default',
  imagePosition = 'top',
  elevation = 'md',
}: CardProps) => {
  const badgeColors = {
    red: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white',
    blue: 'bg-blue-600 text-white',
    green: 'bg-green-600 text-white',
    yellow: 'bg-yellow-600 text-white',
    purple: 'bg-purple-600 text-white',
  };

  const shadows = {
    sm: 'shadow-sm dark:shadow-[var(--shadow-dark-200)]',
    md: 'shadow-md dark:shadow-[var(--shadow-dark-300)]',
    lg: 'shadow-lg dark:shadow-[var(--shadow-dark-400)]',
  };

  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (data.href) {
      if (data.external) {
        return (
          <a
            href={data.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            {children}
          </a>
        );
      }
      return (
        <Link to={data.href} className="block group">
          {children}
        </Link>
      );
    }
    return <div className="group">{children}</div>;
  };

  if (variant === 'overlay') {
    return (
      <CardWrapper>
        <div className={`relative overflow-hidden rounded-xl ${shadows[elevation]} hover:shadow-xl dark:hover:shadow-[var(--shadow-dark-500)] transition-all`}>
          {/* Image */}
          {data.image && (
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={data.image}
                alt={data.imageAlt || data.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            </div>
          )}

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            {/* Category badge */}
            {data.category && (
              <div className="mb-3">
                <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold uppercase tracking-wide rounded-full">
                  {data.category}
                </span>
              </div>
            )}

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-heading group-hover:text-[#D70025] transition-colors">
              {data.title}
            </h3>

            {/* Description */}
            {data.description && (
              <p className="text-sm text-white/90 mb-3 line-clamp-2">
                {data.description}
              </p>
            )}

            {/* Meta */}
            <div className="flex items-center gap-4 text-xs text-white/80">
              {data.author && (
                <span className="flex items-center gap-1">
                  <User size={12} />
                  {data.author}
                </span>
              )}
              {data.date && (
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {data.date}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardWrapper>
    );
  }

  if (variant === 'horizontal') {
    return (
      <CardWrapper>
        <div className={`bg-white dark:bg-card rounded-lg ${shadows[elevation]} hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-400)] transition-all border border-gray-200 dark:border-border overflow-hidden flex ${imagePosition === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
          {/* Image */}
          {data.image && (
            <div className="w-1/3 flex-shrink-0 relative overflow-hidden">
              <img
                src={data.image}
                alt={data.imageAlt || data.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              {data.badge && (
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 ${badgeColors[data.badgeColor || 'red']} text-xs font-bold rounded-full shadow-lg`}>
                    {data.badge}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 p-6">
            {data.category && (
              <div className="flex items-center gap-2 mb-2">
                <Tag size={14} className="text-[#D3000D] dark:text-[#D70025]" />
                <span className="text-xs font-bold text-[#D3000D] dark:text-[#D70025] uppercase tracking-wide">
                  {data.category}
                </span>
              </div>
            )}

            <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white mb-2 group-hover:text-[#D3000D] dark:group-hover:text-[#D70025] transition-colors">
              {data.title}
            </h3>

            {data.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {data.description}
              </p>
            )}

            {/* Meta */}
            {(data.author || data.date) && (
              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                {data.author && (
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    {data.author}
                  </span>
                )}
                {data.date && (
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {data.date}
                  </span>
                )}
              </div>
            )}

            {/* Link indicator */}
            {data.href && (
              <div className="flex items-center gap-1 text-sm font-bold text-[#D3000D] dark:text-[#D70025] mt-3 group-hover:gap-2 transition-all">
                Read more
                {data.external ? <ExternalLink size={14} /> : <ArrowRight size={14} />}
              </div>
            )}
          </div>
        </div>
      </CardWrapper>
    );
  }

  if (variant === 'minimal') {
    return (
      <CardWrapper>
        <div className="group">
          {data.category && (
            <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 text-[#D3000D] dark:text-[#D70025] text-xs font-bold uppercase tracking-wide rounded mb-2">
              {data.category}
            </span>
          )}
          <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white mb-2 group-hover:text-[#D3000D] dark:group-hover:text-[#D70025] transition-colors">
            {data.title}
          </h3>
          {data.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {data.description}
            </p>
          )}
          {data.date && (
            <p className="text-xs text-gray-500 dark:text-gray-400">{data.date}</p>
          )}
        </div>
      </CardWrapper>
    );
  }

  if (variant === 'featured') {
    return (
      <CardWrapper>
        <div className={`bg-white dark:bg-card rounded-xl ${shadows[elevation]} hover:shadow-xl dark:hover:shadow-[var(--shadow-dark-500)] transition-all border-2 border-[#D3000D] dark:border-[#D70025] overflow-hidden`}>
          {/* Image */}
          {data.image && (
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={data.image}
                alt={data.imageAlt || data.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
                decoding="async"
              />
              {data.badge && (
                <div className="absolute top-4 right-4">
                  <span className={`px-4 py-2 ${badgeColors[data.badgeColor || 'red']} text-sm font-bold rounded-lg shadow-lg`}>
                    {data.badge}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            {data.category && (
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-6 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full" />
                <span className="text-sm font-bold text-[#D3000D] dark:text-[#D70025] uppercase tracking-wide">
                  {data.category}
                </span>
              </div>
            )}

            <h3 className="font-heading font-bold text-2xl text-[#09082F] dark:text-white mb-3 group-hover:text-[#D3000D] dark:group-hover:text-[#D70025] transition-colors">
              {data.title}
            </h3>

            {data.description && (
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                {data.description}
              </p>
            )}

            {/* Tags */}
            {data.tags && data.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {data.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Meta */}
            {(data.author || data.date) && (
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-border">
                {data.author && (
                  <span className="flex items-center gap-1">
                    <User size={14} />
                    {data.author}
                  </span>
                )}
                {data.date && (
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {data.date}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </CardWrapper>
    );
  }

  // Default variant
  return (
    <CardWrapper>
      <div className={`bg-white dark:bg-card rounded-lg ${shadows[elevation]} hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-400)] transition-all border border-gray-200 dark:border-border overflow-hidden`}>
        {/* Image */}
        {data.image && (
          <div className="relative aspect-[16/9] overflow-hidden">
            <img
              src={data.image}
              alt={data.imageAlt || data.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
              decoding="async"
            />
            {data.badge && (
              <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 ${badgeColors[data.badgeColor || 'red']} text-xs font-bold rounded-full shadow-lg`}>
                  {data.badge}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {data.category && (
            <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-800 text-[#D3000D] dark:text-[#D70025] text-xs font-bold uppercase tracking-wide rounded mb-3">
              {data.category}
            </span>
          )}

          <h3 className="font-heading font-bold text-xl text-[#09082F] dark:text-white mb-2 group-hover:text-[#D3000D] dark:group-hover:text-[#D70025] transition-colors">
            {data.title}
          </h3>

          {data.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
              {data.description}
            </p>
          )}

          {/* Tags */}
          {data.tags && data.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {data.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Meta */}
          {(data.author || data.date) && (
            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-border">
              {data.author && (
                <span className="flex items-center gap-1">
                  <User size={12} />
                  {data.author}
                </span>
              )}
              {data.date && (
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {data.date}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </CardWrapper>
  );
};

/**
 * CardGrid - Grid of cards
 */
export const CardGrid = ({
  cards,
  variant = 'default',
  columns = 3,
}: {
  cards: CardData[];
  variant?: 'default' | 'horizontal' | 'minimal' | 'featured' | 'overlay';
  columns?: 2 | 3 | 4;
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {cards.map((card, index) => (
        <Card key={index} data={card} variant={variant} />
      ))}
    </div>
  );
};
