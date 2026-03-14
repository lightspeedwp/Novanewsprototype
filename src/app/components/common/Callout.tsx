import React from 'react';
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Lightbulb,
  Flame,
  Zap,
  Bell,
  Gift,
  Trophy,
  X,
} from 'lucide-react';

interface CalloutProps {
  children: React.ReactNode;
  title?: string;
  variant?: 'info' | 'success' | 'warning' | 'error' | 'tip' | 'hot' | 'new' | 'announcement' | 'gift' | 'achievement';
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  bordered?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Callout - Highlighted information box with NovaNews branding
 */
export const Callout = ({
  children,
  title,
  variant = 'info',
  icon,
  dismissible = false,
  onDismiss,
  bordered = false,
  size = 'md',
}: CalloutProps) => {
  const sizes = {
    sm: 'p-3 text-sm',
    md: 'p-4 text-base',
    lg: 'p-6 text-lg',
  };

  const variants = {
    info: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      icon: <Info size={20} />,
      iconColor: 'text-blue-600 dark:text-blue-400',
      textColor: 'text-blue-900 dark:text-blue-100',
      titleColor: 'text-blue-900 dark:text-blue-100',
    },
    success: {
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      icon: <CheckCircle2 size={20} />,
      iconColor: 'text-green-600 dark:text-green-400',
      textColor: 'text-green-900 dark:text-green-100',
      titleColor: 'text-green-900 dark:text-green-100',
    },
    warning: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-200 dark:border-yellow-800',
      icon: <AlertTriangle size={20} />,
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      textColor: 'text-yellow-900 dark:text-yellow-100',
      titleColor: 'text-yellow-900 dark:text-yellow-100',
    },
    error: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-200 dark:border-red-800',
      icon: <AlertCircle size={20} />,
      iconColor: 'text-red-600 dark:text-red-400',
      textColor: 'text-red-900 dark:text-red-100',
      titleColor: 'text-red-900 dark:text-red-100',
    },
    tip: {
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-200 dark:border-purple-800',
      icon: <Lightbulb size={20} />,
      iconColor: 'text-purple-600 dark:text-purple-400',
      textColor: 'text-purple-900 dark:text-purple-100',
      titleColor: 'text-purple-900 dark:text-purple-100',
    },
    hot: {
      bg: 'bg-gradient-to-r from-[#D3000D]/10 to-[#D70025]/10 dark:from-[#D3000D]/20 dark:to-[#D70025]/20',
      border: 'border-[#D3000D] dark:border-[#D70025]',
      icon: <Flame size={20} />,
      iconColor: 'text-[#D3000D] dark:text-[#D70025]',
      textColor: 'text-[#09082F] dark:text-white',
      titleColor: 'text-[#D3000D] dark:text-[#D70025]',
    },
    new: {
      bg: 'bg-gradient-to-r from-[#D3000D]/10 to-[#D70025]/10 dark:from-[#D3000D]/20 dark:to-[#D70025]/20',
      border: 'border-[#D3000D] dark:border-[#D70025]',
      icon: <Zap size={20} />,
      iconColor: 'text-[#D3000D] dark:text-[#D70025]',
      textColor: 'text-[#09082F] dark:text-white',
      titleColor: 'text-[#D3000D] dark:text-[#D70025]',
    },
    announcement: {
      bg: 'bg-gradient-to-r from-[#D3000D]/10 to-[#D70025]/10 dark:from-[#D3000D]/20 dark:to-[#D70025]/20',
      border: 'border-[#D3000D] dark:border-[#D70025]',
      icon: <Bell size={20} />,
      iconColor: 'text-[#D3000D] dark:text-[#D70025]',
      textColor: 'text-[#09082F] dark:text-white',
      titleColor: 'text-[#D3000D] dark:text-[#D70025]',
    },
    gift: {
      bg: 'bg-pink-50 dark:bg-pink-900/20',
      border: 'border-pink-200 dark:border-pink-800',
      icon: <Gift size={20} />,
      iconColor: 'text-pink-600 dark:text-pink-400',
      textColor: 'text-pink-900 dark:text-pink-100',
      titleColor: 'text-pink-900 dark:text-pink-100',
    },
    achievement: {
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      border: 'border-amber-200 dark:border-amber-800',
      icon: <Trophy size={20} />,
      iconColor: 'text-amber-600 dark:text-amber-400',
      textColor: 'text-amber-900 dark:text-amber-100',
      titleColor: 'text-amber-900 dark:text-amber-100',
    },
  };

  const config = variants[variant];

  return (
    <div
      className={`${sizes[size]} ${config.bg} ${
        bordered ? `border-l-4 ${config.border}` : ''
      } rounded-lg flex gap-3`}
    >
      {/* Icon */}
      <div className={`flex-shrink-0 ${config.iconColor}`}>
        {icon || config.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {title && (
          <p className={`font-bold mb-1 ${config.titleColor}`}>{title}</p>
        )}
        <div className={`${config.textColor} leading-relaxed`}>{children}</div>
      </div>

      {/* Dismiss button */}
      {dismissible && (
        <button
          onClick={onDismiss}
          className={`flex-shrink-0 ${config.iconColor} hover:opacity-70 transition-opacity`}
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

/**
 * InfoBox - Pre-styled info callout
 */
export const InfoBox = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <Callout variant="info" title={title} bordered>
    {children}
  </Callout>
);

/**
 * SuccessBox - Pre-styled success callout
 */
export const SuccessBox = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <Callout variant="success" title={title} bordered>
    {children}
  </Callout>
);

/**
 * WarningBox - Pre-styled warning callout
 */
export const WarningBox = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <Callout variant="warning" title={title} bordered>
    {children}
  </Callout>
);

/**
 * ErrorBox - Pre-styled error callout
 */
export const ErrorBox = ({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <Callout variant="error" title={title} bordered>
    {children}
  </Callout>
);

/**
 * TipBox - Pre-styled tip callout
 */
export const TipBox = ({
  title = 'Tip',
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) => (
  <Callout variant="tip" title={title} bordered>
    {children}
  </Callout>
);

/**
 * AnnouncementBanner - Full-width announcement banner
 */
export const AnnouncementBanner = ({
  children,
  dismissible = true,
  onDismiss,
}: {
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}) => (
  <div className="bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white">
    <div className="alignwide py-3 px-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Bell size={20} />
        <div className="text-sm font-medium">{children}</div>
      </div>
      {dismissible && (
        <button
          onClick={onDismiss}
          className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  </div>
);

/**
 * PromoBox - Promotional callout with CTA
 */
export const PromoBox = ({
  title,
  description,
  buttonText,
  onButtonClick,
  icon,
}: {
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
  icon?: React.ReactNode;
}) => (
  <div className="bg-gradient-to-br from-[#D3000D] to-[#D70025] text-white rounded-xl p-6">
    <div className="flex items-start gap-4">
      {icon && (
        <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="flex-1">
        <h3 className="text-xl font-bold mb-2 font-heading">{title}</h3>
        <p className="text-white/90 mb-4 leading-relaxed">{description}</p>
        <button
          onClick={onButtonClick}
          className="px-6 py-2 bg-white text-[#D3000D] font-bold rounded-lg hover:bg-gray-100 transition-colors"
        >
          {buttonText}
        </button>
      </div>
    </div>
  </div>
);
