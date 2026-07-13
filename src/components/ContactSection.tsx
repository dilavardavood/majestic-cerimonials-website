import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import Reveal from '@/components/Reveal';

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
      details: ['+91 92764 00400']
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
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: 'hsl(30 33% 98%)' }}>
      <div className="absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(ellipse at 100% 100%, hsl(0 84% 93%) 0%, transparent 50%)' }} />

      <div className="container-luxury relative">
        {/* Section Header */}
        <Reveal direction="up" className="text-center mb-10">
          <span className="section-label mb-3 block">Reach Out</span>
          <div className="divider-gold mb-4" />
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-3">
            Get In <span className="luxury-text-gradient">Touch</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto" style={{ lineHeight: 1.6 }}>
            Ready to plan your dream celebration? We're here to help make your
            special day absolutely perfect. Contact us today to begin your journey.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-14">
          {/* Contact Info */}
          <Reveal direction="left">
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="icon-gold w-12 h-12 flex-shrink-0 group-hover:scale-110 elegant-transition">
                    <info.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1 text-sm">{info.title}</h4>
                    {info.details.map((detail, di) => (
                      <p key={di} className="text-muted-foreground text-sm leading-relaxed">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="mt-10">
              <h4 className="text-lg font-playfair font-semibold text-primary mb-5">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white elegant-transition hover:scale-110"
                    style={{ background: 'var(--gradient-royal)', boxShadow: 'var(--shadow-elegant)' }}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal direction="right" delay={120}>
            <h3 className="text-2xl font-playfair font-bold text-foreground mb-8">
              Find Us
            </h3>

            <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-royal)' }}>
              <div className="w-full h-80 bg-muted overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31506.738819457!2d76.1362!3d10.5276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ee15ed42d1fb%3A0x82e45aa016ca7db!2sTriprayar%2C%20Kerala!5e0!3m2!1sen!2sin!4v1647000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Majestic Ceremonials Location"
                />
              </div>

              {/* Map overlay badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm p-4 rounded-xl border border-accent/20"
                style={{ boxShadow: 'var(--shadow-elegant)' }}>
                <h5 className="font-playfair font-semibold text-primary mb-1 text-sm">Majestic Ceremonials</h5>
                <p className="text-xs text-muted-foreground">
                  Koprakalam Juma Masjid Road, Triprayar, Kerala – 680566
                </p>
              </div>
            </div>

            {/* Directions */}
            <div className="mt-5 bg-card p-6 rounded-2xl border border-accent/10"
              style={{ boxShadow: 'var(--shadow-card)' }}>
              <h5 className="font-playfair font-semibold text-primary mb-4 text-base">Getting Here</h5>
              <ul className="space-y-3">
                {[
                  '15 minutes from Thrissur Railway Station',
                  '5 minutes from Triprayar town center',
                  'Ample parking for 500+ vehicles',
                  'Bus and auto-rickshaw connectivity'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="feature-dot" />
                    <span className="text-muted-foreground text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;