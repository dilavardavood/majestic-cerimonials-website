import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Reveal from '@/components/Reveal';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const testimonials = [
    {
      name: 'Arun K.',
      event: 'Google Review',
      rating: 5,
      text: 'The auditorium is very spacious and the seating arrangements are excellent. Plenty of parking and a grand feel — exactly what we were looking for in a wedding venue.',
      location: 'Verified Guest'
    },
    {
      name: 'Meera S.',
      event: 'Google Review',
      rating: 5,
      text: 'Loved the ambiance! The halls are stylish and well-designed. The staff were helpful, and everything was clean and well maintained.',
      location: 'Verified Guest'
    },
    {
      name: 'Rajesh P.',
      event: 'Google Review',
      rating: 5,
      text: 'The VIP lounge and dining facilities exceeded our expectations. Guests appreciated the comfort, and the decorative details made everything feel luxurious.',
      location: 'Verified Guest'
    },
    {
      name: 'Fatima L.',
      event: 'Google Review',
      rating: 5,
      text: 'Very happy with the services — the entrance, washrooms, and photo spot areas are beautifully done. Especially liked how accessible everything was for elders and wheelchair users.',
      location: 'Verified Guest'
    },
    {
      name: 'George M.',
      event: 'Google Review',
      rating: 5,
      text: 'Booking was easy, and the staff were prompt. The special welcome drink area and dessert corner added a lovely touch. Definitely recommend for any grand event.',
      location: 'Verified Guest'
    },
    {
      name: 'Anjali T.',
      event: 'Google Review',
      rating: 5,
      text: 'From start to finish, a truly majestic experience. The lift and parking facility make it very convenient, and the stage area is big enough for all kinds of functions.',
      location: 'Verified Guest'
    }
  ];

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentTestimonial(index);
      setIsAnimating(false);
    }, 200);
  };

  const nextTestimonial = () => goTo((currentTestimonial + 1) % testimonials.length);
  const prevTestimonial = () => goTo(currentTestimonial === 0 ? testimonials.length - 1 : currentTestimonial - 1);

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5500);
    return () => clearInterval(interval);
  }, [currentTestimonial]);

  const t = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden" style={{ background: 'hsl(30 30% 97%)' }}>
      {/* Background accent */}
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, hsl(0 84% 93%) 0%, transparent 60%)' }} />

      <div className="container-luxury relative">
        {/* Section Header */}
        <Reveal direction="up" className="text-center mb-10">
          <span className="section-label mb-3 block">What Our Guests Say</span>
          <div className="divider-gold mb-4" />
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-3">
            Cherished <span className="luxury-text-gradient">Memories</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto" style={{ lineHeight: 1.6 }}>
            Hear from the families who have celebrated life's most precious moments with us.
            Their joy is our greatest achievement.
          </p>
        </Reveal>

        {/* Testimonial Card */}
        <Reveal direction="scale" className="relative max-w-3xl mx-auto">
          {/* Card */}
          <div
            className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{
              background: 'var(--gradient-elegance)',
              boxShadow: 'var(--shadow-royal)',
              opacity: isAnimating ? 0.6 : 1,
              transition: 'opacity 0.2s ease'
            }}
          >
            {/* Shimmer top border */}
            <div className="absolute top-0 left-12 right-12 h-px"
              style={{ background: 'var(--gradient-gold-shimmer)', backgroundSize: '200% auto', animation: 'shimmer-bar 3s linear infinite', opacity: 0.6 }} />

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6 mt-2">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>

            {/* Text */}
            <p className="text-lg md:text-xl leading-relaxed mb-8 text-white/90 italic max-w-2xl mx-auto">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="border-t border-white/15 pt-6">
              <h4 className="font-playfair text-xl font-semibold text-white mb-1">
                {t.name}
              </h4>
              <p className="text-amber-400 text-sm font-medium mb-1">{t.event}</p>
              <p className="text-white/50 text-xs">{t.location}</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-card rounded-full flex items-center justify-center elegant-transition hover:scale-110 hover:shadow-gold"
            style={{ boxShadow: 'var(--shadow-elegant)' }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-primary" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-card rounded-full flex items-center justify-center elegant-transition hover:scale-110 hover:shadow-gold"
            style={{ boxShadow: 'var(--shadow-elegant)' }}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-primary" />
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`rounded-full elegant-transition ${
                  index === currentTestimonial
                    ? 'w-8 h-2.5 bg-accent'
                    : 'w-2.5 h-2.5 bg-muted-foreground/25 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default TestimonialsSection;