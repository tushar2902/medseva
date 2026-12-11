import HeroSection from '@/features/home/components/HeroSection';
import ServiceCards from '@/features/home/components/ServiceCards';
import PharmacyNetworkSection from '@/features/home/components/PharmacyNetworkSection';
import NearYouSection from '@/features/home/components/NearYouSection';
import CategoryGrid from '@/features/home/components/CategoryGrid';
import SupportSection from '@/features/home/components/SupportSection';
import BrandStrip from '@/features/home/components/BrandStrip';
import DeviceShowcase from '@/features/home/components/DeviceShowcase';
import WellnessBanner from '@/features/home/components/WellnessBanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceCards />
      <PharmacyNetworkSection />
      <NearYouSection />
      <CategoryGrid />
      <SupportSection />
      <BrandStrip />
      <DeviceShowcase />
      <WellnessBanner />
    </>
  );
}
