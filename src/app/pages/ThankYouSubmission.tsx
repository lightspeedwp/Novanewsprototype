import React from 'react';
import { Link } from 'react-router';
import { CheckCircle, FileText, ArrowRight, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { PageContainer } from '../components/common/PageContainer';
import { PageFAQSection } from '../components/patterns/PageFAQSection';
import { THANKYOU_SUBMISSION_FAQS } from '../data/pageFaqs';
import { useLanguage } from '../context/LanguageContext';

export const ThankYouSubmissionPage = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-gray-50 dark:bg-background min-h-screen pb-20">
      <PageContainer
        breadcrumbs={[
          { label: t('thankYouSubmit.breadcrumb1'), href: '/stuur-in' },
          { label: t('thankYouSubmit.breadcrumb2') },
        ]}
      >
        <div className="alignwide py-16">
          <div className="max-w-xl mx-auto">
            <div className="bg-white dark:bg-card rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-100)] border border-gray-100 dark:border-border overflow-hidden">
              {/* Header */}
              <div className="bg-brand-navy dark:bg-brand-navy p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={40} className="text-green-400" />
                </div>
                <h1 className="text-3xl font-normal text-white font-heading mb-2" style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
                  {t('thankYouSubmit.heading')}
                </h1>
                <p className="text-gray-300">
                  {t('thankYouSubmit.subtitle')}
                </p>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-lg p-6 mb-8 flex gap-4 items-start">
                  <FileText size={24} className="text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-800 dark:text-green-300 font-medium mb-1">{t('thankYouSubmit.successTitle')}</p>
                    <p className="text-green-700 dark:text-green-400 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: t('thankYouSubmit.successMessage') }} />
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-8 p-5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg">
                  <Clock size={20} className="text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-blue-900 dark:text-blue-300 font-medium text-sm mb-1">{t('thankYouSubmit.nextStepsTitle')}</p>
                    <ul className="text-blue-700 dark:text-blue-400 text-sm space-y-1.5 list-disc list-inside">
                      <li dangerouslySetInnerHTML={{ __html: t('thankYouSubmit.nextStep1') }} />
                      <li dangerouslySetInnerHTML={{ __html: t('thankYouSubmit.nextStep2') }} />
                      <li>{t('thankYouSubmit.nextStep3')}</li>
                      <li>{t('thankYouSubmit.nextStep4')}</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/stuur-in" className="flex-1">
                    <Button className="w-full bg-custom-primary hover:bg-custom-primary-2 text-white font-bold">
                      {t('thankYouSubmit.submitAnotherButton')}
                    </Button>
                  </Link>
                  <Link to="/" className="flex-1">
                    <Button variant="outline" className="w-full border-brand-navy dark:border-brand-navy-light text-brand-navy dark:text-foreground font-bold">
                      {t('thankYouSubmit.homeButton')}
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
      <PageFAQSection items={THANKYOU_SUBMISSION_FAQS} description={t('thankYouSubmit.faqDescription')} />
    </div>
  );
};
