import React from 'react';

interface DividerProps {
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted' | 'gradient';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  color?: 'gray' | 'red' | 'light';
  thickness?: 1 | 2 | 4;
  icon?: React.ReactNode;
  labelPosition?: 'left' | 'center' | 'right';
}

/**
 * Divider - Visual separator with NovaNews branding
 */
export const Divider = ({
  label,
  orientation = 'horizontal',
  variant = 'solid',
  spacing = 'md',
  color = 'gray',
  thickness = 1,
  icon,
  labelPosition = 'center',
}: DividerProps) => {
  const spacingClasses = {
    none: '',
    sm: orientation === 'horizontal' ? 'my-2' : 'mx-2',
    md: orientation === 'horizontal' ? 'my-4' : 'mx-4',
    lg: orientation === 'horizontal' ? 'my-8' : 'mx-8',
  };

  const colorClasses = {
    gray: 'border-gray-200 dark:border-border',
    red: 'border-[#D3000D] dark:border-[#D70025]',
    light: 'border-gray-100 dark:border-gray-800',
  };

  const variantClasses = {
    solid: 'border-solid',
    dashed: 'border-dashed',
    dotted: 'border-dotted',
    gradient: '',
  };

  const thicknessClasses = {
    1: orientation === 'horizontal' ? 'border-t' : 'border-l',
    2: orientation === 'horizontal' ? 'border-t-2' : 'border-l-2',
    4: orientation === 'horizontal' ? 'border-t-4' : 'border-l-4',
  };

  if (orientation === 'vertical') {
    return (
      <div
        className={`${spacingClasses[spacing]} ${
          variant === 'gradient'
            ? 'w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-700 to-transparent'
            : `${thicknessClasses[thickness]} ${colorClasses[color]} ${variantClasses[variant]}`
        } ${orientation === 'vertical' ? 'h-full' : ''}`}
      />
    );
  }

  // Horizontal with label
  if (label || icon) {
    const labelPositionClasses = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
    };

    return (
      <div className={`flex items-center ${labelPositionClasses[labelPosition]} ${spacingClasses[spacing]}`}>
        {labelPosition !== 'left' && (
          <div
            className={`flex-1 ${
              variant === 'gradient'
                ? 'h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-gray-300 dark:to-gray-700'
                : `${thicknessClasses[thickness]} ${colorClasses[color]} ${variantClasses[variant]}`
            }`}
          />
        )}

        <div className="px-3 flex items-center gap-2">
          {icon && <span className="text-gray-400 dark:text-gray-500">{icon}</span>}
          {label && (
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">
              {label}
            </span>
          )}
        </div>

        {labelPosition !== 'right' && (
          <div
            className={`flex-1 ${
              variant === 'gradient'
                ? 'h-px bg-gradient-to-r from-gray-300 dark:from-gray-700 via-gray-300 dark:via-gray-700 to-transparent'
                : `${thicknessClasses[thickness]} ${colorClasses[color]} ${variantClasses[variant]}`
            }`}
          />
        )}
      </div>
    );
  }

  // Horizontal without label
  return (
    <div
      className={`${spacingClasses[spacing]} ${
        variant === 'gradient'
          ? 'h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent'
          : `${thicknessClasses[thickness]} ${colorClasses[color]} ${variantClasses[variant]}`
      }`}
    />
  );
};

/**
 * SectionDivider - Divider for content sections
 */
export const SectionDivider = ({
  label,
  icon,
}: {
  label?: string;
  icon?: React.ReactNode;
}) => {
  return <Divider label={label} icon={icon} spacing="lg" variant="gradient" />;
};

/**
 * ContentDivider - Basic content divider
 */
export const ContentDivider = () => {
  return <Divider spacing="md" />;
};

/**
 * CategoryDivider - Divider with category label (NovaNews)
 */
export const CategoryDivider = ({
  category,
}: {
  category: string;
}) => {
  return (
    <Divider
      label={category}
      spacing="lg"
      color="red"
      thickness={2}
      labelPosition="left"
    />
  );
};

/**
 * TextDivider - Divider with centered text
 */
export const TextDivider = ({
  text,
}: {
  text: string;
}) => {
  return <Divider label={text} spacing="md" variant="dashed" />;
};

/**
 * DashedDivider - Simple dashed divider
 */
export const DashedDivider = () => {
  return <Divider variant="dashed" spacing="md" />;
};

/**
 * GradientDivider - Gradient fade divider
 */
export const GradientDivider = ({
  spacing = 'md',
}: {
  spacing?: 'sm' | 'md' | 'lg';
}) => {
  return <Divider variant="gradient" spacing={spacing} />;
};

/**
 * ThickDivider - Bold divider for strong separation
 */
export const ThickDivider = ({
  color = 'red',
}: {
  color?: 'gray' | 'red';
}) => {
  return <Divider thickness={4} color={color} spacing="lg" />;
};

/**
 * VerticalDivider - Vertical separator
 */
export const VerticalDivider = ({
  height,
}: {
  height?: string;
}) => {
  return (
    <div style={{ height }} className="inline-block">
      <Divider orientation="vertical" spacing="none" />
    </div>
  );
};

/**
 * OrDivider - "OR" divider for forms
 */
export const OrDivider = () => {
  return <Divider label="OR" spacing="md" variant="solid" />;
};

/**
 * DateDivider - Date divider for timelines/chats
 */
export const DateDivider = ({
  date,
}: {
  date: string;
}) => {
  return (
    <Divider
      label={date}
      spacing="md"
      variant="solid"
      color="light"
      thickness={1}
    />
  );
};
