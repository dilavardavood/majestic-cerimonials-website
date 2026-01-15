import React from 'react';
import { Award, Crown, Star, Users } from 'lucide-react';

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
    <section id="about" className="section-padding bg-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
              A Legacy of 
              <span className="luxury-text-gradient"> Grandeur</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Majestic Cerimonials stands as Kerala's premier convention center, 
              where timeless elegance meets modern sophistication. Our heritage 
              of excellence spans decades, creating magical moments for countless 
              families and their most treasured celebrations.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              From intimate gatherings to grand celebrations, we transform your 
              vision into reality with meticulous attention to detail, world-class 
              facilities, and unparalleled service that defines luxury hospitality.
            </p>
            
            <div className="bg-card rounded-lg p-6 royal-shadow border border-accent/10">
              <p className="text-primary font-semibold mb-2">ISO Recognized Excellence</p>
              <p className="text-muted-foreground">
                Our commitment to quality and service excellence has earned us 
                ISO recognition, setting the gold standard for event venues in Kerala.
              </p>
            </div>
          </div>
          
          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-slide-up">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-lg elegant-transition hover:shadow-elegant border border-accent/5 hover:border-accent/20 group"
              >
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 elegant-transition">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-playfair font-semibold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;