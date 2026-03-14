import React, { useState } from 'react';
import { Facebook, Linkedin, Mail, Link2, Check, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ShareButtonsProps {
  url?: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'compact' | 'floating';
  orientation?: 'horizontal' | 'vertical';
  showLabels?: boolean;
}

/**
 * ShareButtons - Social sharing buttons with NovaNews branding
 */
export const ShareButtons = ({
  url = typeof window !== 'undefined' ? window.location.href : '',
  title = 'NovaNews Article',
  description = '',
  variant = 'default',
  orientation = 'horizontal',
  showLabels = true,
}: ShareButtonsProps) => {
  const [copied, setCopied] = useState(false);

  const shareButtons = [
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'hover:bg-[#1877F2] hover:text-white',
      onClick: () => {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          '_blank',
          'width=600,height=400'
        );
      },
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'hover:bg-[#25D366] hover:text-white',
      onClick: () => {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
          '_blank'
        );
      },
    },
    {
      name: 'X',
      icon: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      color: 'hover:bg-black hover:text-white',
      onClick: () => {
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          '_blank',
          'width=600,height=400'
        );
      },
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'hover:bg-[#0A66C2] hover:text-white',
      onClick: () => {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
          '_blank',
          'width=600,height=400'
        );
      },
    },
    {
      name: 'Email',
      icon: Mail,
      color: 'hover:bg-gray-700 hover:text-white',
      onClick: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description + '\n\n' + url)}`;
      },
    },
    {
      name: 'Copy Link',
      icon: copied ? Check : Link2,
      color: copied ? 'bg-green-600 text-white' : 'hover:bg-[#D3000D] hover:text-white',
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          toast.success('Link copied to clipboard!');
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          toast.error('Failed to copy link');
        }
      },
    },
  ];

  if (variant === 'floating') {
    return (
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2">
        {shareButtons.map((button) => {
          const Icon = typeof button.icon === 'function' ? button.icon : button.icon;
          return (
            <button
              key={button.name}
              onClick={button.onClick}
              className={`w-10 h-10 rounded-full bg-white dark:bg-card border border-gray-200 dark:border-border flex items-center justify-center text-gray-600 dark:text-gray-400 transition-all shadow-md dark:shadow-[var(--shadow-dark-300)] hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-400)] ${button.color}`}
              title={button.name}
              aria-label={`Share on ${button.name}`}
            >
              {typeof Icon === 'function' ? <Icon /> : <Icon size={18} />}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex ${orientation === 'vertical' ? 'flex-col' : 'flex-row'} gap-2`}>
        {shareButtons.map((button) => {
          const Icon = typeof button.icon === 'function' ? button.icon : button.icon;
          return (
            <button
              key={button.name}
              onClick={button.onClick}
              className={`w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 transition-all ${button.color}`}
              title={button.name}
              aria-label={`Share on ${button.name}`}
            >
              {typeof Icon === 'function' ? <Icon /> : <Icon size={16} />}
            </button>
          );
        })}
      </div>
    );
  }

  // Default variant
  return (
    <div className={`flex ${orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'} gap-2`}>
      {shareButtons.map((button) => {
        const Icon = typeof button.icon === 'function' ? button.icon : button.icon;
        return (
          <button
            key={button.name}
            onClick={button.onClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-card border border-gray-200 dark:border-border text-gray-700 dark:text-gray-300 font-medium text-sm transition-all hover:shadow-md dark:hover:shadow-[var(--shadow-dark-300)] ${button.color}`}
            aria-label={`Share on ${button.name}`}
          >
            {typeof Icon === 'function' ? <Icon /> : <Icon size={18} />}
            {showLabels && <span>{button.name}</span>}
          </button>
        );
      })}
    </div>
  );
};

/**
 * ShareSection - Share buttons with header
 */
export const ShareSection = ({
  title = 'Share This Article',
  url,
  articleTitle,
  description,
  variant = 'default',
}: {
  title?: string;
  url?: string;
  articleTitle?: string;
  description?: string;
  variant?: 'default' | 'compact' | 'floating';
}) => {
  return (
    <div className="border-t border-b border-gray-200 dark:border-border py-6 my-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
          <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white">
            {title}
          </h3>
        </div>
        <ShareButtons
          url={url}
          title={articleTitle}
          description={description}
          variant={variant}
          orientation="horizontal"
        />
      </div>
    </div>
  );
};
