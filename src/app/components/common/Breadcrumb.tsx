import React from 'react';
import { ChevronRight, Home, ArrowRight, Slash } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  active?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: 'chevron' | 'arrow' | 'slash' | 'dot';
  showHome?: boolean;
  maxItems?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'minimal' | 'pills';
}

/**
 * Breadcrumb - Navigation breadcrumbs with NovaNews branding
 */
export const Breadcrumb = ({
  items,
  separator = 'chevron',
  showHome = true,
  maxItems,
  size = 'md',
  variant = 'default',
}: BreadcrumbProps) => {
  const sizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const separators = {
    chevron: <ChevronRight size={16} className="text-gray-400" />,
    arrow: <ArrowRight size={16} className="text-gray-400" />,
    slash: <Slash size={16} className="text-gray-400" />,
    dot: <span className="text-gray-400 mx-2">•</span>,
  };

  // Add home item if showHome is true and items don't start with home
  const breadcrumbItems = showHome && items[0]?.label !== 'Home'
    ? [{ label: 'Home', href: '/', icon: <Home size={16} /> }, ...items]
    : items;

  // Handle maxItems truncation
  let displayItems = breadcrumbItems;
  if (maxItems && breadcrumbItems.length > maxItems) {
    const firstItems = breadcrumbItems.slice(0, 1);
    const lastItems = breadcrumbItems.slice(-(maxItems - 1));
    displayItems = [
      ...firstItems,
      { label: '...', href: undefined },
      ...lastItems,
    ];
  }

  if (variant === 'pills') {
    return (
      <nav aria-label="Breadcrumb" className={`flex items-center gap-2 ${sizes[size]}`}>
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isActive = item.active || isLast;

          return (
            <React.Fragment key={index}>
              {item.href && !isActive ? (
                <a
                  href={item.href}
                  className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors flex items-center gap-2"
                >
                  {item.icon}
                  {item.label}
                </a>
              ) : (
                <span className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </span>
              )}
              {!isLast && separators[separator]}
            </React.Fragment>
          );
        })}
      </nav>
    );
  }

  if (variant === 'minimal') {
    return (
      <nav aria-label="Breadcrumb" className={`flex items-center gap-2 ${sizes[size]}`}>
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isActive = item.active || isLast;

          return (
            <React.Fragment key={index}>
              {item.href && !isActive ? (
                <a
                  href={item.href}
                  className="text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors flex items-center gap-1.5"
                >
                  {item.icon}
                  {item.label}
                </a>
              ) : (
                <span className="text-gray-900 dark:text-white font-medium flex items-center gap-1.5">
                  {item.icon}
                  {item.label}
                </span>
              )}
              {!isLast && separators[separator]}
            </React.Fragment>
          );
        })}
      </nav>
    );
  }

  // Default variant
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-2 ${sizes[size]} bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-lg`}
    >
      {displayItems.map((item, index) => {
        const isLast = index === displayItems.length - 1;
        const isActive = item.active || isLast;

        return (
          <React.Fragment key={index}>
            {item.href && !isActive ? (
              <a
                href={item.href}
                className="text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors flex items-center gap-1.5"
              >
                {item.icon}
                {item.label}
              </a>
            ) : (
              <span
                className={`${
                  isActive
                    ? 'text-[#D3000D] dark:text-[#D70025] font-bold'
                    : 'text-gray-600 dark:text-gray-400'
                } flex items-center gap-1.5`}
              >
                {item.icon}
                {item.label}
              </span>
            )}
            {!isLast && separators[separator]}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

/**
 * SimpleBreadcrumb - Minimal breadcrumb without container
 */
export const SimpleBreadcrumb = ({
  items,
}: {
  items: Array<{ label: string; href?: string }>;
}) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {item.href && !isLast ? (
              <a
                href={item.href}
                className="text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-gray-900 dark:text-white font-medium">
                {item.label}
              </span>
            )}
            {!isLast && <ChevronRight size={16} className="text-gray-400" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

/**
 * CollapsibleBreadcrumb - Breadcrumb with dropdown for middle items
 */
export const CollapsibleBreadcrumb = ({
  items,
  maxVisible = 3,
}: {
  items: Array<{ label: string; href?: string }>;
  maxVisible?: number;
}) => {
  const [showAll, setShowAll] = useState(false);

  if (items.length <= maxVisible) {
    return <SimpleBreadcrumb items={items} />;
  }

  const firstItem = items[0];
  const lastItems = items.slice(-(maxVisible - 1));
  const hiddenItems = items.slice(1, -(maxVisible - 1));

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      {/* First item */}
      <a
        href={firstItem.href}
        className="text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
      >
        {firstItem.label}
      </a>
      <ChevronRight size={16} className="text-gray-400" />

      {/* Hidden items dropdown */}
      {!showAll ? (
        <>
          <button
            onClick={() => setShowAll(true)}
            className="text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
          >
            ...
          </button>
          <ChevronRight size={16} className="text-gray-400" />
        </>
      ) : (
        <>
          {hiddenItems.map((item, index) => (
            <React.Fragment key={index}>
              <a
                href={item.href}
                className="text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
              >
                {item.label}
              </a>
              <ChevronRight size={16} className="text-gray-400" />
            </React.Fragment>
          ))}
        </>
      )}

      {/* Last items */}
      {lastItems.map((item, index) => {
        const isLast = index === lastItems.length - 1;

        return (
          <React.Fragment key={index}>
            {!isLast ? (
              <>
                <a
                  href={item.href}
                  className="text-gray-500 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
                >
                  {item.label}
                </a>
                <ChevronRight size={16} className="text-gray-400" />
              </>
            ) : (
              <span className="text-gray-900 dark:text-white font-medium">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

/**
 * StructuredBreadcrumb - Breadcrumb with schema.org markup
 */
export const StructuredBreadcrumb = ({
  items,
}: {
  items: Array<{ label: string; href: string }>;
}) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SimpleBreadcrumb items={items} />
    </>
  );
};
