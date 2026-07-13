import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import Reveal from '@/components/Reveal';
import galleryDiningHall from '@/assets/gallery-dining-hall.webp';
import galleryEntry from '@/assets/gallery-entry.webp';
import galleryExterior from '@/assets/gallery-exterior.webp';
import galleryHall from '@/assets/gallery-hall.webp';
import gallerySeating from '@/assets/gallery-seating.webp';
import galleryStage from '@/assets/gallery-stage.webp';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    { src: galleryDiningHall, alt: 'Spacious Dining Hall', category: 'Dining' },
    { src: galleryEntry, alt: 'Elegant Entrance', category: 'Exterior' },
    { src: galleryExterior, alt: 'Building Exterior View', category: 'Exterior' },
    { src: galleryHall, alt: 'Main Ceremony Hall', category: 'Hall' },
    { src: gallerySeating, alt: 'Premium Seating Arrangement', category: 'Seating' },
    { src: galleryStage, alt: 'Grand Stage Setup', category: 'Stage' }
  ];

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="gallery" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-20"
        style={{ background: 'radial-gradient(circle at 50% 100%, hsl(0 84% 93%) 0%, transparent 50%)' }} />

      <div className="container-luxury relative">
        {/* Section Header */}
        <Reveal direction="up" className="text-center mb-10 md:mb-12 px-4 md:px-0">
          <span className="section-label mb-3 block">Explore the Venue</span>
          <div className="divider-gold mb-4" />
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground mb-3">
            Venue <span className="luxury-text-gradient">Gallery</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto" style={{ lineHeight: 1.6 }}>
            Explore our magnificent spaces and premium facilities.
            Each area is designed to provide the perfect setting for your special occasions.
          </p>
        </Reveal>

        {/* Mobile: Horizontal scroll */}
        <div className="md:hidden px-2">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-2 px-2">
            {galleryImages.map((image, index) => (
              <Reveal
                key={index}
                direction="right"
                delay={index * 80}
                className="flex-shrink-0 w-[280px] snap-center cursor-pointer"
                onClick={() => setSelectedImage(index)}
              >
                <div className="relative overflow-hidden rounded-2xl" style={{ boxShadow: 'var(--shadow-elegant)' }}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 elegant-transition">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="flex justify-center gap-1.5 mt-5">
            {galleryImages.map((_, index) => (
              <div key={index} className="w-2 h-2 rounded-full bg-accent/30" />
            ))}
          </div>
          <p className="text-center text-muted-foreground text-xs mt-2">Swipe to explore →</p>
        </div>

        {/* Desktop: Masonry-style grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.map((image, index) => (
            <Reveal
              key={index}
              direction={index % 2 === 0 ? 'left' : 'right'}
              delay={index * 90}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer elegant-transition
                ${index === 0 ? 'lg:row-span-2' : ''}
              `}
              style={{ boxShadow: 'var(--shadow-elegant)' }}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover group-hover:scale-105 elegant-transition
                  ${index === 0 ? 'h-[620px]' : 'h-72'}
                `}
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 elegant-transition" />

              {/* Hover content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 elegant-transition">
                <ZoomIn className="w-6 h-6 text-white/80 mb-2 scale-90 group-hover:scale-100 elegant-transition duration-300" />
                <p className="text-white font-playfair font-semibold text-lg">{image.alt}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/96 z-50 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 elegant-transition z-10"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 elegant-transition z-10"
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 elegant-transition z-10"
              aria-label="Next"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <div className="w-full h-full flex flex-col items-center justify-center p-6 md:p-16">
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="max-w-full max-h-[76vh] object-contain rounded-2xl"
                onClick={(e) => e.stopPropagation()}
                style={{ boxShadow: '0 40px 80px hsl(0 0% 0% / 0.6)' }}
              />
              <div className="mt-5 text-center">
                <p className="text-white/80 text-sm mt-1">{galleryImages[selectedImage].alt}</p>
                <p className="text-white/35 text-xs mt-2">{selectedImage + 1} / {galleryImages.length}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;