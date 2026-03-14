import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Download, Maximize2 } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  thumbnail?: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4 | 5;
  aspectRatio?: string;
  spacing?: 'sm' | 'md' | 'lg';
  rounded?: boolean;
}

/**
 * ImageGallery - Grid-based image gallery with NovaNews branding
 */
export const ImageGallery = ({
  images,
  columns = 3,
  aspectRatio = '1/1',
  spacing = 'md',
  rounded = true,
}: ImageGalleryProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const spacingClasses = {
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
  };

  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const goToPrevious = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
    }
  };

  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % images.length);
    }
  };

  return (
    <>
      <div className={`grid ${gridCols[columns]} ${spacingClasses[spacing]}`}>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => openLightbox(index)}
            className={`relative overflow-hidden bg-gray-100 dark:bg-gray-800 group cursor-pointer ${
              rounded ? 'rounded-lg' : ''
            }`}
            style={{ aspectRatio }}
          >
            <img
              src={image.thumbnail || image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
              <ZoomIn
                size={32}
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Caption */}
            {image.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-white text-sm line-clamp-2">{image.caption}</p>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrevious={goToPrevious}
          onNext={goToNext}
        />
      )}
    </>
  );
};

/**
 * Lightbox - Full-screen image viewer
 */
export const Lightbox = ({
  images,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
}: {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) => {
  const currentImage = images[currentIndex];

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentImage.src;
    link.download = currentImage.alt || 'image';
    link.click();
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
      >
        <X size={24} />
      </button>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="absolute top-4 right-16 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
      >
        <Download size={20} />
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium z-10">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Previous Button */}
      {images.length > 1 && (
        <button
          onClick={onPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      {/* Next Button */}
      {images.length > 1 && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-10"
        >
          <ChevronRight size={28} />
        </button>
      )}

      {/* Main Image */}
      <div className="max-w-7xl max-h-full flex flex-col items-center gap-4">
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-[calc(100vh-150px)] object-contain rounded-lg"
        />

        {/* Caption */}
        {currentImage.caption && (
          <p className="text-white text-center max-w-2xl">{currentImage.caption}</p>
        )}
      </div>
    </div>
  );
};

/**
 * MasonryGallery - Pinterest-style masonry gallery
 */
export const MasonryGallery = ({
  images,
  columns = 3,
}: {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const columnArrays = Array.from({ length: columns }, () => [] as GalleryImage[]);
  
  images.forEach((image, index) => {
    columnArrays[index % columns].push(image);
  });

  return (
    <>
      <div className={`grid grid-cols-${columns} gap-4`}>
        {columnArrays.map((columnImages, columnIndex) => (
          <div key={columnIndex} className="space-y-4">
            {columnImages.map((image, imageIndex) => {
              const originalIndex = images.findIndex((img) => img === image);
              return (
                <button
                  key={imageIndex}
                  onClick={() => setLightboxIndex(originalIndex)}
                  className="relative overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 group cursor-pointer w-full"
                >
                  <img
                    src={image.thumbnail || image.src}
                    alt={image.alt}
                    className="w-full h-auto object-cover transition-transform group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                    <ZoomIn
                      size={32}
                      className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrevious={() =>
            setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)
          }
          onNext={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
        />
      )}
    </>
  );
};

/**
 * GridGallery - Simple grid gallery
 */
export const GridGallery = ({
  images,
  columns = 3,
}: {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}) => {
  return <ImageGallery images={images} columns={columns} aspectRatio="4/3" spacing="md" />;
};

/**
 * SquareGallery - Instagram-style square gallery
 */
export const SquareGallery = ({
  images,
}: {
  images: GalleryImage[];
}) => {
  return <ImageGallery images={images} columns={3} aspectRatio="1/1" spacing="sm" />;
};

/**
 * ArticleGallery - Gallery for article images (NovaNews)
 */
export const ArticleGallery = ({
  images,
  caption,
}: {
  images: GalleryImage[];
  caption?: string;
}) => {
  return (
    <div className="space-y-3">
      <ImageGallery images={images} columns={images.length === 2 ? 2 : 3} aspectRatio="16/9" />
      {caption && (
        <p className="text-sm text-gray-600 dark:text-gray-400 italic text-center">
          {caption}
        </p>
      )}
    </div>
  );
};

/**
 * ComparisonSlider - Before/after image comparison
 */
export const ComparisonSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div
      className="relative aspect-video overflow-hidden rounded-lg cursor-col-resize select-none"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseUp}
    >
      {/* After Image (Background) */}
      <img src={afterImage} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={beforeImage} alt={beforeLabel} className="w-full h-full object-cover" />
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-0.5 h-4 bg-gray-400" />
            <div className="w-0.5 h-4 bg-gray-400" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white rounded text-sm font-medium">
        {beforeLabel}
      </div>
      <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white rounded text-sm font-medium">
        {afterLabel}
      </div>
    </div>
  );
};
