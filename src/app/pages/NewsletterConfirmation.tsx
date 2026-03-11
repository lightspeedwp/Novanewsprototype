import React from 'react';
import { Link } from 'react-router';
import { MailCheck, Inbox, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { PageContainer } from '../components/common/PageContainer';
import { useLanguage } from '../context/LanguageContext';

export const NewsletterConfirmationPage = () => {
  const { t } = useLanguage();
  
  return (
    <div className="bg-gray-50 dark:bg-background min-h-screen pb-20">
      <PageContainer
        breadcrumbs={[
          { label: t('newsletter.confirmation.breadcrumbParent'), href: '/nuusbrief-inteken' },
          { label: t('newsletter.confirmation.breadcrumb') }
        ]}
      >
        <div className="alignwide py-16">
          <div className="max-w-xl mx-auto">
            <div className="bg-white dark:bg-card rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-100)] border border-gray-100 dark:border-border overflow-hidden">
              {/* Header */}
              <div className="bg-brand-navy dark:bg-brand-navy p-8 text-center">
                <MailCheck size={56} className="mx-auto mb-4 text-green-400" />
                <h1 className="text-3xl font-normal text-white font-heading mb-2" style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
                  {t('newsletter.confirmation.title')}
                </h1>
                <p className="text-gray-300">
                  {t('newsletter.confirmation.subtitle')}
                </p>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                {/* Confirmation message */}
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg p-6 mb-8">
                  <div className="flex gap-4 items-start">
                    <Inbox size={24} className="text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h2 className="font-normal text-blue-900 dark:text-blue-300 mb-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>{t('newsletter.confirmation.checkEmailHeading')}</h2>
                      <p className="text-blue-800 dark:text-blue-300 text-sm leading-relaxed">
                        {t('newsletter.confirmation.checkEmailDesc')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Steps */}
                <h3 className="font-normal text-brand-navy dark:text-foreground mb-4 text-sm uppercase tracking-wider font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                  {t('newsletter.confirmation.stepsHeading')}
                </h3>
                <ol className="space-y-4 mb-8">
                  <li className="flex gap-4 items-start">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 text-sm font-bold">1</span>
                    <div>
                      <p className="font-medium text-brand-navy dark:text-foreground">{t('newsletter.confirmation.step1')}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{t('newsletter.confirmation.step1Desc')} <em>Nova News</em>.</p>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 text-sm font-bold">2</span>
                    <div>
                      <p className="font-medium text-brand-navy dark:text-foreground">{t('newsletter.confirmation.step2')}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{t('newsletter.confirmation.step2Desc')}</p>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 text-sm font-bold">3</span>
                    <div>
                      <p className="font-medium text-brand-navy dark:text-foreground">{t('newsletter.confirmation.step3')}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{t('newsletter.confirmation.step3Desc')}</p>
                    </div>
                  </li>
                </ol>

                {/* Help text */}
                <div className="bg-gray-50 dark:bg-background rounded-lg p-5 border border-gray-100 dark:border-border">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <strong>{t('newsletter.confirmation.helpHeading')}</strong>
                  </p>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1 list-disc list-inside">
                    <li>{t('newsletter.confirmation.helpTip1')}</li>
                    <li>{t('newsletter.confirmation.helpTip2')}</li>
                    <li>{t('newsletter.confirmation.helpTip3')}</li>
                  </ul>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold">
                    <Link to="/">
                      {t('newsletter.confirmation.backToHome')}
                      <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/kontak">{t('newsletter.confirmation.contactUs')}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};