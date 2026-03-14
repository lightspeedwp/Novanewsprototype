import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { Link } from '../components/common/SafeLink';
import { Download, Mail, Share2, Calendar, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useLanguage } from '../context/LanguageContext';
import { renderWithBrandItalics } from '../utils/brandItalics';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { LATEST_EDITIONS } from '../data/eEditions';

/**
 * EEditionsPage — Free digital archive of all NovaNews e-editions
 * 
 * Strategy: 100% free access, no login required
 * - Direct PDF downloads
 * - Email notifications for new editions
 * - Social sharing
 * - Simple grid archive
 */
export const EEditionsPage = () => {
  const { t } = useLanguage();
  const [showEmailSignup, setShowEmailSignup] = useState(false);
  const [email, setEmail] = useState('');

  const handleEmailSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with newsletter system
    alert(`${t('eeditions.free.emailSuccess')}: ${email}`);
    setEmail('');
    setShowEmailSignup(false);
  };

  const handleDownload = (editionId: string, editionTitle: string) => {
    // TODO: Track download analytics
    console.log(`Downloading edition: ${editionId}`);
    // In production: trigger PDF download
  };

  const handleShare = (editionId: string, editionTitle: string) => {
    if (navigator.share) {
      navigator.share({
        title: editionTitle,
        text: t('eeditions.free.shareText'),
        url: `${window.location.origin}/e-uitgawes/${editionId}`
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${window.location.origin}/e-uitgawes/${editionId}`);
      alert(t('eeditions.free.linkCopied'));
    }
  };

  return (
    <>
      <SEO
        title={t('eeditions.free.seoTitle')}
        description={t('eeditions.free.seoDescription')}
        keywords={t('eeditions.free.seoKeywords')}
        canonicalUrl="https://novanews.co.za/e-uitgawes"
      />

      <div className="alignwide py-10">
        
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-brand-navy to-brand-navy-light text-white rounded-2xl p-8 md:p-12 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <FileText size={16} />
              <span className="text-sm font-bold uppercase tracking-wide">
                {t('eeditions.free.badge')}
              </span>
            </div>
            
            <h1 
              className="font-heading font-normal text-white mb-4"
              style={{ 
                fontVariationSettings: "var(--fvs-h1)", 
                lineHeight: 'var(--lh-h1)', 
                letterSpacing: 'var(--ls-h1)', 
                fontSize: 'var(--text-h1)' 
              }}
            >
              {renderWithBrandItalics(t('eeditions.free.title'))}
            </h1>
            
            <p className="text-xl text-gray-100 mb-6 leading-relaxed">
              {t('eeditions.free.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => setShowEmailSignup(!showEmailSignup)}
                size="lg"
                className="bg-white text-brand-navy hover:bg-gray-100"
              >
                <Mail size={20} />
                {t('eeditions.free.notifyButton')}
              </Button>
              
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white"
              >
                <a href="#latest">
                  <Download size={20} />
                  {t('eeditions.free.downloadLatest')}
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Email Signup Form */}
        {showEmailSignup && (
          <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6 mb-8 shadow-sm">
            <h3 className="font-heading font-normal text-brand-navy dark:text-foreground mb-3">
              {t('eeditions.free.emailTitle')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {t('eeditions.free.emailDescription')}
            </p>
            <form onSubmit={handleEmailSignup} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('eeditions.free.emailPlaceholder')}
                required
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-border rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
              />
              <Button type="submit">
                {t('eeditions.free.emailSubmit')}
              </Button>
            </form>
          </div>
        )}

        {/* Archive Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 
              className="font-heading font-normal text-brand-navy dark:text-foreground"
              style={{ 
                fontVariationSettings: "var(--fvs-h2)", 
                lineHeight: 'var(--lh-h2)', 
                letterSpacing: 'var(--ls-h2)', 
                fontSize: 'var(--text-h2)' 
              }}
            >
              {t('eeditions.free.archiveTitle')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {t('eeditions.free.totalEditions', { count: LATEST_EDITIONS.length })}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {LATEST_EDITIONS.map((edition, index) => (
              <div 
                key={edition.id}
                id={index === 0 ? 'latest' : undefined}
                className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
              >
                {/* Edition Cover */}
                <Link to={`/e-uitgawes/${edition.id}`} className="block relative">
                  {index === 0 && (
                    <div className="absolute top-3 left-3 bg-brand-red text-white text-xs font-bold px-3 py-1.5 rounded-full z-10 flex items-center gap-1">
                      <FileText size={12} />
                      {t('eeditions.free.latestBadge')}
                    </div>
                  )}
                  <ImageWithFallback
                    src={edition.coverImage}
                    alt={`${edition.title} - ${edition.date}`}
                    className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                {/* Edition Info */}
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                    <Calendar size={12} />
                    <span>{edition.date}</span>
                  </div>
                  
                  <h3 className="font-heading text-brand-navy dark:text-foreground mb-3 line-clamp-2 min-h-[48px]">
                    <Link to={`/e-uitgawes/${edition.id}`} className="hover:text-brand-red transition-colors">
                      {edition.title}
                    </Link>
                  </h3>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleDownload(edition.id, edition.title)}
                      size="sm"
                      className="flex-1"
                    >
                      <Download size={14} />
                      {t('eeditions.free.download')}
                    </Button>
                    <Button
                      onClick={() => handleShare(edition.id, edition.title)}
                      size="sm"
                      variant="outline"
                    >
                      <Share2 size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promotion Footer */}
        <div className="bg-gray-50 dark:bg-card border border-gray-200 dark:border-border rounded-xl p-8 text-center">
          <FileText size={48} className="mx-auto mb-4 text-brand-red" />
          <h3 
            className="font-heading font-normal text-brand-navy dark:text-foreground mb-3"
            style={{ fontVariationSettings: "var(--fvs-h3)", fontSize: 'var(--text-h3)' }}
          >
            {t('eeditions.free.footerTitle')}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            {t('eeditions.free.footerDescription')}
          </p>
          <Button
            onClick={() => setShowEmailSignup(true)}
            size="lg"
          >
            <Mail size={20} />
            {t('eeditions.free.footerButton')}
          </Button>
        </div>

      </div>
    </>
  );
};