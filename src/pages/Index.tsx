import React, { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import VenueSection from '@/components/VenueSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import GallerySection from '@/components/GallerySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BookingSection from '@/components/BookingSection';
import ContactSection from '@/components/ContactSection';
import ReadyToBookSection from '@/components/ReadyToBookSection';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Add smooth scrolling behavior to the page.
    // Per-widget scroll reveals are handled by the <Reveal> component in each section.
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Gallery */}
      <GallerySection />

      {/* About Section */}
      <AboutSection />

      {/* Venue Highlights */}
      <VenueSection />

      {/* Facilities & Services */}
      <FacilitiesSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Booking CTA */}
      <BookingSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Ready to Book CTA (full-width white band above footer) */}
      <ReadyToBookSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
