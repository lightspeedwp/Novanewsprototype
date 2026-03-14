import React, { useState, useRef, useEffect } from 'react';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  variant?: 'dark' | 'light' | 'red';
  delay?: number;
  arrow?: boolean;
  maxWidth?: string;
  disabled?: boolean;
}

/**
 * Tooltip - Contextual tooltip with NovaNews branding
 */
export const Tooltip = ({
  content,
  children,
  position = 'top',
  variant = 'dark',
  delay = 200,
  arrow = true,
  maxWidth = '200px',
  disabled = false,
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const timeoutRef = useRef<NodeJS.Timeout>();
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const variants = {
    dark: 'bg-gray-900 dark:bg-gray-800 text-white shadow-lg',
    light: 'bg-white dark:bg-card text-gray-900 dark:text-white border border-gray-200 dark:border-border shadow-lg',
    red: 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-lg',
  };

  const arrowVariants = {
    dark: 'border-gray-900 dark:border-gray-800',
    light: 'border-white dark:border-card',
    red: 'border-[#D70025]',
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
      updatePosition();
    }, delay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  const updatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const spacing = arrow ? 12 : 8;

    let top = 0;
    let left = 0;

    switch (position) {
      case 'top':
        top = triggerRect.top - tooltipRect.height - spacing;
        left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
        break;
      case 'bottom':
        top = triggerRect.bottom + spacing;
        left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2;
        break;
      case 'left':
        top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
        left = triggerRect.left - tooltipRect.width - spacing;
        break;
      case 'right':
        top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2;
        left = triggerRect.right + spacing;
        break;
    }

    // Keep tooltip in viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (left < 8) left = 8;
    if (left + tooltipRect.width > viewportWidth - 8) {
      left = viewportWidth - tooltipRect.width - 8;
    }
    if (top < 8) top = 8;
    if (top + tooltipRect.height > viewportHeight - 8) {
      top = viewportHeight - tooltipRect.height - 8;
    }

    setCoords({ top, left });
  };

  useEffect(() => {
    if (isVisible) {
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);
      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    }
  }, [isVisible]);

  const getArrowStyles = () => {
    const arrowSize = 6;
    const baseStyles = `absolute w-0 h-0 border-${arrowSize} border-solid`;

    switch (position) {
      case 'top':
        return `${baseStyles} bottom-[-${arrowSize * 2}px] left-1/2 -translate-x-1/2 border-t-${arrowVariants[variant]} border-x-transparent border-b-transparent`;
      case 'bottom':
        return `${baseStyles} top-[-${arrowSize * 2}px] left-1/2 -translate-x-1/2 border-b-${arrowVariants[variant]} border-x-transparent border-t-transparent`;
      case 'left':
        return `${baseStyles} right-[-${arrowSize * 2}px] top-1/2 -translate-y-1/2 border-l-${arrowVariants[variant]} border-y-transparent border-r-transparent`;
      case 'right':
        return `${baseStyles} left-[-${arrowSize * 2}px] top-1/2 -translate-y-1/2 border-r-${arrowVariants[variant]} border-y-transparent border-l-transparent`;
    }
  };

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        {children}
      </div>

      {isVisible && (
        <div
          ref={tooltipRef}
          style={{
            position: 'fixed',
            top: `${coords.top}px`,
            left: `${coords.left}px`,
            maxWidth,
            zIndex: 9999,
          }}
          className={`${variants[variant]} px-3 py-2 rounded-lg text-sm animate-fade-in pointer-events-none`}
        >
          {content}
          {arrow && (
            <div
              className={getArrowStyles()}
              style={{
                borderWidth: '6px',
                borderStyle: 'solid',
              }}
            />
          )}
        </div>
      )}
    </>
  );
};

/**
 * SimpleTooltip - Basic tooltip
 */
export const SimpleTooltip = ({
  text,
  children,
  position = 'top',
}: {
  text: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) => {
  return (
    <Tooltip content={text} position={position}>
      {children}
    </Tooltip>
  );
};

/**
 * InfoTooltip - Info icon with tooltip
 */
export const InfoTooltip = ({
  content,
  position = 'top',
}: {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) => {
  return (
    <Tooltip content={content} position={position}>
      <button className="inline-flex items-center justify-center w-4 h-4 text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
        i
      </button>
    </Tooltip>
  );
};

/**
 * HelpTooltip - Help icon with tooltip
 */
export const HelpTooltip = ({
  content,
  position = 'right',
}: {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) => {
  return (
    <Tooltip content={content} position={position} variant="light">
      <button className="inline-flex items-center justify-center w-5 h-5 text-xs border border-gray-300 dark:border-border text-gray-600 dark:text-gray-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
        ?
      </button>
    </Tooltip>
  );
};

/**
 * IconTooltip - Icon with tooltip
 */
export const IconTooltip = ({
  icon,
  content,
  position = 'top',
}: {
  icon: React.ReactNode;
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) => {
  return (
    <Tooltip content={content} position={position}>
      <span className="inline-flex text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-help">
        {icon}
      </span>
    </Tooltip>
  );
};

/**
 * LabelTooltip - Label with tooltip on hover
 */
export const LabelTooltip = ({
  label,
  tooltip,
  required,
}: {
  label: string;
  tooltip: string;
  required?: boolean;
}) => {
  return (
    <div className="flex items-center gap-2 mb-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
        {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
      </label>
      <InfoTooltip content={tooltip} />
    </div>
  );
};

/**
 * RichTooltip - Tooltip with title and content
 */
export const RichTooltip = ({
  title,
  content,
  children,
  position = 'top',
}: {
  title: string;
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) => {
  return (
    <Tooltip
      content={
        <div className="space-y-1">
          <p className="font-bold">{title}</p>
          <p className="text-xs opacity-90">{content}</p>
        </div>
      }
      position={position}
      variant="dark"
      maxWidth="300px"
    >
      {children}
    </Tooltip>
  );
};

/**
 * KeyboardTooltip - Tooltip with keyboard shortcut
 */
export const KeyboardTooltip = ({
  label,
  shortcut,
  children,
}: {
  label: string;
  shortcut: string;
  children: React.ReactNode;
}) => {
  return (
    <Tooltip
      content={
        <div className="flex items-center justify-between gap-3">
          <span>{label}</span>
          <kbd className="px-2 py-0.5 bg-gray-700 rounded text-xs font-mono">
            {shortcut}
          </kbd>
        </div>
      }
      position="bottom"
      maxWidth="250px"
    >
      {children}
    </Tooltip>
  );
};
