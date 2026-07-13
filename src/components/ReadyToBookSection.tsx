import React from 'react';
import { Phone } from 'lucide-react';
import Reveal from '@/components/Reveal';

const ReadyToBookSection = () => {
  return (
    <section className="w-full bg-white text-neutral-900">
      <Reveal
        direction="up"
        className="container-luxury px-6 py-14 md:py-20 flex flex-col items-center text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">
          Let's Celebrate
        </span>
        <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-4 leading-tight text-neutral-900">
          Ready to Book?
        </h2>
        <p className="text-neutral-600 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Call us now for immediate assistance with your booking requirements.
          Our team is available around the clock to help plan your celebration.
        </p>
        <a
          href="tel:+919276400400"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm md:text-base text-white elegant-transition hover:scale-105"
          style={{ background: 'var(--gradient-gold)', boxShadow: 'var(--shadow-gold)' }}
        >
          <Phone className="w-4 h-4 md:w-5 md:h-5" />
          Call Now: +91 92764 00400
        </a>
      </Reveal>
    </section>
  );
};

export default ReadyToBookSection;
