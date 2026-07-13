import React from 'react';
import { Award, Crown, Star, Users } from 'lucide-react';
import Reveal from '@/components/Reveal';

const AboutSection = () => {
  const features = [
    {
      icon: Crown,
      title: 'Royal Heritage',
      description: 'A legacy of excellence in hospitality and event management'
    },
    {
      icon: Award,
      title: 'ISO Recognized',
      description: 'Certified for quality standards and exceptional service'
    },
    {
      icon: Star,
      title: 'Premium Excellence',
      description: 'Unmatched luxury and attention to every detail'
    },
    {
      icon: Users,
      title: 'Trusted by Thousands',
      description: 'Creating unforgettable memories for families across Kerala'
    }
  ];

  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-60"
        style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, hsl(0 84% 92%) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(350 60% 93%) 0%, transparent 50%)' }} />

      <div className="container-luxury relative">
        {/* Section intro */}
        <Reveal direction="up" className="flex flex-col items-center mb-10 text-center">
          <span className="section-label mb-3">Who We Are</span>
          <div className="divider-gold mb-3" />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <Reveal direction="left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-foreground mb-4 leading-tight">
              A Legacy of<br />
              <span className="luxury-text-gradient">Grandeur</span>
            </h2>

            <p className="text-base text-muted-foreground mb-4" style={{ lineHeight: 1.65 }}>
              Majestic Ceremonials stands as Kerala's premier convention center,
              where timeless elegance meets modern sophistication. Our heritage
              of excellence spans decades, creating magical moments for countless
              families and their most treasured celebrations.
            </p>

            <p className="text-base text-muted-foreground mb-6" style={{ lineHeight: 1.65 }}>
              From intimate gatherings to grand celebrations, we transform your
              vision into reality with meticulous attention to detail, world-class
              facilities, and unparalleled service that defines luxury hospitality.
            </p>

            {/* ISO Badge */}
            <div className="relative bg-card rounded-2xl p-6 border border-accent/15 overflow-hidden"
              style={{ boxShadow: 'var(--shadow-card)' }}>
              <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ background: 'var(--gradient-gold)' }} />
              <div className="pl-4">
                <p className="font-playfair text-lg font-semibold text-primary mb-2">ISO Recognized Excellence</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our commitment to quality and service excellence has earned us
                  ISO recognition, setting the gold standard for event venues in Kerala.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feature, index) => (
              <Reveal key={index} direction="right" delay={index * 90} className="h-full">
                <div className="card-luxury p-6 group cursor-default h-full">
                  <div className="icon-gold w-12 h-12 mb-5 group-hover:scale-110 elegant-transition">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-playfair font-bold text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;