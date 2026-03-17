import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import galleryDiningHall from '@/assets/gallery-dining-hall.webp';
import galleryEntry from '@/assets/gallery-entry.webp';
import galleryExterior from '@/assets/gallery-exterior.webp';
import galleryHall from '@/assets/gallery-hall.webp';
import gallerySeating from '@/assets/gallery-seating.webp';
import galleryStage from '@/assets/gallery-stage.webp';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: galleryDiningHall,
      alt: 'Spacious Dining Hall',
      category: 'Dining'
    },
    {
      src: galleryEntry,
      alt: 'Elegant Entrance',
      category: 'Exterior'
    },
    {
      src: galleryExterior,
      alt: 'Building Exterior View',
      category: 'Exterior'
    },
    {
      src: galleryHall,
      alt: 'Main Ceremony Hall',
      category: 'Hall'
    },
    {
      src: gallerySeating,
      alt: 'Premium Seating Arrangement',
      category: 'Seating'
    },
    {
      src: galleryStage,
      alt: 'Grand Stage Setup',
      category: 'Stage'
    }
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
    <section id="gallery" className="section-padding bg-muted/30">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16 animate-fade-up px-4 md:px-0">
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-primary mb-4 md:mb-6">
            Venue <span className="luxury-text-gradient">Gallery</span>
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our magnificent spaces and premium facilities. 
            Each area is designed to provide the perfect setting for your special occasions.
          </p>
        </div>

        {/* Mobile: Horizontal scrollable gallery */}
        <div className="md:hidden px-4">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-[280px] snap-center cursor-pointer animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedImage(index)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-elegant">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="inline-block bg-accent text-accent-foreground px-2 py-0.5 rounded-full text-xs font-medium mb-2">
                      {image.category}
                    </span>
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Scroll indicator */}
          <div className="flex justify-center gap-1.5 mt-4">
            {galleryImages.map((_, index) => (
              <div 
                key={index}
                className="w-2 h-2 rounded-full bg-accent/30"
              />
            ))}
          </div>
          <p className="text-center text-muted-foreground text-xs mt-2">Swipe to explore →</p>
        </div>

        {/* Desktop: Original grid layout */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg royal-shadow hover:shadow-gold elegant-transition cursor-pointer animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover group-hover:scale-110 elegant-transition"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-royal opacity-0 group-hover:opacity-60 elegant-transition flex items-center justify-center">
                <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 elegant-transition">
                  <p className="font-playfair text-lg font-semibold mb-1">{image.category}</p>
                  <p className="text-sm">{image.alt}</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                {image.category}
              </div>
            </div>
          ))}
        </div>

        {/* Modal for full-size images - Mobile optimized */}
        {selectedImage !== null && (
          <div 
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2 z-10"
            >
              <X size={28} />
            </button>
            
            {/* Navigation buttons - larger touch targets on mobile */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 md:p-2 bg-black/30 md:bg-transparent rounded-full z-10"
            >
              <ChevronLeft size={28} className="md:w-8 md:h-8" />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 md:p-2 bg-black/30 md:bg-transparent rounded-full z-10"
            >
              <ChevronRight size={28} className="md:w-8 md:h-8" />
            </button>
            
            {/* Image container */}
            <div className="w-full h-full flex flex-col items-center justify-center p-4 md:p-8">
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="max-w-full max-h-[70vh] md:max-h-[80vh] object-contain rounded-lg"
                loading="lazy"
                onClick={(e) => e.stopPropagation()}
              />
              {/* Image caption on mobile */}
              <div className="mt-4 text-center">
                <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium mb-2">
                  {galleryImages[selectedImage].category}
                </span>
                <p className="text-white text-sm md:text-base">{galleryImages[selectedImage].alt}</p>
                <p className="text-white/50 text-xs mt-2">{selectedImage + 1} / {galleryImages.length}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;