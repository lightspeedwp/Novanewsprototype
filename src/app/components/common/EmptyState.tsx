import React from 'react';
import {
  FileText,
  Search,
  Inbox,
  AlertCircle,
  Package,
  Users,
  Mail,
  Image,
  Calendar,
  ShoppingCart,
  Newspaper,
  FolderOpen,
  MessageSquare,
  Star,
} from 'lucide-react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  variant?: 'default' | 'compact' | 'centered' | 'illustrated';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * EmptyState - Empty state with NovaNews branding
 */
export const EmptyState = ({
  icon,
  title,
  description,
  action,
  secondaryAction,
  variant = 'default',
  size = 'md',
}: EmptyStateProps) => {
  const sizes = {
    sm: {
      icon: 40,
      title: 'text-base',
      description: 'text-sm',
      padding: 'p-6',
    },
    md: {
      icon: 64,
      title: 'text-xl',
      description: 'text-base',
      padding: 'p-8',
    },
    lg: {
      icon: 80,
      title: 'text-2xl',
      description: 'text-lg',
      padding: 'p-12',
    },
  };

  const sizeConfig = sizes[size];

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-border">
        {icon && (
          <div className="flex-shrink-0 text-gray-400 dark:text-gray-500">
            {icon}
          </div>
        )}
        <div className="flex-1">
          <p className="font-medium text-gray-900 dark:text-white">{title}</p>
          {description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {description}
            </p>
          )}
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className="px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md transition-shadow whitespace-nowrap"
          >
            {action.label}
          </button>
        )}
      </div>
    );
  }

  if (variant === 'centered') {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className={`text-center ${sizeConfig.padding} max-w-md`}>
          {icon && (
            <div className="flex justify-center mb-6 text-gray-400 dark:text-gray-500">
              {icon}
            </div>
          )}
          <h3 className={`${sizeConfig.title} font-bold text-gray-900 dark:text-white mb-2`}>
            {title}
          </h3>
          {description && (
            <p className={`${sizeConfig.description} text-gray-600 dark:text-gray-400 mb-6`}>
              {description}
            </p>
          )}
          {(action || secondaryAction) && (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {action && (
                <button
                  onClick={action.onClick}
                  className="px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md transition-shadow"
                >
                  {action.label}
                </button>
              )}
              {secondaryAction && (
                <button
                  onClick={secondaryAction.onClick}
                  className="px-6 py-3 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  {secondaryAction.label}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={`text-center ${sizeConfig.padding} bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg`}>
      {icon && (
        <div className="flex justify-center mb-4 text-gray-400 dark:text-gray-500">
          {icon}
        </div>
      )}
      <h3 className={`${sizeConfig.title} font-bold text-gray-900 dark:text-white mb-2`}>
        {title}
      </h3>
      {description && (
        <p className={`${sizeConfig.description} text-gray-600 dark:text-gray-400 mb-6`}>
          {description}
        </p>
      )}
      {(action || secondaryAction) && (
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {action && (
            <button
              onClick={action.onClick}
              className="px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md transition-shadow"
            >
              {action.label}
            </button>
          )}
          {secondaryAction && (
            <button
              onClick={secondaryAction.onClick}
              className="px-6 py-3 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              {secondaryAction.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * NoResultsFound - Search/filter no results
 */
export const NoResultsFound = ({
  searchQuery,
  onClear,
}: {
  searchQuery?: string;
  onClear?: () => void;
}) => {
  return (
    <EmptyState
      icon={<Search size={64} />}
      title="No results found"
      description={
        searchQuery
          ? `We couldn't find any results for "${searchQuery}". Try adjusting your search.`
          : "We couldn't find any results matching your filters."
      }
      action={
        onClear
          ? {
              label: 'Clear filters',
              onClick: onClear,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * NoArticlesFound - Empty articles state for NovaNews
 */
export const NoArticlesFound = ({
  category,
  onViewAll,
}: {
  category?: string;
  onViewAll?: () => void;
}) => {
  return (
    <EmptyState
      icon={<Newspaper size={64} />}
      title={category ? `No ${category} articles yet` : 'No articles found'}
      description="Check back soon for the latest news and updates."
      action={
        onViewAll
          ? {
              label: 'View all articles',
              onClick: onViewAll,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * EmptyInbox - Empty inbox state
 */
export const EmptyInbox = ({
  onCompose,
}: {
  onCompose?: () => void;
}) => {
  return (
    <EmptyState
      icon={<Inbox size={64} />}
      title="Your inbox is empty"
      description="You're all caught up! No new messages at the moment."
      action={
        onCompose
          ? {
              label: 'Compose message',
              onClick: onCompose,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * EmptyCart - Empty shopping cart
 */
export const EmptyCart = ({
  onBrowse,
}: {
  onBrowse?: () => void;
}) => {
  return (
    <EmptyState
      icon={<ShoppingCart size={64} />}
      title="Your cart is empty"
      description="Start adding items to your cart to get started."
      action={
        onBrowse
          ? {
              label: 'Browse products',
              onClick: onBrowse,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * EmptyBookmarks - No saved items
 */
export const EmptyBookmarks = ({
  onExplore,
}: {
  onExplore?: () => void;
}) => {
  return (
    <EmptyState
      icon={<Star size={64} />}
      title="No bookmarks yet"
      description="Save articles and content you want to read later."
      action={
        onExplore
          ? {
              label: 'Explore articles',
              onClick: onExplore,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * NoCommentsYet - Empty comments section
 */
export const NoCommentsYet = ({
  onAddComment,
}: {
  onAddComment?: () => void;
}) => {
  return (
    <EmptyState
      icon={<MessageSquare size={48} />}
      title="No comments yet"
      description="Be the first to share your thoughts on this article."
      action={
        onAddComment
          ? {
              label: 'Add comment',
              onClick: onAddComment,
            }
          : undefined
      }
      variant="compact"
      size="sm"
    />
  );
};

/**
 * ErrorState - Error state component
 */
export const ErrorState = ({
  title = 'Something went wrong',
  description = 'We encountered an error. Please try again.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) => {
  return (
    <EmptyState
      icon={<AlertCircle size={64} className="text-red-600 dark:text-red-400" />}
      title={title}
      description={description}
      action={
        onRetry
          ? {
              label: 'Try again',
              onClick: onRetry,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * MaintenanceMode - Maintenance state
 */
export const MaintenanceMode = ({
  estimatedTime,
}: {
  estimatedTime?: string;
}) => {
  return (
    <EmptyState
      icon={<Package size={80} />}
      title="We'll be right back"
      description={
        estimatedTime
          ? `We're currently performing maintenance. Estimated completion: ${estimatedTime}`
          : "We're currently performing scheduled maintenance. Please check back soon."
      }
      variant="centered"
      size="lg"
    />
  );
};

/**
 * ComingSoon - Coming soon state
 */
export const ComingSoon = ({
  feature,
  description,
  notifyAction,
}: {
  feature: string;
  description?: string;
  notifyAction?: () => void;
}) => {
  return (
    <EmptyState
      icon={<Calendar size={64} />}
      title={`${feature} coming soon`}
      description={description || "We're working hard to bring you this feature."}
      action={
        notifyAction
          ? {
              label: 'Notify me',
              onClick: notifyAction,
            }
          : undefined
      }
      variant="centered"
    />
  );
};

/**
 * NoDataPlaceholder - Generic no data state
 */
export const NoDataPlaceholder = ({
  type = 'data',
  onCreate,
}: {
  type?: 'data' | 'files' | 'images' | 'users' | 'folders';
  onCreate?: () => void;
}) => {
  const configs = {
    data: {
      icon: <FileText size={64} />,
      title: 'No data available',
      description: 'Get started by creating your first entry.',
      actionLabel: 'Create entry',
    },
    files: {
      icon: <FileText size={64} />,
      title: 'No files yet',
      description: 'Upload files to get started.',
      actionLabel: 'Upload files',
    },
    images: {
      icon: <Image size={64} />,
      title: 'No images yet',
      description: 'Upload images to your gallery.',
      actionLabel: 'Upload images',
    },
    users: {
      icon: <Users size={64} />,
      title: 'No users yet',
      description: 'Invite users to get started.',
      actionLabel: 'Invite users',
    },
    folders: {
      icon: <FolderOpen size={64} />,
      title: 'No folders yet',
      description: 'Create folders to organize your content.',
      actionLabel: 'Create folder',
    },
  };

  const config = configs[type];

  return (
    <EmptyState
      icon={config.icon}
      title={config.title}
      description={config.description}
      action={
        onCreate
          ? {
              label: config.actionLabel,
              onClick: onCreate,
            }
          : undefined
      }
      variant="centered"
    />
  );
};
