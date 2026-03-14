import React, { useState, useRef, useEffect } from 'react';
import {
  Copy,
  Cut,
  Paste,
  Download,
  Share2,
  Trash2,
  Edit,
  Eye,
  Star,
  MoreVertical,
} from 'lucide-react';

interface ContextMenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  danger?: boolean;
  disabled?: boolean;
  separator?: boolean;
}

interface ContextMenuProps {
  items: ContextMenuItem[];
  children: React.ReactNode;
}

/**
 * ContextMenu - Right-click context menu with NovaNews branding
 */
export const ContextMenu = ({ items, children }: ContextMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Calculate position
    let x = e.clientX;
    let y = e.clientY;

    // Ensure menu stays in viewport
    if (menuRef.current) {
      const menuRect = menuRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      if (x + menuRect.width > viewportWidth) {
        x = viewportWidth - menuRect.width - 8;
      }
      if (y + menuRect.height > viewportHeight) {
        y = viewportHeight - menuRect.height - 8;
      }
    }

    setPosition({ x, y });
    setIsOpen(true);
  };

  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    if (isOpen) {
      const handleClickOutside = (e: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
          handleClose();
        }
      };

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleClose();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen]);

  return (
    <>
      <div onContextMenu={handleContextMenu}>{children}</div>

      {isOpen && (
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            top: `${position.y}px`,
            left: `${position.x}px`,
            zIndex: 9999,
          }}
          className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl py-1 min-w-[200px] animate-fade-in"
        >
          {items.map((item, index) => (
            <React.Fragment key={index}>
              {item.separator ? (
                <div className="h-px bg-gray-200 dark:border-border my-1" />
              ) : (
                <button
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick();
                      handleClose();
                    }
                  }}
                  disabled={item.disabled}
                  className={`w-full px-4 py-2 flex items-center gap-3 text-left transition-colors ${
                    item.danger
                      ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  } ${
                    item.disabled ? 'opacity-50 cursor-not-allowed' : ''
                  } first:rounded-t-lg last:rounded-b-lg`}
                >
                  {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                  <span className="text-sm">{item.label}</span>
                </button>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </>
  );
};

/**
 * TextContextMenu - Context menu for text selection
 */
export const TextContextMenu = ({
  children,
  onCopy,
  onCut,
  onPaste,
}: {
  children: React.ReactNode;
  onCopy?: () => void;
  onCut?: () => void;
  onPaste?: () => void;
}) => {
  const items: ContextMenuItem[] = [
    {
      label: 'Copy',
      icon: <Copy size={16} />,
      onClick: () => {
        document.execCommand('copy');
        onCopy?.();
      },
    },
    {
      label: 'Cut',
      icon: <Cut size={16} />,
      onClick: () => {
        document.execCommand('cut');
        onCut?.();
      },
    },
    {
      label: 'Paste',
      icon: <Paste size={16} />,
      onClick: () => {
        document.execCommand('paste');
        onPaste?.();
      },
    },
  ];

  return <ContextMenu items={items}>{children}</ContextMenu>;
};

/**
 * ImageContextMenu - Context menu for images
 */
export const ImageContextMenu = ({
  children,
  imageUrl,
  onDownload,
  onShare,
}: {
  children: React.ReactNode;
  imageUrl: string;
  onDownload?: () => void;
  onShare?: () => void;
}) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'image';
    link.click();
    onDownload?.();
  };

  const items: ContextMenuItem[] = [
    {
      label: 'Copy Image',
      icon: <Copy size={16} />,
      onClick: () => {
        // Copy image to clipboard
        fetch(imageUrl)
          .then((res) => res.blob())
          .then((blob) => {
            navigator.clipboard.write([
              new ClipboardItem({ [blob.type]: blob }),
            ]);
          });
      },
    },
    {
      label: 'Download Image',
      icon: <Download size={16} />,
      onClick: handleDownload,
    },
    {
      label: 'Share Image',
      icon: <Share2 size={16} />,
      onClick: () => onShare?.(),
    },
    { separator: true } as ContextMenuItem,
    {
      label: 'Open in New Tab',
      icon: <Eye size={16} />,
      onClick: () => window.open(imageUrl, '_blank'),
    },
  ];

  return <ContextMenu items={items}>{children}</ContextMenu>;
};

/**
 * ArticleContextMenu - Context menu for articles (NovaNews)
 */
export const ArticleContextMenu = ({
  children,
  onSave,
  onShare,
  onEdit,
  onDelete,
  canEdit = false,
  canDelete = false,
}: {
  children: React.ReactNode;
  onSave: () => void;
  onShare: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  canEdit?: boolean;
  canDelete?: boolean;
}) => {
  const items: ContextMenuItem[] = [
    {
      label: 'Save Article',
      icon: <Star size={16} />,
      onClick: onSave,
    },
    {
      label: 'Share Article',
      icon: <Share2 size={16} />,
      onClick: onShare,
    },
  ];

  if (canEdit && onEdit) {
    items.push(
      { separator: true } as ContextMenuItem,
      {
        label: 'Edit Article',
        icon: <Edit size={16} />,
        onClick: onEdit,
      }
    );
  }

  if (canDelete && onDelete) {
    items.push({
      label: 'Delete Article',
      icon: <Trash2 size={16} />,
      onClick: onDelete,
      danger: true,
    });
  }

  return <ContextMenu items={items}>{children}</ContextMenu>;
};

/**
 * TableContextMenu - Context menu for table rows
 */
export const TableContextMenu = ({
  children,
  onView,
  onEdit,
  onDuplicate,
  onDelete,
}: {
  children: React.ReactNode;
  onView: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) => {
  const items: ContextMenuItem[] = [
    {
      label: 'View Details',
      icon: <Eye size={16} />,
      onClick: onView,
    },
    {
      label: 'Edit',
      icon: <Edit size={16} />,
      onClick: onEdit,
    },
    {
      label: 'Duplicate',
      icon: <Copy size={16} />,
      onClick: onDuplicate,
    },
    { separator: true } as ContextMenuItem,
    {
      label: 'Delete',
      icon: <Trash2 size={16} />,
      onClick: onDelete,
      danger: true,
    },
  ];

  return <ContextMenu items={items}>{children}</ContextMenu>;
};

/**
 * ContextMenuTrigger - Trigger button for context menu (click instead of right-click)
 */
export const ContextMenuTrigger = ({
  items,
  icon = <MoreVertical size={18} />,
}: {
  items: ContextMenuItem[];
  icon?: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    setPosition({
      x: rect.right,
      y: rect.top,
    });
    setIsOpen(!isOpen);
  };

  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    if (isOpen) {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          menuRef.current &&
          triggerRef.current &&
          !menuRef.current.contains(e.target as Node) &&
          !triggerRef.current.contains(e.target as Node)
        ) {
          handleClose();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        onClick={handleClick}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
      >
        {icon}
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            top: `${position.y}px`,
            left: `${position.x}px`,
            zIndex: 9999,
          }}
          className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl py-1 min-w-[200px] animate-fade-in"
        >
          {items.map((item, index) => (
            <React.Fragment key={index}>
              {item.separator ? (
                <div className="h-px bg-gray-200 dark:border-border my-1" />
              ) : (
                <button
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick();
                      handleClose();
                    }
                  }}
                  disabled={item.disabled}
                  className={`w-full px-4 py-2 flex items-center gap-3 text-left transition-colors ${
                    item.danger
                      ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  } ${
                    item.disabled ? 'opacity-50 cursor-not-allowed' : ''
                  } first:rounded-t-lg last:rounded-b-lg`}
                >
                  {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
                  <span className="text-sm">{item.label}</span>
                </button>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </>
  );
};

/**
 * QuickActions - Quick action menu for cards
 */
export const QuickActions = ({
  onView,
  onEdit,
  onDelete,
  position = 'top-right',
}: {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}) => {
  const items: ContextMenuItem[] = [];

  if (onView) {
    items.push({
      label: 'View',
      icon: <Eye size={16} />,
      onClick: onView,
    });
  }

  if (onEdit) {
    items.push({
      label: 'Edit',
      icon: <Edit size={16} />,
      onClick: onEdit,
    });
  }

  if (onDelete) {
    if (items.length > 0) {
      items.push({ separator: true } as ContextMenuItem);
    }
    items.push({
      label: 'Delete',
      icon: <Trash2 size={16} />,
      onClick: onDelete,
      danger: true,
    });
  }

  const positionClasses = {
    'top-right': 'top-2 right-2',
    'top-left': 'top-2 left-2',
    'bottom-right': 'bottom-2 right-2',
    'bottom-left': 'bottom-2 left-2',
  };

  return (
    <div className={`absolute ${positionClasses[position]} z-10`}>
      <ContextMenuTrigger items={items} />
    </div>
  );
};
