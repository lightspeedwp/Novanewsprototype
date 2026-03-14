import React from 'react';
import { useParams, Link, Navigate } from 'react-router';
import {
  Calendar,
  FileText,
  Download,
  Share2,
  ChevronRight,
  Mail,
  Eye,
} from 'lucide-react';
import { Breadcrumbs } from '../components/parts/Breadcrumbs';
import { SEO } from '../components/common/SEO';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { SocialShare } from '../components/common/SocialShare';
import { LATEST_EDITIONS } from '../data/eEditions';
import { Button } from '../components/ui/button';
import { renderWithBrandItalics } from '../utils/brandItalics';
import { useLanguage } from '../context/LanguageContext';

const issuuEmbedUrl =
  'https://e.issuu.com/embed.html?d=city_vision_e-edition_05_february_2026&u=novusmedianewspapers';

/**
 * SingleEEditionPage — Free e-edition viewer
 * 
 * Strategy: 100% free access
 * - No login required
 * - Direct PDF download
 * - Issuu embed viewer
 * - Social sharing
 */
export const SingleEEditionPage = () => {
  const { slug, id } = useParams<{ slug?: string; id?: string }>();
  const editionId = slug || id;
  const { t } = useLanguage();

  const edition = LATEST_EDITIONS.find((e) => e.id === editionId);

  if (!edition) {
    return <Navigate to="/e-uitgawes" replace />;
  }

  const handleDownload = () => {
    // TODO: Track download analytics
    console.log(`Downloading edition: ${edition.id}`);
    // In production: trigger PDF download
    alert(t('eeditions.single.downloadStarted'));
  };

  // Related editions (exclude current)
  const relatedEditions = LATEST_EDITIONS.filter((e) => e.id !== edition.id).slice(0, 4);

  return (
    <>
      <SEO
        title={`${edition.title} - ${t('eeditions.single.seoTitle')}`}
        description={edition.excerpt || t('eeditions.single.seoDescription')}
        keywords={`e-uitgawe, ${edition.date}, digitale koerant, NovaNews`}
        canonicalUrl={`https://novanews.co.za/e-uitgawes/${edition.id}`}
        ogImage={edition.coverImage}
      />

      <Breadcrumbs
        items={[
          { label: t('breadcrumbs.home'), href: '/' },
          { label: t('breadcrumbs.eeditions'), href: '/e-uitgawes' },
          { label: edition.title },
        ]}
      />

      <div className="alignwide py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          
          {/* Main Content */}
          <div>
            {/* Edition Header */}
            <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6 md:p-8 mb-6">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Cover Image */}
                <div className="w-full md:w-48 shrink-0">
                  <ImageWithFallback
                    src={edition.coverImage}
                    alt={edition.title}
                    className="w-full aspect-[3/4] object-cover rounded-lg shadow-md"
                  />
                </div>

                {/* Edition Info */}
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 bg-brand-red/10 text-brand-red px-3 py-1.5 rounded-full mb-3">
                    <FileText size={14} />
                    <span className="text-xs font-bold uppercase">{t('eeditions.single.freeBadge')}</span>
                  </div>

                  <h1 
                    className="font-heading font-normal text-brand-navy dark:text-foreground mb-3"
                    style={{ 
                      fontVariationSettings: "var(--fvs-h1)", 
                      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)'
                    }}
                  >
                    {renderWithBrandItalics(edition.title)}
                  </h1>

                  <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{edition.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText size={16} />
                      <span>{edition.pages || 32} {t('eeditions.single.pages')}</span>
                    </div>
                  </div>

                  {edition.excerpt && (
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                      {edition.excerpt}
                    </p>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={handleDownload}
                      size="lg"
                      className="flex-1 sm:flex-none"
                    >
                      <Download size={18} />
                      {t('eeditions.single.downloadPDF')}
                    </Button>
                    
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="flex-1 sm:flex-none"
                    >
                      <a href="#viewer">
                        <Eye size={18} />
                        {t('eeditions.single.readOnline')}
                      </a>
                    </Button>

                    <div className="sm:ml-auto">
                      <SocialShare
                        url={`${window.location.origin}/e-uitgawes/${edition.id}`}
                        title={edition.title}
                        variant="buttons"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Issuu Viewer */}
            <div id="viewer" className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl overflow-hidden mb-6">
              <div className="bg-gray-50 dark:bg-card-foreground/5 px-6 py-4 border-b border-gray-200 dark:border-border">
                <h2 className="font-heading font-normal text-brand-navy dark:text-foreground flex items-center gap-2">
                  <BookOpen size={20} />
                  {t('eeditions.single.viewerTitle')}
                </h2>
              </div>
              <div className="aspect-[3/4] md:aspect-video">
                <iframe
                  src={issuuEmbedUrl}
                  className="w-full h-full"
                  allowFullScreen
                  title={`${edition.title} Viewer`}
                />
              </div>
            </div>

            {/* Related Editions */}
            {relatedEditions.length > 0 && (
              <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6">
                <h2 
                  className="font-heading font-normal text-brand-navy dark:text-foreground mb-6"
                  style={{ fontVariationSettings: "var(--fvs-h3)", fontSize: 'var(--text-h3)' }}
                >
                  {t('eeditions.single.moreEditions')}
                </h2>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {relatedEditions.map((relatedEdition) => (
                    <Link
                      key={relatedEdition.id}
                      to={`/e-uitgawes/${relatedEdition.id}`}
                      className="group"
                    >
                      <ImageWithFallback
                        src={relatedEdition.coverImage}
                        alt={relatedEdition.title}
                        className="w-full aspect-[3/4] object-cover rounded-lg shadow-sm group-hover:shadow-md transition-shadow mb-2"
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1">
                        <Calendar size={10} />
                        {relatedEdition.date}
                      </p>
                      <h3 className="text-sm font-medium text-brand-navy dark:text-foreground line-clamp-2 group-hover:text-brand-red transition-colors">
                        {relatedEdition.title}
                      </h3>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <Button asChild variant="outline">
                    <Link to="/e-uitgawes">
                      {t('eeditions.single.viewAllEditions')}
                      <ChevronRight size={16} />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            
            {/* Email Notifications */}
            <div className="bg-gradient-to-br from-brand-navy to-brand-navy-light text-white rounded-xl p-6">
              <Mail size={32} className="mb-4" />
              <h3 className="font-heading font-normal mb-3" style={{ fontSize: '1.25rem' }}>
                {t('eeditions.single.notifyTitle')}
              </h3>
              <p className="text-gray-200 text-sm mb-4 leading-relaxed">
                {t('eeditions.single.notifyDescription')}
              </p>
              <Button
                asChild
                className="w-full bg-white text-brand-navy hover:bg-gray-100"
              >
                <Link to="/nuusbriewe/inteken">
                  {t('eeditions.single.notifyButton')}
                </Link>
              </Button>
            </div>

            {/* Download CTA */}
            <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6">
              <Download size={32} className="text-brand-red mb-4" />
              <h3 className="font-heading font-normal text-brand-navy dark:text-foreground mb-3">
                {t('eeditions.single.downloadTitle')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {t('eeditions.single.downloadDescription')}
              </p>
              <Button
                onClick={handleDownload}
                className="w-full"
              >
                <Download size={16} />
                {t('eeditions.single.downloadButton')}
              </Button>
            </div>

            {/* Share */}
            <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6">
              <Share2 size={32} className="text-brand-red mb-4" />
              <h3 className="font-heading font-normal text-brand-navy dark:text-foreground mb-3">
                {t('eeditions.single.shareTitle')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {t('eeditions.single.shareDescription')}
              </p>
              <SocialShare
                url={`${window.location.origin}/e-uitgawes/${edition.id}`}
                title={edition.title}
                variant="buttons"
              />
            </div>

            {/* Archive Link */}
            <div className="bg-gray-50 dark:bg-card-foreground/5 border border-gray-200 dark:border-border rounded-xl p-6 text-center">
              <FileText size={32} className="mx-auto text-brand-red mb-3" />
              <h3 className="font-heading font-normal text-brand-navy dark:text-foreground mb-2">
                {t('eeditions.single.archiveTitle')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {t('eeditions.single.archiveDescription')}
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/e-uitgawes">
                  {t('eeditions.single.archiveButton')}
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};
