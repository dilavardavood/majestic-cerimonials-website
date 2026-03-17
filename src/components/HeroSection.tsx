import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroImage from '@/assets/hero-front.webp';

const HeroSection = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white container-luxury px-6">
        <div className="animate-fade-up">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold mb-6 text-shadow-gold">
            <span className="luxury-text-gradient">Majestic</span>
            <br />
            Ceremonials
          </h1>
          
          {/* Tagline */}
          <p className="text-xl md:text-2xl lg:text-3xl font-light mb-8 max-w-3xl mx-auto text-white/90">
            Where Elegance Meets Celebration
          </p>
          
          {/* Description */}
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-white/80 leading-relaxed">
            Kerala's most prestigious convention center for weddings, receptions, and grand celebrations. 
            Experience luxury redefined in every moment.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              variant="hero" 
              size="xl"
              onClick={scrollToContact}
              className="min-w-[200px]"
            >
              Book Your Celebration
            </Button>
            <Button 
              variant="luxury" 
              size="xl"
              onClick={scrollToAbout}
              className="min-w-[200px]"
            >
              Discover Our Legacy
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            onClick={scrollToAbout}
            className="text-white/60 hover:text-accent elegant-transition"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;