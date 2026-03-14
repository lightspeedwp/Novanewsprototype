import React from 'react';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { SubmitFormLayout } from '../../components/layouts/SubmitFormLayout';
import { SUBMIT_LETTER_FAQS } from '../../data/pageFaqs';
import { HERO_IMAGES } from '../../data/heroImages';
import { useLanguage } from '../../context/LanguageContext';

export const SubmitLetterPage = () => {
  const { t } = useLanguage();

  return (
    <SubmitFormLayout
      seo={{
        title: t('submitLetter.title'),
        description: t('submitLetter.description'),
        keywords: t('submitLetter.keywords'),
      }}
      breadcrumbs={[
        { label: t('submitLetter.breadcrumb1'), href: '/stuur-in' },
        { label: t('submitLetter.breadcrumb2') },
      ]}
      hero={{
        title: t('submitLetter.hero.title'),
        subtitle: t('submitLetter.hero.subtitle'),
        image: HERO_IMAGES.submit,
      }}
      submitLabel={t('submitLetter.submitButton')}
      infoBox={
        <div>
          <p className="font-bold mb-1">{t('submitLetter.infoBoxTitle')}</p>
          <ul className="list-disc list-inside space-y-1">
            <li>{t('submitLetter.infoBox1')}</li>
            <li>{t('submitLetter.infoBox2')}</li>
            <li>{t('submitLetter.infoBox3')}</li>
            <li>{t('submitLetter.infoBox4')}</li>
          </ul>
        </div>
      }
      faqItems={SUBMIT_LETTER_FAQS}
      faqDescription={t('submit.faqDescription')}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phone">{t('submitLetter.phoneLabel')}</Label>
          <Input id="phone" required type="tel" placeholder={t('submitLetter.phonePlaceholder')} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">{t('submitLetter.cityLabel')}</Label>
          <Input id="city" required placeholder={t('submitLetter.cityPlaceholder')} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">{t('submitLetter.subjectLabel')}</Label>
        <Input id="subject" required placeholder={t('submitLetter.subjectPlaceholder')} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="letter">{t('submitLetter.letterLabel')}</Label>
        <textarea
          id="letter"
          required
          rows={10}
          className="w-full px-4 py-2 border border-gray-300 dark:border-input rounded-md focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none resize-y text-sm dark:bg-background dark:text-foreground"
          placeholder={t('submitLetter.letterPlaceholder')}
        />
        <p className="text-xs text-gray-400">{t('submitLetter.wordLimit')}</p>
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          required
          className="mt-1 w-4 h-4 text-custom-primary rounded border-gray-300 dark:border-border focus:ring-custom-primary"
        />
        <label htmlFor="consent" className="text-sm text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t('submitLetter.consentLabel') }} />
      </div>
    </SubmitFormLayout>
  );
};
