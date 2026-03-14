import React from 'react';
import { Link } from 'react-router';
import {
  MessageSquare,
  PenLine,
  Heart,
  Send,
  ChevronRight,
  FileText,
  Info,
} from 'lucide-react';
import { Newspaper } from '../components/icons/NewspaperIcon';
import { PageContainer } from '../components/common/PageContainer';
import { SEO } from '../components/common/SEO';
import { ContentHero } from '../components/patterns/ContentHero';
import { PageFAQSection } from '../components/patterns/PageFAQSection';
import { SUBMIT_FAQS } from '../data/pageFaqs';
import { HERO_IMAGES } from '../data/heroImages';
import { useLanguage } from '../context/LanguageContext';

export const SubmitHubPage = () => {
  const { t } = useLanguage();

  const submitOptions = [
    {
      title: t('submit.story.title'),
      description: t('submit.story.description'),
      icon: Newspaper,
      href: '/stuur-in/storie',
      cta: t('submit.story.cta'),
    },
    {
      title: t('submit.letter.title'),
      description: t('submit.letter.description'),
      icon: PenLine,
      href: '/stuur-in/lesersbrief',
      cta: t('submit.letter.cta'),
    },
    {
      title: t('submit.feedback.title'),
      description: t('submit.feedback.description'),
      icon: MessageSquare,
      href: '/stuur-in/terugvoer',
      cta: t('submit.feedback.cta'),
    },
    {
      title: t('submit.shoutout.title'),
      description: t('submit.shoutout.description'),
      icon: Heart,
      href: '/stuur-in/shoutout',
      cta: t('submit.shoutout.cta'),
    },
  ];

  return (
    <div className="bg-gray-50 dark:bg-background min-h-screen pb-16">
      <SEO
        title={`${t('submit.title')} - Nova News`}
        description={t('submit.subtitle')}
        keywords="submit, news tip, letter, feedback, shoutout, nova news"
      />

      <PageContainer breadcrumbs={[{ label: t('submit.breadcrumb') }]} noPadding />

      <ContentHero
        title={t('submit.title')}
        subtitle={t('submit.subtitle')}
        image={HERO_IMAGES.submit}
      />

      <div className="alignwide py-12">
        {/* Submission Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {submitOptions.map((option) => (
            <Link
              key={option.href}
              to={option.href}
              className="group bg-white dark:bg-card rounded-xl border border-gray-200 dark:border-border p-6 hover:shadow-lg hover:border-primary/20 transition-[box-shadow,border-color]"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-lg bg-red-50 dark:bg-red-950/30 flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                  <option.icon size={28} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-normal text-brand-navy dark:text-foreground mb-2 group-hover:text-primary transition-colors font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)', fontSize: 'var(--text-h2)' }} dangerouslySetInnerHTML={{ __html: option.title }}>
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: option.description }}>
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-primary font-bold text-sm group-hover:gap-2.5 transition-[gap]">
                    {option.cta}
                    <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Banner */}
        <div className="bg-brand-navy rounded-xl p-6 md:p-8 text-white">
          <div className="flex items-start gap-4">
            <Info size={24} className="text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-normal mb-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{t('submit.infoTitle')}</h3>
              <ul className="text-gray-300 text-sm space-y-2 list-disc list-inside">
                <li dangerouslySetInnerHTML={{ __html: t('submit.info1') }} />
                <li dangerouslySetInnerHTML={{ __html: t('submit.info2') }} />
                <li dangerouslySetInnerHTML={{ __html: t('submit.info3') }} />
                <li dangerouslySetInnerHTML={{ __html: t('submit.info4') }} />
                <li>
                  {t('submit.info5')}{' '}
                  <Link to="/gebeure/dien-in" className="text-text-link-red hover:underline font-bold">
                    {t('submit.eventLink')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <PageFAQSection
        items={SUBMIT_FAQS}
        description={t('submit.faqDescription')}
      />
    </div>
  );
};