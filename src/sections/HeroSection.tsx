import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Star, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  // Loading sequence
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useGSAP(() => {
    if (!isLoaded || !contentRef.current || reducedMotion) return;

    const tl = gsap.timeline();

    // Overlay fade out
    if (overlayRef.current) {
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      }, 0.5);
    }

    // Restaurant name - line by line
    const nameLines = contentRef.current.querySelectorAll('.hero-name-line');
    tl.from(nameLines, {
      y: '100%',
      opacity: 0,
      rotateX: -45,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power3.out',
    }, 0.8);

    // Telugu name
    const teluguEl = contentRef.current.querySelector('.hero-telugu');
    if (teluguEl) {
      tl.from(teluguEl, {
        opacity: 0,
        y: 15,
        duration: 0.8,
        ease: 'power2.out',
      }, 2.0);
    }

    // Subtitle
    const subtitleEl = contentRef.current.querySelector('.hero-subtitle');
    if (subtitleEl) {
      tl.from(subtitleEl, {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: 'power2.out',
      }, 2.4);
    }

    // CTA button
    const ctaEl = contentRef.current.querySelector('.hero-cta');
    if (ctaEl) {
      tl.from(ctaEl, {
        opacity: 0,
        y: 15,
        duration: 0.6,
        ease: 'power2.out',
      }, 2.7);
    }

    // Rating badge
    const badgeEl = contentRef.current.querySelector('.hero-badge');
    if (badgeEl) {
      tl.from(badgeEl, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
      }, 3.0);
    }

    // Scroll indicator
    const scrollInd = contentRef.current.querySelector('.scroll-indicator');
    if (scrollInd) {
      tl.from(scrollInd, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
      }, 3.4);
    }

  }, { scope: contentRef, dependencies: [isLoaded] });

  // Scroll fade out
  useGSAP(() => {
    if (!contentRef.current || reducedMotion) return;

    gsap.to(contentRef.current, {
      opacity: 0,
      y: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, { scope: heroRef });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/chicken-biryani.jpg)',
          transform: 'scale(1.1)',
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(44,24,16,0.92) 0%, rgba(155,93,72,0.75) 50%, rgba(44,24,16,0.85) 100%)',
        }}
      />

      {/* Loading overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-charcoal"
        style={{ opacity: 0.98, zIndex: 10, pointerEvents: 'none' }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-[2] h-full flex flex-col justify-center px-[8vw] max-w-[55%]"
      >
        {/* Restaurant Name */}
        <div className="perspective-600">
          <h1 className="font-display font-bold text-white leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6.5rem)', textShadow: '0 4px 30px rgba(44,24,16,0.5)' }}>
            <span className="hero-name-line block overflow-hidden">
              <span className="block">SRI VIJAYA</span>
            </span>
            <span className="hero-name-line block overflow-hidden">
              <span className="block">DURGA</span>
            </span>
            <span className="hero-name-line block overflow-hidden">
              <span className="block">FAMILY RESTAURANT</span>
            </span>
          </h1>
        </div>

        {/* Telugu Name */}
        <p
          className="hero-telugu font-telugu text-turquoise mt-4"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)' }}
        >
          శ్రీ విజయదుర్గ ఫ్యామిలీ రెస్టారెంట్
        </p>

        {/* Subtitle */}
        <p className="hero-subtitle text-white/70 text-sm font-medium uppercase tracking-[0.12em] mt-6">
          Authentic Andhra Biryani &amp; Family Dining
        </p>

        {/* CTA */}
        <a
          href="#menu"
          className="hero-cta inline-flex items-center gap-2 mt-8 bg-turmeric text-charcoal text-sm font-medium uppercase tracking-[0.08em] px-8 py-3 rounded-md hover:brightness-110 hover:scale-[1.03] transition-all duration-250 w-fit shadow-button"
        >
          Explore Our Menu
          <ChevronRight size={16} />
        </a>

        {/* Rating Badge */}
        <div className="hero-badge absolute right-[-8vw] bottom-[12vh] md:right-[-12vw] lg:right-[-15vw]"
          style={{ transform: 'translateX(100%)' }}>
          <div
            className="flex items-center gap-3 bg-charcoal/60 backdrop-blur-xl rounded-pill px-6 py-4"
            style={{ border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <Star size={18} className="text-turmeric fill-turmeric" />
            <div>
              <span className="font-display text-white text-2xl font-semibold">4.2</span>
              <p className="text-white/60 text-[13px] font-medium">908+ Reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2]">
        <div className="relative w-[1px] h-10 bg-white/40 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-white/80 animate-scroll-dot" />
        </div>
        <span className="text-white/50 text-[13px] font-medium uppercase tracking-[0.05em]">Scroll</span>
      </div>
    </section>
  );
}
