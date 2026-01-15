import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Cherished <span className="luxury-text-gradient">Memories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from the families who have celebrated life's most precious moments with us. 
            Their joy is our greatest achievement.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-royal p-8 md:p-12 rounded-lg royal-shadow animate-fade-up">
            {/* Quote Icon */}
            <div className="flex justify-center mb-6">
              <Quote className="w-12 h-12 text-accent" />
            </div>
            
            {/* Testimonial Content */}
            <div className="text-center text-white">
              <p className="text-lg md:text-xl leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              
              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-current" />
                ))}
              </div>
              
              {/* Author Info */}
              <div className="border-t border-white/20 pt-6">
                <h4 className="font-playfair text-xl font-semibold mb-1">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-accent font-medium mb-1">
                  {testimonials[currentTestimonial].event}
                </p>
                <p className="text-white/70 text-sm">
                  {testimonials[currentTestimonial].location}
                </p>
              </div>
            </div>
          </div>
          
          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-card rounded-full p-3 royal-shadow hover:shadow-gold elegant-transition hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-card rounded-full p-3 royal-shadow hover:shadow-gold elegant-transition hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
          
          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full elegant-transition ${
                  index === currentTestimonial 
                    ? 'bg-accent' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;