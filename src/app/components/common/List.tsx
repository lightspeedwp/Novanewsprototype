import React from 'react';
import { Check, X, ChevronRight, ArrowRight, Circle, Star, Heart } from 'lucide-react';

interface ListItemProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'default' | 'check' | 'bullet' | 'number' | 'arrow';
  color?: 'red' | 'blue' | 'green' | 'gray';
}

/**
 * ListItem - Single list item with icon
 */
export const ListItem = ({
  children,
  icon,
  variant = 'default',
  color = 'red',
}: ListItemProps) => {
  const colors = {
    red: 'text-[#D3000D] dark:text-[#D70025]',
    blue: 'text-blue-600',
    green: 'text-green-600',
    gray: 'text-gray-400',
  };

  const icons = {
    default: icon,
    check: <Check size={18} />,
    bullet: <Circle size={8} fill="currentColor" />,
    number: null,
    arrow: <ChevronRight size={18} />,
  };

  return (
    <li className="flex items-start gap-3">
      {icons[variant] && (
        <span className={`flex-shrink-0 mt-1 ${colors[color]}`}>
          {icons[variant]}
        </span>
      )}
      <span className="flex-1 text-gray-700 dark:text-gray-300 leading-relaxed">
        {children}
      </span>
    </li>
  );
};

interface ListProps {
  items: (string | React.ReactNode)[];
  variant?: 'default' | 'check' | 'bullet' | 'number' | 'arrow';
  color?: 'red' | 'blue' | 'green' | 'gray';
  spacing?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  ordered?: boolean;
}

/**
 * List - Styled list with NovaNews branding
 */
export const List = ({
  items,
  variant = 'bullet',
  color = 'red',
  spacing = 'md',
  icon,
  ordered = false,
}: ListProps) => {
  const spacings = {
    sm: 'space-y-2',
    md: 'space-y-3',
    lg: 'space-y-4',
  };

  const ListTag = ordered ? 'ol' : 'ul';
  const className = ordered ? 'list-decimal list-inside' : '';

  if (ordered) {
    return (
      <ListTag className={`${className} ${spacings[spacing]}`}>
        {items.map((item, index) => (
          <li key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <span className="ml-2">{item}</span>
          </li>
        ))}
      </ListTag>
    );
  }

  return (
    <ul className={spacings[spacing]}>
      {items.map((item, index) => (
        <ListItem key={index} variant={variant} color={color} icon={icon}>
          {item}
        </ListItem>
      ))}
    </ul>
  );
};

/**
 * CheckList - Checklist with check/cross icons
 */
export const CheckList = ({
  items,
  spacing = 'md',
}: {
  items: Array<{ text: string | React.ReactNode; checked: boolean }>;
  spacing?: 'sm' | 'md' | 'lg';
}) => {
  const spacings = {
    sm: 'space-y-2',
    md: 'space-y-3',
    lg: 'space-y-4',
  };

  return (
    <ul className={spacings[spacing]}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span
            className={`flex-shrink-0 mt-1 ${
              item.checked
                ? 'text-green-600'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          >
            {item.checked ? <Check size={18} /> : <X size={18} />}
          </span>
          <span
            className={`flex-1 leading-relaxed ${
              item.checked
                ? 'text-gray-700 dark:text-gray-300'
                : 'text-gray-400 dark:text-gray-500 line-through'
            }`}
          >
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
};

/**
 * FeatureList - Feature list with highlights
 */
export const FeatureList = ({
  features,
  highlight = 'check',
}: {
  features: (string | React.ReactNode)[];
  highlight?: 'check' | 'star' | 'heart' | 'arrow';
}) => {
  const icons = {
    check: <Check size={20} />,
    star: <Star size={20} fill="currentColor" />,
    heart: <Heart size={20} fill="currentColor" />,
    arrow: <ArrowRight size={20} />,
  };

  return (
    <ul className="space-y-3">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white flex items-center justify-center">
            {icons[highlight]}
          </span>
          <span className="flex-1 text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
            {feature}
          </span>
        </li>
      ))}
    </ul>
  );
};

/**
 * ComparisonList - Side-by-side pros and cons
 */
export const ComparisonList = ({
  pros,
  cons,
}: {
  pros: (string | React.ReactNode)[];
  cons: (string | React.ReactNode)[];
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Pros */}
      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
        <h3 className="text-lg font-bold text-green-900 dark:text-green-100 mb-4 flex items-center gap-2">
          <Check size={20} />
          Pros
        </h3>
        <ul className="space-y-3">
          {pros.map((pro, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 mt-1 text-green-600">
                <Check size={18} />
              </span>
              <span className="flex-1 text-green-900 dark:text-green-100 leading-relaxed">
                {pro}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Cons */}
      <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6 border border-red-200 dark:border-red-800">
        <h3 className="text-lg font-bold text-red-900 dark:text-red-100 mb-4 flex items-center gap-2">
          <X size={20} />
          Cons
        </h3>
        <ul className="space-y-3">
          {cons.map((con, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 mt-1 text-red-600">
                <X size={18} />
              </span>
              <span className="flex-1 text-red-900 dark:text-red-100 leading-relaxed">
                {con}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/**
 * StepList - Numbered step-by-step list
 */
export const StepList = ({
  steps,
}: {
  steps: Array<{ title: string; description?: string }>;
}) => {
  return (
    <ol className="space-y-6">
      {steps.map((step, index) => (
        <li key={index} className="flex gap-4">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold flex items-center justify-center">
            {index + 1}
          </span>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 dark:text-white mb-1">
              {step.title}
            </h4>
            {step.description && (
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.description}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

/**
 * IconList - List with custom icons
 */
export const IconList = ({
  items,
  variant = 'default',
}: {
  items: Array<{
    icon: React.ReactNode;
    title: string;
    description?: string;
  }>;
  variant?: 'default' | 'cards';
}) => {
  if (variant === 'cards') {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-card rounded-lg p-4 border border-gray-200 dark:border-border hover:border-[#D3000D] dark:hover:border-[#D70025] transition-colors"
          >
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#D3000D]/10 to-[#D70025]/10 text-[#D3000D] dark:text-[#D70025] flex items-center justify-center">
                {item.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </h4>
                {item.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <li key={index} className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#D3000D]/10 to-[#D70025]/10 text-[#D3000D] dark:text-[#D70025] flex items-center justify-center">
            {item.icon}
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 dark:text-white mb-1">
              {item.title}
            </h4>
            {item.description && (
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

/**
 * TimelineList - Timeline-style list
 */
export const TimelineList = ({
  items,
}: {
  items: Array<{
    date?: string;
    title: string;
    description?: string;
    badge?: React.ReactNode;
  }>;
}) => {
  return (
    <ol className="relative border-l-2 border-gray-200 dark:border-border ml-4">
      {items.map((item, index) => (
        <li key={index} className="mb-8 ml-6">
          <span className="absolute flex items-center justify-center w-6 h-6 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full -left-3.5 ring-4 ring-white dark:ring-gray-900">
            <Circle size={8} fill="white" />
          </span>
          <div className="flex items-center gap-2 mb-1">
            {item.date && (
              <time className="text-sm font-medium text-[#D3000D] dark:text-[#D70025]">
                {item.date}
              </time>
            )}
            {item.badge}
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-1">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {item.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
};
