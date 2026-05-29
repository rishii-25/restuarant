import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 h-[72px] z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-nav'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-[clamp(1.5rem,5vw,4rem)]">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex flex-col"
          >
            <span
              className={`text-sm font-medium uppercase tracking-[0.08em] transition-colors duration-300 ${
                scrolled ? 'text-charcoal' : 'text-white'
              }`}
            >
              SRI VIJAYA DURGA
            </span>
            <span
              className={`text-[0.65rem] font-telugu transition-colors duration-300 ${
                scrolled ? 'text-charcoal/60' : 'text-white/60'
              }`}
            >
              శ్రీ విజయదుర్గ ఫ్యామిలీ రెస్టారెంట్
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium uppercase tracking-[0.08em] transition-all duration-200 hover:opacity-100 relative group ${
                  scrolled
                    ? 'text-charcoal/70 hover:text-charcoal'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-terracotta transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <a
              href="#menu"
              onClick={(e) => handleLinkClick(e, '#menu')}
              className="hidden md:inline-flex bg-turmeric text-charcoal text-sm font-medium uppercase tracking-[0.08em] px-6 py-2.5 rounded-md hover:brightness-110 hover:scale-[1.03] transition-all duration-250 shadow-button"
            >
              Order Online
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? 'bg-charcoal' : 'bg-white'
                } ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? 'bg-charcoal' : 'bg-white'
                } ${mobileOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? 'bg-charcoal' : 'bg-white'
                } ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-cream z-[60] transition-all duration-300 md:hidden ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-display text-3xl font-medium text-charcoal hover:text-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            onClick={(e) => handleLinkClick(e, '#menu')}
            className="mt-4 bg-turmeric text-charcoal text-sm font-medium uppercase tracking-[0.08em] px-8 py-3 rounded-md hover:brightness-110 transition-all"
          >
            Order Online
          </a>
        </div>

        {/* Close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-6 right-6 p-2"
          aria-label="Close menu"
        >
          <span className="block w-6 h-0.5 bg-charcoal rotate-45 absolute" />
          <span className="block w-6 h-0.5 bg-charcoal -rotate-45 absolute" />
        </button>
      </div>
    </>
  );
}
