import React from 'react';
import {
  Users,
  Utensils,
  Car,
  Camera,
  Music,
  Accessibility,
  Lock,
  Coffee,
  User,
  MapPin
} from 'lucide-react';
import Reveal from '@/components/Reveal';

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
    <section id="facilities" className="section-padding bg-background relative overflow-hidden">
      {/* Subtle accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 opacity-20"
        style={{ background: 'radial-gradient(circle at 80% 10%, hsl(0 84% 92%) 0%, transparent 60%)' }} />

      <div className="container-luxury relative">
        {/* Section Header */}
        <Reveal direction="up" className="text-center mb-10 md:mb-12 px-4 md:px-0">
          <span className="section-label mb-3 block">What We Offer</span>
          <div className="divider-gold mb-4" />
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground mb-3">
            World-Class <span className="luxury-text-gradient">Facilities</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto" style={{ lineHeight: 1.6 }}>
            Every detail has been carefully considered to ensure your celebration
            is flawless, comfortable, and memorable for all your guests.
          </p>
        </Reveal>

        {/* Mobile: Compact 2-column grid */}
        <div className="md:hidden grid grid-cols-2 gap-3 px-2 mb-8">
          {facilities.map((facility, index) => (
            <Reveal
              key={index}
              direction="up"
              delay={Math.min(index * 40, 320)}
              className="bg-card p-4 rounded-2xl border border-accent/10"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="icon-gold w-10 h-10 mb-3">
                  <facility.icon className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-foreground text-sm mb-1 line-clamp-1">
                  {facility.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                  {facility.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Desktop: 4-column grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12">
          {facilities.map((facility, index) => (
            <Reveal key={index} direction="up" delay={Math.min(index * 50, 400)} className="h-full">
              <div className="card-luxury p-6 group cursor-default text-center h-full">
                <div className="icon-gold w-12 h-12 mx-auto mb-4 group-hover:scale-110 elegant-transition">
                  <facility.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-foreground mb-2 text-base">
                  {facility.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Banner */}
        <Reveal direction="scale" className="px-2 md:px-0">
          <div
            className="relative overflow-hidden rounded-2xl md:rounded-3xl p-8 md:p-12 text-center"
            style={{ background: 'var(--gradient-elegance)' }}
          >
            {/* Decorative shimmer line */}
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'var(--gradient-gold-shimmer)', backgroundSize: '200% auto', animation: 'shimmer-bar 3s linear infinite' }} />
            <div className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: 'var(--gradient-gold-shimmer)', backgroundSize: '200% auto', animation: 'shimmer-bar 3s linear infinite' }} />

            <h3 className="text-xl md:text-3xl font-playfair font-bold text-white mb-3">
              And Many More World-Class Facilities
            </h3>
            <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
              We continuously upgrade and add new facilities to ensure your event
              exceeds all expectations. Experience luxury like never before at
              Majestic Ceremonials.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FacilitiesSection;