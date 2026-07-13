import React, { useState, useEffect, useRef } from 'react';
import mainHallImage from '@/assets/main-hall-stage.webp';
import vipDiningImage from '@/assets/vip-dining.webp';
import spaciousDiningImage from '@/assets/dining-hall.jpg';

const VenueSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeMobileVenue, setActiveMobileVenue] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reveal each venue row as it scrolls into view (image slides in from its side)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setRevealed((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    rowRefs.current.forEach((row) => row && observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const venues = [
    {
      title: 'Grand Main Hall',
      subtitle: '1000+ Executive Seats',
      description: 'Our magnificent main hall features premium seating arrangements with crystal chandeliers, elegant décor, and state-of-the-art lighting systems designed for grand celebrations.',
      image: mainHallImage,
      features: ['Crystal Chandeliers', 'Premium Lighting', 'Luxury Seating', 'Stage Capacity 50+']
    },
    {
      title: 'Spacious Dining Hall',
      subtitle: '500+ Guest Capacity',
      description: 'A grand dining experience featuring expansive spaces with modern amenities, elegant table arrangements, and traditional Kerala hospitality for large gatherings.',
      image: spaciousDiningImage,
      features: ['Expansive Floor Space', 'Modern Amenities', 'Traditional Hospitality', 'Large Gatherings']
    },
    {
      title: 'VIP Dining Hall',
      subtitle: '50 Guest Capacity',
      description: 'An intimate yet spacious dining experience with world-class culinary facilities, elegant table settings, and personalized service for your special occasions.',
      image: vipDiningImage,
      features: ['Fine Dining Setup', 'Elegant Ambiance', 'Premium Service', 'Custom Menus']
    }
  ];

  return (
    <section id="venue" className="section-padding relative overflow-hidden" style={{ background: 'hsl(30 30% 97%)' }}>
      {/* Soft background pattern */}
      <div className="absolute inset-0 opacity-70 animate-float"
        style={{ backgroundImage: 'radial-gradient(circle at 10% 50%, hsl(0 84% 93%) 0%, transparent 40%)', animationDuration: '10s' }} />

      <div className="container-luxury relative">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14 animate-fade-up px-4 md:px-0">
          <span className="section-label mb-3 block">Our Spaces</span>
          <div className="divider-gold mb-4" />
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground mb-3">
            Our <span className="luxury-text-gradient">Magnificent</span> Spaces
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto" style={{ lineHeight: 1.6 }}>
            Discover our luxuriously appointed venues, each designed to create
            unforgettable experiences for your most precious celebrations.
          </p>
        </div>

        {/* Mobile: Interactive Tab view for high engagement */}
        <div className="md:hidden px-2">
          {/* Tab buttons bar */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide justify-start border-b border-border">
            {venues.map((venue, index) => (
              <button
                key={index}
                onClick={() => setActiveMobileVenue(index)}
                className={`flex-shrink-0 px-4 py-2.5 text-xs font-semibold rounded-full border elegant-transition
                  ${activeMobileVenue === index
                    ? 'border-accent text-white font-bold'
                    : 'border-border text-muted-foreground bg-secondary'
                  }
                `}
                style={{
                  background: activeMobileVenue === index ? 'var(--gradient-gold)' : 'transparent',
                  boxShadow: activeMobileVenue === index ? 'var(--shadow-gold)' : 'none',
                }}
              >
                {venue.title}
              </button>
            ))}
          </div>

          {/* Dynamic Active Card with entrance animation */}
          <div
            key={activeMobileVenue}
            className="bg-card rounded-3xl overflow-hidden animate-fade-up"
            style={{ boxShadow: 'var(--shadow-float)', border: '1px solid hsl(0 95% 55% / 0.15)' }}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={venues[activeMobileVenue].image}
                alt={venues[activeMobileVenue].title}
                className="w-full h-full object-cover animate-scale-in"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="tag-gold mb-2 inline-block">{venues[activeMobileVenue].subtitle}</span>
                <h3 className="text-xl font-playfair font-bold text-white leading-tight">
                  {venues[activeMobileVenue].title}
                </h3>
              </div>
            </div>
            <div className="p-5">
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {venues[activeMobileVenue].description}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {venues[activeMobileVenue].features.map((feature, fi) => (
                  <div key={fi} className="flex items-center gap-2">
                    <div className="feature-dot" />
                    <span className="text-xs text-foreground/80 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Desktop: Alternating layout with scroll-linked image parallax */}
        <div className="hidden md:block space-y-24">
          {venues.map((venue, index) => {
            // Parallax shift calculation based on scroll offset and row index
            const rawOffset = (scrollY - (index * 650 + 600)) * 0.12;
            const parallaxY = Math.min(Math.max(rawOffset, -40), 40);

            // Scroll reveal: image slides in from the side it sits on, text from the opposite side
            const isImageRight = index % 2 === 0;
            const isRevealed = revealed[index];
            const imageOffset = isImageRight ? 90 : -90;
            const contentOffset = isImageRight ? -90 : 90;

            return (
              <div
                key={index}
                data-index={index}
                ref={(el) => (rowRefs.current[index] = el)}
                className={`grid lg:grid-cols-2 gap-14 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Content */}
                <div
                  className={`elegant-transition ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
                  style={{
                    opacity: isRevealed ? 1 : 0,
                    transform: `translateX(${isRevealed ? 0 : contentOffset}px)`,
                  }}
                >
                  <span className="tag-gold mb-4 inline-block">{venue.subtitle}</span>
                  <h3 className="text-3xl md:text-4xl font-playfair font-bold text-foreground mb-5 leading-tight">
                    {venue.title}
                  </h3>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {venue.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3">
                    {venue.features.map((feature, fi) => (
                      <div key={fi} className="flex items-center gap-3 bg-card rounded-xl px-4 py-3 border border-accent/10"
                        style={{ boxShadow: 'var(--shadow-card)' }}>
                        <div className="feature-dot" />
                        <span className="text-sm font-medium text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Image Frame with overflow hidden and parallax shift inside */}
                <div
                  className={`elegant-transition ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}
                  style={{
                    opacity: isRevealed ? 1 : 0,
                    transform: `translateX(${isRevealed ? 0 : imageOffset}px)`,
                    transitionDelay: '0.12s',
                  }}
                >
                  <div className="relative group rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-royal)' }}>
                    {/* Parallax Image Container */}
                    <div className="w-full h-[420px] md:h-[500px] overflow-hidden relative rounded-2xl">
                      <img
                        src={venue.image}
                        alt={venue.title}
                        className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-75 ease-out group-hover:scale-105"
                        style={{ 
                          transform: `translateY(${parallaxY}px)`,
                          top: '-10%' // offset top to allow space for translation
                        }}
                        loading="lazy"
                      />
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl pointer-events-none z-10" />
                    {/* Hover overlay glow */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 elegant-transition pointer-events-none z-10"
                      style={{ background: 'linear-gradient(160deg, hsl(0 95% 55% / 0.08) 0%, hsl(355 80% 14% / 0.12) 100%)' }} />
                    {/* Decorative gradient frame border (thin edge only, image stays visible) */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 elegant-transition pointer-events-none z-20"
                      style={{
                        background: 'var(--gradient-gold)',
                        padding: '2px',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VenueSection;