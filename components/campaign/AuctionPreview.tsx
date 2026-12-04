'use client';

import Image from 'next/image';
import { campaign } from '@/config/campaign';
import { CampaignForm } from './CampaignForms';
import { Award, Frame, Gavel } from 'lucide-react';

export function AuctionPreview() {
  const hasLiveAuctionUrl = campaign.auctionUrl.startsWith('http');

  return (
    <section
      id='auction'
      className='bg-muted/40 text-foreground py-20 lg:py-28 border-t border-border scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 space-y-14'>
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
          <div className='max-w-3xl'>
            <p className='text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3'>
              Collector Auction on {campaign.auctionPlatform} (0% Platform Fees)
            </p>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>
              Own the 1-of-1 Bike + Sidecar — Or a Signed Exploded-View Print
            </h2>
            <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
              When the build finishes, we will host a Seattle Reveal Night alongside a 7-day online collector auction on{' '}
              <span className='font-semibold text-foreground'>{campaign.auctionPlatform}</span> so 100% of winning bids go directly to {campaign.programName} with zero platform or card fees.
            </p>
          </div>

          {hasLiveAuctionUrl && (
            <a
              href={campaign.auctionUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm shrink-0'
            >
              Open Live Zeffy Auction
            </a>
          )}
        </div>

        {/* Starting Reference Strip (honestly labeled as starting bike details) */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='bg-background border border-border rounded-2xl p-6 space-y-3'>
            <Gavel className='w-6 h-6 text-blue-600 dark:text-blue-400' />
            <h3 className='text-lg font-semibold'>Auction Roadmap (2026–2027)</h3>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li>
                <span className='text-foreground font-semibold'>Now:</span> Artist crew &amp; Sponsor-a-Part crowdfunding
              </li>
              <li>
                <span className='text-foreground font-semibold'>Build Phase:</span> Candy paint, pinstriping &amp; sidecar welding
              </li>
              <li>
                <span className='text-foreground font-semibold'>Finale:</span> Seattle Reveal Night + 7-day Zeffy online auction
              </li>
            </ul>
          </div>

          <div className='bg-background border border-border rounded-2xl p-6 space-y-3'>
            <Award className='w-6 h-6 text-blue-600 dark:text-blue-400' />
            <h3 className='text-lg font-semibold'>What the Winning Collector Gets</h3>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li className='flex gap-2'>
                <span className='text-blue-600 dark:text-blue-400 font-bold'>✓</span>
                <span>Complete candy-painted lowrider bike + detachable custom sidecar</span>
              </li>
              <li className='flex gap-2'>
                <span className='text-blue-600 dark:text-blue-400 font-bold'>✓</span>
                <span>Artist-signed Build Ledger &amp; Certificate of Authenticity</span>
              </li>
              <li className='flex gap-2'>
                <span className='text-blue-600 dark:text-blue-400 font-bold'>✓</span>
                <span>Framed #1/50 signed Exploded-View Art Print</span>
              </li>
            </ul>
          </div>

          <div className='bg-blue-600/10 border border-blue-600/25 rounded-2xl p-6 space-y-3'>
            <Frame className='w-6 h-6 text-blue-600 dark:text-blue-400' />
            <h3 className='text-lg font-semibold text-foreground'>
              Limited-Edition Print Drop ($75–$100)
            </h3>
            <p className='text-sm text-foreground/90 leading-relaxed'>
              Only one collector wins the bike—so we are releasing 50 numbered, artist-signed Exploded-View Art Prints on Zeffy at Reveal Night so local Seattle supporters can take home a piece of the build and fund {campaign.programName}.
            </p>
          </div>
        </div>

        {/* Starting Bike Detail Reference + Collector Registration Form */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
          <div className='lg:col-span-5 space-y-4'>
            <div className='relative aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted'>
              <Image
                src='https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8782.JPEG-bwOZh2u7VXHGcHUs791bxr7vMC45F5.jpeg'
                alt='Starting bike handlebar detail before lowrider build'
                fill
                sizes='(max-width: 1024px) 100vw, 42vw'
                quality={80}
                className='object-cover'
              />
              <div className='absolute bottom-3 left-3 px-3 py-1 rounded-full bg-background/90 border border-border text-xs font-semibold text-foreground'>
                Starting Bike Reference (Before Customization)
              </div>
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div className='relative aspect-square rounded-xl overflow-hidden border border-border bg-muted'>
                <Image
                  src='https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8770.JPEG-hmiSgeOTZ7wWh5KtoMWAJSMGta4Gbw.jpeg'
                  alt='Starting bike crankset detail'
                  fill
                  sizes='240px'
                  quality={75}
                  className='object-cover'
                />
              </div>
              <div className='relative aspect-square rounded-xl overflow-hidden border border-border bg-muted'>
                <Image
                  src='https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8769.JPEG-CnCcE7N7WiWQ9cDUSJPxOxLX0FKxDT.jpeg'
                  alt='Starting bike wheel detail'
                  fill
                  sizes='240px'
                  quality={75}
                  className='object-cover'
                />
              </div>
            </div>
          </div>

          <div className='lg:col-span-7'>
            <CampaignForm
              id='auction-register'
              type='auction'
              title='Join the Zeffy Auction & Signed Print Registry'
              description='Get notified the moment bidding opens on Zeffy, receive your Seattle Reveal Night invite, or reserve a spot for the 50-print Exploded-View edition.'
              submitLabel='Register for Auction Alerts'
              roleLabel='What Are You Interested In?'
              roleOptions={[
                'Bidding on the 1-of-1 Lowrider Bike + Sidecar (Zeffy)',
                'Reserving a Numbered Exploded-View Art Print ($75–$100)',
                'Attending the Seattle Reveal Night',
                'Both Auction Bidding & Reveal Night',
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
