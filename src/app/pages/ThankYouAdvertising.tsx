import React from 'react';
import { Megaphone, Clock } from 'lucide-react';
import { ThankYouLayout } from '../components/layouts/ThankYouLayout';
import { THANKYOU_ADVERTISING_FAQS } from '../data/pageFaqs';
import { useLanguage } from '../context/LanguageContext';

export const ThankYouAdvertisingPage = () => {
  const { t } = useLanguage();

  return (
    <ThankYouLayout
      breadcrumbs={[
        { label: t('thankYouAd.breadcrumb1'), href: '/adverteer' },
        { label: t('thankYouAd.breadcrumb2') },
      ]}
      title={t('thankYouAd.title')}
      subtitle={t('thankYouAd.subtitle')}
      primaryAction={{ label: t('thankYouAd.primaryAction'), href: '/' }}
      secondaryAction={{ label: t('thankYouAd.secondaryAction'), href: '/adverteer' }}
      faqItems={THANKYOU_ADVERTISING_FAQS}
      faqDescription={t('thankYouAd.faqDescription')}
    >
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-lg p-6 mb-8 flex gap-4 items-start">
        <Megaphone size={24} className="text-green-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-green-800 dark:text-green-300 font-medium mb-1">{t('thankYouAd.successTitle')}</p>
          <p className="text-green-700 dark:text-green-400 text-sm leading-relaxed">
            {t('thankYouAd.successMessage')}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4 mb-8 p-5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg">
        <Clock size={20} className="text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-blue-900 dark:text-blue-300 font-medium text-sm mb-1">{t('thankYouAd.nextStepsTitle')}</p>
          <ul className="text-blue-700 dark:text-blue-400 text-sm space-y-1.5 list-disc list-inside">
            <li dangerouslySetInnerHTML={{ __html: t('thankYouAd.nextStep1') }} />
            <li>{t('thankYouAd.nextStep2')}</li>
            <li>{t('thankYouAd.nextStep3')}</li>
          </ul>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-8">
        {t('thankYouAd.contactText')}{' '}
        <a href={`mailto:${t('thankYouAd.contactEmail')}`} className="text-text-link-red hover:underline font-medium">
          {t('thankYouAd.contactEmail')}
        </a>
      </p>
    </ThankYouLayout>
  );
};
