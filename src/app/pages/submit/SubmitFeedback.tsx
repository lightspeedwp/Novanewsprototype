import React from 'react';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { SubmitFormLayout } from '../../components/layouts/SubmitFormLayout';
import { SUBMIT_FEEDBACK_FAQS } from '../../data/pageFaqs';
import { HERO_IMAGES } from '../../data/heroImages';
import { useLanguage } from '../../context/LanguageContext';

export const SubmitFeedbackPage = () => {
  const { t } = useLanguage();

  return (
    <SubmitFormLayout
      seo={{
        title: t('submitFeedback.title'),
        description: t('submitFeedback.description'),
        keywords: t('submitFeedback.keywords'),
      }}
      breadcrumbs={[
        { label: t('submitFeedback.breadcrumb1'), href: '/stuur-in' },
        { label: t('submitFeedback.breadcrumb2') },
      ]}
      hero={{
        title: t('submitFeedback.hero.title'),
        subtitle: t('submitFeedback.hero.subtitle'),
        image: HERO_IMAGES.submit,
      }}
      submitLabel={t('submitFeedback.submitButton')}
      infoBox={<p>{t('submitFeedback.infoBox')}</p>}
      faqItems={SUBMIT_FEEDBACK_FAQS}
      faqDescription={t('submit.faqDescription')}
    >
      <div className="space-y-2">
        <Label htmlFor="type">{t('submitFeedback.typeLabel')}</Label>
        <select
          id="type"
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none bg-white dark:bg-background dark:text-foreground text-sm"
        >
          <option value="">{t('submitFeedback.typePlaceholder')}</option>
          <option>{t('submitFeedback.typeCompliment')}</option>
          <option>{t('submitFeedback.typeSuggestion')}</option>
          <option>{t('submitFeedback.typeComplaint')}</option>
          <option>{t('submitFeedback.typeCorrection')}</option>
          <option>{t('submitFeedback.typeOther')}</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">{t('submitFeedback.subjectLabel')}</Label>
        <Input id="subject" required placeholder={t('submitFeedback.subjectPlaceholder')} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="feedback">{t('submitFeedback.feedbackLabel')}</Label>
        <textarea
          id="feedback"
          required
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none resize-y text-sm dark:bg-background dark:text-foreground"
          placeholder={t('submitFeedback.feedbackPlaceholder')}
        />
      </div>
    </SubmitFormLayout>
  );
};
