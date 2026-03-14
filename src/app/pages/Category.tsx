import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { User, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { getArticlesByCategory, getFeaturedArticles } from '../data/categoryArticles';
import { LATEST_NEWS } from '../data/articles';
import { ArticleCardProps } from '../types';
import { SEO } from '../components/common/SEO';
import { CategoryGridSkeleton, HeroArticleSkeleton } from '../components/common/Skeletons';
import { LeaderboardAd, SidebarAds, InFeedAd, StickyMobileFooter } from '../components/ads';
import { SubsectionFilter } from '../components/category/SubsectionFilter';
import { PageContainer } from '../components/common/PageContainer';
import { getCategorySlug } from '../utils/navigation';
import { injectCollectionPageSchema, cleanupCollectionPageSchema } from '../utils/structuredData';
import { getResponsiveProps } from '../utils/responsiveImage';
import { HeroSlider } from '../components/category/HeroSlider';
import { ArticleCard, CompactArticleCard, PopularArticleCard } from '../components/category/ArticleCards';
import { useLanguage } from '../context/LanguageContext';

export const CategoryPage = ({ categoryName = "Nuus" }: { categoryName?: string }) => {
  const { t } = useLanguage();

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const ARTICLES_PER_PAGE = 12;
  
  // Get articles for the specific category
  const categoryArticles = getArticlesByCategory(categoryName);
  
  // Featured articles for the hero slider
  const featuredArticles = getFeaturedArticles(categoryName);
  
  // Build hero slides: use featured articles if any, otherwise use first article
  const heroSlides: ArticleCardProps[] = (featuredArticles.length > 0
    ? featuredArticles.map(a => ({
        id: a.id, title: a.title, excerpt: a.excerpt,
        category: a.category, image: a.imageUrl, date: a.date,
        author: a.author, readTime: a.readTime, featured: true,
        sponsored: a.sponsored, sponsorName: a.sponsorName,
        sponsorLogo: a.sponsorLogo,
      }))
    : categoryArticles.length > 0 && categoryArticles[0]
    ? [{
        id: categoryArticles[0].id, title: categoryArticles[0].title,
        excerpt: categoryArticles[0].excerpt, category: categoryArticles[0].category,
        image: categoryArticles[0].imageUrl, date: categoryArticles[0].date,
        author: categoryArticles[0].author, readTime: categoryArticles[0].readTime,
        sponsored: categoryArticles[0].sponsored, sponsorName: categoryArticles[0].sponsorName,
        sponsorLogo: categoryArticles[0].sponsorLogo,
      }]
    : []
  ).filter(a => a != null && a.id != null);
  
  // Rest articles: everything not in the hero slider
  const heroIds = new Set(heroSlides.map(a => a.id));
  const restArticles = categoryArticles.filter(a => a != null && a.id != null && !heroIds.has(a.id));

  // Calculate pagination
  const totalPages = Math.ceil(restArticles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const endIndex = startIndex + ARTICLES_PER_PAGE;
  const paginatedArticles = restArticles.slice(startIndex, endIndex);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryName]);

  // Helper function to get category description translation key
  const getCategoryDescriptionKey = (category: string): string => {
    const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
    return `category.description.${categorySlug}`;
  };

  // Get category description with fallback
  const getCategoryDescription = (): string => {
    const key = getCategoryDescriptionKey(categoryName);
    const translated = t(key);
    // If translation key not found, use fallback
    if (translated === key) {
      return t('category.description.fallback').replace('{category}', categoryName.toLowerCase());
    }
    return translated;
  };
  
  // Check if this is a premium section
  const isPremium = categoryName === 'Sake' || categoryName === 'Dink';

  // Inject structured data
  useEffect(() => {
    const categorySlug = getCategorySlug(categoryName);
    injectCollectionPageSchema({
      name: categoryName,
      description: getCategoryDescription(),
      url: `https://diepapier.co.za/${categorySlug}`,
      articles: categoryArticles.filter(a => a != null && a.id != null).map(article => ({
        id: article.id,
        title: article.title,
        imageUrl: article.imageUrl,
        date: article.date,
        author: article.author,
      })),
    });
    return () => cleanupCollectionPageSchema();
    // eslint-disable-next-line react-hooks/exhaustive-deps — categoryArticles is derived from categoryName; including it would cause object-identity churn
  }, [categoryName, currentPage]);

  const canonicalUrl = `https://diepapier.co.za/${getCategorySlug(categoryName)}`;

  return (
    <div className="bg-gray-50 dark:bg-background min-h-screen w-full px-[0px] pt-[0px] pb-[60px]">
      <SEO 
        title={`${categoryName} Nuus`}
        description={getCategoryDescription()}
        keywords={`${categoryName.toLowerCase()}, nuus, afrikaans, nova news, suid-afrika`}
        canonical={canonicalUrl}
      />
      
      {/* Header Leaderboard Ad */}
      <LeaderboardAd section={categoryName.toLowerCase()} />
      
      <PageContainer breadcrumbs={[{ label: categoryName }]}>
        {/* Category Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1
              className="text-4xl md:text-5xl font-normal text-brand-navy dark:text-foreground font-heading mb-2"
              style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}
            >
              {categoryName}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
              {getCategoryDescription()}
            </p>
          </div>
        </div>

        {/* Subsection Filters */}
        <SubsectionFilter category={categoryName} />

        {/* Hero Slider — featured articles or single hero */}
        {heroSlides.length > 0 ? (
          <HeroSlider articles={heroSlides} />
        ) : (
          <HeroArticleSkeleton />
        )}

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Article List - Full Width List Style */}
          <div className="flex-1 min-w-0">
            {/* Article List Container with white background */}
            <div className="bg-white dark:bg-card border border-gray-100 dark:border-border h-full w-full flex flex-col rounded-lg px-[16px] py-[0px] shadow-sm dark:shadow-[var(--shadow-dark-200)]">
              {paginatedArticles.filter(a => a != null && a.id != null).map((article, index) => (
                <div key={article.id}>
                  <ArticleCard 
                    id={article.id}
                    title={article.title}
                    excerpt={article.excerpt}
                    category={article.category}
                    image={article.imageUrl}
                    date={article.date}
                    author={article.author}
                    readTime={article.readTime}
                    sponsored={article.sponsored}
                    sponsorName={article.sponsorName}
                    sponsorLogo={article.sponsorLogo}
                  />
                  {/* Mobile In-Feed Ad after 4th article */}
                  {index === 3 && (
                    <div className="my-6">
                      <InFeedAd section={categoryName.toLowerCase()} premium={isPremium} />
                    </div>
                  )}
                </div>
              ))}
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 border-t border-gray-200 dark:border-border flex flex-col sm:flex-row items-center justify-between gap-4 px-[0px] py-[32px]">
                  {/* Page Info */}
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {t('category.page')} <span className="font-bold">{currentPage}</span> {t('category.of')} <span className="font-bold">{totalPages}</span>
                    <span className="mx-2">•</span>
                    {t('category.total')} <span className="font-bold">{restArticles.length}</span> {t('category.articles')}
                  </p>

                  {/* Pagination Controls */}
                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold transition-colors ${
                        currentPage === 1
                          ? 'bg-gray-100 dark:bg-muted text-gray-400 cursor-not-allowed'
                          : 'bg-white dark:bg-card border-2 border-brand-red dark:border-primary text-brand-red dark:text-primary hover:bg-brand-red hover:text-white'
                      }`}
                    >
                      <ChevronLeft size={18} />
                      <span className="hidden sm:inline">{t('category.previous')}</span>
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => {
                        // Show first page, last page, current page, and pages around current
                        const showPage = 
                          pageNum === 1 ||
                          pageNum === totalPages ||
                          (pageNum >= currentPage - 1 && pageNum <= currentPage + 1);

                        // Show ellipsis
                        const showEllipsisBefore = pageNum === currentPage - 2 && currentPage > 3;
                        const showEllipsisAfter = pageNum === currentPage + 2 && currentPage < totalPages - 2;

                        if (showEllipsisBefore || showEllipsisAfter) {
                          return (
                            <span key={pageNum} className="px-2 text-gray-400">...</span>
                          );
                        }

                        if (!showPage) return null;

                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-10 h-10 rounded-lg font-bold transition-colors ${
                              currentPage === pageNum
                                ? 'bg-brand-red text-white'
                                : 'bg-white dark:bg-card border border-gray-200 dark:border-border text-gray-700 dark:text-gray-300 hover:border-brand-red dark:hover:border-primary hover:text-brand-red dark:hover:text-primary'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold transition-colors ${
                        currentPage === totalPages
                          ? 'bg-gray-100 dark:bg-muted text-gray-400 cursor-not-allowed'
                          : 'bg-white dark:bg-card border-2 border-brand-red dark:border-primary text-brand-red dark:text-primary hover:bg-brand-red hover:text-white'
                      }`}
                    >
                      <span className="hidden sm:inline">{t('category.next')}</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 w-full lg:w-[320px] shrink-0">
            {/* Latest from this category */}
            <div className="bg-white dark:bg-card rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)] p-6 border border-gray-100 dark:border-border">
              <h3
                className="text-xl font-normal text-brand-navy dark:text-foreground mb-4 pb-3 border-b-2 border-brand-red dark:border-primary font-heading"
                style={{ fontVariationSettings: "var(--fvs-h3)", letterSpacing: 'var(--ls-h3)' }}
              >
                {t('category.latestNews').replace('{category}', categoryName)}
              </h3>
              <div className="space-y-1">
                {restArticles.slice(0, 4).map((article) => (
                  <CompactArticleCard 
                    key={article.id}
                    id={article.id}
                    title={article.title}
                    category={article.category}
                    date={article.date}
                  />
                ))}
              </div>
            </div>

            {/* Popular/Trending */}
            <div className="bg-white dark:bg-card rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)] p-6 border border-gray-100 dark:border-secondary">
              <h3
                className="text-xl font-normal text-brand-navy dark:text-foreground mb-4 pb-3 border-b-2 border-brand-red dark:border-primary font-heading flex items-center gap-2"
                style={{ fontVariationSettings: "var(--fvs-h3)", letterSpacing: 'var(--ls-h3)' }}
              >
                <TrendingUp size={20} className="text-brand-red dark:text-primary" />
                {t('category.popularNow')}
              </h3>
              <div className="space-y-1">
                {LATEST_NEWS.map((item) => (
                  <PopularArticleCard 
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    category={item.category}
                    time={item.time}
                  />
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-brand-navy to-brand-navy-light rounded-lg shadow-sm p-6 text-white">
              <h3
                className="text-xl font-normal mb-3 font-heading"
                style={{ fontVariationSettings: "var(--fvs-h3)", letterSpacing: 'var(--ls-h3)' }}
              >
                {t('category.stayInformed')}
              </h3>
              <p className="text-sm text-gray-300 mb-4">
                {t('category.latestNewsInbox')}
              </p>
              <Link 
                to="/nuusbrief-inteken"
                className="block w-full bg-brand-red hover:bg-brand-red-hover text-white font-bold py-3 px-4 rounded-lg text-center transition-colors"
              >
                {t('category.subscribeNewsletter')}
              </Link>
            </div>

            {/* Sidebar Ads */}
            <SidebarAds 
              section={categoryName.toLowerCase()} 
              premium={isPremium}
              variant="category"
            />
          </aside>
        </div>

        {/* Empty State */}
        {categoryArticles.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-card rounded-lg border border-gray-200 dark:border-border">
            <p className="text-gray-500 dark:text-gray-400 text-lg">{t('category.noArticles')}</p>
            <Link to="/" className="inline-block mt-4 text-brand-red dark:text-text-link-red font-bold hover:underline">
              {t('category.backHome')}
            </Link>
          </div>
        )}
      </PageContainer>
      
      {/* Sticky Mobile Footer Ad */}
      <StickyMobileFooter section={categoryName.toLowerCase()} />
    </div>
  );
};

export default CategoryPage;