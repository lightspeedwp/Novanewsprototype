import React from 'react';
import { NovaStripe, NovaCorner } from './NovaBadge';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  gradient?: boolean;
  image?: string;
  children?: React.ReactNode;
}

/**
 * PageHero - Enhanced hero section for key pages with NovaNews branding
 */
export const PageHero = ({ 
  title, 
  subtitle, 
  badge,
  gradient = false,
  image,
  children 
}: PageHeroProps) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#09082F] via-[#11104D] to-[#09082F] text-white">
      {/* Background Image Overlay */}
      {image && (
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}
      
      {/* Decorative Corner Accent */}
      <NovaCorner position="top-right" className="opacity-30" />
      
      <div className="relative alignwide py-12 lg:py-16">
        <div className="max-w-3xl">
          {/* Badge */}
          {badge && (
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-1 h-4 bg-[#D3000D]"></div>
              <span className="text-sm font-medium tracking-wider uppercase text-[#D70025]">
                {badge}
              </span>
            </div>
          )}
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 leading-tight">
            {title}
          </h1>
          
          {/* Subtitle */}
          {subtitle && (
            <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
              {subtitle}
            </p>
          )}
          
          {/* Children (CTAs, etc) */}
          {children && (
            <div className="flex flex-wrap gap-3 mt-6">
              {children}
            </div>
          )}
        </div>
      </div>
      
      {/* Bottom Accent Stripe */}
      <NovaStripe className="absolute bottom-0 left-0 right-0" />
    </div>
  );
};
