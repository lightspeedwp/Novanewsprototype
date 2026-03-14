import React from 'react';
import { ChevronRight, Home, Slash } from 'lucide-react';
import { Link } from 'react-router';

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: 'chevron' | 'slash' | 'dot';
  showHome?: boolean;
  maxItems?: number;
  variant?: 'default' | 'minimal' | 'bold';
}

/**
 * Breadcrumbs - Navigation breadcrumbs with NovaNews branding
 */
export const Breadcrumbs = ({
  items,
  separator = 'chevron',
  showHome = true,
  maxItems,
  variant = 'default',
}: BreadcrumbsProps) => {
  const getSeparator = () => {
    switch (separator) {
      case 'chevron':
        return <ChevronRight size={16} className="text-gray-400" />;
      case 'slash':
        return <Slash size={16} className="text-gray-400" />;
      case 'dot':
        return <span className="text-gray-400">•</span>;
    }
  };

  const allItems = showHome
    ? [{ label: 'Home', href: '/', icon: <Home size={16} /> }, ...items]
    : items;

  const displayItems =
    maxItems && allItems.length > maxItems
      ? [
          ...allItems.slice(0, 1),
          { label: '...', href: undefined },
          ...allItems.slice(-maxItems + 2),
        ]
      : allItems;

  const textVariants = {
    default: 'text-sm',
    minimal: 'text-xs',
    bold: 'text-sm font-medium',
  };

  return (
    <nav aria-label="Breadcrumbs" className="flex items-center flex-wrap gap-2">
      {displayItems.map((item, index) => {
        const isLast = index === displayItems.length - 1;
        const isEllipsis = item.label === '...';

        return (
          <React.Fragment key={index}>
            {item.href && !isLast ? (
              <Link
                to={item.href}
                className={`${textVariants[variant]} text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors flex items-center gap-1.5`}
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span
                className={`${textVariants[variant]} ${
                  isLast
                    ? 'text-gray-900 dark:text-white font-medium'
                    : isEllipsis
                    ? 'text-gray-400'
                    : 'text-gray-600 dark:text-gray-400'
                } flex items-center gap-1.5`}
              >
                {item.icon && !isLast && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </span>
            )}

            {!isLast && <span className="flex-shrink-0">{getSeparator()}</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

/**
 * SimpleBreadcrumbs - Minimal breadcrumbs
 */
export const SimpleBreadcrumbs = ({
  items,
}: {
  items: Array<{ label: string; href?: string }>;
}) => {
  return <Breadcrumbs items={items} variant="minimal" showHome={false} />;
};

/**
 * ArticleBreadcrumbs - Breadcrumbs for articles (NovaNews)
 */
export const ArticleBreadcrumbs = ({
  category,
  subcategory,
  title,
}: {
  category: string;
  subcategory?: string;
  title: string;
}) => {
  const items: BreadcrumbItem[] = [
    { label: category, href: `/category/${category.toLowerCase()}` },
  ];

  if (subcategory) {
    items.push({
      label: subcategory,
      href: `/category/${category.toLowerCase()}/${subcategory.toLowerCase()}`,
    });
  }

  items.push({ label: title });

  return <Breadcrumbs items={items} separator="chevron" />;
};

/**
 * CategoryBreadcrumbs - Breadcrumbs for categories
 */
export const CategoryBreadcrumbs = ({
  categories,
}: {
  categories: Array<{ name: string; slug: string }>;
}) => {
  const items = categories.map((cat, index) => ({
    label: cat.name,
    href: index < categories.length - 1 ? `/category/${cat.slug}` : undefined,
  }));

  return <Breadcrumbs items={items} />;
};

/**
 * BreadcrumbsWithDropdown - Breadcrumbs with dropdown for overflow
 */
export const BreadcrumbsWithDropdown = ({
  items,
  maxItems = 3,
}: {
  items: BreadcrumbItem[];
  maxItems?: number;
}) => {
  const [showAll, setShowAll] = React.useState(false);

  if (items.length <= maxItems) {
    return <Breadcrumbs items={items} />;
  }

  if (showAll) {
    return (
      <div className="space-y-2">
        <Breadcrumbs items={items} maxItems={undefined} />
        <button
          onClick={() => setShowAll(false)}
          className="text-sm text-[#D3000D] dark:text-[#D70025] hover:underline"
        >
          Show less
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Breadcrumbs items={items} maxItems={maxItems} />
      <button
        onClick={() => setShowAll(true)}
        className="text-sm text-[#D3000D] dark:text-[#D70025] hover:underline"
      >
        Show full path
      </button>
    </div>
  );
};

/**
 * CompactBreadcrumbs - Compact breadcrumbs for mobile
 */
export const CompactBreadcrumbs = ({
  items,
}: {
  items: BreadcrumbItem[];
}) => {
  if (items.length === 0) return null;

  const current = items[items.length - 1];
  const previous = items.length > 1 ? items[items.length - 2] : null;

  return (
    <nav className="flex items-center gap-2 text-sm">
      {previous && previous.href && (
        <>
          <Link
            to={previous.href}
            className="text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
          >
            <ChevronRight size={16} className="rotate-180" />
          </Link>
          <Link
            to={previous.href}
            className="text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors truncate max-w-[150px]"
          >
            {previous.label}
          </Link>
          <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
        </>
      )}
      <span className="text-gray-900 dark:text-white font-medium truncate">
        {current.label}
      </span>
    </nav>
  );
};

/**
 * BreadcrumbsSchema - Breadcrumbs with structured data (SEO)
 */
export const BreadcrumbsSchema = ({
  items,
}: {
  items: Array<{ label: string; href: string }>;
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `https://novanews.co.za${item.href}`,
    })),
  };

  return (
    <>
      <Breadcrumbs items={items} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
};

/**
 * BreadcrumbCard - Card-style breadcrumb
 */
export const BreadcrumbCard = ({
  items,
}: {
  items: BreadcrumbItem[];
}) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-border rounded-lg p-4">
      <Breadcrumbs items={items} />
    </div>
  );
};
