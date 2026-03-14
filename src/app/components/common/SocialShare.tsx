import React, { useState } from 'react';
import {
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Link2,
  MessageCircle,
  Send,
  Share2,
  Check,
} from 'lucide-react';

interface SocialShareProps {
  url: string;
  title: string;
  description?: string;
  hashtags?: string[];
  className?: string;
}

/**
 * SocialShare - Social media sharing buttons with NovaNews branding
 */
export const SocialShare = ({
  url,
  title,
  description,
  hashtags = [],
  className = '',
}: SocialShareProps) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = description ? encodeURIComponent(description) : '';
  const hashtagString = hashtags.map((tag) => `#${tag}`).join(' ');

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}${
      hashtagString ? `&hashtags=${hashtags.join(',')}` : ''
    }`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`,
  };

  const handleShare = (platform: keyof typeof shareLinks) => {
    window.open(shareLinks[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        onClick={() => handleShare('facebook')}
        className="p-2 bg-[#1877F2] text-white rounded-lg hover:bg-[#0C63D4] transition-colors"
        title="Share on Facebook"
      >
        <Facebook size={18} />
      </button>

      <button
        onClick={() => handleShare('twitter')}
        className="p-2 bg-[#1DA1F2] text-white rounded-lg hover:bg-[#0C85D0] transition-colors"
        title="Share on Twitter"
      >
        <Twitter size={18} />
      </button>

      <button
        onClick={() => handleShare('linkedin')}
        className="p-2 bg-[#0A66C2] text-white rounded-lg hover:bg-[#004182] transition-colors"
        title="Share on LinkedIn"
      >
        <Linkedin size={18} />
      </button>

      <button
        onClick={() => handleShare('whatsapp')}
        className="p-2 bg-[#25D366] text-white rounded-lg hover:bg-[#1DA851] transition-colors"
        title="Share on WhatsApp"
      >
        <MessageCircle size={18} />
      </button>

      <button
        onClick={() => handleShare('telegram')}
        className="p-2 bg-[#0088CC] text-white rounded-lg hover:bg-[#006699] transition-colors"
        title="Share on Telegram"
      >
        <Send size={18} />
      </button>

      <button
        onClick={() => handleShare('email')}
        className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        title="Share via Email"
      >
        <Mail size={18} />
      </button>
    </div>
  );
};

/**
 * CompactSocialShare - Minimal share buttons
 */
export const CompactSocialShare = ({
  url,
  title,
}: {
  url: string;
  title: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = (platform: 'facebook' | 'twitter' | 'whatsapp') => {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    };

    window.open(links[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleShare('facebook')}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-[#1877F2] dark:hover:text-[#1877F2] transition-colors"
      >
        <Facebook size={18} />
      </button>

      <button
        onClick={() => handleShare('twitter')}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-[#1DA1F2] dark:hover:text-[#1DA1F2] transition-colors"
      >
        <Twitter size={18} />
      </button>

      <button
        onClick={() => handleShare('whatsapp')}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-[#25D366] dark:hover:text-[#25D366] transition-colors"
      >
        <MessageCircle size={18} />
      </button>

      <button
        onClick={handleCopyLink}
        className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        title={copied ? 'Copied!' : 'Copy link'}
      >
        {copied ? <Check size={18} /> : <Link2 size={18} />}
      </button>
    </div>
  );
};

/**
 * ShareButton - Single share button with dropdown (NovaNews)
 */
export const ShareButton = ({
  url,
  title,
  description,
}: {
  url: string;
  title: string;
  description?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setIsOpen(false);
      }, 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    const encodedDescription = description ? encodeURIComponent(description) : '';

    const links: Record<string, string> = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`,
      whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`,
    };

    window.open(links[platform], '_blank', 'width=600,height=400');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium inline-flex items-center gap-2"
      >
        <Share2 size={18} />
        <span>Share</span>
      </button>

      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-10"
          />
          <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-lg z-20 overflow-hidden">
            <button
              onClick={() => handleShare('facebook')}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              <Facebook size={18} className="text-[#1877F2]" />
              <span className="text-gray-900 dark:text-white">Facebook</span>
            </button>

            <button
              onClick={() => handleShare('twitter')}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              <Twitter size={18} className="text-[#1DA1F2]" />
              <span className="text-gray-900 dark:text-white">Twitter</span>
            </button>

            <button
              onClick={() => handleShare('linkedin')}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              <Linkedin size={18} className="text-[#0A66C2]" />
              <span className="text-gray-900 dark:text-white">LinkedIn</span>
            </button>

            <button
              onClick={() => handleShare('whatsapp')}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span className="text-gray-900 dark:text-white">WhatsApp</span>
            </button>

            <button
              onClick={() => handleShare('email')}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              <Mail size={18} className="text-gray-600" />
              <span className="text-gray-900 dark:text-white">Email</span>
            </button>

            <div className="border-t border-gray-200 dark:border-border" />

            <button
              onClick={handleCopyLink}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              {copied ? (
                <>
                  <Check size={18} className="text-green-600" />
                  <span className="text-green-600">Copied!</span>
                </>
              ) : (
                <>
                  <Link2 size={18} className="text-gray-600" />
                  <span className="text-gray-900 dark:text-white">Copy link</span>
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

/**
 * ArticleShareBar - Share bar for articles (NovaNews)
 */
export const ArticleShareBar = ({
  url,
  title,
  position = 'sticky',
}: {
  url: string;
  title: string;
  position?: 'sticky' | 'fixed' | 'static';
}) => {
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  const positionClasses = {
    sticky: 'sticky top-24',
    fixed: 'fixed left-4 top-1/2 -translate-y-1/2',
    static: '',
  };

  return (
    <div className={`${positionClasses[position]}`}>
      <div className="flex flex-col gap-2 p-3 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-md">
        <button
          onClick={handleLike}
          className={`p-3 rounded-lg transition-all flex flex-col items-center gap-1 ${
            hasLiked
              ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Heart size={20} className={hasLiked ? 'fill-current' : ''} />
          <span className="text-xs font-medium">{likes}</span>
        </button>

        <CompactSocialShare url={url} title={title} />
      </div>
    </div>
  );
};

/**
 * ShareCount - Share count display
 */
export const ShareCount = ({
  count,
  label = 'shares',
}: {
  count: number;
  label?: string;
}) => {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
      <Share2 size={16} />
      <span className="font-medium">
        {count} {label}
      </span>
    </div>
  );
};

/**
 * NativeShareButton - Native share API button (mobile)
 */
export const NativeShareButton = ({
  url,
  title,
  text,
}: {
  url: string;
  title: string;
  text?: string;
}) => {
  const [isSupported, setIsSupported] = useState(false);

  React.useEffect(() => {
    setIsSupported('share' in navigator);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    }
  };

  if (!isSupported) {
    return <ShareButton url={url} title={title} description={text} />;
  }

  return (
    <button
      onClick={handleShare}
      className="px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium inline-flex items-center gap-2"
    >
      <Share2 size={18} />
      <span>Share</span>
    </button>
  );
};

/**
 * SocialFollowButtons - Social media follow buttons (NovaNews)
 */
export const SocialFollowButtons = ({
  profiles,
}: {
  profiles: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}) => {
  return (
    <div className="flex items-center gap-3">
      {profiles.facebook && (
        <a
          href={profiles.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#0C63D4] transition-colors"
        >
          <Facebook size={20} />
        </a>
      )}

      {profiles.twitter && (
        <a
          href={profiles.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-[#1DA1F2] text-white rounded-lg hover:bg-[#0C85D0] transition-colors"
        >
          <Twitter size={20} />
        </a>
      )}

      {profiles.linkedin && (
        <a
          href={profiles.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-[#0A66C2] text-white rounded-lg hover:bg-[#004182] transition-colors"
        >
          <Linkedin size={20} />
        </a>
      )}
    </div>
  );
};
