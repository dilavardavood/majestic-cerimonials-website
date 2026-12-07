import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { PHONE_NUMBERS, PRIMARY_PHONE, SECONDARY_PHONE } from '@/lib/contact';
import { Button } from '@/components/ui/button';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: [
        'Koprakalam Juma Masjid Road',
        'Triprayar, Kerala – 680566',
        'India'
      ]
    },
    {
      icon: Phone,
      title: 'Phone',
      details: PHONE_NUMBERS.map((phone) => phone.display)
    },
    {
      icon: Mail,
      title: 'Email',
      details: [
        'info@majesticceremonials.com',
        'bookings@majesticceremonials.com'
      ]
    },
    {
      icon: Clock,
      title: 'Operating Hours',
      details: [
        'Monday - Sunday: 9:00 AM - 10:00 PM',
        'For bookings: 24/7 availability'
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Get In <span className="luxury-text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to plan your dream celebration? We're here to help make your 
            special day absolutely perfect. Contact us today to begin your journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="animate-fade-up">
            <h3 className="text-2xl font-playfair font-bold text-primary mb-8">
              Contact Information
            </h3>
            
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">{info.title}</h4>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="mt-12">
              <h4 className="text-xl font-playfair font-semibold text-primary mb-6">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 bg-gradient-royal rounded-lg flex items-center justify-center text-white hover:shadow-royal elegant-transition hover:scale-110"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="mt-12 bg-gradient-royal p-6 rounded-lg royal-shadow">
              <h4 className="text-xl font-playfair font-bold text-white mb-2">
                Ready to Book?
              </h4>
              <p className="text-white/90 mb-4">
                Call us now for immediate assistance with your booking requirements.
              </p>
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => window.location.href = PRIMARY_PHONE.tel}
              >
                Call Now: {PRIMARY_PHONE.display}
              </Button>
              <p className="text-white/90 mt-3 text-sm">
                or call{' '}
                <a href={SECONDARY_PHONE.tel} className="font-semibold text-white hover:text-accent elegant-transition">
                  {SECONDARY_PHONE.display}
                </a>
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-playfair font-bold text-primary mb-8">
              Find Us
            </h3>
            
            <div className="relative">
              {/* Google Maps Embed */}
              <div className="w-full h-96 bg-muted rounded-lg overflow-hidden royal-shadow">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31506.738819457!2d76.1362!3d10.5276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ee15ed42d1fb%3A0x82e45aa016ca7db!2sTriprayar%2C%20Kerala!5e0!3m2!1sen!2sin!4v1647000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Majestic Ceremonials Location"
                ></iframe>
              </div>
              
              {/* Map Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm p-4 rounded-lg border border-accent/20">
                <h5 className="font-semibold text-primary mb-1">Majestic Ceremonials</h5>
                <p className="text-sm text-muted-foreground">
                  Koprakalam Juma Masjid Road, Triprayar, Kerala – 680566
                </p>
              </div>
            </div>

            {/* Directions */}
            <div className="mt-6 bg-card p-6 rounded-lg border border-accent/10">
              <h5 className="font-semibold text-primary mb-3">Getting Here</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  <span>15 minutes from Thrissur Railway Station</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  <span>5 minutes from Triprayar town center</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  <span>Ample parking for 500+ vehicles</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                  <span>Bus and auto-rickshaw connectivity</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;