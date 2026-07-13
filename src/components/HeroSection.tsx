import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import seatsImage from '../assets/ChatGPT Image Jul 13, 2026, 05_20_11 PM.png';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  swaySpeed: number;
  swayAmount: number;
  depth: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);

    // Generate random falling red confetti/ribbons particles for celebratory wedding/reception vibe
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 10 + 5,
      speed: Math.random() * 1.5 + 0.5,
      swaySpeed: Math.random() * 2 + 1,
      swayAmount: Math.random() * 25 + 5,
      depth: Math.random() * 0.5 + 0.25,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 40 - 20,
      opacity: Math.random() * 0.25 + 0.35,
    }));
    setParticles(generatedParticles);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    setMousePos({ x, y });
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Zoom-in scroll values for full background cover with a 25% base zoom
  const stageZoomScale = 1.25 + scrollY * 0.0018;
  const stageOpacity = Math.max(1 - scrollY * 0.0022, 0.1);

  // Position spotlight Y-coordinate as shown in the reference image (complete circular spot covering middle/top seats)
  const spotY = isMobile ? 38 : 34;
  // Circular spotlight radius size (increased for wider focus)
  const baseRadius = isMobile ? 150 : 240;

  // On scroll, INCREASE the spotlight radius to expand the circle downwards
  const maskRadius = baseRadius + scrollY * 0.45;

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative h-screen flex flex-col items-center justify-between overflow-hidden bg-black pt-20 pb-4 px-6"
    >
      <style>{`
        @keyframes pulse-spotlight {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.75; }
          50% { transform: translate(-50%, -50%) scale(1.04); opacity: 0.88; }
        }
        @keyframes sway-drift {
          0% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          50% { transform: translateY(15px) translateX(10px) rotate(90deg); }
          100% { transform: translateY(30px) translateX(-6px) rotate(180deg); }
        }
        @keyframes rotate-sparkle {
          0% { transform: rotate(0deg) scale(0.9); opacity: 0.3; }
          50% { transform: rotate(90deg) scale(1.1); opacity: 0.7; }
          100% { transform: rotate(180deg) scale(0.9); opacity: 0.3; }
        }
      `}</style>

      {/* ── FULL SCREEN BACKDROP GRAPHIC (z-0) ── */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-0 transition-all duration-75 ease-out"
        style={{
          transform: `scale(${stageZoomScale}) translateY(${scrollY * 0.12}px) rotateY(${mousePos.x * 2.2}deg) rotateX(${mousePos.y * -1.5}deg)`,
          transformStyle: 'preserve-3d',
          perspective: '1000px',
          opacity: stageOpacity,
        }}
      >
        {/* Full Image background - objectPosition aligns seats with the spotlight center */}
        <img 
          src={seatsImage} 
          alt="Grand branded seating hall at Majestic Ceremonials convention center in Triprayar, Kerala"
          className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.04]"
          style={{ objectPosition: isMobile ? 'center 48%' : 'center 46%' }}
        />
      </div>

      {/* Ambient top light glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-25 pointer-events-none transition-transform duration-75 ease-out z-10"
        style={{ 
          background: 'radial-gradient(ellipse at center, hsl(0, 95%, 40%) 0%, transparent 70%)', 
          filter: 'blur(60px)',
          transform: `translateX(-50%) translateY(${scrollY * 0.1}px)`,
        }} 
      />

      {/* ── PARALLAX PARTICLE LAYER (z-10) ── */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute pointer-events-none transition-transform duration-75 ease-out z-10"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: `translateY(${scrollY * p.depth * 0.7}px)`,
          }}
        >
          <div
            style={{
              width: `${p.size}px`,
              height: `${p.size * 0.6}px`,
              background: 'linear-gradient(135deg, hsl(0, 95%, 55%), hsl(355, 90%, 20%))',
              boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
              borderRadius: '2px',
              opacity: p.opacity,
              animation: `sway-drift ${6 + p.speed * 4}s ease-in-out infinite alternate`,
            }}
          />
        </div>
      ))}

      {/* Flexible Spacer to match spacing shown in the reference image */}
      <div className="h-[34vh] md:h-[40vh] w-full flex-shrink-0" />

      {/* ── Convention Center Title & CTA Elements (z-20 - fully above the spotlight overlay) ── */}
      <div className="w-full flex flex-col items-center z-20 mt-auto relative">
        
        <div 
          className="relative text-center text-white container-luxury px-6 max-w-2xl mx-auto flex flex-col items-center justify-center pt-1 transition-transform duration-75 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.08}px)`,
            opacity: Math.max(1 - scrollY * 0.0024, 0),
          }}
        >
          {/* Label */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-px w-6 bg-gradient-to-r from-transparent to-red-500/60" />
            <span className="text-[8px] md:text-[9px] uppercase font-bold tracking-[0.2em] text-red-500">Kerala's Premier Convention Center</span>
            <div className="h-px w-6 bg-gradient-to-l from-transparent to-red-500/60" />
          </div>

          {/* Main Title */}
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-1.5 text-white leading-none">
            <span className="text-white block md:inline">MAJESTIC </span>
            <span className="luxury-text-gradient font-normal block md:inline font-playfair">Ceremonials</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[10px] md:text-xs font-light text-white/70 max-w-lg mx-auto tracking-wider uppercase mb-5">
            Where Elegance Meets Celebration
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-3 justify-center items-center">
            <button
              onClick={scrollToContact}
              className="h-9 rounded-full px-5 text-[10px] md:text-[11px] font-semibold text-white elegant-transition hover:scale-[1.03]"
              style={{ background: 'var(--gradient-gold)', boxShadow: 'var(--shadow-gold)' }}
            >
              Book Your Celebration
            </button>
            <button
              onClick={scrollToAbout}
              className="h-9 rounded-full px-5 text-[10px] md:text-[11px] font-semibold text-white elegant-transition border border-white/20 hover:bg-white/5 backdrop-blur-sm"
            >
              Discover Legacy
            </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div 
          className="mt-6 flex gap-10 text-center border-t border-white/10 pt-3 px-8 transition-transform duration-75 ease-out w-full max-w-md justify-center"
          style={{
            transform: `translateY(${scrollY * 0.05}px)`,
            opacity: Math.max(1 - scrollY * 0.0026, 0),
          }}
        >
          {[
            { value: '1000+', label: 'Seats' },
            { value: '500+', label: 'Parking' },
            { value: '100%', label: 'ISO Certified' },
          ].map((stat) => (
            <div key={stat.label} className="flex-1">
              <div className="text-sm md:text-base font-bold text-white tracking-tight">{stat.value}</div>
              <div className="text-[8px] text-white/40 uppercase tracking-widest mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ── Diamond sparkle graphic at bottom-right (matching the reference image) ── */}
        <div 
          className="absolute bottom-6 right-8 md:right-16 hidden sm:block pointer-events-none"
          style={{
            animation: 'rotate-sparkle 6s linear infinite',
            transform: `translateY(${scrollY * 0.06}px)`,
            opacity: Math.max(1 - scrollY * 0.0025, 0),
          }}
        >
          <svg className="w-8 h-8 text-white/35" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
          </svg>
        </div>

      </div>

      {/* Scroll Down Button (z-20) */}
      <div className="relative z-20 mt-4 animate-bounce">
        <button
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-1 text-white/45 hover:text-red-500 elegant-transition group text-[8px] tracking-widest uppercase"
          aria-label="Scroll down"
        >
          <span>Explore</span>
          <ChevronDown size={11} className="group-hover:translate-y-0.5 elegant-transition" />
        </button>
      </div>

      {/* ── STICKY SPOTLIGHT MASK OVERLAY COVERING FULL SCREEN ABOVE IMAGE BUT BELOW CONTENT (z-10) ── */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 transition-all duration-75 ease-out"
        style={{
          transform: `scale(${stageZoomScale}) translateY(${scrollY * 0.12}px) rotateY(${mousePos.x * 2.2}deg) rotateX(${mousePos.y * -1.5}deg)`,
          transformStyle: 'preserve-3d',
          perspective: '1000px',
          background: `
            /* 1. Inner Orange Core Spotlight Highlight */
            radial-gradient(circle ${maskRadius * 0.4}px at 50% ${spotY}%, rgba(249, 115, 22, 0.28) 0%, transparent 100%),
            
            /* 2. Outer Crimson Spotlight Glow */
            radial-gradient(circle ${maskRadius * 0.8}px at 50% ${spotY}%, rgba(239, 68, 68, 0.32) 0%, transparent 100%),
            
            /* 3. Dark Radial Spotlight Mask: Perfect circle shape, 82% opacity for silhouette visibility */
            radial-gradient(circle ${maskRadius}px at 50% ${spotY}%, transparent 82%, rgba(0, 0, 0, 0.82) 94%, rgba(0, 0, 0, 0.85) 100%)
          `
        }}
      />
    </section>
  );
};

export default HeroSection;