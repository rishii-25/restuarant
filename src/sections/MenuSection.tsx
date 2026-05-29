import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHeading from '@/components/SectionHeading';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface MenuItem {
  name: string;
  telugu: string;
  description: string;
  price: string;
  image: string;
}

const menuItems: MenuItem[] = [
  {
    name: 'Chicken Dum Biryani',
    telugu: 'చికెన్ దమ్ బిర్యాని',
    description: 'Our most loved dish. Long-grain basmati rice layered with tender chicken, aromatic spices, and saffron. A true crowd favorite.',
    price: 'From ₹200',
    image: '/images/chicken-biryani.jpg',
  },
  {
    name: 'Mutton Biryani',
    telugu: 'మటన్ బిర్యాని',
    description: 'Succulent mutton pieces slow-cooked with fragrant basmati rice and a blend of traditional Andhra spices. Rich and hearty.',
    price: 'From ₹350',
    image: '/images/mutton-biryani.jpg',
  },
  {
    name: 'Natukodi Pulusu',
    telugu: 'నాటుకోడి పులుసు',
    description: 'Traditional country chicken curry in a tangy, spicy tamarind gravy. An authentic Andhra specialty that warms the soul.',
    price: 'From ₹250',
    image: '/images/natukodi-pulusu.jpg',
  },
  {
    name: 'Paneer Tikka',
    telugu: 'పన్నీర్ టిక్కా',
    description: 'Marinated cottage cheese cubes grilled to smoky perfection in our tandoor. A vegetarian delight with bold flavors.',
    price: 'From ₹250',
    image: '/images/paneer-tikka.jpg',
  },
  {
    name: 'Chicken 65',
    telugu: 'చికెన్ 65',
    description: 'Crispy, spicy fried chicken pieces coated in aromatic spices and curry leaves. The perfect starter for any meal.',
    price: '₹180',
    image: '/images/chicken-65.jpg',
  },
  {
    name: 'Tandoori Platter',
    telugu: 'తందూరి ప్లాటర్',
    description: 'An assortment of tandoori chicken, seekh kebabs, and malai tikka. Served with mint chutney and fresh naan.',
    price: 'From ₹450',
    image: '/images/tandoori-platter.jpg',
  },
];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 border border-clay/30">
      <div className="h-[220px] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-medium text-charcoal">{item.name}</h3>
        <p className="font-telugu text-sm text-clay mt-0.5">{item.telugu}</p>
        <p className="text-[13px] text-charcoal/60 mt-2 leading-[1.6] line-clamp-2">{item.description}</p>
        <p className="font-display text-lg font-semibold text-terracotta mt-3">{item.price}</p>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    if (reducedMotion || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.menu-card');
    gsap.from(cards, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  }, { scope: gridRef });

  return (
    <section
      id="menu"
      className="relative bg-cream py-[clamp(5rem,10vh,8rem)] px-[clamp(1.5rem,5vw,4rem)]"
      style={{ zIndex: 3 }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
            <div>
              <SectionHeading
                label="SIGNATURE CREATIONS"
                heading="Our Most Loved Dishes"
              />
            </div>
            <div className="text-right md:text-right">
              <p className="font-display text-2xl md:text-3xl font-semibold text-terracotta">₹200–₹400</p>
              <p className="text-[13px] text-clay font-medium uppercase tracking-[0.05em]">per person</p>
              <p className="text-[13px] text-clay font-medium mt-1">Generous Portions. Unforgettable Taste.</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Menu Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[clamp(1.5rem,3vw,3rem)]">
          {menuItems.map((item, index) => (
            <div key={index} className="menu-card">
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
