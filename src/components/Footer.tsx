import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';
import Reveal from '@/components/Reveal';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative text-white overflow-hidden" style={{ background: 'var(--gradient-elegance)' }}>
      {/* Top shimmer line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'var(--gradient-gold-shimmer)', backgroundSize: '200% auto', animation: 'shimmer-bar 4s linear infinite', opacity: 0.7 }} />

      {/* Decorative orb */}
      <div className="absolute bottom-0 right-0 w-96 h-96 opacity-10"
        style={{ background: 'radial-gradient(circle, hsl(43 90% 60%) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      {/* Main Footer */}
      <div className="container-luxury section-padding relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <Reveal direction="up" className="lg:col-span-2">
            <h3 className="text-3xl font-playfair font-bold luxury-text-gradient mb-4 tracking-tight">
              Majestic Ceremonials
            </h3>
            <div className="w-12 h-px mb-5" style={{ background: 'var(--gradient-gold)' }} />
            <p className="text-white/70 leading-relaxed mb-7 max-w-md text-sm">
              Kerala's premier convention center where elegance meets celebration.
              Creating unforgettable memories for your most precious moments with
              world-class facilities and unparalleled service.
            </p>

            {/* ISO Badge */}
            <div className="inline-flex flex-col p-4 rounded-xl border border-accent/25 relative overflow-hidden"
              style={{ background: 'hsl(222 47% 8% / 0.5)', backdropFilter: 'blur(8px)' }}>
              <p className="text-sm font-semibold mb-1" style={{ background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                ISO Recognized Excellence
              </p>
              <p className="text-white/60 text-xs leading-relaxed">
                Certified for quality standards and exceptional service delivery.
              </p>
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal direction="up" delay={120}>
            <h4 className="font-playfair text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <div className="w-8 h-px mb-5" style={{ background: 'var(--gradient-gold)', opacity: 0.6 }} />
            <ul className="space-y-3">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'About Us', id: 'about' },
                { name: 'Venue', id: 'venue' },
                { name: 'Facilities', id: 'facilities' },
                { name: 'Gallery', id: 'gallery' },
                { name: 'Contact', id: 'contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-white/60 hover:text-accent elegant-transition text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px elegant-transition" style={{ background: 'var(--gradient-gold)' }} />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact Info */}
          <Reveal direction="up" delay={240}>
            <h4 className="font-playfair text-lg font-semibold mb-6 text-white">Contact Info</h4>
            <div className="w-8 h-px mb-5" style={{ background: 'var(--gradient-gold)', opacity: 0.6 }} />
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div className="text-white/60 text-sm leading-relaxed">
                  <p>Koprakalam Juma Masjid Road</p>
                  <p>Triprayar, Kerala – 680566</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href="tel:+919276400400"
                  className="text-white/60 hover:text-accent elegant-transition text-sm"
                >
                  +91 92764 00400
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href="mailto:info@majesticceremonials.com"
                  className="text-white/60 hover:text-accent elegant-transition text-sm"
                >
                  info@majesticceremonials.com
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 py-6 relative">
        <div className="container-luxury px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-xs text-center md:text-left">
              © {currentYear} Majestic Ceremonials. All rights reserved. Designed with{' '}
              <Heart className="w-3 h-3 text-accent inline mx-0.5" /> for celebrations.
            </p>

            <div className="flex gap-6 text-xs">
              <button className="text-white/40 hover:text-accent elegant-transition">
                Privacy Policy
              </button>
              <button className="text-white/40 hover:text-accent elegant-transition">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;