import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  image?: string;
  variant?: 'default' | 'nova' | 'minimal';
}

/**
 * TestimonialCard - Beautiful testimonial/quote card with NovaNews branding
 */
export const TestimonialCard = ({
  quote,
  author,
  role,
  image,
  variant = 'default',
}: TestimonialCardProps) => {
  
  if (variant === 'minimal') {
    return (
      <div className="relative p-6 bg-white dark:bg-card rounded-lg border-l-4 border-[#D3000D] dark:border-[#D70025]">
        <Quote size={32} className="text-[#D3000D]/20 dark:text-[#D70025]/20 mb-3" />
        <p className="text-gray-700 dark:text-gray-300 italic mb-4 leading-relaxed">
          "{quote}"
        </p>
        <div>
          <p className="font-bold text-[#09082F] dark:text-white">{author}</p>
          {role && <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>}
        </div>
      </div>
    );
  }

  if (variant === 'nova') {
    return (
      <div className="relative p-8 bg-gradient-to-br from-[#09082F] to-[#11104D] text-white rounded-xl overflow-hidden shadow-xl dark:shadow-[var(--shadow-dark-500)]">
        {/* Decorative accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D3000D]/20 to-[#D70025]/20 rounded-bl-full"></div>
        
        <div className="relative z-10">
          <div className="w-12 h-12 bg-gradient-to-r from-[#D3000D] to-[#D70025] rounded-lg flex items-center justify-center mb-4">
            <Quote size={24} className="text-white" />
          </div>
          
          <p className="text-lg italic mb-6 leading-relaxed">
            "{quote}"
          </p>
          
          <div className="flex items-center gap-4">
            {image && (
              <img 
                src={image} 
                alt={author}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20"
              />
            )}
            <div>
              <p className="font-bold">{author}</p>
              {role && <p className="text-sm text-gray-300">{role}</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="relative p-8 bg-white dark:bg-card rounded-xl shadow-md dark:shadow-[var(--shadow-dark-300)] hover:shadow-lg dark:hover:shadow-[var(--shadow-dark-400)] transition-shadow border border-gray-100 dark:border-border">
      {/* Quote icon */}
      <div className="absolute top-6 right-6">
        <Quote size={48} className="text-[#D3000D]/10 dark:text-[#D70025]/10" />
      </div>
      
      <div className="relative z-10">
        <p className="text-gray-700 dark:text-gray-300 text-lg italic mb-6 leading-relaxed">
          "{quote}"
        </p>
        
        <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-border">
          {image && (
            <img 
              src={image} 
              alt={author}
              className="w-14 h-14 rounded-full object-cover"
            />
          )}
          <div>
            <p className="font-bold text-[#09082F] dark:text-white font-heading">{author}</p>
            {role && <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * TestimonialGrid - Grid of testimonials
 */
export const TestimonialGrid = ({
  testimonials,
  variant = 'default',
  columns = 3,
}: {
  testimonials: TestimonialCardProps[];
  variant?: 'default' | 'nova' | 'minimal';
  columns?: 2 | 3;
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {testimonials.map((testimonial, index) => (
        <TestimonialCard key={index} {...testimonial} variant={variant} />
      ))}
    </div>
  );
};

/**
 * TestimonialSection - Full section with header
 */
export const TestimonialSection = ({
  title,
  subtitle,
  testimonials,
  variant = 'default',
}: {
  title: string;
  subtitle?: string;
  testimonials: TestimonialCardProps[];
  variant?: 'default' | 'nova' | 'minimal';
}) => {
  return (
    <section className="bg-gray-50 dark:bg-background py-16 md:py-20">
      <div className="alignwide">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#09082F] dark:text-white font-heading">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        <TestimonialGrid 
          testimonials={testimonials} 
          variant={variant}
          columns={testimonials.length === 2 ? 2 : 3}
        />
      </div>
    </section>
  );
};
