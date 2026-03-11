import React from 'react';
import { Link } from 'react-router';
import { CheckCircle, Mail, Inbox } from 'lucide-react';
import { ThankYouLayout } from '../components/layouts/ThankYouLayout';
import { THANKYOU_NEWSLETTER_FAQS } from '../data/pageFaqs';
import { useLanguage } from '../context/LanguageContext';

export const ThankYouNewsletterPage = () => {
  const { t } = useLanguage();
  
  const expectItems = [
    t('thankYou.newsletter.expect1'),
    t('thankYou.newsletter.expect2'),
    t('thankYou.newsletter.expect3'),
    t('thankYou.newsletter.expect4'),
  ];
  
  return (
    <ThankYouLayout
      breadcrumbs={[
        { label: t('thankYou.newsletter.breadcrumbParent'), href: '/nuusbrief-inteken' },
        { label: t('thankYou.newsletter.breadcrumb') },
      ]}
      title={t('thankYou.newsletter.title')}
      subtitle={<>{t('thankYou.newsletter.subtitle')} <em>Nova News</em> {t('thankYou.newsletter.subtitleEnd')}</>}
      primaryAction={{ label: t('thankYou.newsletter.primaryAction'), href: '/' }}
      secondaryAction={{ label: t('thankYou.newsletter.secondaryAction'), href: '/bestuur-my-nuusbriewe' }}
      faqItems={THANKYOU_NEWSLETTER_FAQS}
      faqDescription={t('thankYou.newsletter.faqDescription')}
    >
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 rounded-lg p-6 mb-8 flex gap-4 items-start">
        <Mail size={24} className="text-green-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-green-800 dark:text-green-300 font-medium mb-1">{t('thankYou.newsletter.confirmedTitle')}</p>
          <p className="text-green-700 dark:text-green-400 text-sm leading-relaxed">
            {t('thankYou.newsletter.confirmedDesc')} <em>Nova News</em> {t('thankYou.newsletter.confirmedDescEnd')}
          </p>
        </div>
      </div>

      {/* Check email notice */}
      <div className="flex items-start gap-4 mb-8 p-5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg">
        <Inbox size={20} className="text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-blue-900 dark:text-blue-300 font-medium text-sm mb-1">{t('thankYou.newsletter.checkInboxTitle')}</p>
          <p className="text-blue-700 dark:text-blue-400 text-sm leading-relaxed">
            {t('thankYou.newsletter.checkInboxDesc')}
          </p>
        </div>
      </div>

      {/* What to expect */}
      <div className="bg-gray-50 dark:bg-background rounded-lg p-6 border border-gray-100 dark:border-border mb-8">
        <h3 className="font-normal text-brand-navy dark:text-foreground mb-3 text-sm uppercase tracking-wider font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
          {t('thankYou.newsletter.expectHeading')}
        </h3>
        <ul className="space-y-2.5">
          {expectItems.map((text, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle size={16} className="text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-8">
        {t('thankYou.newsletter.managePreferences')}{' '}
        <Link to="/bestuur-my-nuusbriewe" className="text-text-link-red hover:underline">
          {t('thankYou.newsletter.manageLink')}
        </Link>{' '}
        {t('thankYou.newsletter.manageOr')}
      </p>
    </ThankYouLayout>
  );
};