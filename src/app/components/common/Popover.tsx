import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

interface PopoverProps {
  trigger: React.ReactNode;
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  triggerOn?: 'click' | 'hover';
  showArrow?: boolean;
  offset?: number;
  className?: string;
  closeButton?: boolean;
  maxWidth?: string;
}

/**
 * Popover - Contextual popover with NovaNews branding
 */
export const Popover = ({
  trigger,
  content,
  position = 'bottom',
  align = 'center',
  triggerOn = 'click',
  showArrow = true,
  offset = 8,
  className = '',
  closeButton = false,
  maxWidth = '320px',
}: PopoverProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleTrigger = () => {
    if (triggerOn === 'click') {
      setIsOpen(!isOpen);
    }
  };

  const handleMouseEnter = () => {
    if (triggerOn === 'hover') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (triggerOn === 'hover') {
      timeoutRef.current = setTimeout(() => setIsOpen(false), 100);
    }
  };

  const updatePosition = () => {
    if (!triggerRef.current || !popoverRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const popoverRect = popoverRef.current.getBoundingClientRect();

    let top = 0;
    let left = 0;

    // Calculate position
    switch (position) {
      case 'top':
        top = triggerRect.top - popoverRect.height - offset;
        break;
      case 'bottom':
        top = triggerRect.bottom + offset;
        break;
      case 'left':
        left = triggerRect.left - popoverRect.width - offset;
        top = triggerRect.top + (triggerRect.height - popoverRect.height) / 2;
        break;
      case 'right':
        left = triggerRect.right + offset;
        top = triggerRect.top + (triggerRect.height - popoverRect.height) / 2;
        break;
    }

    // Calculate alignment
    if (position === 'top' || position === 'bottom') {
      switch (align) {
        case 'start':
          left = triggerRect.left;
          break;
        case 'center':
          left = triggerRect.left + (triggerRect.width - popoverRect.width) / 2;
          break;
        case 'end':
          left = triggerRect.right - popoverRect.width;
          break;
      }
    }

    // Keep in viewport
    const padding = 8;
    const maxLeft = window.innerWidth - popoverRect.width - padding;
    const maxTop = window.innerHeight - popoverRect.height - padding;

    left = Math.max(padding, Math.min(left, maxLeft));
    top = Math.max(padding, Math.min(top, maxTop));

    setCoords({ top, left });
  };

  useEffect(() => {
    if (isOpen) {
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);

      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && triggerOn === 'click') {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          popoverRef.current &&
          triggerRef.current &&
          !popoverRef.current.contains(e.target as Node) &&
          !triggerRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, triggerOn]);

  return (
    <>
      <div
        ref={triggerRef}
        onClick={handleTrigger}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          ref={popoverRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            position: 'fixed',
            top: `${coords.top}px`,
            left: `${coords.left}px`,
            maxWidth,
            zIndex: 9999,
          }}
          className={`bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl ${className} animate-fade-in`}
        >
          {closeButton && (
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X size={16} />
            </button>
          )}

          {showArrow && (
            <div
              className="absolute w-0 h-0 border-8 border-solid"
              style={{
                ...(position === 'bottom' && {
                  top: '-8px',
                  left: align === 'start' ? '16px' : align === 'end' ? 'calc(100% - 32px)' : '50%',
                  transform: align === 'center' ? 'translateX(-50%)' : undefined,
                  borderColor: 'transparent transparent white transparent',
                }),
                ...(position === 'top' && {
                  bottom: '-8px',
                  left: align === 'start' ? '16px' : align === 'end' ? 'calc(100% - 32px)' : '50%',
                  transform: align === 'center' ? 'translateX(-50%)' : undefined,
                  borderColor: 'white transparent transparent transparent',
                }),
                ...(position === 'left' && {
                  right: '-8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  borderColor: 'transparent transparent transparent white',
                }),
                ...(position === 'right' && {
                  left: '-8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  borderColor: 'transparent white transparent transparent',
                }),
              }}
            />
          )}

          <div className="p-4">{content}</div>
        </div>
      )}
    </>
  );
};

/**
 * SimplePopover - Basic popover
 */
export const SimplePopover = ({
  trigger,
  content,
}: {
  trigger: React.ReactNode;
  content: React.ReactNode;
}) => {
  return <Popover trigger={trigger} content={content} position="bottom" align="center" />;
};

/**
 * MenuPopover - Menu-style popover
 */
export const MenuPopover = ({
  trigger,
  items,
}: {
  trigger: React.ReactNode;
  items: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    danger?: boolean;
    disabled?: boolean;
  }>;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover
      trigger={trigger}
      triggerOn="click"
      position="bottom"
      align="end"
      showArrow={false}
      className="p-0 min-w-[200px]"
      content={
        <div className="py-1">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                if (!item.disabled) {
                  item.onClick();
                  setIsOpen(false);
                }
              }}
              disabled={item.disabled}
              className={`w-full px-4 py-2 flex items-center gap-3 text-left transition-colors ${
                item.danger
                  ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              } ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''} first:rounded-t-lg last:rounded-b-lg`}
            >
              {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      }
    />
  );
};

/**
 * SharePopover - Share options popover (NovaNews)
 */
export const SharePopover = ({
  trigger,
  url,
  title,
}: {
  trigger: React.ReactNode;
  url: string;
  title: string;
}) => {
  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    const shareUrls: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      return;
    }

    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  return (
    <Popover
      trigger={trigger}
      triggerOn="click"
      position="bottom"
      align="center"
      content={
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
            Share this article
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleShare('facebook')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Facebook
            </button>
            <button
              onClick={() => handleShare('twitter')}
              className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors text-sm font-medium"
            >
              Twitter
            </button>
            <button
              onClick={() => handleShare('whatsapp')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              WhatsApp
            </button>
            <button
              onClick={() => handleShare('email')}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              Email
            </button>
          </div>
          <button
            onClick={() => handleShare('copy')}
            className="w-full px-4 py-2 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm font-medium"
          >
            Copy Link
          </button>
        </div>
      }
    />
  );
};

/**
 * FilterPopover - Filter options popover
 */
export const FilterPopover = ({
  trigger,
  filters,
  onApply,
}: {
  trigger: React.ReactNode;
  filters: React.ReactNode;
  onApply?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover
      trigger={trigger}
      triggerOn="click"
      position="bottom"
      align="end"
      closeButton={true}
      maxWidth="400px"
      content={
        <div className="space-y-4">
          <h3 className="font-bold text-gray-900 dark:text-white">Filters</h3>
          <div>{filters}</div>
          {onApply && (
            <div className="flex justify-end gap-2 pt-3 border-t border-gray-200 dark:border-border">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onApply();
                  setIsOpen(false);
                }}
                className="px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium"
              >
                Apply
              </button>
            </div>
          )}
        </div>
      }
    />
  );
};

/**
 * UserPopover - User profile popover
 */
export const UserPopover = ({
  trigger,
  user,
  onLogout,
}: {
  trigger: React.ReactNode;
  user: {
    name: string;
    email: string;
    avatar?: string;
  };
  onLogout: () => void;
}) => {
  return (
    <Popover
      trigger={trigger}
      triggerOn="click"
      position="bottom"
      align="end"
      showArrow={false}
      className="p-0 min-w-[280px]"
      content={
        <div>
          {/* User Info */}
          <div className="p-4 border-b border-gray-200 dark:border-border">
            <div className="flex items-center gap-3">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025] flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 dark:text-white truncate">
                  {user.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <button className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              Profile Settings
            </button>
            <button className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              My Subscriptions
            </button>
            <button className="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              Saved Articles
            </button>
          </div>

          {/* Logout */}
          <div className="p-2 border-t border-gray-200 dark:border-border">
            <button
              onClick={onLogout}
              className="w-full px-4 py-2 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium"
            >
              Log Out
            </button>
          </div>
        </div>
      }
    />
  );
};

/**
 * ConfirmPopover - Confirmation popover
 */
export const ConfirmPopover = ({
  trigger,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  danger = false,
}: {
  trigger: React.ReactNode;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  danger?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover
      trigger={trigger}
      triggerOn="click"
      position="top"
      align="center"
      maxWidth="320px"
      content={
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{message}</p>
          </div>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {cancelLabel}
            </button>
            <button
              onClick={() => {
                onConfirm();
                setIsOpen(false);
              }}
              className={`px-4 py-2 rounded-lg transition-shadow font-medium ${
                danger
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white hover:shadow-md'
              }`}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      }
    />
  );
};
