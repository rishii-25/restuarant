import HeroSection from '@/sections/HeroSection';
import OurStorySection from '@/sections/OurStorySection';
import MenuSection from '@/sections/MenuSection';
import ReviewsSection from '@/sections/ReviewsSection';
import VisitUsSection from '@/sections/VisitUsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* Fixed hero background */}
      <HeroSection />

      {/* Scrollable content */}
      <div className="relative" style={{ zIndex: 3, marginTop: '100vh' }}>
        <OurStorySection />
        <MenuSection />
        <ReviewsSection />
        <VisitUsSection />
        <Footer />
      </div>
    </>
  );
}
