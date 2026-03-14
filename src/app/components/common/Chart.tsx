import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ChartData {
  label: string;
  value: number;
  color?: string;
}

/**
 * BarChart - Simple bar chart with NovaNews branding
 */
export const BarChart = ({
  data,
  height = '300px',
  showValues = true,
  horizontal = false,
}: {
  data: ChartData[];
  height?: string;
  showValues?: boolean;
  horizontal?: boolean;
}) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  if (horizontal) {
    return (
      <div className="space-y-4" style={{ height }}>
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-24 text-sm text-gray-700 dark:text-gray-300 truncate">
              {item.label}
            </div>
            <div className="flex-1 flex items-center gap-2">
              <div className="flex-1 h-8 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] transition-all flex items-center justify-end pr-2"
                  style={{ width: `${(item.value / maxValue) * 100}%` }}
                >
                  {showValues && (
                    <span className="text-xs font-bold text-white">
                      {item.value}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-end justify-between gap-2" style={{ height }}>
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center gap-2">
          <div className="flex-1 w-full flex flex-col justify-end">
            <div
              className="w-full bg-gradient-to-t from-[#D3000D] to-[#D70025] rounded-t-lg relative group transition-all hover:opacity-80"
              style={{ height: `${(item.value / maxValue) * 100}%` }}
            >
              {showValues && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-700 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.value}
                </div>
              )}
            </div>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 text-center truncate w-full">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * LineChart - Simple line chart
 */
export const LineChart = ({
  data,
  height = '200px',
}: {
  data: ChartData[];
  height?: string;
}) => {
  const maxValue = Math.max(...data.map((d) => d.value));
  const points = data
    .map((item, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - (item.value / maxValue) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="relative" style={{ height }}>
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="100"
            y2={y}
            stroke="currentColor"
            strokeWidth="0.2"
            className="text-gray-300 dark:text-gray-600"
          />
        ))}

        {/* Area under line */}
        <polygon
          points={`0,100 ${points} 100,100`}
          fill="url(#gradient)"
          opacity="0.2"
        />

        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points */}
        {data.map((item, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 100 - (item.value / maxValue) * 100;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="2"
              fill="#D3000D"
              className="hover:r-3 transition-all"
            />
          );
        })}

        {/* Gradient */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D3000D" />
            <stop offset="100%" stopColor="#D70025" />
          </linearGradient>
        </defs>
      </svg>

      {/* Labels */}
      <div className="flex justify-between mt-2">
        {data.map((item, index) => (
          <div key={index} className="text-xs text-gray-600 dark:text-gray-400">
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * PieChart - Simple pie chart
 */
export const PieChart = ({
  data,
  size = 200,
  showLegend = true,
}: {
  data: ChartData[];
  size?: number;
  showLegend?: boolean;
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = [
    '#D3000D',  // Nova News Primary Red
    '#D70025',  // Nova News Primary Hover
    '#09082F',  // Nova News Brand Navy
    '#11104D',  // Nova News Navy Light
    '#E83050',  // Accent Pink (dark mode link red)
    '#F06560',  // Light Coral Accent
  ];

  let currentAngle = -90;
  const slices = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;

    currentAngle = endAngle;

    const startX = 50 + 45 * Math.cos((startAngle * Math.PI) / 180);
    const startY = 50 + 45 * Math.sin((startAngle * Math.PI) / 180);
    const endX = 50 + 45 * Math.cos((endAngle * Math.PI) / 180);
    const endY = 50 + 45 * Math.sin((endAngle * Math.PI) / 180);

    const largeArc = angle > 180 ? 1 : 0;

    const pathData = [
      `M 50 50`,
      `L ${startX} ${startY}`,
      `A 45 45 0 ${largeArc} 1 ${endX} ${endY}`,
      `Z`,
    ].join(' ');

    return {
      ...item,
      pathData,
      color: item.color || colors[index % colors.length],
      percentage,
    };
  });

  return (
    <div className="flex flex-col md:flex-row items-center gap-6">
      {/* Chart */}
      <svg width={size} height={size} viewBox="0 0 100 100" className="flex-shrink-0">
        {slices.map((slice, index) => (
          <g key={index}>
            <path
              d={slice.pathData}
              fill={slice.color}
              className="hover:opacity-80 transition-opacity cursor-pointer"
            />
          </g>
        ))}

        {/* Center circle */}
        <circle cx="50" cy="50" r="25" fill="white" className="dark:fill-gray-900" />
      </svg>

      {/* Legend */}
      {showLegend && (
        <div className="space-y-2">
          {slices.map((slice, index) => (
            <div key={index} className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: slice.color }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {slice.label}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {slice.value} ({slice.percentage.toFixed(1)}%)
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * StatCard - Stat card with trend (NovaNews analytics)
 */
export const StatCard = ({
  label,
  value,
  change,
  trend,
  icon,
}: {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
}) => {
  const trendIcons = {
    up: <TrendingUp size={16} />,
    down: <TrendingDown size={16} />,
    neutral: <Minus size={16} />,
  };

  const trendColors = {
    up: 'text-green-600 dark:text-green-400',
    down: 'text-red-600 dark:text-red-400',
    neutral: 'text-gray-600 dark:text-gray-400',
  };

  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {label}
        </p>
        {icon && (
          <div className="p-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-lg text-white">
            {icon}
          </div>
        )}
      </div>

      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {value}
      </p>

      {change !== undefined && trend && (
        <div className={`flex items-center gap-1 text-sm ${trendColors[trend]}`}>
          {trendIcons[trend]}
          <span className="font-medium">
            {change > 0 ? '+' : ''}
            {change}%
          </span>
          <span className="text-gray-500 dark:text-gray-500">vs last period</span>
        </div>
      )}
    </div>
  );
};

/**
 * ProgressRing - Circular progress chart
 */
export const ProgressRing = ({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  label,
  showValue = true,
}: {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  showValue?: boolean;
}) => {
  const percentage = (value / max) * 100;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-gray-700"
        />

        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ring-gradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />

        {/* Gradient */}
        <defs>
          <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D3000D" />
            <stop offset="100%" stopColor="#D70025" />
          </linearGradient>
        </defs>

        {/* Center text */}
        {showValue && (
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            className="fill-gray-900 dark:fill-white text-xl font-bold transform rotate-90"
            transform={`rotate(90 ${size / 2} ${size / 2})`}
          >
            {Math.round(percentage)}%
          </text>
        )}
      </svg>

      {label && (
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          {label}
        </p>
      )}
    </div>
  );
};

/**
 * SparklineChart - Mini line chart for trends
 */
export const SparklineChart = ({
  data,
  trend,
  height = '40px',
}: {
  data: number[];
  trend?: 'up' | 'down' | 'neutral';
  height?: string;
}) => {
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = range > 0 ? 100 - ((value - minValue) / range) * 100 : 50;
      return `${x},${y}`;
    })
    .join(' ');

  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600',
  };

  const color = trend ? trendColors[trend] : 'text-[#D3000D]';

  return (
    <svg className={`w-full ${color}`} style={{ height }} viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * ComparisonChart - Side-by-side comparison bars
 */
export const ComparisonChart = ({
  data,
}: {
  data: Array<{
    label: string;
    valueA: number;
    valueB: number;
    labelA?: string;
    labelB?: string;
  }>;
}) => {
  const maxValue = Math.max(...data.flatMap((d) => [d.valueA, d.valueB]));

  return (
    <div className="space-y-6">
      {data.map((item, index) => (
        <div key={index}>
          <div className="text-sm font-medium text-gray-900 dark:text-white mb-2">
            {item.label}
          </div>

          <div className="space-y-2">
            {/* Value A */}
            <div className="flex items-center gap-3">
              <div className="w-16 text-xs text-gray-600 dark:text-gray-400">
                {item.labelA || 'A'}
              </div>
              <div className="flex-1 h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025] flex items-center justify-end pr-2"
                  style={{ width: `${(item.valueA / maxValue) * 100}%` }}
                >
                  <span className="text-xs font-bold text-white">
                    {item.valueA}
                  </span>
                </div>
              </div>
            </div>

            {/* Value B */}
            <div className="flex items-center gap-3">
              <div className="w-16 text-xs text-gray-600 dark:text-gray-400">
                {item.labelB || 'B'}
              </div>
              <div className="flex-1 h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gray-400 dark:bg-gray-500 flex items-center justify-end pr-2"
                  style={{ width: `${(item.valueB / maxValue) * 100}%` }}
                >
                  <span className="text-xs font-bold text-white">
                    {item.valueB}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};