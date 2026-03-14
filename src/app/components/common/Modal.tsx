import React, { useEffect } from 'react';
import { X, AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  variant?: 'default' | 'centered' | 'fullscreen' | 'sidebar';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showClose?: boolean;
  closeOnOverlay?: boolean;
  footer?: React.ReactNode;
}

/**
 * Modal - Customizable modal dialog with NovaNews branding
 */
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  variant = 'default',
  size = 'md',
  showClose = true,
  closeOnOverlay = true,
  footer,
}: ModalProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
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

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  if (variant === 'fullscreen') {
    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-background overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white dark:bg-card border-b border-gray-200 dark:border-border px-6 py-4 flex items-center justify-between">
          {title && (
            <h2 className="text-2xl font-bold text-[#09082F] dark:text-white font-heading">
              {title}
            </h2>
          )}
          {showClose && (
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-6">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="sticky bottom-0 bg-white dark:bg-card border-t border-gray-200 dark:border-border px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div
        className="fixed inset-0 z-50 overflow-hidden"
        onClick={closeOnOverlay ? onClose : undefined}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" />

        {/* Sidebar */}
        <div
          className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-card shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-border">
            {title && (
              <h2 className="text-xl font-bold text-[#09082F] dark:text-white font-heading">
                {title}
              </h2>
            )}
            {showClose && (
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">{children}</div>

          {/* Footer */}
          {footer && (
            <div className="border-t border-gray-200 dark:border-border p-6">
              {footer}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default and centered variants
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={closeOnOverlay ? onClose : undefined}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" />

      {/* Modal */}
      <div
        className={`relative bg-white dark:bg-card rounded-xl shadow-2xl dark:shadow-[var(--shadow-dark-500)] ${sizes[size]} w-full ${variant === 'centered' ? 'my-auto' : 'my-8'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || showClose) && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-border">
            {title && (
              <h2 className="text-xl font-bold text-[#09082F] dark:text-white font-heading">
                {title}
              </h2>
            )}
            {showClose && (
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="border-t border-gray-200 dark:border-border p-6">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * ConfirmModal - Confirmation dialog
 */
export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info' | 'success';
}) => {
  const variants = {
    danger: {
      icon: <AlertCircle size={48} className="text-red-600" />,
      buttonClass: 'bg-red-600 hover:bg-red-700 text-white',
    },
    warning: {
      icon: <AlertTriangle size={48} className="text-yellow-600" />,
      buttonClass: 'bg-yellow-600 hover:bg-yellow-700 text-white',
    },
    info: {
      icon: <Info size={48} className="text-blue-600" />,
      buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    },
    success: {
      icon: <CheckCircle2 size={48} className="text-green-600" />,
      buttonClass: 'bg-green-600 hover:bg-green-700 text-white',
    },
  };

  const config = variants[variant];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showClose={false}>
      <div className="text-center">
        <div className="flex justify-center mb-4">{config.icon}</div>
        <h3 className="text-xl font-bold text-[#09082F] dark:text-white mb-2 font-heading">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{message}</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-6 py-2 font-bold rounded-lg transition-colors ${config.buttonClass}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

/**
 * AlertModal - Alert/notification modal
 */
export const AlertModal = ({
  isOpen,
  onClose,
  title,
  message,
  type = 'info',
  buttonText = 'OK',
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  buttonText?: string;
}) => {
  const types = {
    info: {
      icon: <Info size={48} className="text-blue-600" />,
      buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    },
    success: {
      icon: <CheckCircle2 size={48} className="text-green-600" />,
      buttonClass: 'bg-green-600 hover:bg-green-700 text-white',
    },
    warning: {
      icon: <AlertTriangle size={48} className="text-yellow-600" />,
      buttonClass: 'bg-yellow-600 hover:bg-yellow-700 text-white',
    },
    error: {
      icon: <AlertCircle size={48} className="text-red-600" />,
      buttonClass: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] hover:from-[#B80000] hover:to-[#C00020] text-white',
    },
  };

  const config = types[type];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" showClose={false}>
      <div className="text-center">
        <div className="flex justify-center mb-4">{config.icon}</div>
        <h3 className="text-xl font-bold text-[#09082F] dark:text-white mb-2 font-heading">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{message}</p>
        <button
          onClick={onClose}
          className={`px-8 py-2 font-bold rounded-lg transition-colors ${config.buttonClass}`}
        >
          {buttonText}
        </button>
      </div>
    </Modal>
  );
};
