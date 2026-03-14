import React from 'react';
import { X, Info, CheckCircle2, AlertTriangle, AlertCircle, Lightbulb, Megaphone } from 'lucide-react';

interface AlertProps {
  type?: 'info' | 'success' | 'warning' | 'error' | 'tip' | 'announcement';
  title?: string;
  message: string | React.ReactNode;
  onClose?: () => void;
  variant?: 'default' | 'filled' | 'outlined' | 'minimal';
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Alert - Alert/notification component with NovaNews branding
 */
export const Alert = ({
  type = 'info',
  title,
  message,
  onClose,
  variant = 'default',
  icon,
  action,
}: AlertProps) => {
  const configs = {
    info: {
      icon: icon || <Info size={20} />,
      color: 'blue',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      text: 'text-blue-900 dark:text-blue-200',
      iconBg: 'bg-blue-100 dark:bg-blue-800',
      iconText: 'text-blue-600 dark:text-blue-400',
      filledBg: 'bg-blue-600',
      filledText: 'text-white',
    },
    success: {
      icon: icon || <CheckCircle2 size={20} />,
      color: 'green',
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      text: 'text-green-900 dark:text-green-200',
      iconBg: 'bg-green-100 dark:bg-green-800',
      iconText: 'text-green-600 dark:text-green-400',
      filledBg: 'bg-green-600',
      filledText: 'text-white',
    },
    warning: {
      icon: icon || <AlertTriangle size={20} />,
      color: 'yellow',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
      border: 'border-yellow-200 dark:border-yellow-800',
      text: 'text-yellow-900 dark:text-yellow-200',
      iconBg: 'bg-yellow-100 dark:bg-yellow-800',
      iconText: 'text-yellow-600 dark:text-yellow-400',
      filledBg: 'bg-yellow-600',
      filledText: 'text-white',
    },
    error: {
      icon: icon || <AlertCircle size={20} />,
      color: 'red',
      bg: 'bg-red-50 dark:bg-red-900/20',
      border: 'border-red-200 dark:border-red-800',
      text: 'text-red-900 dark:text-red-200',
      iconBg: 'bg-red-100 dark:bg-red-800',
      iconText: 'text-red-600 dark:text-red-400',
      filledBg: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
      filledText: 'text-white',
    },
    tip: {
      icon: icon || <Lightbulb size={20} />,
      color: 'purple',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-200 dark:border-purple-800',
      text: 'text-purple-900 dark:text-purple-200',
      iconBg: 'bg-purple-100 dark:bg-purple-800',
      iconText: 'text-purple-600 dark:text-purple-400',
      filledBg: 'bg-purple-600',
      filledText: 'text-white',
    },
    announcement: {
      icon: icon || <Megaphone size={20} />,
      color: 'navy',
      bg: 'bg-[#09082F]/5 dark:bg-[#09082F]/20',
      border: 'border-[#09082F]/20 dark:border-[#11104D]',
      text: 'text-[#09082F] dark:text-white',
      iconBg: 'bg-gradient-to-br from-[#D3000D] to-[#D70025]',
      iconText: 'text-white',
      filledBg: 'bg-gradient-to-r from-[#09082F] to-[#11104D]',
      filledText: 'text-white',
    },
  };

  const config = configs[type];

  if (variant === 'minimal') {
    return (
      <div className={`flex items-start gap-3 p-4 ${config.text}`}>
        <div className={`flex-shrink-0 ${config.iconText}`}>{config.icon}</div>
        <div className="flex-1">
          {title && <p className="font-bold mb-1">{title}</p>}
          <div className="text-sm">{message}</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>
    );
  }

  if (variant === 'outlined') {
    return (
      <div className={`flex items-start gap-3 p-4 border-2 rounded-lg ${config.border} ${config.text} bg-white dark:bg-card`}>
        <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${config.iconBg} ${config.iconText} flex items-center justify-center`}>
          {config.icon}
        </div>
        <div className="flex-1">
          {title && <p className="font-bold mb-1">{title}</p>}
          <div className="text-sm leading-relaxed">{message}</div>
          {action && (
            <button
              onClick={action.onClick}
              className={`mt-3 text-sm font-bold ${config.iconText} hover:underline`}
            >
              {action.label} →
            </button>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>
    );
  }

  if (variant === 'filled') {
    return (
      <div className={`flex items-start gap-3 p-4 rounded-lg ${config.filledBg} ${config.filledText} shadow-lg`}>
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
          {config.icon}
        </div>
        <div className="flex-1">
          {title && <p className="font-bold mb-1">{title}</p>}
          <div className="text-sm leading-relaxed opacity-95">{message}</div>
          {action && (
            <button
              onClick={action.onClick}
              className="mt-3 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-bold transition-colors"
            >
              {action.label}
            </button>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity"
          >
            <X size={18} />
          </button>
        )}
      </div>
    );
  }

  // Default variant
  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg ${config.bg} ${config.border} border ${config.text}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${config.iconBg} ${config.iconText} flex items-center justify-center`}>
        {config.icon}
      </div>
      <div className="flex-1">
        {title && <p className="font-bold mb-1">{title}</p>}
        <div className="text-sm leading-relaxed">{message}</div>
        {action && (
          <button
            onClick={action.onClick}
            className={`mt-3 text-sm font-bold ${config.iconText} hover:underline`}
          >
            {action.label} →
          </button>
        )}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

/**
 * AlertBanner - Full-width banner alert
 */
export const AlertBanner = ({
  type = 'info',
  message,
  onClose,
  action,
}: {
  type?: 'info' | 'success' | 'warning' | 'error' | 'announcement';
  message: string | React.ReactNode;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}) => {
  const configs = {
    info: {
      icon: <Info size={20} />,
      bg: 'bg-blue-600',
    },
    success: {
      icon: <CheckCircle2 size={20} />,
      bg: 'bg-green-600',
    },
    warning: {
      icon: <AlertTriangle size={20} />,
      bg: 'bg-yellow-600',
    },
    error: {
      icon: <AlertCircle size={20} />,
      bg: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
    },
    announcement: {
      icon: <Megaphone size={20} />,
      bg: 'bg-gradient-to-r from-[#09082F] to-[#11104D]',
    },
  };

  const config = configs[type];

  return (
    <div className={`${config.bg} text-white`}>
      <div className="alignwide">
        <div className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex-shrink-0">{config.icon}</div>
            <div className="text-sm font-medium">{message}</div>
          </div>
          <div className="flex items-center gap-3">
            {action && (
              <button
                onClick={action.onClick}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-bold transition-colors whitespace-nowrap"
              >
                {action.label}
              </button>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity p-1"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
