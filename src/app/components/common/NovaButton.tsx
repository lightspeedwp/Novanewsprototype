import React from 'react';
import { Link } from './SafeLink';
import { LucideIcon } from 'lucide-react';

interface NovaButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'navy';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * NovaButton - Enhanced button component with NovaNews branding
 */
export const NovaButton = ({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled = false,
  className = '',
  type = 'button',
}: NovaButtonProps) => {
  
  // Size classes
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };

  // Variant classes
  const variantClasses = {
    primary: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold shadow-md hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'bg-white text-[#D3000D] font-bold border-2 border-[#D3000D] hover:bg-[#D3000D] hover:text-white dark:bg-gray-800 dark:text-[#D70025] dark:border-[#D70025] dark:hover:bg-[#D70025] dark:hover:text-white',
    outline: 'bg-transparent border-2 border-current text-[#D3000D] dark:text-[#D70025] font-medium hover:bg-[#D3000D] hover:text-white dark:hover:bg-[#D70025]',
    ghost: 'bg-transparent text-[#D3000D] dark:text-[#D70025] font-medium hover:bg-[#D3000D]/10 dark:hover:bg-[#D70025]/10',
    navy: 'bg-gradient-to-r from-[#09082F] to-[#11104D] text-white font-bold shadow-md hover:shadow-lg hover:from-[#11104D] hover:to-[#09082F]',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 font-heading rounded-lg transition-all duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />}
    </>
  );

  if (href) {
    return (
      <Link to={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {content}
    </button>
  );
};

/**
 * NovaButtonGroup - Group multiple NovaButtons together
 */
export const NovaButtonGroup = ({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {children}
    </div>
  );
};