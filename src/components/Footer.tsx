import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';
import { PHONE_NUMBERS } from '@/lib/contact';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-royal text-white">
      {/* Main Footer */}
      <div className="container-luxury section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-playfair font-bold luxury-text-gradient mb-4">
              Majestic Ceremonials
            </h3>
            <p className="text-white/80 leading-relaxed mb-6 max-w-md">
              Kerala's premier convention center where elegance meets celebration. 
              Creating unforgettable memories for your most precious moments with 
              world-class facilities and unparalleled service.
            </p>
            
            {/* ISO Recognition */}
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-accent/20 max-w-sm">
              <p className="text-accent font-semibold mb-1">ISO Recognized Excellence</p>
              <p className="text-white/80 text-sm">
                Certified for quality standards and exceptional service delivery.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-6">Quick Links</h4>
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
                    onClick={() => {
                      const element = document.getElementById(link.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-white/80 hover:text-accent elegant-transition"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div className="text-white/80 text-sm">
                  <p>Koprakalam Juma Masjid Road</p>
                  <p>Triprayar, Kerala – 680566</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex flex-col space-y-1">
                  {PHONE_NUMBERS.map((phone) => (
                    <a
                      key={phone.tel}
                      href={phone.tel}
                      className="text-white/80 hover:text-accent elegant-transition text-sm"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a 
                  href="mailto:info@majesticceremonials.com" 
                  className="text-white/80 hover:text-accent elegant-transition text-sm"
                >
                  info@majesticceremonials.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20 py-6">
        <div className="container-luxury px-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm text-center md:text-left">
              © {currentYear} Majestic Ceremonials. All rights reserved. | 
              Designed with <Heart className="w-4 h-4 text-accent inline mx-1" /> for celebrations.
            </p>
            
            <div className="flex space-x-6 text-sm">
              <button className="text-white/60 hover:text-accent elegant-transition">
                Privacy Policy
              </button>
              <button className="text-white/60 hover:text-accent elegant-transition">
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