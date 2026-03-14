import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Circle } from 'lucide-react';

interface CarouselProps {
  children: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  infinite?: boolean;
  className?: string;
}

/**
 * Carousel - Image/content carousel with NovaNews branding
 */
export const Carousel = ({
  children,
  autoPlay = false,
  interval = 5000,
  showDots = true,
  showArrows = true,
  infinite = true,
  className = '',
}: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const itemCount = children.length;

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    
    let newIndex = index;
    if (infinite) {
      if (newIndex < 0) newIndex = itemCount - 1;
      if (newIndex >= itemCount) newIndex = 0;
    } else {
      if (newIndex < 0) newIndex = 0;
      if (newIndex >= itemCount) newIndex = itemCount - 1;
    }

    setIsTransitioning(true);
    setCurrentIndex(newIndex);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToPrevious = () => goToSlide(currentIndex - 1);
  const goToNext = () => goToSlide(currentIndex + 1);

  useEffect(() => {
    if (autoPlay) {
      timeoutRef.current = setTimeout(goToNext, interval);
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }
  }, [currentIndex, autoPlay, interval]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {children.map((child, index) => (
          <div key={index} className="min-w-full">
            {child}
          </div>
        ))}
      </div>

      {/* Arrows */}
      {showArrows && (
        <>
          <button
            onClick={goToPrevious}
            disabled={!infinite && currentIndex === 0}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 dark:text-white shadow-lg hover:bg-white dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all z-10"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={goToNext}
            disabled={!infinite && currentIndex === itemCount - 1}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 dark:text-white shadow-lg hover:bg-white dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all z-10"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* Dots */}
      {showDots && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {children.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all ${
                index === currentIndex
                  ? 'w-8 h-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-full'
                  : 'w-2 h-2 bg-white/60 hover:bg-white/80 rounded-full'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * ImageCarousel - Carousel for images
 */
export const ImageCarousel = ({
  images,
  aspectRatio = '16/9',
  autoPlay = true,
}: {
  images: Array<{ src: string; alt: string; caption?: string }>;
  aspectRatio?: string;
  autoPlay?: boolean;
}) => {
  return (
    <Carousel autoPlay={autoPlay}>
      {images.map((image, index) => (
        <div key={index} className="relative" style={{ aspectRatio }}>
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover"
          />
          {image.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <p className="text-white text-sm">{image.caption}</p>
            </div>
          )}
        </div>
      ))}
    </Carousel>
  );
};

/**
 * CardCarousel - Carousel for cards
 */
export const CardCarousel = ({
  cards,
  autoPlay = false,
}: {
  cards: React.ReactNode[];
  autoPlay?: boolean;
}) => {
  return (
    <Carousel autoPlay={autoPlay} showDots={true} showArrows={true}>
      {cards}
    </Carousel>
  );
};

/**
 * TestimonialCarousel - Carousel for testimonials
 */
export const TestimonialCarousel = ({
  testimonials,
}: {
  testimonials: Array<{
    quote: string;
    author: string;
    role?: string;
    avatar?: string;
  }>;
}) => {
  return (
    <Carousel autoPlay={true} interval={7000}>
      {testimonials.map((testimonial, index) => (
        <div key={index} className="px-12 py-16 text-center">
          <blockquote className="text-xl md:text-2xl font-medium text-gray-900 dark:text-white mb-6 max-w-3xl mx-auto">
            "{testimonial.quote}"
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            {testimonial.avatar && (
              <img
                src={testimonial.avatar}
                alt={testimonial.author}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div className="text-left">
              <p className="font-bold text-gray-900 dark:text-white">
                {testimonial.author}
              </p>
              {testimonial.role && (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonial.role}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

/**
 * HeroCarousel - Full-screen hero carousel
 */
export const HeroCarousel = ({
  slides,
}: {
  slides: Array<{
    image: string;
    title: string;
    subtitle?: string;
    cta?: { label: string; onClick: () => void };
  }>;
}) => {
  return (
    <Carousel autoPlay={true} interval={6000}>
      {slides.map((slide, index) => (
        <div key={index} className="relative h-[600px]">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
            <div className="container mx-auto px-6 max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <p className="text-xl text-white/90 mb-8">{slide.subtitle}</p>
              )}
              {slide.cta && (
                <button
                  onClick={slide.cta.onClick}
                  className="px-8 py-4 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-xl transition-shadow"
                >
                  {slide.cta.label}
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

/**
 * ThumbnailCarousel - Carousel with thumbnail navigation
 */
export const ThumbnailCarousel = ({
  images,
}: {
  images: Array<{ src: string; alt: string; thumbnail: string }>;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="w-full h-full object-cover"
        />

        {/* Navigation */}
        <button
          onClick={() => setCurrentIndex((currentIndex - 1 + images.length) % images.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 dark:text-white shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-all"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={() => setCurrentIndex((currentIndex + 1) % images.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 dark:text-white shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
              index === currentIndex
                ? 'border-[#D3000D] dark:border-[#D70025] ring-2 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                : 'border-transparent hover:border-gray-300 dark:hover:border-border'
            }`}
          >
            <img
              src={image.thumbnail}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * AutoScrollCarousel - Continuous auto-scroll carousel
 */
export const AutoScrollCarousel = ({
  items,
  speed = 30,
}: {
  items: React.ReactNode[];
  speed?: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId: number;
    let scrollPosition = 0;

    const scroll = () => {
      scrollPosition += 1;
      if (scrollPosition >= container.scrollWidth / 2) {
        scrollPosition = 0;
      }
      container.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(scroll);
    };

    const timeoutId = setInterval(scroll, speed);

    return () => {
      clearInterval(timeoutId);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className="flex gap-6 overflow-x-hidden"
      style={{ scrollBehavior: 'auto' }}
    >
      {/* Duplicate items for seamless loop */}
      {[...items, ...items].map((item, index) => (
        <div key={index} className="flex-shrink-0">
          {item}
        </div>
      ))}
    </div>
  );
};
