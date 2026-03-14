import {
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Mail,
  ChevronRight,
  Users,
  Target,
  Shield,
  Award,
} from 'lucide-react';
import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { PageFAQSection } from '../components/patterns/PageFAQSection';
import { MarketingGrid } from '../components/marketing/MarketingGrid';
import { ABOUT_FAQS } from '../data/pageFaqs';
import { 
  VALUES, 
  MANAGEMENT_TEAM, 
  REGIONAL_MANAGERS,
  ABOUT_HERO,
} from '../data/about';
import { renderWithBrandItalics } from '../utils/brandItalics';
import { Link } from 'react-router';
import { Newspaper } from '../components/icons/NewspaperIcon';
import { QuoteSlider } from '../components/brand-quotes/QuoteSlider';
import { useLanguage } from '../context/LanguageContext';
import { 
  Users as UsersIcon,
  Megaphone, 
  BookOpen, 
  Phone as PhoneIcon,
  CreditCard,
  Heart,
  Eye,
  Handshake,
  Lightbulb
} from 'lucide-react';

export const About = () => {
  const { t } = useLanguage();

  // Generate quick links using translations
  const quickLinks = [
    {
      title: t('about.quickLinks.team'),
      description: t('about.quickLinks.teamDesc'),
      href: '/oor-ons/redaksie',
      icon: UsersIcon,
      color: 'bg-blue-50 text-blue-700',
    },
    {
      title: t('about.quickLinks.advertise'),
      description: t('about.quickLinks.advertiseDesc'),
      href: '/adverteer',
      icon: Megaphone,
      color: 'bg-red-50 text-[#D70025]',
    },
    {
      title: t('about.quickLinks.subscribe'),
      description: t('about.quickLinks.subscribeDesc'),
      href: '/inteken',
      icon: Newspaper,
      color: 'bg-green-50 text-green-700',
    },
    {
      title: t('about.quickLinks.eEditions'),
      description: t('about.quickLinks.eEditionsDesc'),
      href: '/e-uitgawes',
      icon: BookOpen,
      color: 'bg-amber-50 text-amber-700',
    },
    {
      title: t('about.quickLinks.contact'),
      description: t('about.quickLinks.contactDesc'),
      href: '/kontak',
      icon: PhoneIcon,
      color: 'bg-teal-50 text-teal-700',
    },
  ];

  // Generate values using translations
  const values = [
    { icon: Heart, title: t('about.values.respect'), text: t('about.values.respectDesc') },
    { icon: Shield, title: t('about.values.integrity'), text: t('about.values.integrityDesc') },
    { icon: Award, title: t('about.values.excellence'), text: t('about.values.excellenceDesc') },
    { icon: Eye, title: t('about.values.accountability'), text: t('about.values.accountabilityDesc') },
    { icon: Handshake, title: t('about.values.diversity'), text: t('about.values.diversityDesc') },
  ];

  return (
    <div className="bg-white dark:bg-background min-h-screen">
      <SEO
        title={t('about.hero.title')}
        description={t('about.hero.subtitle')}
        keywords="about us, nova news, bilingual news, novus media, press"
      />

      {/* ─── Breadcrumbs ──────────────────────────────────── */}
      <PageContainer breadcrumbs={[{ label: t('nav.about') }]} noPadding />

      {/* ─── Hero Section ─────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-[#09082F] to-[#11104D] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={ABOUT_HERO.image}
            alt="Nova News printing press"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09082F]/95 via-[#09082F]/80 to-[#09082F]/60" />
        </div>

        <div className="relative z-10 alignwide px-[64px] py-[128px]">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
            <span className="inline-block bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold px-3 py-1 uppercase tracking-widest rounded-sm">
              {t('about.hero.label')}
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 max-w-3xl drop-shadow-md"
          >
            {t('about.hero.title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed drop-shadow mb-8">
            {renderWithBrandItalics(t('about.hero.subtitle'))}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/inteken"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020] text-white font-bold px-6 py-3 rounded-lg transition-all"
            >
              <Newspaper size={18} />
              {t('about.hero.subscribeButton')}
            </Link>
            <Link
              to="/kontak"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm border-2 border-white/30 hover:border-white/50"
            >
              <Mail size={18} />
              {t('about.hero.contactButton')}
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Quick Links ──────────────────────────────────── */}
      <section className="bg-white dark:bg-background border-b border-gray-100 dark:border-card">
        <div className="alignwide py-12 md:py-16">
          <h2
            className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-2"
            style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
          >
            {t('about.quickLinks.heading')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl">
            {t('about.quickLinks.subheading')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="group flex items-start gap-4 p-5 rounded-xl border border-gray-200 dark:border-border hover:border-brand-red/30 hover:shadow-md transition-[box-shadow,border-color] bg-white dark:bg-card"
              >
                <div className={`shrink-0 w-11 h-11 rounded-lg flex items-center justify-center ${link.color}`}>
                  <link.icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-normal text-brand-navy dark:text-foreground group-hover:text-brand-red transition-colors flex items-center gap-1 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                    {link.title}
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{renderWithBrandItalics(link.description)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Social Proof ─────────────────────────────────── */}
      <section className="bg-white dark:bg-background border-b border-gray-100 dark:border-border">
        <div className="alignwide py-12 md:py-16">
          <div className="text-center mb-10">
            <h2
              className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-2"
              style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            >
              {t('about.socialProof.heading')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {renderWithBrandItalics(t('about.socialProof.description'))}
            </p>
          </div>
          <MarketingGrid />
        </div>
      </section>

      {/* ─── Introduction — Nova News ─────────────────────── */}
      <section className="bg-gray-50 dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <div className="max-w-3xl">
            <h2
              className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-6"
              style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            >
              {t('about.intro.title')}
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>{renderWithBrandItalics(t('about.intro.para1'))}</p>
              <p>{renderWithBrandItalics(t('about.intro.para2'))}</p>
              <p>{renderWithBrandItalics(t('about.intro.para3'))}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Our Story ────────────────────────────────────── */}
      <section className="bg-white dark:bg-background border-b border-gray-100 dark:border-card">
        <div className="alignwide py-12 md:py-16">
          <div className="max-w-3xl">
            <h2
              className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-6"
              style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            >
              {t('about.novusMedia.title')}
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p dangerouslySetInnerHTML={{ __html: t('about.novusMedia.para1') }} />
              <p dangerouslySetInnerHTML={{ __html: t('about.novusMedia.para2') }} />
              <p dangerouslySetInnerHTML={{ __html: t('about.novusMedia.para3').replace('novanews.co.za', '<a href="https://novanews.co.za" target="_blank" rel="noopener noreferrer" class="text-text-link-red dark:text-text-link-red hover:underline font-medium">novanews.co.za</a>') }} />
              <p dangerouslySetInnerHTML={{ __html: t('about.novusMedia.para4') }} />
              <p dangerouslySetInnerHTML={{ __html: t('about.novusMedia.para5') }} />
              <p dangerouslySetInnerHTML={{ __html: t('about.novusMedia.para6').replace('rooi rose', '<em class="not-italic font-medium">rooi rose</em>').replace('Soccer Laduma', '<em class="not-italic font-medium">Soccer Laduma</em>').replace('Kick Off', '<em class="not-italic font-medium">Kick Off</em>') }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Novus Holdings ───────────────────────────────── */}
      <section className="bg-gray-50 dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <div className="max-w-3xl">
            <h2
              className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-6"
              style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            >
              {t('about.novusHoldings.title')}
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>{renderWithBrandItalics(t('about.novusHoldings.para1'))}</p>
              <p>{renderWithBrandItalics(t('about.novusHoldings.para2'))}</p>
              <p>{renderWithBrandItalics(t('about.novusHoldings.para3'))}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Mission ──────────────────────────────────────── */}
      <section className="bg-brand-navy text-white">
        <div className="alignwide p-[32px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-7 h-7 text-brand-red" />
                <h2
                  className="text-2xl md:text-3xl font-normal font-heading"
                  style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
                >
                  {t('about.mission.title')}
                </h2>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t('about.mission.description')}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/10">
              <h3 className="font-normal mb-4 text-lg font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>Our goals</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <ChevronRight size={16} className="text-brand-red shrink-0 mt-1" />
                  <span>{t('about.mission.goal1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={16} className="text-brand-red shrink-0 mt-1" />
                  <span>{t('about.mission.goal2')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Brand Quotes ─────────────────────────────────── */}
      <section className="w-full overflow-hidden">
        <QuoteSlider className="min-h-[400px] md:min-h-[500px]" />
      </section>

      {/* ─── Values ───────────────────────────────────────── */}
      <section className="bg-white dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <h2
            className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-8"
            style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
          >
            Ons waardes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => (
              <div
                key={v.title}
                className="flex items-start gap-4 p-6 rounded-xl border border-gray-200 dark:border-border hover:border-brand-red/20 transition-colors"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-red-50 dark:bg-red-950/30 flex items-center justify-center text-brand-red">
                  <v.icon size={20} />
                </div>
                <div>
                  <h3 className="font-normal text-brand-navy dark:text-foreground mb-1 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{v.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BEE Credentials ──────────────────────────────── */}
      <section className="bg-brand-navy-light dark:bg-brand-navy text-white">
        <div className="alignwide py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <Award className="w-8 h-8 text-brand-red shrink-0" />
            <div>
              <h2
                className="text-xl font-normal font-heading mb-1"
                style={{ fontVariationSettings: "var(--fvs-h2)", letterSpacing: 'var(--ls-h2)' }}
              >
                Ons BEE-geloofsbriewe
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">
                Ons is trots op ons BEE-geloofsbriewe en verseker dat ons mediaplatform positief bydra tot
                Suid-Afrika se breër transformasiedoelwitte.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Governance ───────────────────────────────────── */}
      <section className="bg-gray-50 dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <div className="max-w-3xl">
            <h2
              className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-6"
              style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            >
              Korporatiewe bestuur
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <h3 className="text-lg font-normal text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>
                Missie, waardes en doelstellings
              </h3>
              <p>
                Ons missie is om onpartydige nuus en inligting te verskaf wat Suid-Afrikaners bemagtig om hul plek in die samelewing en die wêreld vol te staan. Ons weerspieël die diversiteit van die Suid-Afrikaanse samelewing, dien ons lesers, en ondersteun kreatiwiteit binne ons streke.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Leadership Team ─────────────────────────────── */}
      <section className="bg-white dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <h2
            className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-8"
            style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
          >
            Ons leiderspan
          </h2>

          <div className="mb-10">
            <h3 className="text-xl font-normal text-brand-navy dark:text-foreground mb-4 pb-2 border-b-2 border-brand-red inline-block font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>
              Novus Media-bestuur
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {MANAGEMENT_TEAM.map((member, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-card border border-gray-200 dark:border-border p-5 rounded-xl hover:shadow-sm transition-shadow"
                >
                  <h4 className="font-normal text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{member.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-normal text-brand-navy dark:text-foreground mb-4 pb-2 border-b-2 border-brand-red inline-block font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>
              Streeksbestuurders
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {REGIONAL_MANAGERS.map((manager, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-card border border-gray-200 dark:border-border p-5 rounded-xl hover:shadow-sm dark:hover:shadow-[var(--shadow-dark-300)] transition-shadow"
                >
                  <span className="text-xs text-brand-red font-bold uppercase tracking-wider">
                    {manager.division}
                  </span>
                  <h4 className="font-normal text-brand-navy dark:text-foreground mt-1 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{manager.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{manager.role}</p>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/oor-ons/redaksie"
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-light dark:hover:bg-brand-navy-light text-white font-bold px-6 py-3 rounded-lg transition-colors"
          >
            <Users size={18} />
            Ontmoet die redaksionele span
            <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* ─── Code of Ethics ───────────────────────────────── */}
      <section className="bg-gray-50 dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-7 h-7 text-brand-red" />
              <h2
                className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading"
                style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
              >
                {t('about.ethics.title')}
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              {t('about.ethics.paragraphs').map((para, index) => (
                <p key={index} dangerouslySetInnerHTML={{ __html: para.replace('mediaombudsman@novusmedia.co.za', '<a href="mailto:mediaombudsman@novusmedia.co.za" class="text-text-link-red dark:text-text-link-red hover:underline">mediaombudsman@novusmedia.co.za</a>').replace('011 484 3612', '<a href="tel:0114843612" class="text-text-link-red dark:text-text-link-red hover:underline">011 484 3612</a>') }} />
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-6">
              <a
                href="https://www.presscouncil.org.za"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-bold px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                Persraad-webwerf
                <ChevronRight size={14} />
              </a>
              <Link
                to="/beleid"
                className="inline-flex items-center gap-2 bg-white dark:bg-card border border-gray-300 dark:border-border hover:border-brand-red text-brand-navy dark:text-foreground font-bold px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                Ons beleid
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Social Media ─────────────────────────────────── */}
      <section className="bg-white dark:bg-background">
        <div className="alignwide py-12 md:py-16">
          <h2
            className="text-2xl md:text-3xl font-normal text-brand-navy dark:text-foreground font-heading mb-6"
            style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
          >
            Volg ons aanlyn
          </h2>
          <div className="flex gap-3 flex-wrap">
            {[
              { icon: Facebook, label: 'Facebook' },
              { icon: Instagram, label: 'Instagram' },
              { icon: null, label: 'X', isXSocial: true },
              { icon: Youtube, label: 'YouTube' },
              { icon: Linkedin, label: 'LinkedIn' },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-light dark:hover:bg-brand-navy-light text-white px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                {'isXSocial' in social && social.isXSocial ? (
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ) : social.icon ? (
                  <social.icon size={16} />
                ) : null}
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ Section ──────────────────────────────────── */}
      <PageFAQSection
        items={ABOUT_FAQS}
        description={t('about.faq.description')}
        variant="muted"
      />

      {/* ─── Contact CTA ──────────────────────────────────── */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-navy-light to-brand-navy text-white">
        <div className="alignwide py-12 md:py-16 text-center">
          <h2
            className="text-3xl font-normal mb-4 font-heading"
            style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)' }}
            dangerouslySetInnerHTML={{ __html: t('about.cta.title') }}
          />
          <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
            {t('about.cta.description')}
          </p>
          <Link
            to="/kontak"
            className="inline-flex items-center gap-3 bg-brand-red hover:bg-brand-red-hover text-white font-bold px-8 py-4 rounded-lg transition-[background-color,transform] hover:scale-105"
          >
            <Mail size={20} />
            {t('about.hero.contactButton')}
          </Link>
        </div>
      </section>
    </div>
  );
};