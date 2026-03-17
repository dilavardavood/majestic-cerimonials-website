import React from 'react';
import { 
  Users, 
  Utensils, 
  Car, 
  Wifi, 
  Shield, 
  Camera, 
  Music, 
  Accessibility,
  Lock,
  Coffee,
  User,
  MapPin
} from 'lucide-react';

const FacilitiesSection = () => {
  const facilities = [
    {
      icon: Users,
      title: 'Main Hall',
      description: '1000+ executive adjustable seats with premium comfort'
    },
    {
      icon: Utensils,
      title: 'Dining Capacity',
      description: '500+ guests dining with world-class culinary experience'
    },
    {
      icon: Coffee,
      title: 'VIP AC Lounge',
      description: 'Exclusive lounge for VIPs and senior citizens'
    },
    {
      icon: Utensils,
      title: 'VIP Dining Hall',
      description: 'Separate premium dining space for special guests'
    },
    {
      icon: Users,
      title: 'Big Lift Facility',
      description: 'Modern elevator system for easy accessibility'
    },
    {
      icon: Coffee,
      title: 'Welcome Drink Area',
      description: 'Special area for welcoming guests with refreshments'
    },
    {
      icon: Utensils,
      title: 'Dessert Section',
      description: 'Dedicated space for desserts and sweets display'
    },
    {
      icon: User,
      title: 'Washrooms',
      description: '15+ modern, well-maintained washroom facilities'
    },
    {
      icon: User,
      title: 'Feeding Room',
      description: 'Dedicated private feeding room for mothers'
    },
    {
      icon: MapPin,
      title: 'Prayer Rooms',
      description: 'Separate prayer rooms for gents and ladies'
    },
    {
      icon: Camera,
      title: 'Photo-Wibe Spot',
      description: 'Special photo spots for memorable pictures'
    },
    {
      icon: Music,
      title: 'Stage Capacity',
      description: 'Professional stage accommodating 50+ performers'
    },
    {
      icon: Accessibility,
      title: 'Wheelchair Access',
      description: 'Full wheelchair accessibility throughout the venue'
    },
    {
      icon: Utensils,
      title: 'Spacious Kitchens',
      description: '2 large, modern kitchens with professional equipment'
    },
    {
      icon: Lock,
      title: 'Locker Facility',
      description: 'Secure locker facilities for valuable belongings'
    },
    {
      icon: Car,
      title: 'Parking',
      description: '500+ cars, buses, 2-wheelers & 3-wheelers parking'
    }
  ];

  return (
    <section id="facilities" className="section-padding bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16 animate-fade-up px-4 md:px-0">
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-primary mb-4 md:mb-6">
            World-Class <span className="luxury-text-gradient">Facilities</span>
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed">
            Every detail has been carefully considered to ensure your celebration 
            is flawless, comfortable, and memorable for all your guests.
          </p>
          <div className="w-16 md:w-24 h-1 bg-gradient-gold mx-auto"></div>
        </div>

        {/* Mobile: Compact 2-column grid with minimal cards */}
        <div className="md:hidden grid grid-cols-2 gap-3 px-4 mb-8">
          {facilities.map((facility, index) => (
            <div 
              key={index}
              className="bg-card p-4 rounded-xl border border-accent/10 shadow-sm animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center mb-3">
                  <facility.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-playfair font-semibold text-primary text-sm mb-1 line-clamp-1">
                  {facility.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Original 4-column grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {facilities.map((facility, index) => (
            <div 
              key={index}
              className="group bg-card p-6 rounded-lg border border-accent/10 hover:border-accent/30 elegant-transition hover:shadow-elegant animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 elegant-transition">
                  <facility.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-playfair font-semibold text-primary mb-2 text-lg">
                  {facility.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features - Mobile optimized */}
        <div className="text-center animate-slide-up px-4 md:px-0">
          <div className="bg-gradient-royal p-6 md:p-8 rounded-xl md:rounded-lg royal-shadow">
            <h3 className="text-xl md:text-2xl font-playfair font-bold text-white mb-3 md:mb-4">
              And Many More World-Class Facilities
            </h3>
            <p className="text-white/90 text-sm md:text-lg leading-relaxed">
              We continuously upgrade and add new facilities to ensure your event 
              exceeds all expectations. Experience luxury like never before at 
              Majestic Ceremonials.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;