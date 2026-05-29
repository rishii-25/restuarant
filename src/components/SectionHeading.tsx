import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  label: string;
  heading: string;
  variant?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  label,
  heading,
  variant = 'light',
  className = '',
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const labelColor = variant === 'light' ? 'text-terracotta' : 'text-turmeric';
  const headingColor = variant === 'light' ? 'text-charcoal' : 'text-white';

  useGSAP(() => {
    if (reducedMotion || !ref.current) return;

    const labelEl = ref.current.querySelector('.section-label');
    const headingEl = ref.current.querySelector('.section-heading');

    if (labelEl) {
      gsap.from(labelEl, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }

    if (headingEl) {
      gsap.from(headingEl, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      <p className={`section-label text-[13px] font-medium uppercase tracking-[0.05em] ${labelColor} mb-3`}>
        {label}
      </p>
      <h2 className={`section-heading font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] ${headingColor}`}>
        {heading}
      </h2>
    </div>
  );
}
