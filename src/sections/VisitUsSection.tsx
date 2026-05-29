import { MapPin, Clock, UtensilsCrossed, Navigation, ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHeading from '@/components/SectionHeading';

const infoItems = [
  {
    icon: MapPin,
    label: 'Find Us',
    content: 'Nethaji Nagar, Near TTD Kalyana Mandapam, Nandigama, Andhra Pradesh 521185',
    sub: 'Located in: PNR Residency Luxury Rooms',
  },
  {
    icon: Clock,
    label: 'Open Daily',
    content: '12:00 PM \u2013 10:30 PM',
    sub: 'Opens at 12 PM',
  },
  {
    icon: UtensilsCrossed,
    label: 'Dining Options',
    content: 'Dine-in \u00b7 Drive-through \u00b7 No-contact Delivery',
    sub: '\u20b9200\u2013\u20b9400 per person',
    highlightSub: true,
  },
  {
    icon: Navigation,
    label: 'Plus Code',
    content: 'Q7CP+49 Nandigama, Andhra Pradesh',
    isMono: true,
  },
];

export default function VisitUsSection() {
  return (
    <section
      id="visit-us"
      className="relative bg-cream py-[clamp(5rem,10vh,8rem)] px-[clamp(1.5rem,5vw,4rem)]"
      style={{ zIndex: 3 }}
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Map Placeholder */}
          <ScrollReveal className="lg:w-[50%]">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-charcoal/5 border border-clay/20 relative">
              {/* Stylized map representation */}
              <div className="absolute inset-0 bg-[#f0e6d3]">
                {/* Simple street grid */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                  {/* Roads */}
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#d4c4a8" strokeWidth="12" />
                  <line x1="200" y1="0" x2="200" y2="300" stroke="#d4c4a8" strokeWidth="10" />
                  <line x1="0" y1="80" x2="400" y2="80" stroke="#e0d5be" strokeWidth="6" />
                  <line x1="100" y1="0" x2="100" y2="300" stroke="#e0d5be" strokeWidth="6" />
                  <line x1="300" y1="0" x2="300" y2="300" stroke="#e0d5be" strokeWidth="6" />
                  <line x1="0" y1="220" x2="400" y2="220" stroke="#e0d5be" strokeWidth="6" />
                  {/* Buildings */}
                  <rect x="120" y="100" width="60" height="40" fill="#C4A882" rx="2" />
                  <rect x="220" y="170" width="50" height="35" fill="#C4A882" rx="2" />
                  <rect x="30" y="170" width="45" height="35" fill="#C4A882" rx="2" />
                  <rect x="320" y="100" width="55" height="45" fill="#C4A882" rx="2" />
                  <rect x="120" y="240" width="70" height="30" fill="#C4A882" rx="2" />
                  {/* Restaurant pin location */}
                  <circle cx="200" cy="150" r="18" fill="#9B5D48" opacity="0.2" />
                  <circle cx="200" cy="150" r="8" fill="#9B5D48" />
                </svg>
                {/* Pin marker */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <MapPin size={40} className="text-terracotta fill-terracotta drop-shadow-lg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-[13px] text-charcoal/60 font-medium">Nandigama, Andhra Pradesh</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sri+Vijaya+Durga+Family+Restaurant+Nandigama"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-terracotta text-[13px] font-medium uppercase tracking-[0.05em] hover:underline"
              >
                Open in Google Maps
                <ExternalLink size={12} />
              </a>
            </div>
          </ScrollReveal>

          {/* Visit Details */}
          <div className="lg:w-[50%]">
            <ScrollReveal>
              <SectionHeading
                label="VISIT US"
                heading="Come, Experience Andhra Hospitality"
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {infoItems.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div className="flex gap-3">
                    <item.icon size={20} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] text-charcoal/60 font-medium uppercase tracking-[0.05em]">
                        {item.label}
                      </p>
                      <p className={`text-charcoal mt-1 leading-[1.6] ${item.isMono ? 'font-mono text-sm' : ''}`}>
                        {item.content}
                      </p>
                      {item.sub && (
                        <p className={`text-[13px] mt-1 ${item.highlightSub ? 'text-terracotta font-medium' : 'text-clay'}`}>
                          {item.sub}
                        </p>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* CTA Buttons */}
            <ScrollReveal delay={0.4} className="mt-8">
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sri+Vijaya+Durga+Family+Restaurant+Nandigama"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-turmeric text-charcoal text-sm font-medium uppercase tracking-[0.08em] px-8 py-3 rounded-md hover:brightness-110 hover:scale-[1.03] transition-all duration-250 shadow-button"
                >
                  <MapPin size={16} />
                  Get Directions
                </a>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 border-2 border-terracotta text-terracotta text-sm font-medium uppercase tracking-[0.08em] px-8 py-3 rounded-md hover:bg-terracotta hover:text-white transition-all duration-250"
                >
                  Order Online
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
