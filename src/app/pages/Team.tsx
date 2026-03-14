import React from 'react';
import { ContentHero } from '../components/patterns/ContentHero';
import { TeamGrid } from '../components/patterns/TeamGrid';
import { CallToAction } from '../components/patterns/CallToAction';
import { PageContainer } from '../components/common/PageContainer';
import { PageFAQSection } from '../components/patterns/PageFAQSection';
import { TEAM_FAQS } from '../data/pageFaqs';
import { TEAM_MEMBERS, TEAM_PAGE_CONTENT } from '../data/team';
import { SEO } from '../components/common/SEO';
import { useLanguage } from '../context/LanguageContext';

export const TeamPage = () => {
  const { t } = useLanguage();
  
  // Filter team members by department
  const editorialDisplay = TEAM_MEMBERS.filter(m => m.department === 'redaksioneel').sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  const reportingDisplay = TEAM_MEMBERS.filter(m => m.department === 'verslaggewers').sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="bg-white dark:bg-background min-h-screen pb-20">
      <SEO
        title={t('team.seoTitle')}
        description={t('team.seoDescription')}
        image={TEAM_PAGE_CONTENT.hero.image}
      />
      <PageContainer
        breadcrumbs={[
          { label: t('team.breadcrumbAbout'), href: '/oor-ons' },
          { label: t('team.breadcrumbTeam') }
        ]}
        noPadding
      />
      <ContentHero 
        title={t('team.heroTitle')}
        subtitle={t('team.heroSubtitle')}
        image={TEAM_PAGE_CONTENT.hero.image}
      />

      <PageContainer>
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-normal text-brand-navy dark:text-foreground mb-6 font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)', fontSize: 'var(--text-h2)' }}>
            {t('team.editorialTitle')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 text-lg">
            {t('team.editorialDescription')}
          </p>
          <TeamGrid members={editorialDisplay} columns={3} />
        </div>

        <div className="border-t border-gray-100 dark:border-border my-16"></div>

        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-normal text-brand-navy dark:text-foreground mb-6 font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)', fontSize: 'var(--text-h2)' }}>
            {t('team.reportersTitle')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 text-lg">
            {t('team.reportersDescription')}
          </p>
          <TeamGrid members={reportingDisplay} columns={3} />
        </div>

        <div className="mt-20">
          <CallToAction 
            title={t('team.ctaTitle')}
            description={t('team.ctaDescription')}
            buttonText={t('team.ctaButton')}
            buttonLink={TEAM_PAGE_CONTENT.cta.buttonLink}
            theme="dark"
          />
        </div>

      </PageContainer>

      {/* FAQ Section */}
      <PageFAQSection
        items={TEAM_FAQS}
        description={t('team.faqDescription')}
      />
    </div>
  );
};