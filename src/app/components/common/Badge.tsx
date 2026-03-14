import React from 'react';
import { X } from 'lucide-react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outlined' | 'soft' | 'gradient' | 'dot';
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'gray' | 'navy';
  size?: 'sm' | 'md' | 'lg';
  rounded?: 'sm' | 'md' | 'full';
  icon?: React.ReactNode;
  onRemove?: () => void;
  pulse?: boolean;
}

/**
 * Badge - Status badge with NovaNews branding
 */
export const Badge = ({
  children,
  variant = 'default',
  color = 'red',
  size = 'md',
  rounded = 'md',
  icon,
  onRemove,
  pulse = false,
}: BadgeProps) => {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const roundness = {
    sm: 'rounded',
    md: 'rounded-lg',
    full: 'rounded-full',
  };

  const colors = {
    red: {
      default: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white',
      outlined: 'border-2 border-[#D3000D] dark:border-[#D70025] text-[#D3000D] dark:text-[#D70025]',
      soft: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
      dot: 'bg-red-600',
    },
    blue: {
      default: 'bg-blue-600 text-white',
      outlined: 'border-2 border-blue-600 text-blue-600 dark:text-blue-400',
      soft: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
      dot: 'bg-blue-600',
    },
    green: {
      default: 'bg-green-600 text-white',
      outlined: 'border-2 border-green-600 text-green-600 dark:text-green-400',
      soft: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      dot: 'bg-green-600',
    },
    yellow: {
      default: 'bg-yellow-600 text-white',
      outlined: 'border-2 border-yellow-600 text-yellow-600 dark:text-yellow-400',
      soft: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
      dot: 'bg-yellow-600',
    },
    purple: {
      default: 'bg-purple-600 text-white',
      outlined: 'border-2 border-purple-600 text-purple-600 dark:text-purple-400',
      soft: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      dot: 'bg-purple-600',
    },
    gray: {
      default: 'bg-gray-600 text-white',
      outlined: 'border-2 border-gray-600 text-gray-600 dark:text-gray-400',
      soft: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
      dot: 'bg-gray-600',
    },
    navy: {
      default: 'bg-[#09082F] dark:bg-[#11104D] text-white',
      outlined: 'border-2 border-[#09082F] dark:border-[#11104D] text-[#09082F] dark:text-[#11104D]',
      soft: 'bg-[#09082F]/10 dark:bg-[#11104D]/30 text-[#09082F] dark:text-[#11104D]',
      dot: 'bg-[#09082F] dark:bg-[#11104D]',
    },
  };

  if (variant === 'dot') {
    return (
      <span className="inline-flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${colors[color].dot} ${pulse ? 'animate-pulse' : ''}`} />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {children}
        </span>
      </span>
    );
  }

  if (variant === 'gradient' && color === 'red') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 ${sizes[size]} ${roundness[rounded]} bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold shadow-md`}
      >
        {icon}
        {children}
        {onRemove && (
          <button
            onClick={onRemove}
            className="ml-1 hover:bg-white/20 rounded-full p-0.5 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </span>
    );
  }

  const colorClass = variant === 'outlined' ? colors[color].outlined : variant === 'soft' ? colors[color].soft : colors[color].default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${sizes[size]} ${roundness[rounded]} ${colorClass} font-medium`}
    >
      {icon}
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </span>
  );
};

/**
 * StatusBadge - Pre-configured status badges
 */
export const StatusBadge = ({
  status,
  size = 'md',
}: {
  status: 'active' | 'inactive' | 'pending' | 'success' | 'error' | 'warning';
  size?: 'sm' | 'md' | 'lg';
}) => {
  const statuses = {
    active: { label: 'Active', color: 'green' as const, pulse: true },
    inactive: { label: 'Inactive', color: 'gray' as const, pulse: false },
    pending: { label: 'Pending', color: 'yellow' as const, pulse: true },
    success: { label: 'Success', color: 'green' as const, pulse: false },
    error: { label: 'Error', color: 'red' as const, pulse: false },
    warning: { label: 'Warning', color: 'yellow' as const, pulse: false },
  };

  const config = statuses[status];

  return (
    <Badge variant="dot" color={config.color} size={size} pulse={config.pulse}>
      {config.label}
    </Badge>
  );
};

/**
 * TagGroup - Group of removable tags
 */
export const TagGroup = ({
  tags,
  onRemove,
  color = 'gray',
  variant = 'soft',
}: {
  tags: string[];
  onRemove?: (tag: string) => void;
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'gray' | 'navy';
  variant?: 'default' | 'outlined' | 'soft';
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <Badge
          key={index}
          variant={variant}
          color={color}
          size="sm"
          rounded="full"
          onRemove={onRemove ? () => onRemove(tag) : undefined}
        >
          {tag}
        </Badge>
      ))}
    </div>
  );
};

/**
 * NotificationBadge - Notification count badge
 */
export const NotificationBadge = ({
  count,
  max = 99,
  variant = 'default',
  position = 'top-right',
  children,
}: {
  count: number;
  max?: number;
  variant?: 'default' | 'dot';
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  children?: React.ReactNode;
}) => {
  const positions = {
    'top-right': '-top-1 -right-1',
    'top-left': '-top-1 -left-1',
    'bottom-right': '-bottom-1 -right-1',
    'bottom-left': '-bottom-1 -left-1',
  };

  const displayCount = count > max ? `${max}+` : count.toString();

  if (variant === 'dot') {
    return (
      <div className="relative inline-block">
        {children}
        {count > 0 && (
          <span className={`absolute ${positions[position]} w-2 h-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full animate-pulse`} />
        )}
      </div>
    );
  }

  return (
    <div className="relative inline-block">
      {children}
      {count > 0 && (
        <span
          className={`absolute ${positions[position]} min-w-[1.25rem] h-5 px-1 flex items-center justify-center bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold rounded-full shadow-md`}
        >
          {displayCount}
        </span>
      )}
    </div>
  );
};

/**
 * CategoryBadge - Category/section badge with icon
 */
export const CategoryBadge = ({
  category,
  icon,
  href,
  variant = 'soft',
}: {
  category: string;
  icon?: React.ReactNode;
  href?: string;
  variant?: 'default' | 'outlined' | 'soft' | 'gradient';
}) => {
  const BadgeContent = () => (
    <Badge variant={variant} color="red" size="sm" rounded="full" icon={icon}>
      {category.toUpperCase()}
    </Badge>
  );

  if (href) {
    return (
      <a href={href} className="inline-block hover:opacity-80 transition-opacity">
        <BadgeContent />
      </a>
    );
  }

  return <BadgeContent />;
};
