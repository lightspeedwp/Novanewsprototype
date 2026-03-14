import React from 'react';
import { Heart, Upload } from 'lucide-react';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { SubmitFormLayout } from '../../components/layouts/SubmitFormLayout';
import { SUBMIT_SHOUTOUT_FAQS } from '../../data/pageFaqs';
import { useLanguage } from '../../context/LanguageContext';

export const SubmitShoutoutPage = () => {
  const { t } = useLanguage();

  return (
    <SubmitFormLayout
      seo={{
        title: t('submitShoutout.title'),
        description: t('submitShoutout.description'),
        keywords: t('submitShoutout.keywords'),
      }}
      breadcrumbs={[
        { label: t('submitShoutout.breadcrumb1'), href: '/stuur-in' },
        { label: t('submitShoutout.breadcrumb2') },
      ]}
      inlineHeader={{
        title: t('submitShoutout.inlineTitle'),
        description: t('submitShoutout.inlineDescription'),
        icon: <Heart size={28} className="text-custom-primary" />,
      }}
      showNameEmail
      submitLabel={t('submitShoutout.submitButton')}
      infoBox={<p>{t('submitShoutout.infoBox')}</p>}
      faqItems={SUBMIT_SHOUTOUT_FAQS}
      faqDescription={t('submit.faqDescription')}
    >
      <div className="space-y-2">
        <Label htmlFor="recipientName">{t('submitShoutout.recipientLabel')}</Label>
        <Input id="recipientName" required placeholder={t('submitShoutout.recipientPlaceholder')} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="occasion">{t('submitShoutout.occasionLabel')}</Label>
        <select
          id="occasion"
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none bg-white dark:bg-background dark:text-foreground text-sm"
        >
          <option value="">{t('submitShoutout.occasionPlaceholder')}</option>
          <option>{t('submitShoutout.occasionBirthday')}</option>
          <option>{t('submitShoutout.occasionThanks')}</option>
          <option>{t('submitShoutout.occasionAchievement')}</option>
          <option>{t('submitShoutout.occasionWedding')}</option>
          <option>{t('submitShoutout.occasionBaby')}</option>
          <option>{t('submitShoutout.occasionMemorial')}</option>
          <option>{t('submitShoutout.occasionOther')}</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{t('submitShoutout.messageLabel')}</Label>
        <textarea
          id="message"
          required
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none resize-y text-sm dark:bg-background dark:text-foreground"
          placeholder={t('submitShoutout.messagePlaceholder')}
        />
        <p className="text-xs text-gray-400">{t('submitShoutout.messageLimit')}</p>
      </div>

      <div className="space-y-2">
        <Label>{t('submitShoutout.uploadLabel')}</Label>
        <div className="border-2 border-dashed border-gray-300 dark:border-input rounded-lg p-8 text-center hover:bg-gray-50 dark:hover:bg-muted transition-colors cursor-pointer">
          <Upload className="mx-auto h-8 w-8 text-gray-400 dark:text-gray-500 mb-2" />
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('submitShoutout.uploadText')}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{t('submitShoutout.uploadSize')}</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          required
          className="mt-1 w-4 h-4 text-custom-primary rounded border-gray-300 dark:border-border focus:ring-custom-primary"
        />
        <label htmlFor="consent" className="text-sm text-gray-700 dark:text-gray-300">
          {t('submitShoutout.consentLabel')}
        </label>
      </div>
    </SubmitFormLayout>
  );
};
