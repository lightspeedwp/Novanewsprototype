import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Minus } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  disabled?: boolean;
}

interface AccordionProps {
  items: AccordionItemProps[];
  allowMultiple?: boolean;
  variant?: 'default' | 'bordered' | 'separated' | 'minimal';
  iconPosition?: 'left' | 'right';
  expandIcon?: 'chevron' | 'plus';
}

/**
 * Accordion - Collapsible sections with NovaNews branding
 */
export const Accordion = ({
  items,
  allowMultiple = false,
  variant = 'default',
  iconPosition = 'right',
  expandIcon = 'chevron',
}: AccordionProps) => {
  const [openItems, setOpenItems] = useState<number[]>(
    items.map((item, index) => (item.defaultOpen ? index : -1)).filter((i) => i !== -1)
  );

  const toggleItem = (index: number) => {
    if (items[index].disabled) return;

    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenItems((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  const isOpen = (index: number) => openItems.includes(index);

  const getExpandIcon = (open: boolean) => {
    if (expandIcon === 'plus') {
      return open ? <Minus size={20} /> : <Plus size={20} />;
    }
    return <ChevronDown size={20} className={`transition-transform ${open ? 'rotate-180' : ''}`} />;
  };

  return (
    <div
      className={`${
        variant === 'separated' ? 'space-y-3' : variant === 'bordered' ? 'border border-gray-200 dark:border-border rounded-lg overflow-hidden' : ''
      }`}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className={`${
            variant === 'separated'
              ? 'border border-gray-200 dark:border-border rounded-lg overflow-hidden'
              : variant === 'bordered'
              ? index > 0
                ? 'border-t border-gray-200 dark:border-border'
                : ''
              : variant === 'minimal'
              ? 'border-b border-gray-200 dark:border-border last:border-b-0'
              : 'bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg mb-3 overflow-hidden'
          }`}
        >
          {/* Header */}
          <button
            onClick={() => toggleItem(index)}
            disabled={item.disabled}
            className={`w-full px-4 py-3 flex items-center gap-3 text-left transition-colors ${
              item.disabled
                ? 'opacity-60 cursor-not-allowed'
                : 'hover:bg-gray-50 dark:hover:bg-gray-800'
            } ${variant === 'minimal' ? 'py-4' : ''}`}
          >
            {iconPosition === 'left' && (
              <span className="text-gray-600 dark:text-gray-400">
                {getExpandIcon(isOpen(index))}
              </span>
            )}

            {item.icon && (
              <span className="text-gray-600 dark:text-gray-400">{item.icon}</span>
            )}

            <span className="flex-1 font-medium text-gray-900 dark:text-white">
              {item.title}
            </span>

            {iconPosition === 'right' && (
              <span className="text-gray-600 dark:text-gray-400">
                {getExpandIcon(isOpen(index))}
              </span>
            )}
          </button>

          {/* Content */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isOpen(index) ? 'max-h-screen' : 'max-h-0'
            }`}
          >
            <div className={`px-4 pb-4 ${variant === 'minimal' ? 'pt-0' : 'pt-2'} text-gray-700 dark:text-gray-300`}>
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * SimpleAccordion - Single accordion item
 */
export const SimpleAccordion = ({
  title,
  content,
  defaultOpen = false,
  icon,
}: {
  title: string;
  content: React.ReactNode;
  defaultOpen?: boolean;
  icon?: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 dark:border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
        {icon && <span className="text-gray-600 dark:text-gray-400">{icon}</span>}
        <span className="flex-1 font-medium text-gray-900 dark:text-white">{title}</span>
        <ChevronDown
          size={20}
          className={`text-gray-600 dark:text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="px-4 pb-4 pt-2 text-gray-700 dark:text-gray-300">{content}</div>
      </div>
    </div>
  );
};

/**
 * FAQAccordion - FAQ-specific accordion with structured data
 */
export const FAQAccordion = ({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>;
}) => {
  return (
    <Accordion
      items={faqs.map((faq) => ({
        title: faq.question,
        content: <p className="leading-relaxed">{faq.answer}</p>,
      }))}
      variant="separated"
      expandIcon="plus"
    />
  );
};

/**
 * Collapse - Simple collapsible section
 */
export const Collapse = ({
  trigger,
  children,
  defaultOpen = false,
}: {
  trigger: React.ReactNode | string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-gray-900 dark:text-white hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
      >
        <ChevronRight
          size={18}
          className={`transition-transform ${isOpen ? 'rotate-90' : ''}`}
        />
        {typeof trigger === 'string' ? (
          <span className="font-medium">{trigger}</span>
        ) : (
          trigger
        )}
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-screen mt-2' : 'max-h-0'
        }`}
      >
        <div className="ml-6">{children}</div>
      </div>
    </div>
  );
};

/**
 * ExpandableCard - Card with expandable content
 */
export const ExpandableCard = ({
  title,
  preview,
  fullContent,
  defaultExpanded = false,
}: {
  title: string;
  preview: React.ReactNode;
  fullContent: React.ReactNode;
  defaultExpanded?: boolean;
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
        
        <div className="space-y-3">
          {preview}

          {isExpanded && (
            <div className="pt-3 border-t border-gray-200 dark:border-border">
              {fullContent}
            </div>
          )}
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 text-sm font-medium text-[#D3000D] dark:text-[#D70025] hover:underline"
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      </div>
    </div>
  );
};

/**
 * NestedAccordion - Accordion with nested items
 */
export const NestedAccordion = ({
  items,
}: {
  items: Array<{
    title: string;
    content?: React.ReactNode;
    children?: Array<{ title: string; content: React.ReactNode }>;
  }>;
}) => {
  const [openParent, setOpenParent] = useState<number | null>(null);
  const [openChild, setOpenChild] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {items.map((item, parentIndex) => (
        <div key={parentIndex} className="border border-gray-200 dark:border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenParent(openParent === parentIndex ? null : parentIndex)}
            className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <ChevronDown
              size={20}
              className={`text-gray-600 dark:text-gray-400 transition-transform ${
                openParent === parentIndex ? 'rotate-180' : ''
              }`}
            />
            <span className="flex-1 font-bold text-gray-900 dark:text-white">{item.title}</span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openParent === parentIndex ? 'max-h-screen' : 'max-h-0'
            }`}
          >
            {item.content && (
              <div className="px-4 pb-2 text-gray-700 dark:text-gray-300">{item.content}</div>
            )}

            {item.children && (
              <div className="px-4 pb-4 space-y-1">
                {item.children.map((child, childIndex) => (
                  <div key={childIndex} className="border-l-2 border-gray-200 dark:border-border pl-4">
                    <button
                      onClick={() => setOpenChild(openChild === childIndex ? null : childIndex)}
                      className="w-full py-2 flex items-center gap-2 text-left"
                    >
                      <ChevronRight
                        size={16}
                        className={`text-gray-400 transition-transform ${
                          openChild === childIndex ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="font-medium text-gray-900 dark:text-white text-sm">
                        {child.title}
                      </span>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openChild === childIndex ? 'max-h-screen' : 'max-h-0'
                      }`}
                    >
                      <div className="pl-6 pb-2 text-sm text-gray-700 dark:text-gray-300">
                        {child.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
