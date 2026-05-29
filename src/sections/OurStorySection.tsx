import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHeading from '@/components/SectionHeading';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const row1Images = [
  '/images/story-prep-1.jpg',
  '/images/story-prep-2.jpg',
  '/images/story-prep-1.jpg',
];

const row2Images = [
  '/images/story-dining-1.jpg',
  '/images/story-dining-2.jpg',
  '/images/story-dining-1.jpg',
];

const row3Images = [
  '/images/story-ambiance-1.jpg',
  '/images/story-ambiance-2.jpg',
  '/images/story-ambiance-1.jpg',
];

function ParallaxRow({ images, speed, top }: { images: string[]; speed: number; top: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    if (reducedMotion || !rowRef.current) return;

    gsap.fromTo(
      rowRef.current,
      { x: speed > 0 ? '-10%' : '10%' },
      {
        x: speed > 0 ? '10%' : '-10%',
        ease: 'none',
        scrollTrigger: {
          trigger: rowRef.current.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }, { scope: rowRef });

  return (
    <div className="relative overflow-hidden" style={{ height: '200px', marginTop: top }}>
      <div
        ref={rowRef}
        className="flex gap-4 absolute"
        style={{ width: 'max-content' }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="h-[200px] w-[360px] rounded-lg overflow-hidden flex-shrink-0"
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OurStorySection() {
  return (
    <section
      id="our-story"
      className="relative bg-cream py-[clamp(5rem,10vh,8rem)] px-[clamp(1.5rem,5vw,4rem)]"
      style={{ zIndex: 3 }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Text Block */}
        <ScrollReveal className="max-w-[640px] mx-auto text-center mb-16">
          <SectionHeading
            label="OUR STORY"
            heading="Where Every Dish Carries the Soul of Andhra"
          />
          <div className="mt-8 space-y-6">
            <p className="text-[clamp(1.05rem,1.3vw,1.2rem)] text-charcoal/75 leading-[1.7] max-w-[560px] mx-auto">
              Born from a deep love for authentic Andhra cuisine, Sri Vijaya Durga Family Restaurant 
              has been serving the community of Nandigama since its founding. Our kitchen is a place 
              where traditional recipes are preserved with pride — from our signature chicken dum 
              biryani to aromatic natukodi pulusu.
            </p>
            <p className="text-[clamp(1.05rem,1.3vw,1.2rem)] text-charcoal/75 leading-[1.7] max-w-[560px] mx-auto">
              Every plate that leaves our kitchen carries the warmth of home cooking and the richness 
              of Andhra spices. We welcome every family, every traveler, and every food lover who 
              seeks the true taste of our land.
            </p>
          </div>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-terracotta text-sm font-medium uppercase tracking-[0.08em] mt-6 hover:underline group"
          >
            Discover Our Story
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </ScrollReveal>

        {/* Horizontal Parallax Gallery */}
        <div className="space-y-4">
          <ParallaxRow images={row1Images} speed={150} top="0" />
          <ParallaxRow images={row2Images} speed={-50} top="0" />
          <ParallaxRow images={row3Images} speed={80} top="0" />
        </div>
      </div>
    </section>
  );
}
