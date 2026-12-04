'use client';

import { campaign } from '@/config/campaign';
import { CampaignForm } from './CampaignForms';

export function AuctionSection() {
  const hasLiveAuctionUrl = campaign.auctionUrl.startsWith('http');

  return (
    <section
      id='auction'
      className='bg-muted/45 text-foreground py-20 lg:py-28 border-b border-border scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
          {/* Left: Auction & Print Drop details */}
          <div className='lg:col-span-5 space-y-6'>
            <div className='space-y-3'>
              <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight'>
                Zeffy collector auction and signed print drop.
              </h2>
              <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
                When the build wraps, we will host a Seattle Reveal Night alongside a 7-day online auction on Zeffy. Because Zeffy charges zero platform or card fees for nonprofits, every dollar of the winning bid funds {campaign.programName}.
              </p>
            </div>

            <div className='divide-y divide-border border-y border-border text-sm sm:text-base'>
              <div className='py-4 space-y-1'>
                <h3 className='font-semibold text-foreground'>1-of-1 Lowrider Bike and Sidecar</h3>
                <p className='text-muted-foreground text-sm leading-relaxed'>
                  Includes the finished candy-painted Rocky Mountain EDGE 24, detachable custom sidecar, artist-signed Build Ledger, and Certificate of Authenticity.
                </p>
              </div>
              <div className='py-4 space-y-1'>
                <h3 className='font-semibold text-foreground'>50 Numbered Exploded-View Prints ($75 to $100)</h3>
                <p className='text-muted-foreground text-sm leading-relaxed'>
                  Only one bidder takes home the bike, so we are releasing 50 signed Exploded-View Art Prints on Zeffy at Reveal Night so local supporters can own a piece of the build.
                </p>
              </div>
            </div>

            {hasLiveAuctionUrl && (
              <a
                href={campaign.auctionUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95'
              >
                Open Live Zeffy Auction
              </a>
            )}
          </div>

          {/* Right: Collector & Print Registry Form */}
          <div className='lg:col-span-7'>
            <CampaignForm
              id='auction-register'
              type='auction'
              title='Join the Zeffy auction and print list'
              description='Get notified the moment bidding opens on Zeffy, receive your Seattle Reveal Night invite, or reserve a numbered Exploded-View Art Print.'
              submitLabel='Register for Auction Alerts'
              roleLabel='What are you interested in?'
              roleOptions={[
                'Bidding on the 1-of-1 Bike and Sidecar (Zeffy)',
                'Reserving a Numbered Exploded-View Print ($75 to $100)',
                'Attending Seattle Reveal Night',
                'Auction Bidding and Reveal Night',
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
