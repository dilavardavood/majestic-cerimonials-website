import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Users, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Reveal from '@/components/Reveal';

const BookingSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    guestCount: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Booking Request Submitted!",
      description: "We'll contact you within 24 hours to discuss your celebration.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventDate: '',
      eventType: '',
      guestCount: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const highlights = [
    {
      icon: Heart,
      title: 'Personalized Planning',
      description: 'Tailored to your vision and preferences'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Professional event coordinators at your service'
    },
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description: 'Available for dates throughout the year'
    }
  ];

  const labelClass = "block text-sm font-semibold text-foreground/70 mb-2";
  const inputClass = "w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/60 elegant-transition text-sm placeholder:text-muted-foreground/50";

  return (
    <section id="booking" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-25"
        style={{ background: 'radial-gradient(ellipse at 0% 100%, hsl(0 84% 92%) 0%, transparent 50%)' }} />

      <div className="container-luxury relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <Reveal direction="left">
            <span className="section-label mb-3 block">Reserve Your Date</span>
            <div className="w-12 h-px mb-4" style={{ background: 'var(--gradient-gold)' }} />
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4 leading-tight">
              Book Your<br />
              <span className="luxury-text-gradient">Celebration</span>
            </h2>

            <p className="text-base text-muted-foreground mb-7" style={{ lineHeight: 1.65 }}>
              Let us transform your special day into an extraordinary celebration.
              Our team of experts will work with you to create an unforgettable experience
              that reflects your unique story and style.
            </p>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="icon-gold w-11 h-11 flex-shrink-0 group-hover:scale-110 elegant-transition">
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" delay={120}>
            <div
              className="bg-card rounded-3xl p-7 md:p-9 border border-accent/10 relative overflow-hidden"
              style={{ boxShadow: 'var(--shadow-royal)' }}
            >
              {/* Top shimmer */}
              <div className="absolute top-0 left-8 right-8 h-px"
                style={{ background: 'var(--gradient-gold)', opacity: 0.6 }} />

              <h3 className="text-2xl font-playfair font-bold text-foreground mb-7 text-center">
                Request a Quote
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 9876543210"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Event Date</label>
                    <input
                      name="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Guest Count</label>
                    <input
                      name="guestCount"
                      type="number"
                      value={formData.guestCount}
                      onChange={handleChange}
                      placeholder="e.g. 500"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Event Type</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select Event Type</option>
                    <option value="wedding">Wedding</option>
                    <option value="reception">Reception</option>
                    <option value="engagement">Engagement</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Additional Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your event vision, special requirements, or any questions..."
                    rows={4}
                    className={inputClass}
                    style={{ resize: 'none' }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-sm elegant-transition relative overflow-hidden group"
                  style={{
                    background: 'var(--gradient-elegance)',
                    color: 'white',
                    boxShadow: 'var(--shadow-royal)'
                  }}
                >
                  <span className="relative z-10">Submit Booking Request</span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 elegant-transition"
                    style={{ background: 'linear-gradient(135deg, hsl(0 84% 42%) 0%, hsl(350 65% 30%) 100%)' }} />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;