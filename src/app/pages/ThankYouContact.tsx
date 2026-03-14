import React from 'react';
import { MessageCircle, Clock } from 'lucide-react';
import { ThankYouLayout } from '../components/layouts/ThankYouLayout';
import { THANKYOU_CONTACT_FAQS } from '../data/pageFaqs';
import { useLanguage } from '../context/LanguageContext';

export const ThankYouContactPage = () => {
  const { t } = useLanguage();

  return (
    <ThankYouLayout
      breadcrumbs={[
        { label: t('thankYouContact.breadcrumb1'), href: '/kontak' },
        { label: t('thankYouContact.breadcrumb2') },
      ]}
      title={t('thankYouContact.title')}
      subtitle={t('thankYouContact.subtitle')}
      primaryAction={{ label: t('thankYouContact.primaryAction'), href: '/' }}
      secondaryAction={{ label: t('thankYouContact.secondaryAction'), href: '/nuus' }}
      faqItems={THANKYOU_CONTACT_FAQS}
      faqDescription={t('thankYouContact.faqDescription')}
    >
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-lg p-6 mb-8 flex gap-4 items-start">
        <MessageCircle size={24} className="text-green-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-green-800 dark:text-green-300 font-medium mb-1">{t('thankYouContact.successTitle')}</p>
          <p className="text-green-700 dark:text-green-400 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: t('thankYouContact.successMessage') }} />
        </div>
      </div>

      <div className="flex items-start gap-4 mb-8 p-5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg">
        <Clock size={20} className="text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-blue-900 dark:text-blue-300 font-medium text-sm mb-1">{t('thankYouContact.nextStepsTitle')}</p>
          <ul className="text-blue-700 dark:text-blue-400 text-sm space-y-1.5 list-disc list-inside">
            <li dangerouslySetInnerHTML={{ __html: t('thankYouContact.nextStep1') }} />
            <li>{t('thankYouContact.nextStep2')}</li>
            <li>{t('thankYouContact.nextStep3')}</li>
          </ul>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-8">
        {t('thankYouContact.urgentText')}{' '}
        <a href={`mailto:${t('thankYouContact.urgentEmail')}`} className="text-text-link-red hover:underline font-medium">
          {t('thankYouContact.urgentEmail')}
        </a>
      </p>
    </ThankYouLayout>
  );
};
