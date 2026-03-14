import React, { useState, useEffect } from 'react';
import { X, Sparkles, Info, AlertCircle, Megaphone } from 'lucide-react';
import { Link } from './SafeLink';

interface AnnouncementBannerProps {
  message: string;
  ctaText?: string;
  ctaLink?: string;
  variant?: 'nova' | 'info' | 'warning' | 'success';
  dismissible?: boolean;
  storageKey?: string;
}

/**
 * AnnouncementBanner - Site-wide announcement banner with NovaNews branding
 * Displays at the top of the page and can be dismissed
 */
export const AnnouncementBanner = ({
  message,
  ctaText,
  ctaLink,
  variant = 'nova',
  dismissible = true,
  storageKey = 'announcement-dismissed',
}: AnnouncementBannerProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if banner was previously dismissed
    if (dismissible && storageKey) {
      const dismissed = localStorage.getItem(storageKey);
      setVisible(!dismissed);
    } else {
      setVisible(true);
    }
  }, [dismissible, storageKey]);

  const handleDismiss = () => {
    setVisible(false);
    if (storageKey) {
      localStorage.setItem(storageKey, 'true');
    }
  };

  if (!visible) return null;

  // Variant styling
  const variantStyles = {
    nova: {
      bg: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
      text: 'text-white',
      icon: Sparkles,
    },
    info: {
      bg: 'bg-blue-600',
      text: 'text-white',
      icon: Info,
    },
    warning: {
      bg: 'bg-amber-500',
      text: 'text-white',
      icon: AlertCircle,
    },
    success: {
      bg: 'bg-green-600',
      text: 'text-white',
      icon: Megaphone,
    },
  };

  const style = variantStyles[variant];
  const Icon = style.icon;

  return (
    <div className={`${style.bg} ${style.text} relative z-50 shadow-md`}>
      <div className="alignwide px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Icon size={20} className="flex-shrink-0 animate-pulse" />
            <p className="text-sm font-medium flex-1">
              {message}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {ctaText && ctaLink && (
              <Link
                to={ctaLink}
                className="text-sm font-bold bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded-md transition-colors whitespace-nowrap backdrop-blur-sm border border-white/30"
              >
                {ctaText}
              </Link>
            )}

            {dismissible && (
              <button
                onClick={handleDismiss}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                aria-label="Dismiss announcement"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * FloatingAnnouncementCard - Floating card for promotions/announcements
 * Appears in bottom-right corner
 */
export const FloatingAnnouncementCard = ({
  title,
  message,
  ctaText,
  ctaLink,
  onClose,
}: {
  title: string;
  message: string;
  ctaText?: string;
  ctaLink?: string;
  onClose?: () => void;
}) => {
  const [visible, setVisible] = useState(true);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Entrance animation
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setAnimate(false);
    setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, 200);
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 max-w-sm bg-white dark:bg-card shadow-2xl dark:shadow-[var(--shadow-dark-500)] rounded-xl border border-gray-200 dark:border-border overflow-hidden z-50 transition-all duration-200 ${
        animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {/* Gradient accent */}
      <div className="h-1 bg-gradient-to-r from-[#D3000D] to-[#D70025]"></div>
      
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-lg flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <h3 className="font-heading font-bold text-[#09082F] dark:text-white">
              {title}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          {message}
        </p>

        {ctaText && ctaLink && (
          <Link
            to={ctaLink}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold px-4 py-2 rounded-lg text-sm hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] transition-all"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
};