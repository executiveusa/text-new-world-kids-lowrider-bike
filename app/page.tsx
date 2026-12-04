import { Hero } from '@/components/campaign/Hero';
import { RealBikeShowcase } from '@/components/campaign/RealBikeShowcase';
import { VisionShowcase } from '@/components/campaign/VisionShowcase';
import { BuildHub } from '@/components/campaign/BuildHub';
import { AuctionSection } from '@/components/campaign/AuctionSection';
import { Faq } from '@/components/campaign/Faq';
import { LegalNotice } from '@/components/campaign/LegalNotice';
import { SiteFooter } from '@/components/campaign/SiteFooter';

export default function Page() {
  return (
    <main className='bg-background text-foreground'>
      <Hero />
      <RealBikeShowcase />
      <VisionShowcase />
      <BuildHub />
      <AuctionSection />
      <Faq />
      <LegalNotice />
      <SiteFooter />
    </main>
  );
}
