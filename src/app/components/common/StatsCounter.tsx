import React, { useState, useEffect, useRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  icon?: LucideIcon;
  duration?: number;
  decimals?: number;
}

/**
 * StatCounter - Animated counter with NovaNews branding
 * Counts up from 0 to target value when scrolled into view
 */
export const StatCounter = ({
  value,
  label,
  suffix = '',
  prefix = '',
  icon: Icon,
  duration = 2000,
  decimals = 0,
}: StatCounterProps) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounter();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounter = () => {
    const startTime = Date.now();
    const endTime = startTime + duration;

    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * value * Math.pow(10, decimals)) / Math.pow(10, decimals);
      
      setCount(currentCount);

      if (now < endTime) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(value);
      }
    };

    updateCount();
  };

  const formattedValue = decimals > 0 
    ? count.toFixed(decimals)
    : Math.floor(count).toLocaleString();

  return (
    <div ref={ref} className="text-center">
      {Icon && (
        <div className="w-12 h-12 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon size={24} className="text-white" />
        </div>
      )}
      <div className="text-4xl md:text-5xl font-bold text-[#09082F] dark:text-white font-heading mb-2">
        {prefix}{formattedValue}{suffix}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
        {label}
      </div>
    </div>
  );
};

/**
 * StatsGrid - Grid of stat counters
 */
export const StatsGrid = ({ 
  stats,
  columns = 4,
  className = '',
}: { 
  stats: StatCounterProps[];
  columns?: 2 | 3 | 4;
  className?: string;
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-8 ${className}`}>
      {stats.map((stat, index) => (
        <StatCounter key={index} {...stat} />
      ))}
    </div>
  );
};

/**
 * StatsSection - Full section with background and NovaNews styling
 */
export const StatsSection = ({
  title,
  subtitle,
  stats,
  variant = 'default',
}: {
  title: string;
  subtitle?: string;
  stats: StatCounterProps[];
  variant?: 'default' | 'navy' | 'gradient';
}) => {
  const variantStyles = {
    default: {
      bg: 'bg-gray-50 dark:bg-card',
      titleColor: 'text-[#09082F] dark:text-white',
      subtitleColor: 'text-gray-600 dark:text-gray-400',
    },
    navy: {
      bg: 'bg-gradient-to-br from-[#09082F] to-[#11104D]',
      titleColor: 'text-white',
      subtitleColor: 'text-gray-300',
    },
    gradient: {
      bg: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
      titleColor: 'text-white',
      subtitleColor: 'text-white/90',
    },
  };

  const style = variantStyles[variant];

  return (
    <section className={`${style.bg} py-16 md:py-20`}>
      <div className="alignwide">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            {variant === 'default' && (
              <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
            )}
            <h2 className={`text-3xl md:text-4xl font-bold font-heading ${style.titleColor}`}>
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className={`text-lg max-w-2xl mx-auto ${style.subtitleColor}`}>
              {subtitle}
            </p>
          )}
        </div>

        <StatsGrid stats={stats} columns={stats.length as 2 | 3 | 4} />
      </div>
    </section>
  );
};
