import React from 'react';
import { User, Camera } from 'lucide-react';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'circular' | 'rounded' | 'square';
  status?: 'online' | 'offline' | 'away' | 'busy';
  fallback?: React.ReactNode;
  onClick?: () => void;
  badge?: React.ReactNode;
  editable?: boolean;
  onEdit?: () => void;
}

/**
 * Avatar - User avatar with NovaNews branding
 */
export const Avatar = ({
  src,
  alt,
  name,
  size = 'md',
  variant = 'circular',
  status,
  fallback,
  onClick,
  badge,
  editable = false,
  onEdit,
}: AvatarProps) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-24 h-24 text-2xl',
  };

  const variants = {
    circular: 'rounded-full',
    rounded: 'rounded-lg',
    square: 'rounded',
  };

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };

  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5',
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const Component = onClick ? 'button' : 'div';

  return (
    <div className="relative inline-block">
      <Component
        onClick={onClick}
        className={`${sizes[size]} ${variants[variant]} flex items-center justify-center overflow-hidden bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold transition-all ${
          onClick ? 'cursor-pointer hover:shadow-md' : ''
        } ${editable ? 'group' : ''}`}
      >
        {src ? (
          <img
            src={src}
            alt={alt || name || 'Avatar'}
            className="w-full h-full object-cover"
          />
        ) : name ? (
          <span>{getInitials(name)}</span>
        ) : fallback ? (
          fallback
        ) : (
          <User size={size === 'xs' ? 12 : size === 'sm' ? 16 : size === 'md' ? 20 : size === 'lg' ? 24 : size === 'xl' ? 32 : 48} />
        )}

        {/* Edit Overlay */}
        {editable && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
            }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Camera size={size === 'xs' || size === 'sm' ? 12 : size === 'md' ? 16 : 20} className="text-white" />
          </div>
        )}
      </Component>

      {/* Status Indicator */}
      {status && (
        <span
          className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusColors[status]} border-2 border-white dark:border-card ${variants[variant]}`}
        />
      )}

      {/* Badge */}
      {badge && (
        <span className="absolute -top-1 -right-1 flex items-center justify-center">
          {badge}
        </span>
      )}
    </div>
  );
};

/**
 * AvatarGroup - Stack of multiple avatars
 */
export const AvatarGroup = ({
  avatars,
  max = 3,
  size = 'md',
  variant = 'circular',
  onShowAll,
}: {
  avatars: Array<{ src?: string; name?: string; alt?: string }>;
  max?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'circular' | 'rounded' | 'square';
  onShowAll?: () => void;
}) => {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((avatar, index) => (
        <div
          key={index}
          className="ring-2 ring-white dark:ring-card transition-transform hover:scale-110 hover:z-10"
        >
          <Avatar {...avatar} size={size} variant={variant} />
        </div>
      ))}

      {remaining > 0 && (
        <button
          onClick={onShowAll}
          className="ring-2 ring-white dark:ring-card bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:scale-110 transition-transform z-10"
        >
          <Avatar
            name={`+${remaining}`}
            size={size}
            variant={variant}
            fallback={<span className="text-xs font-bold">+{remaining}</span>}
          />
        </button>
      )}
    </div>
  );
};

/**
 * AvatarWithText - Avatar with name and subtitle
 */
export const AvatarWithText = ({
  src,
  name,
  subtitle,
  size = 'md',
  variant = 'circular',
  status,
  onClick,
  action,
}: {
  src?: string;
  name: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'circular' | 'rounded' | 'square';
  status?: 'online' | 'offline' | 'away' | 'busy';
  onClick?: () => void;
  action?: React.ReactNode;
}) => {
  const textSizes = {
    sm: { name: 'text-sm', subtitle: 'text-xs' },
    md: { name: 'text-base', subtitle: 'text-sm' },
    lg: { name: 'text-lg', subtitle: 'text-base' },
  };

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      className={`flex items-center gap-3 ${onClick ? 'hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors p-2 rounded-lg -m-2' : ''}`}
    >
      <Avatar src={src} name={name} size={size} variant={variant} status={status} />

      <div className="flex-1 min-w-0 text-left">
        <p className={`${textSizes[size].name} font-medium text-gray-900 dark:text-white truncate`}>
          {name}
        </p>
        {subtitle && (
          <p className={`${textSizes[size].subtitle} text-gray-600 dark:text-gray-400 truncate`}>
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="flex-shrink-0">{action}</div>}
    </Component>
  );
};

/**
 * AuthorAvatar - Author avatar for NovaNews articles
 */
export const AuthorAvatar = ({
  name,
  role,
  src,
  date,
  size = 'md',
}: {
  name: string;
  role?: string;
  src?: string;
  date?: string;
  size?: 'sm' | 'md' | 'lg';
}) => {
  return (
    <AvatarWithText
      src={src}
      name={name}
      subtitle={role || date}
      size={size}
    />
  );
};

/**
 * CommentAvatar - Comment author avatar
 */
export const CommentAvatar = ({
  name,
  timeAgo,
  src,
}: {
  name: string;
  timeAgo: string;
  src?: string;
}) => {
  return (
    <AvatarWithText
      src={src}
      name={name}
      subtitle={timeAgo}
      size="sm"
    />
  );
};

/**
 * NotificationAvatar - Avatar with notification badge
 */
export const NotificationAvatar = ({
  src,
  name,
  count,
  size = 'md',
}: {
  src?: string;
  name?: string;
  count: number;
  size?: 'sm' | 'md' | 'lg';
}) => {
  return (
    <Avatar
      src={src}
      name={name}
      size={size}
      badge={
        count > 0 ? (
          <span className="flex items-center justify-center min-w-[1.25rem] h-5 px-1 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold rounded-full">
            {count > 99 ? '99+' : count}
          </span>
        ) : undefined
      }
    />
  );
};

/**
 * UploadAvatar - Avatar with upload functionality
 */
export const UploadAvatar = ({
  src,
  name,
  onUpload,
  size = 'xl',
}: {
  src?: string;
  name?: string;
  onUpload: (file: File) => void;
  size?: 'lg' | 'xl' | '2xl';
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="relative inline-block">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <Avatar
        src={src}
        name={name}
        size={size}
        editable
        onEdit={() => fileInputRef.current?.click()}
      />

      {!src && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 rounded-full transition-colors"
        >
          <Camera size={size === 'lg' ? 20 : size === 'xl' ? 24 : 32} className="text-white" />
        </button>
      )}
    </div>
  );
};

/**
 * IconAvatar - Avatar with custom icon
 */
export const IconAvatar = ({
  icon,
  size = 'md',
  color = 'red',
  variant = 'circular',
}: {
  icon: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'gray';
  variant?: 'circular' | 'rounded' | 'square';
}) => {
  const colors = {
    red: 'bg-gradient-to-r from-[#D3000D] to-[#D70025]',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    yellow: 'bg-yellow-600',
    purple: 'bg-purple-600',
    gray: 'bg-gray-600',
  };

  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const variants = {
    circular: 'rounded-full',
    rounded: 'rounded-lg',
    square: 'rounded',
  };

  return (
    <div className={`${sizes[size]} ${variants[variant]} ${colors[color]} flex items-center justify-center text-white`}>
      {icon}
    </div>
  );
};
