import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Star } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface Review {
  stars: number;
  quote: string;
  author: string;
  source: string;
}

const reviews: Review[] = [
  {
    stars: 5,
    quote: 'Food is very tasty and quantity is good. The chicken dum biryani is absolutely amazing — perfectly spiced and aromatic. Best biryani in Nandigama!',
    author: 'Ravi K.',
    source: 'Google Review',
  },
  {
    stars: 4,
    quote: 'Serving time was very fast... good atmosphere... all round very good experience. The finger bowl service is a nice touch. Will visit again with family.',
    author: 'Sreenivas P.',
    source: 'Google Review',
  },
  {
    stars: 4,
    quote: 'The lollipop chicken is a must-try! Crispy outside, juicy inside. Good place for a quick family dinner. Prices are very reasonable.',
    author: 'Anjali M.',
    source: 'Google Review',
  },
  {
    stars: 3,
    quote: 'Food quality is good but the dining space is very small. Service could be better during peak hours. Worth visiting for the biryani though.',
    author: 'Venkat R.',
    source: 'Google Review',
  },
  {
    stars: 5,
    quote: 'We celebrated our family function here and they arranged everything beautifully. The biryani was the highlight — everyone loved it. Highly recommend!',
    author: 'Lakshmi D.',
    source: 'Google Review',
  },
  {
    stars: 4,
    quote: 'Authentic Andhra flavors at affordable prices. The natukodi pulusu reminded me of my grandmother\'s cooking. A hidden gem in Nandigama.',
    author: 'Prasad G.',
    source: 'Google Review',
  },
];

const popularMentions = ['chicken dum biryani', 'finger bowl', 'lollipop', 'serving time'];

function StarRating({ count, size = 15 }: { count: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= count ? 'text-turmeric fill-turmeric' : 'text-clay/50'}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-4">
      <StarRating count={review.stars} />
      <p className="text-white/85 text-[1.05rem] leading-[1.7] italic mt-4">
        &ldquo;{review.quote}&rdquo;
      </p>
      <p className="text-white/50 text-[13px] font-medium uppercase tracking-[0.05em] mt-4">
        {review.author} — {review.source}
      </p>
    </div>
  );
}

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    if (reducedMotion || !sectionRef.current || !leftRef.current) return;

    // Left column animation
    gsap.from(leftRef.current.children, {
      x: -30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    // Rating block scale animation
    const ratingBlock = leftRef.current.querySelector('.rating-block');
    if (ratingBlock) {
      gsap.from(ratingBlock, {
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative bg-charcoal py-[clamp(5rem,10vh,8rem)] px-[clamp(1.5rem,5vw,4rem)]"
      style={{ zIndex: 3 }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column */}
          <div ref={leftRef} className="lg:w-[40%]">
            <p className="text-turmeric text-[13px] font-medium uppercase tracking-[0.05em]">
              WHAT OUR GUESTS SAY
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.1] text-white mt-3">
              Words from Our Food Lovers
            </h2>
            <div className="w-[60px] h-[3px] bg-terracotta mt-6" />

            {/* Aggregate Rating */}
            <div className="rating-block mt-8">
              <p className="font-display text-[clamp(3rem,6vw,4rem)] font-bold text-white leading-none">4.2</p>
              <div className="flex items-center gap-2 mt-2">
                <StarRating count={4} size={20} />
                <Star size={20} className="text-turmeric/50" />
              </div>
              <p className="text-white/60 text-[13px] font-medium mt-2">908 reviews</p>
            </div>

            {/* Popular Mentions */}
            <div className="flex flex-wrap gap-2 mt-6">
              {popularMentions.map((mention) => (
                <span
                  key={mention}
                  className="bg-white/10 border border-white/15 rounded-pill px-3.5 py-1.5 text-[13px] text-white/70 font-medium"
                >
                  {mention}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Scrolling Reviews */}
          <div className="lg:w-[60%] h-[500px] overflow-hidden relative">
            <div className="animate-review-scroll hover:[animation-play-state:paused]">
              {/* Double the reviews for seamless loop */}
              {[...reviews, ...reviews].map((review, index) => (
                <ReviewCard key={index} review={review} />
              ))}
            </div>
            {/* Fade overlays */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-charcoal to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-charcoal to-transparent pointer-events-none z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
