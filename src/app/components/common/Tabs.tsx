import React, { useState } from 'react';

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  variant?: 'default' | 'pills' | 'underline' | 'cards';
  onChange?: (tabId: string) => void;
  fullWidth?: boolean;
}

/**
 * Tabs - Tabbed content navigation with NovaNews branding
 */
export const Tabs = ({
  tabs,
  defaultTab,
  variant = 'default',
  onChange,
  fullWidth = false,
}: TabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabChange = (tabId: string) => {
    const tab = tabs.find((t) => t.id === tabId);
    if (tab?.disabled) return;
    
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  if (variant === 'pills') {
    return (
      <div>
        {/* Tab buttons */}
        <div className={`flex gap-2 mb-6 ${fullWidth ? '' : 'flex-wrap'}`}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                disabled={tab.disabled}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all ${
                  fullWidth ? 'flex-1 justify-center' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-md'
                    : tab.disabled
                    ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="mt-6">{activeContent}</div>
      </div>
    );
  }

  if (variant === 'underline') {
    return (
      <div>
        {/* Tab buttons */}
        <div className="border-b border-gray-200 dark:border-border">
          <div className={`flex gap-1 ${fullWidth ? '' : 'flex-wrap'} -mb-px`}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  disabled={tab.disabled}
                  className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-all ${
                    fullWidth ? 'flex-1 justify-center' : ''
                  } ${
                    isActive
                      ? 'border-[#D3000D] dark:border-[#D70025] text-[#D3000D] dark:text-[#D70025]'
                      : tab.disabled
                      ? 'border-transparent text-gray-400 cursor-not-allowed'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-[#09082F] dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="mt-6">{activeContent}</div>
      </div>
    );
  }

  if (variant === 'cards') {
    return (
      <div className="grid md:grid-cols-4 gap-6">
        {/* Tab buttons */}
        <div className="md:col-span-1 space-y-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                disabled={tab.disabled}
                className={`w-full flex items-center gap-3 p-4 rounded-lg text-left transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-lg'
                    : tab.disabled
                    ? 'bg-gray-50 dark:bg-card text-gray-400 cursor-not-allowed'
                    : 'bg-white dark:bg-card border border-gray-200 dark:border-border hover:border-[#D3000D]/30 dark:hover:border-[#D70025]/30 hover:shadow-md dark:hover:shadow-[var(--shadow-dark-300)]'
                }`}
              >
                {tab.icon && (
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                      isActive
                        ? 'bg-white/20'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {tab.icon}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-bold truncate">{tab.label}</div>
                  {tab.badge && (
                    <div
                      className={`text-xs mt-1 ${
                        isActive ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {tab.badge} items
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="md:col-span-3">{activeContent}</div>
      </div>
    );
  }

  // Default variant
  return (
    <div>
      {/* Tab buttons */}
      <div className={`flex gap-2 mb-6 ${fullWidth ? '' : 'flex-wrap'}`}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              disabled={tab.disabled}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all border-2 ${
                fullWidth ? 'flex-1 justify-center' : ''
              } ${
                isActive
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white border-transparent shadow-md'
                  : tab.disabled
                  ? 'bg-gray-50 dark:bg-card border-gray-200 dark:border-border text-gray-400 cursor-not-allowed'
                  : 'bg-white dark:bg-card border-gray-200 dark:border-border text-gray-700 dark:text-gray-300 hover:border-[#D3000D]/50 dark:hover:border-[#D70025]/50'
              }`}
            >
              {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="mt-6">{activeContent}</div>
    </div>
  );
};

/**
 * TabsSection - Tabs with header
 */
export const TabsSection = ({
  title,
  subtitle,
  tabs,
  defaultTab,
  variant = 'default',
  fullWidth = false,
}: {
  title?: string;
  subtitle?: string;
  tabs: Tab[];
  defaultTab?: string;
  variant?: 'default' | 'pills' | 'underline' | 'cards';
  fullWidth?: boolean;
}) => {
  return (
    <section className="py-16 md:py-20 bg-gray-50 dark:bg-background">
      <div className="alignwide">
        {title && (
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#09082F] dark:text-white font-heading">
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        <Tabs tabs={tabs} defaultTab={defaultTab} variant={variant} fullWidth={fullWidth} />
      </div>
    </section>
  );
};
