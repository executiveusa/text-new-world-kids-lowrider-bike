'use client';

import { BikeImageViewer } from './BikeImageViewer';
import { campaign } from '@/config/campaign';

export function CampaignStory() {
  return (
    <section id='before' className='bg-background text-foreground py-20 lg:py-28 scroll-mt-16'>
      {/* Three Simple Facts Strip */}
      <div className='mx-auto max-w-7xl px-4 sm:px-6 mb-16 lg:mb-20'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='bg-muted border border-border rounded-2xl p-6 sm:p-8'>
            <div className='w-10 h-10 bg-blue-600/15 rounded-lg flex items-center justify-center mb-4'>
              <span className='text-blue-600 dark:text-blue-400 font-bold text-lg'>1</span>
            </div>
            <h3 className='text-lg font-semibold mb-2'>Funds the First 12 Project</h3>
            <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
              Every donation on FundRazr and winning bid on Zeffy supports {campaign.programName} in Seattle through {campaign.nonprofitName}.
            </p>
          </div>

          <div className='bg-muted border border-border rounded-2xl p-6 sm:p-8'>
            <div className='w-10 h-10 bg-blue-600/15 rounded-lg flex items-center justify-center mb-4'>
              <span className='text-blue-600 dark:text-blue-400 font-bold text-lg'>2</span>
            </div>
            <h3 className='text-lg font-semibold mb-2'>Pacific Northwest Makers</h3>
            <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
              Local painters, pinstripers, welders, and upholsterers collaborate on the candy paint and custom sidecar—and sign the Certificate of Authenticity.
            </p>
          </div>

          <div className='bg-muted border border-border rounded-2xl p-6 sm:p-8'>
            <div className='w-10 h-10 bg-blue-600/15 rounded-lg flex items-center justify-center mb-4'>
              <span className='text-blue-600 dark:text-blue-400 font-bold text-lg'>3</span>
            </div>
            <h3 className='text-lg font-semibold mb-2'>0%-Fee Zeffy Collector Auction</h3>
            <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
              The finished bike + sidecar will be auctioned on Zeffy (0% platform fees) alongside a numbered exploded-view print run for local supporters.
            </p>
          </div>
        </div>
      </div>

      {/* PART 1 — BEFORE: THE REAL BIKE */}
      <div className='mx-auto max-w-7xl px-4 sm:px-6 space-y-10'>
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-4'>
          <div className='max-w-2xl'>
            <p className='text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3'>
              Part 1 — Before (Documentary Truth)
            </p>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>
              The Real Bike Today: Rocky Mountain EDGE 24
            </h2>
            <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
              Before any candy paint or welding begins, here is the exact starting mountain bike in our Seattle workshop—all 15 reference angles, unedited.
            </p>
          </div>
          <a
            href='#vision'
            className='inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-border bg-muted hover:bg-muted/80 text-sm font-semibold text-foreground shrink-0'
          >
            Jump to Part 2: The Concept Build ↓
          </a>
        </div>

        <BikeImageViewer />
      </div>
    </section>
  );
}
