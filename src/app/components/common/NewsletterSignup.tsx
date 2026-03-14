import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Send, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';

interface NewsletterSignupProps {
  variant?: 'default' | 'inline' | 'card' | 'minimal';
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  showPrivacyNote?: boolean;
}

/**
 * NewsletterSignup - Beautiful newsletter subscription form with NovaNews branding
 */
export const NewsletterSignup = ({
  variant = 'default',
  title = 'Stay Informed',
  description = 'Get the latest news delivered to your inbox',
  placeholder = 'Enter your email',
  buttonText = 'Subscribe',
  showPrivacyNote = true,
}: NewsletterSignupProps) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setStatus('error');
      return;
    }

    // Simulate loading
    setStatus('loading');
    
    // Navigate to newsletter signup page after brief delay
    setTimeout(() => {
      navigate('/nuusbrief-inteken');
    }, 500);
  };

  if (variant === 'minimal') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card text-gray-900 dark:text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025] transition-shadow"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] transition-all disabled:opacity-50 whitespace-nowrap"
        >
          {status === 'loading' ? '...' : buttonText}
        </button>
      </form>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center">
            <Mail size={20} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-[#09082F] dark:text-white">{title}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2 flex-1 sm:max-w-md">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-card text-gray-900 dark:text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025] transition-shadow"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] transition-all disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className="relative bg-gradient-to-br from-[#09082F] to-[#11104D] rounded-xl p-8 overflow-hidden shadow-xl dark:shadow-[var(--shadow-dark-500)]">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D3000D]/20 to-[#D70025]/20 rounded-bl-full"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#D3000D]/10 to-transparent rounded-tr-full"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center">
              <Sparkles size={24} className="text-white" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-white">{title}</h3>
              <p className="text-gray-300 text-sm">{description}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/15 focus:border-white/40 transition-all"
              />
              {status === 'success' && (
                <CheckCircle2 size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400" />
              )}
              {status === 'error' && (
                <AlertCircle size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-red-400" />
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                'Processing...'
              ) : (
                <>
                  <Mail size={18} />
                  {buttonText}
                </>
              )}
            </button>

            {showPrivacyNote && (
              <p className="text-xs text-gray-400 text-center">
                We respect your privacy. Unsubscribe at any time.
              </p>
            )}
          </form>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="bg-white dark:bg-card rounded-xl p-6 shadow-md dark:shadow-[var(--shadow-dark-300)] border border-gray-200 dark:border-border">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center flex-shrink-0">
          <Mail size={24} className="text-white" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-border bg-white dark:bg-background text-gray-900 dark:text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025] transition-shadow"
          />
          {status === 'success' && (
            <CheckCircle2 size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 dark:text-green-400" />
          )}
          {status === 'error' && (
            <AlertCircle size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-red-600 dark:text-red-400" />
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full px-6 py-3 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {status === 'loading' ? (
            'Processing...'
          ) : (
            <>
              <Send size={18} />
              {buttonText}
            </>
          )}
        </button>

        {showPrivacyNote && (
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            We respect your privacy. Unsubscribe at any time.
          </p>
        )}
      </form>
    </div>
  );
};

/**
 * NewsletterSection - Full section with newsletter signup
 */
export const NewsletterSection = ({
  title,
  subtitle,
  variant = 'card',
  background = 'gray',
}: {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'inline' | 'card' | 'minimal';
  background?: 'white' | 'gray' | 'navy';
}) => {
  const bgStyles = {
    white: 'bg-white dark:bg-background',
    gray: 'bg-gray-50 dark:bg-card',
    navy: 'bg-gradient-to-br from-[#09082F] to-[#11104D]',
  };

  const titleColor = background === 'navy' ? 'text-white' : 'text-[#09082F] dark:text-white';
  const subtitleColor = background === 'navy' ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400';

  return (
    <section className={`${bgStyles[background]} py-16 md:py-20`}>
      <div className="alignwide">
        {title && (
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              {background !== 'navy' && (
                <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
              )}
              <h2 className={`text-3xl md:text-4xl font-bold font-heading ${titleColor}`}>
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className={`text-lg max-w-2xl mx-auto ${subtitleColor}`}>
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="max-w-2xl mx-auto">
          <NewsletterSignup variant={variant} />
        </div>
      </div>
    </section>
  );
};
