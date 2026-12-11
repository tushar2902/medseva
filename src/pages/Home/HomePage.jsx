import HeroSection from '@/features/home/components/HeroSection';
import OfferBanners from '@/features/home/components/OfferBanners';
import ServiceCards from '@/features/home/components/ServiceCards';
import CategoryGrid from '@/features/home/components/CategoryGrid';
import NearYouSection from '@/features/home/components/NearYouSection';
import BrandStrip from '@/features/home/components/BrandStrip';
import DeviceShowcase from '@/features/home/components/DeviceShowcase';
import WellnessBanner from '@/features/home/components/WellnessBanner';
import SupportSection from '@/features/home/components/SupportSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OfferBanners />
      <ServiceCards />
      <CategoryGrid />
      <NearYouSection />
      <BrandStrip />
      <DeviceShowcase />
      <WellnessBanner />
      <SupportSection />
    </>
  );
}
