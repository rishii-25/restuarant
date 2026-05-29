import { ExternalLink } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const quickLinks = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export default function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="relative bg-charcoal px-[clamp(1.5rem,5vw,4rem)] pt-12 pb-8"
      style={{ zIndex: 3 }}
    >
      <div className="max-w-[1280px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">
            {/* Left - Brand */}
            <div>
              <h3 className="font-display text-xl font-medium text-white">
                SRI VIJAYA DURGA
              </h3>
              <p className="font-telugu text-sm text-clay mt-1">
                శ్రీ విజయదుర్గ ఫ్యామిలీ రెస్టారెంట్
              </p>
              <p className="text-[13px] text-clay/60 font-medium uppercase tracking-[0.05em] mt-2">
                Family Biryani Restaurant &middot; Nandigama
              </p>
            </div>

            {/* Center - Quick Links */}
            <div>
              <p className="text-[13px] text-white/60 font-medium uppercase tracking-[0.05em] mb-4">
                Quick Links
              </p>
              <div className="flex flex-col gap-2.5">
                {quickLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-[0.9375rem] text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right - Contact */}
            <div>
              <p className="text-[13px] text-white/60 font-medium uppercase tracking-[0.05em] mb-4">
                Contact
              </p>
              <p className="text-[0.9375rem] text-white/60 leading-[1.7]">
                Nethaji Nagar, Near TTD Kalyana Mandapam<br />
                Nandigama, Andhra Pradesh 521185
              </p>
              <p className="text-[13px] text-terracotta font-medium mt-2">
                Open Daily: 12 PM - 10:30 PM
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Divider */}
        <div className="h-[1px] bg-clay/20 my-8" />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[13px] text-clay/50">
            &copy; 2025 Sri Vijaya Durga Family Restaurant. All rights reserved.
          </p>
          <a
            href="https://www.google.com/maps/place/Sri+Vijaya+Durga+Family+Restaurant/@16.4047,80.3024"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-clay/50 hover:text-white/70 transition-colors"
          >
            <ExternalLink size={12} />
            Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
