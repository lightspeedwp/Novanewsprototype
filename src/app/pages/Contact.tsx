import React from 'react';
import { useNavigate } from 'react-router';
import { ContentHero } from '../components/patterns/ContentHero';
import { ContactForm } from '../components/patterns/ContactForm';
import { PageFAQSection } from '../components/patterns/PageFAQSection';
import { CONTACT_FAQS } from '../data/pageFaqs';
import { Mail, MapPin, Clock, Phone } from 'lucide-react';
import { PageContainer } from '../components/common/PageContainer';
import { SEO } from '../components/common/SEO';
import { MarketingGrid } from '../components/marketing/MarketingGrid';
import { DEPARTMENTS, OFFICE_DETAILS, OFFICE_HOURS } from '../data/contact';
import { HERO_IMAGES } from '../data/heroImages';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';
import { Newspaper } from '../components/icons/NewspaperIcon';
import { CreditCard } from 'lucide-react';

export const ContactPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  // Generate department data using translations
  const departments = [
    {
      icon: Newspaper,
      title: t('contact.department.editorial'),
      description: t('contact.department.editorialDesc'),
      links: DEPARTMENTS[0].links,
    },
    {
      icon: CreditCard,
      title: t('contact.department.advertising'),
      description: t('contact.department.advertisingDesc'),
      links: DEPARTMENTS[1].links,
    },
    {
      icon: Mail,
      title: t('contact.department.readers'),
      description: t('contact.department.readersDesc'),
      links: DEPARTMENTS[2].links,
    },
  ];

  return (
    <div className="bg-white dark:bg-background min-h-screen pb-20">
      <SEO
        title={t('contact.hero.title')}
        description={t('contact.hero.subtitle')}
        keywords="contact, address, email, enquiries, nova news"
      />
      <PageContainer breadcrumbs={[{ label: t('contact.hero.title') }]} noPadding />

      <ContentHero 
        title={t('contact.hero.title')}
        subtitle={t('contact.hero.subtitle')}
        image={''}
      />

      {/* Department Contact Cards */}
      <div className="alignwide py-12">
        <h2
          className="text-2xl font-normal text-brand-navy dark:text-foreground mb-8 font-heading text-center"
          style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
        >
          {t('contact.helpTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {departments.map((dept) => (
            <div key={dept.title} className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6 shadow-sm dark:shadow-[var(--shadow-dark-200)] hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-300)] transition-shadow group hover:border-primary dark:hover:border-primary">
              <div className="bg-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-white">
                <dept.icon size={24} />
              </div>
              <h3 className="font-normal text-lg mb-2 text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{dept.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 min-h-[40px]">{dept.description}</p>
              <div className="space-y-2">
                {dept.links.map((link, idx) => (
                  <a 
                    key={idx}
                    href={link.href} 
                    className="text-text-link-red dark:text-text-link-red hover:underline text-sm font-medium break-all flex items-center gap-2"
                  >
                    {link.type === 'email' ? <Mail size={14} /> : <Phone size={14} />}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Contact Section */}
      <div className="alignwide pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Form Section */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-normal text-brand-navy dark:text-foreground mb-6 font-heading"
              style={{ fontVariationSettings: "var(--fvs-h2)", letterSpacing: 'var(--ls-h2)' }}>
              {t('contact.formTitle')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              {t('contact.formDescription')}
            </p>
            <div className="bg-white dark:bg-card p-6 rounded-lg border border-gray-100 dark:border-border shadow-sm dark:shadow-[var(--shadow-dark-200)]">
              <ContactForm onSuccess={() => navigate('/dankie-vir-kontak')} />
            </div>
          </div>

          {/* Contact Details Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-brand-navy-light dark:bg-background text-white p-8 rounded-xl shadow-lg mb-8">
              <h3 className="text-2xl font-normal mb-6 font-serif border-b border-white/20 dark:border-border pb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}>Contact Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary p-2 rounded-lg shrink-0 mt-1">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-normal text-lg mb-1 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{t('contact.office.address')}</h4>
                    <p className="text-gray-200">
                      {OFFICE_DETAILS.address.line1}<br />
                      {OFFICE_DETAILS.address.line2}<br />
                      {OFFICE_DETAILS.address.line3}
                    </p>
                    <div className="mt-3 space-y-1 text-sm text-gray-300">
                      {OFFICE_DETAILS.contacts.map((contact, idx) => (
                        <p key={idx}>
                          <span className="font-semibold">{t(`contact.office.${contact.label.toLowerCase()}`)}:</span><br/>
                          <a href={contact.href} className="text-white hover:text-primary transition-colors break-all">{contact.value}</a>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary p-2 rounded-lg shrink-0 mt-1">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-normal text-lg mb-1 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{t('contact.office.email')}</h4>
                    <a href="mailto:info@novanews.co.za" className="block text-white hover:text-primary transition-colors break-all">info@novanews.co.za</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-card p-6 rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)] border border-gray-200 dark:border-border">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-primary dark:text-primary" size={24} />
                <h3 className="text-xl font-normal text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>{t('contact.office.hours')}</h3>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                {OFFICE_HOURS.map((item, idx) => (
                  <li key={idx} className="flex justify-between">
                    <span>{item.day}</span>
                    <span className={`font-bold ${item.highlight ? 'text-text-link-red dark:text-text-link-red' : ''}`}>
                      {item.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Rosebank Map */}
            <div className="mt-8 rounded-xl overflow-hidden border border-gray-200 dark:border-border shadow-sm">
              <a
                href="https://maps.google.com/?q=The+Zone+%40+Rosebank,+Baker+Street,+Rosebank,+Johannesburg"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <ImageWithFallback
                  src={HERO_IMAGES.contactMap}
                  alt="Map: Nova News office at The Zone @ Rosebank, Johannesburg"
                  className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                />
                <div className="bg-white dark:bg-card px-4 py-3 flex items-center gap-2 text-sm text-text-link-red dark:text-text-link-red font-medium">
                  <MapPin size={14} />
                  <span>Open in Google Maps</span>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Social Proof */}
      <section className="bg-gray-50 dark:bg-background border-t border-gray-100 dark:border-border">
        <div className="alignwide py-12 md:py-16">
          <div className="text-center mb-10">
            <h2
              className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-2"
              style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            >
              {t('contact.socialProofTitle')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('contact.socialProofText')}
            </p>
          </div>
          <MarketingGrid />
        </div>
      </section>

      {/* FAQ Section */}
      <PageFAQSection
        items={CONTACT_FAQS}
        description={t('contact.faq.description') || 'Questions about how to reach us and submit news tips.'}
        variant="muted"
      />
    </div>
  );
};