import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  maxVisible?: number;
  className?: string;
}

/**
 * Pagination - Page navigation with NovaNews branding
 */
export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  maxVisible = 7,
  className = '',
}: PaginationProps) => {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(currentPage - 1, 1);
    const rightSiblingIndex = Math.min(currentPage + 1, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2;
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, 'dots', totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2;
      const rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + i + 1
      );
      return [1, 'dots', ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = Array.from(
        { length: 3 },
        (_, i) => leftSiblingIndex + i
      );
      return [1, 'dots', ...middleRange, 'dots', totalPages];
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* First page */}
      {showFirstLast && (
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronsLeft size={20} />
        </button>
      )}

      {/* Previous page */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Page numbers */}
      {pages.map((page, index) => {
        if (page === 'dots') {
          return (
            <div
              key={`dots-${index}`}
              className="px-3 py-2 text-gray-400 dark:text-gray-500"
            >
              <MoreHorizontal size={20} />
            </div>
          );
        }

        const pageNumber = page as number;
        const isActive = pageNumber === currentPage;

        return (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            className={`min-w-[40px] px-3 py-2 rounded-lg font-medium transition-all ${
              isActive
                ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-md'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {pageNumber}
          </button>
        );
      })}

      {/* Next page */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronRight size={20} />
      </button>

      {/* Last page */}
      {showFirstLast && (
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronsRight size={20} />
        </button>
      )}
    </div>
  );
};

/**
 * SimplePagination - Minimal pagination (NovaNews)
 */
export const SimplePagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex items-center justify-between">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
      >
        <ChevronLeft size={18} />
        <span>Previous</span>
      </button>

      <span className="text-sm text-gray-600 dark:text-gray-400">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
      >
        <span>Next</span>
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

/**
 * LoadMoreButton - Load more button
 */
export const LoadMoreButton = ({
  onLoadMore,
  isLoading = false,
  hasMore = true,
  label = 'Load More',
}: {
  onLoadMore: () => void;
  isLoading?: boolean;
  hasMore?: boolean;
  label?: string;
}) => {
  if (!hasMore) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 dark:text-gray-400">No more items to load</p>
      </div>
    );
  }

  return (
    <div className="text-center py-8">
      <button
        onClick={onLoadMore}
        disabled={isLoading}
        className="px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Loading...</span>
          </div>
        ) : (
          label
        )}
      </button>
    </div>
  );
};

/**
 * PageInfo - Page information display
 */
export const PageInfo = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
}: {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="text-sm text-gray-600 dark:text-gray-400">
      Showing <span className="font-medium text-gray-900 dark:text-white">{startItem}</span> to{' '}
      <span className="font-medium text-gray-900 dark:text-white">{endItem}</span> of{' '}
      <span className="font-medium text-gray-900 dark:text-white">{totalItems}</span> results
    </div>
  );
};

/**
 * PaginationWithInfo - Pagination with page info (NovaNews)
 */
export const PaginationWithInfo = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex items-center justify-between py-4">
      <PageInfo
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

/**
 * CompactPagination - Minimal pagination controls
 */
export const CompactPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors disabled:opacity-50"
      >
        <ChevronLeft size={18} />
      </button>

      <span className="text-sm text-gray-900 dark:text-white font-medium min-w-[60px] text-center">
        {currentPage} / {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors disabled:opacity-50"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

/**
 * PerPageSelector - Items per page selector
 */
export const PerPageSelector = ({
  value,
  onChange,
  options = [10, 25, 50, 100],
}: {
  value: number;
  onChange: (value: number) => void;
  options?: number[];
}) => {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm text-gray-600 dark:text-gray-400">
        Show:
      </label>
      <select
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="px-3 py-2 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className="text-sm text-gray-600 dark:text-gray-400">
        per page
      </span>
    </div>
  );
};

/**
 * ArticlePagination - Article navigation (NovaNews)
 */
export const ArticlePagination = ({
  previousArticle,
  nextArticle,
}: {
  previousArticle?: {
    title: string;
    url: string;
  };
  nextArticle?: {
    title: string;
    url: string;
  };
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {previousArticle ? (
        <a
          href={previousArticle.url}
          className="p-4 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg hover:shadow-md transition-shadow group"
        >
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
            <ChevronLeft size={16} />
            <span>Previous Article</span>
          </div>
          <p className="font-bold text-gray-900 dark:text-white group-hover:text-[#D3000D] dark:group-hover:text-[#D70025] transition-colors line-clamp-2">
            {previousArticle.title}
          </p>
        </a>
      ) : (
        <div />
      )}

      {nextArticle ? (
        <a
          href={nextArticle.url}
          className="p-4 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg hover:shadow-md transition-shadow group text-right"
        >
          <div className="flex items-center justify-end gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Next Article</span>
            <ChevronRight size={16} />
          </div>
          <p className="font-bold text-gray-900 dark:text-white group-hover:text-[#D3000D] dark:group-hover:text-[#D70025] transition-colors line-clamp-2">
            {nextArticle.title}
          </p>
        </a>
      ) : (
        <div />
      )}
    </div>
  );
};

/**
 * InfiniteScrollTrigger - Intersection observer trigger for infinite scroll
 */
export const InfiniteScrollTrigger = ({
  onLoadMore,
  isLoading,
  hasMore,
}: {
  onLoadMore: () => void;
  isLoading: boolean;
  hasMore: boolean;
}) => {
  const triggerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = triggerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, isLoading, onLoadMore]);

  return (
    <div ref={triggerRef} className="py-8 text-center">
      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400">
          <div className="w-4 h-4 border-2 border-[#D3000D] dark:border-[#D70025] border-t-transparent rounded-full animate-spin" />
          <span>Loading more...</span>
        </div>
      )}
    </div>
  );
};
