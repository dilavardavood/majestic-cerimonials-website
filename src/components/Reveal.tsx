import React, { useRef, useEffect, useState } from 'react';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

const HIDDEN_TRANSFORM: Record<RevealDirection, string> = {
  up: 'translateY(40px)',
  down: 'translateY(-40px)',
  left: 'translateX(-60px)',
  right: 'translateX(60px)',
  scale: 'scale(0.94)',
  fade: 'none',
};

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Direction the element travels from as it reveals. */
  direction?: RevealDirection;
  /** Stagger delay in milliseconds. */
  delay?: number;
  /** Transition duration in milliseconds. */
  duration?: number;
  /** How much of the element must be visible before it reveals (0–1). */
  threshold?: number;
}

/**
 * Wraps any widget and reveals it (fade + directional slide) the first time it
 * scrolls into view. Reveals once, then stops observing. Honors the user's
 * reduced-motion preference by showing content immediately.
 */
const Reveal = ({
  direction = 'up',
  delay = 0,
  duration = 700,
  threshold = 0.15,
  className,
  style,
  children,
  ...rest
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        // Only pin a transform while hidden so hover/CSS transforms work once revealed.
        transform: visible ? undefined : HIDDEN_TRANSFORM[direction],
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delay}ms`,
        willChange: 'opacity, transform',
      }}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Reveal;
