import React from 'react';
import mainHallImage from '@/assets/main-hall-stage.webp';
import vipDiningImage from '@/assets/vip-dining.webp';
import spaciousDiningImage from '@/assets/dining-hall.jpg';

const VenueSection = () => {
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
    <section id="venue" className="section-padding bg-muted/30">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16 animate-fade-up px-4 md:px-0">
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-primary mb-4 md:mb-6">
            Our <span className="luxury-text-gradient">Magnificent</span> Spaces
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our luxuriously appointed venues, each designed to create 
            unforgettable experiences for your most precious celebrations.
          </p>
        </div>

        {/* Mobile: Optimized card layout */}
        <div className="md:hidden space-y-4 px-3">
          {venues.map((venue, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl overflow-hidden shadow-elegant animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image with overlay */}
              <div className="relative aspect-[4/3]">
                <img
                  src={venue.image}
                  alt={venue.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-accent text-xs font-semibold mb-0.5">
                    {venue.subtitle}
                  </p>
                  <h3 className="text-lg font-playfair font-bold text-white leading-tight">
                    {venue.title}
                  </h3>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2">
                  {venue.description}
                </p>
                
                {/* Compact feature grid */}
                <div className="grid grid-cols-2 gap-1.5">
                  {venue.features.map((feature, featureIndex) => (
                    <span 
                      key={featureIndex}
                      className="inline-flex items-center justify-center px-2 py-1 bg-accent/10 text-accent rounded-md text-[11px] font-medium text-center"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Original alternating layout */}
        <div className="hidden md:block space-y-20">
          {venues.map((venue, index) => (
            <div 
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={`animate-fade-up ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <h3 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-2">
                  {venue.title}
                </h3>
                <p className="text-xl luxury-text-gradient font-semibold mb-4">
                  {venue.subtitle}
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {venue.description}
                </p>
                
                {/* Features */}
                <div className="grid grid-cols-2 gap-3">
                  {venue.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex}
                      className="flex items-center text-muted-foreground"
                    >
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Image */}
              <div className={`animate-slide-up ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-royal opacity-0 group-hover:opacity-20 elegant-transition rounded-lg"></div>
                  <img
                    src={venue.image}
                    alt={venue.title}
                    className="w-full h-[400px] md:h-[500px] object-cover rounded-lg royal-shadow group-hover:shadow-gold elegant-transition"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VenueSection;