import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { Link } from './SafeLink';

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  link?: {
    text: string;
    href: string;
  };
  color?: 'red' | 'navy' | 'gray';
}

interface FeatureCardProps {
  feature: Feature;
  variant?: 'default' | 'icon-top' | 'minimal' | 'bordered';
}

/**
 * FeatureCard - Beautiful feature card with NovaNews branding
 */
export const FeatureCard = ({ feature, variant = 'default' }: FeatureCardProps) => {
  const Icon = feature.icon;
  
  // Color variations
  const colorStyles = {
    red: {
      icon: 'bg-gradient-to-br from-[#D3000D] to-[#D70025]',
      iconText: 'text-white',
      link: 'text-[#D3000D] dark:text-[#D70025]',
    },
    navy: {
      icon: 'bg-gradient-to-br from-[#09082F] to-[#11104D]',
      iconText: 'text-white',
      link: 'text-[#09082F] dark:text-[#11104D]',
    },
    gray: {
      icon: 'bg-gray-100 dark:bg-gray-800',
      iconText: 'text-gray-600 dark:text-gray-400',
      link: 'text-gray-600 dark:text-gray-400',
    },
  };

  const colors = colorStyles[feature.color || 'red'];

  if (variant === 'minimal') {
    return (
      <div className="flex gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${colors.icon} flex items-center justify-center`}>
          <Icon size={24} className={colors.iconText} />
        </div>
        <div className="flex-1">
          <h3 className="font-heading font-bold text-[#09082F] dark:text-white mb-2">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {feature.description}
          </p>
          {feature.link && (
            <Link
              to={feature.link.href}
              className={`inline-flex items-center gap-1 text-sm font-medium mt-2 hover:gap-2 transition-all ${colors.link}`}
            >
              {feature.link.text}
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'icon-top') {
    return (
      <div className="text-center">
        <div className={`w-16 h-16 rounded-2xl ${colors.icon} flex items-center justify-center mx-auto mb-4 shadow-lg dark:shadow-[var(--shadow-dark-300)]`}>
          <Icon size={32} className={colors.iconText} />
        </div>
        <h3 className="font-heading font-bold text-xl text-[#09082F] dark:text-white mb-3">
          {feature.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          {feature.description}
        </p>
        {feature.link && (
          <Link
            to={feature.link.href}
            className={`inline-flex items-center gap-1 text-sm font-bold hover:gap-2 transition-all ${colors.link}`}
          >
            {feature.link.text}
            <ArrowRight size={14} />
          </Link>
        )}
      </div>
    );
  }

  if (variant === 'bordered') {
    return (
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
        <div className="relative bg-white dark:bg-card rounded-xl p-6 border-2 border-gray-200 dark:border-border group-hover:border-transparent transition-all shadow-md dark:shadow-[var(--shadow-dark-300)]">
          <div className={`w-14 h-14 rounded-xl ${colors.icon} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
            <Icon size={28} className={colors.iconText} />
          </div>
          <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white mb-2">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            {feature.description}
          </p>
          {feature.link && (
            <Link
              to={feature.link.href}
              className={`inline-flex items-center gap-1 text-sm font-bold group-hover:gap-2 transition-all ${colors.link}`}
            >
              {feature.link.text}
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="bg-white dark:bg-card rounded-xl p-6 shadow-md dark:shadow-[var(--shadow-dark-300)] hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-400)] transition-all border border-gray-100 dark:border-border hover:-translate-y-1">
      <div className={`w-14 h-14 rounded-xl ${colors.icon} flex items-center justify-center mb-4`}>
        <Icon size={28} className={colors.iconText} />
      </div>
      <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white mb-2">
        {feature.title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
        {feature.description}
      </p>
      {feature.link && (
        <Link
          to={feature.link.href}
          className={`inline-flex items-center gap-1 text-sm font-bold hover:gap-2 transition-all ${colors.link}`}
        >
          {feature.link.text}
          <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
};

/**
 * FeatureGrid - Grid of feature cards
 */
export const FeatureGrid = ({
  features,
  variant = 'default',
  columns = 3,
}: {
  features: Feature[];
  variant?: 'default' | 'icon-top' | 'minimal' | 'bordered';
  columns?: 2 | 3 | 4;
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {features.map((feature, index) => (
        <FeatureCard key={index} feature={feature} variant={variant} />
      ))}
    </div>
  );
};

/**
 * FeatureSection - Full section with header
 */
export const FeatureSection = ({
  title,
  subtitle,
  features,
  variant = 'default',
  columns = 3,
  background = 'gray',
}: {
  title: string;
  subtitle?: string;
  features: Feature[];
  variant?: 'default' | 'icon-top' | 'minimal' | 'bordered';
  columns?: 2 | 3 | 4;
  background?: 'white' | 'gray' | 'navy';
}) => {
  const bgStyles = {
    white: 'bg-white dark:bg-background',
    gray: 'bg-gray-50 dark:bg-card',
    navy: 'bg-gradient-to-br from-[#09082F] to-[#11104D] text-white',
  };

  const titleColor = background === 'navy' ? 'text-white' : 'text-[#09082F] dark:text-white';
  const subtitleColor = background === 'navy' ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400';

  return (
    <section className={`${bgStyles[background]} py-16 md:py-20`}>
      <div className="alignwide">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            {background !== 'navy' && (
              <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
            )}
            <h2 className={`text-3xl md:text-4xl font-bold font-heading ${titleColor}`}>
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className={`text-lg max-w-2xl mx-auto ${subtitleColor}`}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Feature Grid */}
        <FeatureGrid features={features} variant={variant} columns={columns} />
      </div>
    </section>
  );
};