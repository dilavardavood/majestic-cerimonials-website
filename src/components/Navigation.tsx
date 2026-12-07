import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { PHONE_NUMBERS } from '@/lib/contact';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Venue', id: 'venue' },
    { label: 'Facilities', id: 'facilities' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 elegant-transition ${
        isScrolled
          ? 'backdrop-luxury shadow-elegant'
          : 'bg-gradient-to-b from-black/30 to-transparent'
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center justify-between py-4 px-6">
          {/* Logo */}
          <div
            onClick={() => scrollToSection('hero')}
            className="cursor-pointer"
          >
            <h2 className="text-2xl font-playfair font-bold luxury-text-gradient">
              Majestic Ceremonials
            </h2>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-accent elegant-transition font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-white/80 text-sm">
              <Phone className="w-4 h-4 mr-1.5 flex-shrink-0" />
              <div className="flex flex-col xl:flex-row xl:items-center leading-tight">
                {PHONE_NUMBERS.map((phone, index) => (
                  <span key={phone.tel} className="whitespace-nowrap">
                    {index > 0 && <span className="hidden xl:inline mx-1.5 text-white/40">|</span>}
                    <a href={phone.tel} className="hover:text-accent elegant-transition">
                      {phone.display}
                    </a>
                  </span>
                ))}
              </div>
            </div>
            <Button
              variant="hero"
              size="sm"
              onClick={() => scrollToSection('contact')}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden backdrop-luxury border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-white hover:text-accent elegant-transition font-medium py-2"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/10">
                <Button
                  variant="hero"
                  size="sm"
                  onClick={() => scrollToSection('contact')}
                  className="w-full"
                >
                  Book Your Celebration
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;