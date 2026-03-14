import React from 'react';
import { TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'gradient' | 'bordered' | 'minimal';
  trend?: 'up' | 'down' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * StatCard - Stat/metric card with NovaNews branding
 */
export const StatCard = ({
  label,
  value,
  change,
  changeLabel,
  icon,
  variant = 'default',
  trend,
  size = 'md',
}: StatCardProps) => {
  const sizes = {
    sm: {
      value: 'text-2xl',
      label: 'text-xs',
      change: 'text-xs',
      padding: 'p-4',
    },
    md: {
      value: 'text-3xl',
      label: 'text-sm',
      change: 'text-sm',
      padding: 'p-6',
    },
    lg: {
      value: 'text-4xl',
      label: 'text-base',
      change: 'text-base',
      padding: 'p-8',
    },
  };

  const config = sizes[size];

  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-500';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp size={16} />;
    if (trend === 'down') return <TrendingDown size={16} />;
    return <Minus size={16} />;
  };

  if (variant === 'gradient') {
    return (
      <div className={`${config.padding} bg-gradient-to-br from-[#D3000D] to-[#D70025] text-white rounded-xl shadow-lg`}>
        <div className="flex items-start justify-between mb-3">
          <p className={`${config.label} text-white/80 font-medium uppercase tracking-wide`}>
            {label}
          </p>
          {icon && <div className="text-white/60">{icon}</div>}
        </div>
        <p className={`${config.value} font-bold mb-2`}>{value}</p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 ${config.change} text-white/90`}>
            {getTrendIcon()}
            <span className="font-medium">
              {change > 0 ? '+' : ''}
              {change}%
            </span>
            {changeLabel && <span className="text-white/70">{changeLabel}</span>}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'bordered') {
    return (
      <div className={`${config.padding} bg-white dark:bg-card border-2 border-[#D3000D] dark:border-[#D70025] rounded-xl`}>
        <div className="flex items-start justify-between mb-3">
          <p className={`${config.label} text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wide`}>
            {label}
          </p>
          {icon && <div className="text-[#D3000D] dark:text-[#D70025]">{icon}</div>}
        </div>
        <p className={`${config.value} font-bold text-[#09082F] dark:text-white mb-2`}>
          {value}
        </p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 ${config.change} ${getTrendColor()}`}>
            {getTrendIcon()}
            <span className="font-medium">
              {change > 0 ? '+' : ''}
              {change}%
            </span>
            {changeLabel && (
              <span className="text-gray-500 dark:text-gray-400">{changeLabel}</span>
            )}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <div className={config.padding}>
        <p className={`${config.label} text-gray-600 dark:text-gray-400 font-medium mb-2`}>
          {label}
        </p>
        <div className="flex items-baseline gap-2">
          <p className={`${config.value} font-bold text-[#09082F] dark:text-white`}>{value}</p>
          {change !== undefined && (
            <span className={`${config.change} ${getTrendColor()} font-medium`}>
              {change > 0 ? '+' : ''}
              {change}%
            </span>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={`${config.padding} bg-white dark:bg-card rounded-xl shadow-md dark:shadow-[var(--shadow-dark-300)] border border-gray-200 dark:border-border`}>
      <div className="flex items-start justify-between mb-3">
        <p className={`${config.label} text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wide`}>
          {label}
        </p>
        {icon && (
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D3000D]/10 to-[#D70025]/10 flex items-center justify-center text-[#D3000D] dark:text-[#D70025]">
            {icon}
          </div>
        )}
      </div>
      <p className={`${config.value} font-bold text-[#09082F] dark:text-white mb-2`}>{value}</p>
      {change !== undefined && (
        <div className={`flex items-center gap-1 ${config.change} ${getTrendColor()}`}>
          {getTrendIcon()}
          <span className="font-medium">
            {change > 0 ? '+' : ''}
            {change}%
          </span>
          {changeLabel && (
            <span className="text-gray-500 dark:text-gray-400">{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * StatsGrid - Grid of stat cards
 */
export const StatsGrid = ({
  stats,
  columns = 4,
  variant = 'default',
  size = 'md',
}: {
  stats: Array<{
    label: string;
    value: string | number;
    change?: number;
    changeLabel?: string;
    icon?: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
  }>;
  columns?: 2 | 3 | 4;
  variant?: 'default' | 'gradient' | 'bordered' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} variant={variant} size={size} />
      ))}
    </div>
  );
};

/**
 * MetricBar - Horizontal metric with progress bar
 */
export const MetricBar = ({
  label,
  value,
  max,
  showPercentage = true,
  color = 'red',
  size = 'md',
}: {
  label: string;
  value: number;
  max: number;
  showPercentage?: boolean;
  color?: 'red' | 'blue' | 'green' | 'yellow';
  size?: 'sm' | 'md' | 'lg';
}) => {
  const percentage = Math.min((value / max) * 100, 100);

  const sizes = {
    sm: { label: 'text-xs', value: 'text-sm', bar: 'h-1' },
    md: { label: 'text-sm', value: 'text-base', bar: 'h-2' },
    lg: { label: 'text-base', value: 'text-lg', bar: 'h-3' },
  };

  const colors = {
    red: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    yellow: 'bg-yellow-600',
  };

  const config = sizes[size];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className={`${config.label} font-medium text-gray-700 dark:text-gray-300`}>
          {label}
        </span>
        <span className={`${config.value} font-bold text-gray-900 dark:text-white`}>
          {value.toLocaleString()}
          {showPercentage && <span className="text-gray-500 dark:text-gray-400 ml-1">/ {max.toLocaleString()}</span>}
        </span>
      </div>
      <div className={`w-full ${config.bar} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
        <div
          className={`${config.bar} ${colors[color]} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

/**
 * CompactStat - Inline compact stat
 */
export const CompactStat = ({
  icon,
  value,
  label,
  trend,
}: {
  icon?: React.ReactNode;
  value: string | number;
  label: string;
  trend?: 'up' | 'down';
}) => {
  return (
    <div className="flex items-center gap-3">
      {icon && (
        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400">
          {icon}
        </div>
      )}
      <div>
        <div className="flex items-baseline gap-2">
          <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
          {trend && (
            <span className={`text-xs ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      </div>
    </div>
  );
};

/**
 * StatComparison - Compare two stats side by side
 */
export const StatComparison = ({
  label,
  current,
  previous,
  format = 'number',
}: {
  label: string;
  current: number;
  previous: number;
  format?: 'number' | 'currency' | 'percentage';
}) => {
  const change = current - previous;
  const changePercentage = previous !== 0 ? ((change / previous) * 100).toFixed(1) : '0';

  const formatValue = (value: number) => {
    if (format === 'currency') return `$${value.toLocaleString()}`;
    if (format === 'percentage') return `${value}%`;
    return value.toLocaleString();
  };

  return (
    <div className="bg-white dark:bg-card rounded-lg p-6 border border-gray-200 dark:border-border">
      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">{label}</p>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Current</p>
          <p className="text-2xl font-bold text-[#09082F] dark:text-white">
            {formatValue(current)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Previous</p>
          <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">
            {formatValue(previous)}
          </p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-border">
        <div className={`flex items-center gap-2 ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span className="font-bold">
            {change >= 0 ? '+' : ''}
            {change.toLocaleString()}
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            ({changePercentage}%)
          </span>
        </div>
      </div>
    </div>
  );
};
