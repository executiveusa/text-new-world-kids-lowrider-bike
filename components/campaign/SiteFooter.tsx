'use client';

import { ArrowUpRight } from 'lucide-react';
import { campaign } from '@/config/campaign';
import { First12Wordmark } from './First12Wordmark';

export function SiteFooter() {
  return (
    <footer className='bg-surface border-t border-border text-foreground'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-border'>
          {/* Left: FIRST 12 Wordmark & Mission */}
          <div className='lg:col-span-5 space-y-4'>
            <First12Wordmark size='lg' showSubline={true} />
            <p className='text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md'>
              A Seattle community lowrider bike build raising $50,000 for{' '}
              <a
                href={campaign.nonprofitUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-foreground font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              >
                nwkids.org
              </a>{' '}
              and our First 12 project. Fiscally sponsored by {campaign.fiscalSponsorName} (501(c)(3), EIN {campaign.fiscalSponsorEin}).
            </p>
          </div>

          {/* Middle: Clean 2-column navigation */}
          <div className='lg:col-span-4 grid grid-cols-2 gap-6 text-sm'>
            <div className='space-y-2.5'>
              <p className='font-semibold text-foreground'>Campaign</p>
              <ul className='space-y-2 text-muted-foreground'>
                <li>
                  <a href='#bike' className='hover:text-foreground transition-colors'>
                    The Bike (Before)
                  </a>
                </li>
                <li>
                  <a href='#vision' className='hover:text-foreground transition-colors'>
                    Exploded Vision
                  </a>
                </li>
                <li>
                  <a href='#build' className='hover:text-foreground transition-colors'>
                    Join the Build
                  </a>
                </li>
                <li>
                  <a href='#auction' className='hover:text-foreground transition-colors'>
                    Zeffy Auction
                  </a>
                </li>
              </ul>
            </div>

            <div className='space-y-2.5'>
              <p className='font-semibold text-foreground'>Organization</p>
              <ul className='space-y-2 text-muted-foreground'>
                <li>
                  <a
                    href={campaign.nonprofitUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hover:text-foreground transition-colors'
                  >
                    nwkids.org
                  </a>
                </li>
                <li>
                  <a href='#faq' className='hover:text-foreground transition-colors'>
                    Common Questions
                  </a>
                </li>
                <li>
                  <a href='#legal' className='hover:text-foreground transition-colors'>
                    501(c)(3) Legal
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${campaign.contactEmail}`}
                    className='hover:text-foreground transition-colors'
                  >
                    {campaign.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Direct Actions */}
          <div className='lg:col-span-3 flex flex-col gap-3 sm:flex-row lg:flex-col'>
            <a
              href={campaign.donationUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95'
            >
              Donate on FundRazr
              <ArrowUpRight className='w-4 h-4' />
            </a>
            <a
              href='#auction'
              className='inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full border border-border bg-background hover:bg-muted text-foreground font-semibold text-sm transition-all active:scale-95'
            >
              Join Zeffy Auction List
            </a>
          </div>
        </div>

        <div className='pt-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs sm:text-sm text-muted-foreground'>
          <p>© 2026 {campaign.nonprofitName} · First 12 Project · Seattle, WA</p>
          <p>{campaign.affiliationNotice}</p>
        </div>
      </div>
    </footer>
  );
}
