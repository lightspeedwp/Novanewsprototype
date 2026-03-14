import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  closeOnOverlay?: boolean;
  showClose?: boolean;
  className?: string;
}

/**
 * Drawer - Sliding panel with NovaNews branding
 */
export const Drawer = ({
  isOpen,
  onClose,
  position = 'right',
  size = 'md',
  title,
  children,
  footer,
  closeOnOverlay = true,
  showClose = true,
  className = '',
}: DrawerProps) => {
  const sizes = {
    left: {
      sm: 'w-64',
      md: 'w-80',
      lg: 'w-96',
      xl: 'w-[480px]',
      full: 'w-full',
    },
    right: {
      sm: 'w-64',
      md: 'w-80',
      lg: 'w-96',
      xl: 'w-[480px]',
      full: 'w-full',
    },
    top: {
      sm: 'h-64',
      md: 'h-80',
      lg: 'h-96',
      xl: 'h-[480px]',
      full: 'h-full',
    },
    bottom: {
      sm: 'h-64',
      md: 'h-80',
      lg: 'h-96',
      xl: 'h-[480px]',
      full: 'h-full',
    },
  };

  const positions = {
    left: 'left-0 top-0 bottom-0',
    right: 'right-0 top-0 bottom-0',
    top: 'top-0 left-0 right-0',
    bottom: 'bottom-0 left-0 right-0',
  };

  const transforms = {
    left: isOpen ? 'translate-x-0' : '-translate-x-full',
    right: isOpen ? 'translate-x-0' : 'translate-x-full',
    top: isOpen ? 'translate-y-0' : '-translate-y-full',
    bottom: isOpen ? 'translate-y-0' : 'translate-y-full',
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeOnOverlay ? onClose : undefined}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed ${positions[position]} ${sizes[position][size]} bg-white dark:bg-card border-gray-200 dark:border-border z-50 flex flex-col shadow-2xl transition-transform duration-300 ${transforms[position]} ${
          position === 'left' ? 'border-r' : position === 'right' ? 'border-l' : position === 'top' ? 'border-b' : 'border-t'
        } ${className}`}
      >
        {/* Header */}
        {(title || showClose) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-border flex-shrink-0">
            {title && (
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {title}
              </h2>
            )}
            {showClose && (
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ml-auto"
              >
                <X size={20} />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-gray-200 dark:border-border flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </>
  );
};

/**
 * SideDrawer - Right-side drawer
 */
export const SideDrawer = ({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) => {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} position="right" size="md" title={title}>
      {children}
    </Drawer>
  );
};

/**
 * FilterDrawer - Filter panel drawer
 */
export const FilterDrawer = ({
  isOpen,
  onClose,
  onApply,
  onReset,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  onApply: () => void;
  onReset: () => void;
  children: React.ReactNode;
}) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      position="left"
      size="md"
      title="Filters"
      footer={
        <div className="flex gap-3">
          <button
            onClick={onReset}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-medium"
          >
            Reset
          </button>
          <button
            onClick={onApply}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium"
          >
            Apply Filters
          </button>
        </div>
      }
    >
      {children}
    </Drawer>
  );
};

/**
 * MenuDrawer - Mobile navigation drawer
 */
export const MenuDrawer = ({
  isOpen,
  onClose,
  menuItems,
}: {
  isOpen: boolean;
  onClose: () => void;
  menuItems: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    badge?: number;
  }>;
}) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      position="left"
      size="sm"
      title="Menu"
    >
      <nav className="space-y-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              item.onClick();
              onClose();
            }}
            className="w-full flex items-center justify-between px-4 py-3 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3">
              {item.icon && <span className="text-gray-500">{item.icon}</span>}
              <span className="font-medium">{item.label}</span>
            </div>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="px-2 py-0.5 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>
    </Drawer>
  );
};

/**
 * CartDrawer - Shopping cart drawer (NovaNews subscriptions)
 */
export const CartDrawer = ({
  isOpen,
  onClose,
  items,
  total,
  onCheckout,
}: {
  isOpen: boolean;
  onClose: () => void;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }>;
  total: number;
  onCheckout: () => void;
}) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      position="right"
      size="md"
      title={`Cart (${items.length})`}
      footer={
        <div className="space-y-4">
          <div className="flex items-center justify-between text-lg font-bold">
            <span className="text-gray-900 dark:text-white">Total:</span>
            <span className="text-[#D3000D] dark:text-[#D70025]">
              R{total.toFixed(2)}
            </span>
          </div>
          <button
            onClick={onCheckout}
            disabled={items.length === 0}
            className="w-full px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Proceed to Checkout
          </button>
        </div>
      }
    >
      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">Your cart is empty</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 pb-4 border-b border-gray-200 dark:border-border last:border-0"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
              )}
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Quantity: {item.quantity}
                </p>
                <p className="font-bold text-[#D3000D] dark:text-[#D70025]">
                  R{item.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
};

/**
 * NotificationDrawer - Notifications panel
 */
export const NotificationDrawer = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
}: {
  isOpen: boolean;
  onClose: () => void;
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
    icon?: React.ReactNode;
  }>;
  onMarkAllRead: () => void;
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      position="right"
      size="md"
      title={`Notifications (${unreadCount})`}
      footer={
        unreadCount > 0 && (
          <button
            onClick={onMarkAllRead}
            className="w-full px-4 py-2 text-[#D3000D] dark:text-[#D70025] hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium"
          >
            Mark all as read
          </button>
        )
      }
    >
      {notifications.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No notifications</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 rounded-lg border transition-colors ${
                notification.read
                  ? 'bg-white dark:bg-card border-gray-200 dark:border-border'
                  : 'bg-red-50 dark:bg-red-900/10 border-[#D3000D] dark:border-[#D70025]'
              }`}
            >
              <div className="flex gap-3">
                {notification.icon && (
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full flex items-center justify-center text-white">
                    {notification.icon}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                    {notification.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {notification.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
};

/**
 * DetailDrawer - Detail view drawer
 */
export const DetailDrawer = ({
  isOpen,
  onClose,
  title,
  children,
  actions,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      position="right"
      size="lg"
      title={title}
      footer={actions}
    >
      {children}
    </Drawer>
  );
};

/**
 * FullScreenDrawer - Full screen drawer (mobile)
 */
export const FullScreenDrawer = ({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      position="bottom"
      size="full"
      title={title}
    >
      {children}
    </Drawer>
  );
};
