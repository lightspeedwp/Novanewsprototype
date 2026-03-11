/**
 * ⚠️ DEPRECATED FOR WORDPRESS MIGRATION ⚠️
 * 
 * This component handles client-side form submission which is NOT used in the WordPress theme.
 * In the WordPress environment, this will be replaced by the native Gravity Forms block.
 * 
 * See: /guidelines/wordpress-migration/gravity-forms-strategy.md
 */
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { PageContainer } from '../components/common/PageContainer';
import { SEO } from '../components/common/SEO';
import { PageFAQSection } from '../components/patterns/PageFAQSection';
import { NEWSLETTER_FAQS } from '../data/pageFaqs';
import { ContentHero } from '../components/patterns/ContentHero';
import { HERO_IMAGES } from '../data/heroImages';
import { useLanguage } from '../context/LanguageContext';
import {
  Mail,
  Shield,
  Lock,
  UserX,
  LogOut,
  Scale,
  Database,
  Zap,
  Gift,
  SlidersHorizontal,
} from 'lucide-react';
import { Newspaper } from '../components/icons/NewspaperIcon';

export const NewsletterSubscribe = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dankie-vir-nuusbrief-inskrywing');
    }, 1500);
  };

  return (
    <div className="bg-background min-h-screen pb-20">
      <SEO
        title={t('newsletter.subscribe.seoTitle')}
        description={t('newsletter.subscribe.seoDescription')}
        keywords={t('newsletter.subscribe.seoKeywords')}
      />

      <PageContainer breadcrumbs={[{ label: t('newsletter.subscribe.breadcrumb') }]} noPadding />

      <ContentHero 
        title={t('newsletter.subscribe.title')}
        subtitle={t('newsletter.subscribe.subtitle')}
        image={HERO_IMAGES.newsletter}
      />

      <div className="alignwide py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* ─── Left Column: Form ─── */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-2" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>
                {t('newsletter.subscribe.heading')}
              </h2>
              <p className="text-xl text-muted-foreground mb-4">
                {t('newsletter.subscribe.subtitle')}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t('newsletter.subscribe.description')}
              </p>
            </div>

            {/* ─── Join Mailing List ─── */}
            <div className="mb-10">
              <h3 className="text-lg font-normal text-brand-navy dark:text-foreground mb-6 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                {t('newsletter.subscribe.formHeading')}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div>
                  <Label className="text-sm font-medium text-foreground mb-3 block">{t('newsletter.subscribe.nameLabel')}</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Input
                        placeholder={t('newsletter.subscribe.firstNamePlaceholder')}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="bg-secondary dark:bg-background border-input focus-visible:ring-brand-red"
                      />
                      <p className="text-xs text-muted-foreground">{t('newsletter.subscribe.firstNameLabel')}</p>
                    </div>
                    <div className="space-y-1.5">
                      <Input
                        placeholder={t('newsletter.subscribe.lastNamePlaceholder')}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="bg-secondary dark:bg-background border-input focus-visible:ring-brand-red"
                      />
                      <p className="text-xs text-muted-foreground">{t('newsletter.subscribe.lastNameLabel')}</p>
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <Label className="text-sm font-medium text-foreground mb-1.5 block">
                    {t('newsletter.subscribe.emailLabel')} <span className="text-brand-red">{t('newsletter.subscribe.emailRequired')}</span>
                  </Label>
                  <Input
                    type="email"
                    placeholder={t('newsletter.subscribe.emailPlaceholder')}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-secondary dark:bg-background border-input focus-visible:ring-brand-red"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand-red hover:bg-brand-red-hover text-white font-bold px-10 py-5"
                >
                  {isSubmitting ? t('newsletter.subscribe.submitting') : t('newsletter.subscribe.submitButton')}
                </Button>
              </form>
            </div>

            {/* ─── Privacy & Data Assurance ─── */}
            <div className="border border-border rounded-xl p-6 md:p-8 dark:bg-card">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="text-brand-red shrink-0" size={24} />
                <h3 className="text-xl font-normal text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>
                  {t('newsletter.subscribe.privacyHeading')}
                </h3>
              </div>

              <ul className="space-y-5 text-sm text-foreground leading-relaxed">
                <li className="flex items-start gap-3">
                  <Lock size={16} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-brand-navy dark:text-foreground">{t('newsletter.subscribe.privacy.secure')}</strong> {t('newsletter.subscribe.privacy.secureDesc')}
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-brand-navy dark:text-foreground">{t('newsletter.subscribe.privacy.exclusive')}</strong> {t('newsletter.subscribe.privacy.exclusiveDesc')}
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <UserX size={16} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-brand-navy dark:text-foreground">{t('newsletter.subscribe.privacy.noSharing')}</strong> {t('newsletter.subscribe.privacy.noSharingDesc')}
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <LogOut size={16} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-brand-navy dark:text-foreground">{t('newsletter.subscribe.privacy.easyUnsubscribe')}</strong> {t('newsletter.subscribe.privacy.easyUnsubscribeDesc')}{' '}
                    <Link
                      to="/my-rekening"
                      className="text-brand-red dark:text-brand-red hover:underline font-medium"
                    >
                      {t('newsletter.subscribe.privacy.myAccount')}
                    </Link>{' '}
                    {t('newsletter.subscribe.privacy.pageLink')}
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <Scale size={16} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-brand-navy dark:text-foreground">{t('newsletter.subscribe.privacy.compliance')}</strong> {t('newsletter.subscribe.privacy.complianceDesc')}
                    <br />
                    <Link
                      to="/beleid/paia"
                      className="text-brand-red dark:text-brand-red hover:underline font-medium"
                    >
                      {t('newsletter.subscribe.privacy.policyLink')}
                    </Link>
                    .
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <Database size={16} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-brand-navy dark:text-foreground">{t('newsletter.subscribe.privacy.minimal')}</strong> {t('newsletter.subscribe.privacy.minimalDesc')}
                  </p>
                </li>
              </ul>
            </div>
          </div>

          {/* ─── Right Column: Why Subscribe ─── */}
          <div className="lg:col-span-1">
            <div className="bg-brand-navy dark:bg-card dark:border dark:border-border text-white p-6 md:p-8 rounded-xl shadow-lg sticky top-6">
              <h3 className="text-xl md:text-2xl font-normal mb-6 font-heading uppercase tracking-wide text-white" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                {t('newsletter.subscribe.whyHeading')}
              </h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <Zap size={18} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">{t('newsletter.subscribe.why.alerts')}</strong>
                    <p className="text-sm text-gray-300 leading-relaxed m-0">
                      {t('newsletter.subscribe.why.alertsDesc')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Newspaper size={18} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">
                      {t('newsletter.subscribe.why.exclusive')}
                    </strong>
                    <p className="text-sm text-gray-300 leading-relaxed m-0">
                      {t('newsletter.subscribe.why.exclusiveDesc')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Gift size={18} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">{t('newsletter.subscribe.why.offers')}</strong>
                    <p className="text-sm text-gray-300 leading-relaxed m-0">
                      {t('newsletter.subscribe.why.offersDesc')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <SlidersHorizontal size={18} className="text-brand-red dark:text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white mb-1">
                      {t('newsletter.subscribe.why.personalized')}
                    </strong>
                    <p className="text-sm text-gray-300 leading-relaxed m-0">
                      {t('newsletter.subscribe.why.personalizedDesc')}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-white/10 mt-6 pt-5">
                <p className="text-xs text-gray-400">
                  {t('newsletter.subscribe.creditLine')} <em>Nova News</em> &middot; {t('newsletter.subscribe.creditDate')}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FAQ Section */}
      <PageFAQSection
        items={NEWSLETTER_FAQS}
        description={t('newsletter.subscribe.faqDescription')}
      />
    </div>
  );
};