import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';


const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(id);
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
      className={`fixed top-0 w-full z-50 elegant-transition backdrop-blur-xl backdrop-saturate-150 ${
        isScrolled
          ? 'bg-black/60 shadow-float border-b border-white/5'
          : 'bg-black/25'
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center justify-between py-4 px-6 lg:px-8">
          {/* Logo */}
          <div
            onClick={() => scrollToSection('hero')}
            className="cursor-pointer group"
          >
            <h2 className="text-xl lg:text-2xl font-playfair font-bold luxury-text-gradient tracking-tight">
              Majestic Ceremonials
            </h2>
            <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-amber-400 to-yellow-300 elegant-transition mt-0.5" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium elegant-transition rounded-lg
                  ${activeSection === item.id
                    ? 'text-accent'
                    : 'text-white/85 hover:text-white'
                  }
                  group
                `}
              >
                {item.label}
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full elegant-transition
                  bg-gradient-to-r from-amber-400 to-yellow-300
                  ${activeSection === item.id ? 'w-4' : 'w-0 group-hover:w-4'}`}
                />
              </button>
            ))}
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+919276400400"
              className="flex items-center gap-1.5 text-white/75 hover:text-accent elegant-transition text-sm font-medium"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 92764 00400</span>
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 h-9 rounded-full font-semibold text-sm text-white elegant-transition hover:scale-[1.03]"
              style={{ background: 'var(--gradient-gold)', boxShadow: 'var(--shadow-gold)' }}
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 elegant-transition"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10">
            <div
              className="px-6 py-5 space-y-1"
              style={{ background: 'hsl(0 0% 5% / 0.95)', backdropFilter: 'blur(16px)' }}
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-white/85 hover:text-accent elegant-transition font-medium py-2.5 px-3 rounded-lg hover:bg-white/5 text-sm"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/10 mt-4">
                <a
                  href="tel:+919276400400"
                  className="flex items-center gap-2 text-white/70 text-sm mb-3 px-3"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  +91 92764 00400
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full h-9 rounded-full font-semibold text-sm text-white elegant-transition hover:scale-[1.03]"
                  style={{ background: 'var(--gradient-gold)', boxShadow: 'var(--shadow-gold)' }}
                >
                  Book Your Celebration
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;