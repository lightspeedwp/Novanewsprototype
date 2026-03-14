import React from 'react';
import { Check, Star, Sparkles } from 'lucide-react';
import { Link } from './SafeLink';

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  name: string;
  description: string;
  price: number;
  currency?: string;
  period?: string;
  features: PricingFeature[];
  ctaText: string;
  ctaLink: string;
  featured?: boolean;
  badge?: string;
  savings?: string;
}

interface PricingTableProps {
  plans: PricingPlan[];
  variant?: 'default' | 'compact';
}

/**
 * PricingCard - Individual pricing plan card with NovaNews branding
 */
export const PricingCard = ({ 
  plan,
  variant = 'default',
}: { 
  plan: PricingPlan;
  variant?: 'default' | 'compact';
}) => {
  const isFeatured = plan.featured;

  return (
    <div
      className={`relative rounded-xl border-2 transition-all duration-200 ${
        isFeatured
          ? 'border-[#D3000D] bg-white dark:bg-card shadow-xl dark:shadow-[var(--shadow-dark-500)] scale-105 z-10'
          : 'border-gray-200 dark:border-border bg-white dark:bg-card hover:border-[#D3000D]/30 dark:hover:border-[#D70025]/30 hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-300)]'
      }`}
    >
      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white px-4 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1.5 shadow-lg">
            <Star size={12} fill="white" />
            {plan.badge || 'Most Popular'}
          </div>
        </div>
      )}

      {/* Accent stripe */}
      {isFeatured && (
        <div className="h-1 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-t-xl"></div>
      )}

      <div className={variant === 'compact' ? 'p-6' : 'p-8'}>
        {/* Header */}
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-[#09082F] dark:text-white font-heading mb-2">
            {plan.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {plan.description}
          </p>
        </div>

        {/* Price */}
        <div className="text-center mb-6">
          <div className="flex items-start justify-center gap-1 mb-2">
            <span className="text-lg text-gray-600 dark:text-gray-400 mt-2">
              {plan.currency || 'R'}
            </span>
            <span className="text-5xl font-bold text-[#09082F] dark:text-white font-heading">
              {plan.price}
            </span>
          </div>
          {plan.period && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {plan.period}
            </p>
          )}
          {plan.savings && (
            <div className="mt-2 inline-block bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-medium">
              {plan.savings}
            </div>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div
                className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                  feature.included
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                }`}
              >
                <Check size={14} />
              </div>
              <span
                className={`text-sm ${
                  feature.included
                    ? 'text-gray-700 dark:text-gray-300'
                    : 'text-gray-400 dark:text-gray-600 line-through'
                }`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          to={plan.ctaLink}
          className={`block w-full text-center py-3 px-6 rounded-lg font-bold transition-all ${
            isFeatured
              ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020]'
              : 'bg-white dark:bg-card border-2 border-[#D3000D] dark:border-[#D70025] text-[#D3000D] dark:text-[#D70025] hover:bg-[#D3000D] hover:text-white dark:hover:bg-[#D70025]'
          }`}
        >
          {plan.ctaText}
        </Link>
      </div>
    </div>
  );
};

/**
 * PricingTable - Grid of pricing cards
 */
export const PricingTable = ({ plans, variant = 'default' }: PricingTableProps) => {
  const gridCols = {
    1: 'grid-cols-1 max-w-md mx-auto',
    2: 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const colClass = gridCols[plans.length as 1 | 2 | 3 | 4] || gridCols[3];

  return (
    <div className={`grid ${colClass} gap-8 items-stretch`}>
      {plans.map((plan, index) => (
        <PricingCard key={index} plan={plan} variant={variant} />
      ))}
    </div>
  );
};

/**
 * PricingSection - Full section with header and footer
 */
export const PricingSection = ({
  title,
  subtitle,
  plans,
  footer,
  variant = 'default',
}: {
  title: string;
  subtitle?: string;
  plans: PricingPlan[];
  footer?: React.ReactNode;
  variant?: 'default' | 'compact';
}) => {
  return (
    <section className="py-16 md:py-20">
      <div className="alignwide">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#09082F] dark:text-white font-heading">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Pricing Cards */}
        <PricingTable plans={plans} variant={variant} />

        {/* Footer */}
        {footer && (
          <div className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
};

/**
 * ComparisonTable - Detailed feature comparison table
 */
export const ComparisonTable = ({
  plans,
  features,
}: {
  plans: { name: string; featured?: boolean }[];
  features: { name: string; values: (boolean | string)[] }[];
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-gray-200 dark:border-border">
            <th className="text-left p-4 font-bold text-[#09082F] dark:text-white">
              Features
            </th>
            {plans.map((plan, index) => (
              <th
                key={index}
                className={`p-4 text-center font-bold ${
                  plan.featured
                    ? 'bg-gradient-to-b from-[#D3000D]/10 to-transparent text-[#D3000D] dark:text-[#D70025]'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {plan.name}
                {plan.featured && (
                  <div className="mt-1">
                    <Sparkles size={16} className="inline" />
                  </div>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-gray-100 dark:border-border hover:bg-gray-50 dark:hover:bg-card transition-colors"
            >
              <td className="p-4 text-sm text-gray-700 dark:text-gray-300">
                {feature.name}
              </td>
              {feature.values.map((value, colIndex) => (
                <td key={colIndex} className="p-4 text-center">
                  {typeof value === 'boolean' ? (
                    value ? (
                      <Check size={18} className="inline text-green-600 dark:text-green-400" />
                    ) : (
                      <span className="text-gray-300 dark:text-gray-600">—</span>
                    )
                  ) : (
                    <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};