import React from 'react';
import { Upload } from 'lucide-react';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { SubmitFormLayout } from '../../components/layouts/SubmitFormLayout';
import { SUBMIT_STORY_FAQS } from '../../data/pageFaqs';
import { HERO_IMAGES } from '../../data/heroImages';
import { useLanguage } from '../../context/LanguageContext';

export const SubmitStoryPage = () => {
  const { t } = useLanguage();

  return (
    <SubmitFormLayout
      seo={{
        title: t('submitStory.title'),
        description: t('submitStory.description'),
        keywords: t('submitStory.keywords'),
      }}
      breadcrumbs={[
        { label: t('submitStory.breadcrumb1'), href: '/stuur-in' },
        { label: t('submitStory.breadcrumb2') },
      ]}
      hero={{
        title: t('submitStory.hero.title'),
        subtitle: t('submitStory.hero.subtitle'),
        image: HERO_IMAGES.submit,
      }}
      submitLabel={t('submitStory.submitButton')}
      infoBox={
        <p dangerouslySetInnerHTML={{ __html: t('submitStory.infoBox') }} />
      }
      faqItems={SUBMIT_STORY_FAQS}
      faqDescription={t('submit.faqDescription')}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phone">{t('submitStory.phoneLabel')}</Label>
          <Input id="phone" type="tel" placeholder={t('submitStory.phonePlaceholder')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">{t('submitStory.categoryLabel')}</Label>
          <select
            id="category"
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none bg-white dark:bg-background dark:text-foreground text-sm"
          >
            <option value="">{t('submitStory.categoryPlaceholder')}</option>
            <option>{t('submitStory.categoryGeneral')}</option>
            <option>{t('submitStory.categorySport')}</option>
            <option>{t('submitStory.categorySchools')}</option>
            <option>{t('submitStory.categoryBusiness')}</option>
            <option>{t('submitStory.categoryLifestyle')}</option>
            <option>{t('submitStory.categoryCrime')}</option>
            <option>{t('submitStory.categoryLocal')}</option>
            <option>{t('submitStory.categoryOther')}</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">{t('submitStory.titleLabel')}</Label>
        <Input id="title" required placeholder={t('submitStory.titlePlaceholder')} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">{t('submitStory.contentLabel')}</Label>
        <textarea
          id="content"
          required
          rows={8}
          className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none resize-y text-sm dark:bg-background dark:text-foreground"
          placeholder={t('submitStory.contentPlaceholder')}
        />
      </div>

      <div className="space-y-2">
        <Label>{t('submitStory.uploadLabel')}</Label>
        <div className="border-2 border-dashed border-gray-300 dark:border-input rounded-lg p-8 text-center hover:bg-gray-50 dark:hover:bg-muted transition-colors cursor-pointer">
          <Upload className="mx-auto h-10 w-10 text-gray-400 mb-3" />
          <p className="text-sm text-gray-600 dark:text-gray-400">{t('submitStory.uploadText')}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{t('submitStory.uploadSize')}</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          required
          className="mt-1 w-4 h-4 text-custom-primary rounded border-gray-300 dark:border-border focus:ring-custom-primary"
        />
        <label htmlFor="consent" className="text-sm text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t('submitStory.consentLabel') }} />
      </div>
    </SubmitFormLayout>
  );
};
