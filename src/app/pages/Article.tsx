import React from 'react';
import { Tag } from 'lucide-react';
import { useParams, Link, Navigate } from 'react-router';
import { PageContainer } from '../components/common/PageContainer';
import { getArticleById, getArticlesByCategory } from '../data/categoryArticles';
import { getArticleContent } from '../data/articleContent';
import { getIdFromSlug } from '../utils/slugify';
import { slugify } from '../utils/slugify';
import { getCategorySlug } from '../utils/navigation';
import { SEO, generateArticleStructuredData } from '../components/common/SEO';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CommentsSection } from '../components/patterns/CommentsSection';
import { LeaderboardAd, SidebarAds } from '../components/ads';
import { injectArticleAds } from '../utils/injectArticleAds';
import { RelatedContent } from '../components/common/RelatedContent';
import { SocialShare } from '../components/common/SocialShare';
import { getAllSponsoredArticles } from '../data/categoryArticles';
import { ArticleShare } from '../components/article/ArticleShare';
import { ArticleMeta, SponsorDisclosure } from '../components/article/ArticleMeta';
import { RelatedArticlesSection } from '../components/article/RelatedArticlesSection';
import { SponsorArticlesSection } from '../components/article/SponsorArticlesSection';
import { SidebarRelatedArticles } from '../components/article/SidebarRelatedArticles';
import { SidebarNewsletter } from '../components/article/SidebarNewsletter';
import { ReadingProgress, ScrollToTop } from '../components/common/ReadingProgress';

export const ArticlePage = () => {
  const { slug } = useParams();
  
  // Extract article ID from slug
  const articleId = slug ? getIdFromSlug(slug) : null;
  
  // Get article data
  const articleData = articleId ? getArticleById(articleId) : null;
  
  // If no article found, redirect to home
  if (!articleData) {
    return <Navigate to="/" replace />;
  }
  
  // Get full article content
  const fullContent = getArticleContent(articleData.id);
  
  // Check if premium section
  const isPremium = articleData.category === 'Sake' || articleData.category === 'Opinie';

  // Generate structured data for SEO
  React.useEffect(() => {
    if (articleData) {
      generateArticleStructuredData({
        title: articleData.title,
        description: articleData.excerpt,
        author: articleData.author,
        publishedDate: articleData.date,
        imageUrl: articleData.imageUrl,
        category: articleData.category,
      });
    }
    // Clean up article JSON-LD when navigating away
    return () => {
      const scriptTag = document.getElementById('ld-json-article');
      if (scriptTag) scriptTag.remove();
    };
  }, [articleData]);

  const handlePrint = () => {
    window.print();
    toast.info('Druk venster geopen');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to subscribe page or show success
    window.location.href = '/subscribe/e-edition';
  };

  // Sponsored content helpers
  const isSponsored = (articleData as any).sponsored === true;
  const sponsorName = (articleData as any).sponsorName || '';
  const sponsorSlug = (articleData as any).sponsorSlug || '';
  const sponsorLogo = (articleData as any).sponsorLogo || '';
  const sponsorLink = (articleData as any).sponsorLink || '';

  // Get other articles from same sponsor
  const sponsorArticles = React.useMemo(() => {
    if (!isSponsored || !sponsorSlug) return [];
    return getAllSponsoredArticles()
      .filter(a => a.sponsorSlug === sponsorSlug && a.id !== articleData.id)
      .slice(0, 3);
  }, [isSponsored, sponsorSlug, articleData.id]);

  // Get related articles from the same category
  const relatedArticles = React.useMemo(() => {
    const categoryArticles = getArticlesByCategory(articleData.category) || [];
    // Filter out current article and get first 3
    return categoryArticles.filter((a: any) => a.id !== articleData.id).slice(0, 3);
  }, [articleData.category, articleData.id]);

  // Inject ads into article content
  const contentWithAds = React.useMemo(() => {
    return injectArticleAds(fullContent, articleData.category.toLowerCase(), articleData.id);
  }, [fullContent, articleData.category, articleData.id]);

  return (
    <div className="bg-gray-50 dark:bg-background min-h-screen">
      {/* Reading Progress Bar */}
      <ReadingProgress />
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
      
      <SEO 
        title={articleData.title}
        description={articleData.excerpt}
        author={articleData.author}
        image={articleData.image}
        type="article"
        publishedTime={articleData.date}
        canonical={`https://novanews.co.za/artikel/${slug}`}
      />
      
      {/* Header Leaderboard Ad */}
      <LeaderboardAd section={articleData.category.toLowerCase()} />
      
      <PageContainer 
        breadcrumbs={[
          { label: articleData.category, href: `/${getCategorySlug(articleData.category)}` },
          { label: articleData.title }
        ]}
        noPadding
      />
      
      <div className="alignwide pt-6 pb-16">
        {/* Hero Section - NovaNews Style: Title LEFT, Image RIGHT */}
        <div className="bg-white dark:bg-background border-b border-gray-300 dark:border-border p-[32px] mx-[0px] mt-[0px] mb-[32px]">
          <div className="w-full mx-auto">
            <div className="flex flex-col lg:flex-row gap-5 items-start">
              {/* LEFT COLUMN: Title, Meta, Social */}
              <div className="flex-1 flex flex-col justify-between min-h-[400px]">
                {/* Title and Meta */}
                <div className="flex flex-col gap-5 pt-7">
                  <h1
                    className="text-3xl md:text-4xl font-normal text-foreground font-heading tracking-tight"
                    style={{
                      fontVariationSettings: "var(--fvs-h1)",
                      lineHeight: 'var(--lh-h1)',
                      letterSpacing: 'var(--ls-h1)',
                    }}
                  >
                    {articleData.title}
                  </h1>
                  
                  {/* Meta Info */}
                  <ArticleMeta 
                    isSponsored={isSponsored}
                    sponsorSlug={sponsorSlug}
                    sponsorName={sponsorName}
                    author={articleData.author}
                    category={articleData.category}
                    date={articleData.date}
                  />
                </div>

                {/* Overview Box - Excerpt */}
                <p className="text-xl leading-[30px] dark:text-gray-300 py-5">
                  {articleData.excerpt}
                </p>
                
                {/* Social Sharing - NovaNews circular style at bottom */}
                <ArticleShare title={articleData.title} url={typeof window !== 'undefined' ? window.location.href : ''} />
              </div>
              
              {/* RIGHT COLUMN: Featured Image - 400x400 square */}
              <div className="w-full lg:w-[400px] h-[300px] lg:h-[400px] flex-shrink-0 relative overflow-hidden bg-gray-200 dark:bg-muted">
                <ImageWithFallback 
                  src={articleData.imageUrl} 
                  alt={articleData.title} 
                  className="w-full h-full object-cover"
                />
                {/* Image Caption Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-brand-navy p-2.5">
                  <p className="text-white text-sm font-medium leading-6">
                    {articleData.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout - Content + Sidebar */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Article Content */}
          <article className="flex-1 min-w-0">
            {/* Sponsor Disclosure Banner */}
            {isSponsored && (
              <SponsorDisclosure 
                sponsorName={sponsorName}
                sponsorLogo={sponsorLogo}
                sponsorLink={sponsorLink}
              />
            )}

            {/* Article Content with Injected Ads */}
            <div className="bg-white dark:bg-card p-6 md:p-8 rounded-lg shadow-[var(--wp--preset--shadow--200)] dark:shadow-[var(--shadow-dark-200)]"
              style={{ borderRadius: 'var(--wp--custom--border-radius--400)' }}
            >
              <div className="article-content">
                {contentWithAds}
              </div>

              {/* Bottom: Tags (left) + Social Share (right) */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-border">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
                  {/* Tags — left */}
                  {articleData.tags && articleData.tags.length > 0 && (
                    <div className="flex items-start gap-2 flex-wrap">
                      <Tag size={16} className="text-gray-400 dark:text-gray-500 mt-1.5 shrink-0" />
                      {articleData.tags.map((tag) => (
                        <Link
                          key={tag}
                          to={`/onderwerp/${slugify(tag)}`}
                          className="inline-block bg-gray-100 dark:bg-muted text-brand-navy dark:text-gray-300 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-brand-red hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Social Share — right */}
                  <div className="sm:ml-auto shrink-0">
                    <SocialShare title={articleData.title} description={articleData.excerpt} />
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Section — below content box, in main column */}
            <CommentsSection articleId={articleData.id} />
          </article>

          {/* Sidebar - Starts at same level as featured image */}
          <aside className="w-full lg:w-[300px] shrink-0 space-y-6">
            {/* Sidebar Ads */}
            <SidebarAds 
              section={articleData.category.toLowerCase()}
              articleId={String(articleData.id)}
              premium={isPremium}
              variant="article"
            />

            {/* Related Articles / Trending */}
            <SidebarRelatedArticles relatedArticles={relatedArticles} />

            {/* Newsletter Box */}
            <SidebarNewsletter onSubscribe={handleSubscribe} />
          </aside>
        </div>
      </div>

      {/* Related Articles Section */}
      <RelatedArticlesSection relatedArticles={relatedArticles} />

      {/* Meer van [Sponsor] Section — shows other articles from the same sponsor */}
      <SponsorArticlesSection 
        isSponsored={isSponsored}
        sponsorArticles={sponsorArticles}
        sponsorLogo={sponsorLogo}
        sponsorName={sponsorName}
        sponsorSlug={sponsorSlug}
      />

      {/* Related Content (Events & E-Editions) */}
      <div className="alignwide py-8">
        <RelatedContent
          events={EVENTS.slice(0, 3)}
          eEditions={LATEST_EDITIONS.slice(0, 4)}
        />
      </div>
      
      {/* Sticky Mobile Footer Ad */}
      <StickyMobileFooter section={articleData.category.toLowerCase()} />
    </div>
  );
};

export default ArticlePage;