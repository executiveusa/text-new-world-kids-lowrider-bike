'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { campaign } from '@/config/campaign';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className='bg-background text-foreground border-b border-border'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 lg:py-24'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
          {/* Left: High-clarity editorial headline & mission */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className='lg:col-span-6 space-y-6'
          >
            <h1 className='text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.03] text-balance'>
              One Seattle bike, rebuilt as a lowrider for the First 12 project.
            </h1>

            <p className='text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[54ch]'>
              Pacific Northwest painters, welders, and upholsterers are turning this real Rocky Mountain EDGE 24 into a candy-painted lowrider with a bolt-on custom sidecar. When it is done, we will auction it on Zeffy with zero fees to raise $50,000 for{' '}
              <a
                href={campaign.nonprofitUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-foreground font-semibold underline decoration-blue-600/60 underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              >
                nwkids.org
              </a>{' '}
              and our First 12 program in Seattle.
            </p>

            <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2'>
              <a
                href={campaign.donationUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base transition-all active:scale-[0.98]'
              >
                Donate on FundRazr
                <ArrowUpRight className='w-4 h-4' />
              </a>
              <a
                href='#vision'
                className='inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3 rounded-full border border-border bg-surface hover:bg-muted text-foreground font-semibold text-base transition-all active:scale-[0.98]'
              >
                See Exploded View &amp; Build Plan
                <ArrowDownRight className='w-4 h-4' />
              </a>
            </div>

            <p className='text-xs sm:text-sm text-muted-foreground pt-4 border-t border-border/80 max-w-[56ch]'>
              Tax-deductible through {campaign.fiscalSponsorName} (501(c)(3), EIN{' '}
              {campaign.fiscalSponsorEin}). {campaign.affiliationNotice}
            </p>
          </motion.div>

          {/* Right: Big real starting bike photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className='lg:col-span-6'
          >
            <div className='relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-border bg-surface shadow-sm'>
              <Image
                src='https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8761.JPEG-l1RA55MqwmUxyvpnIyaJiNqHzF0e3A.jpeg'
                alt='Rocky Mountain EDGE 24 mountain bike in the Seattle workshop before customization'
                fill
                priority
                sizes='(max-width: 1024px) 100vw, 50vw'
                quality={90}
                className='object-cover transition-transform duration-500 hover:scale-[1.02]'
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
