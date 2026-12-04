'use client';

import { campaign } from '@/config/campaign';
import { Building2, ExternalLink } from 'lucide-react';

const DONATION_TIERS = [
  {
    amount: 25,
    part: 'Spoke & Hardware Supporter',
    benefit: 'Digital thank-you + your name in the official Build Ledger.',
  },
  {
    amount: 100,
    part: 'Candy Paint & Clearcoat',
    benefit: 'Helps fund candy paint, flake, and clearcoat + Build Wall recognition.',
  },
  {
    amount: 500,
    part: 'Sidecar Fabrication & Trim',
    benefit: 'Helps fund custom sidecar welding & upholstery + Seattle Reveal Night invite.',
  },
  {
    amount: 2500,
    part: 'First 12 Project Patron',
    benefit: 'Directly underwrites the First 12 project + featured recognition at the Zeffy auction.',
  },
];

export function DonationPanel() {
  return (
    <section
      id='donate'
      className='bg-muted/60 dark:bg-muted/40 text-foreground py-20 lg:py-28 border-t border-border'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6'>
        <div className='mb-12 max-w-3xl'>
          <p className='text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3'>
            Sponsor a Part of the Build
          </p>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground'>
            Help Fund the First 12 Project
          </h2>
          <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
            Every contribution on FundRazr supports build materials, local Seattle artist compensation, and{' '}
            {campaign.programName} at {campaign.nonprofitName}.
          </p>
        </div>

        {/* Campaign Target & Employer Match */}
        <div className='mb-10 grid grid-cols-1 lg:grid-cols-3 gap-6'>
          <div className='lg:col-span-2 p-6 sm:p-8 bg-background border border-border rounded-2xl flex flex-col justify-between gap-6'>
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6'>
              <div>
                <p className='text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1'>
                  Campaign Target
                </p>
                <p className='text-3xl sm:text-4xl font-bold text-foreground'>
                  ${campaign.totalGoalUsd.toLocaleString()}
                </p>
              </div>
              <div>
                <p className='text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1'>
                  Currently Raised
                </p>
                <p className='text-3xl sm:text-4xl font-bold text-foreground'>
                  ${campaign.currentRaisedUsd.toLocaleString()}
                </p>
              </div>
              <a
                href={campaign.donationUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-sm'
              >
                Donate on FundRazr
                <ExternalLink className='w-4 h-4' />
              </a>
            </div>
            <p className='text-sm text-muted-foreground border-t border-border pt-4'>
              Campaign launch target. Donations are processed through our 501(c)(3) fiscal sponsor,{' '}
              <span className='font-medium text-foreground'>{campaign.fiscalSponsorName}</span> (EIN:{' '}
              {campaign.fiscalSponsorEin}).
            </p>
          </div>

          {/* PNW Employer Matching Callout */}
          <div className='p-6 sm:p-8 bg-blue-600/10 dark:bg-blue-500/10 border border-blue-600/25 rounded-2xl flex flex-col justify-between'>
            <div>
              <div className='inline-flex items-center gap-2 text-blue-700 dark:text-blue-300 font-semibold text-sm mb-3'>
                <Building2 className='w-4 h-4' />
                Double Your Gift in the PNW
              </div>
              <p className='text-sm text-foreground/90 leading-relaxed'>
                Work at Microsoft, Amazon, Boeing, Starbucks, Expedia, or another Pacific Northwest employer with gift matching?
              </p>
            </div>
            <p className='text-xs text-muted-foreground mt-4 pt-3 border-t border-blue-600/20'>
              Search <span className='font-semibold text-foreground'>{campaign.fiscalSponsorName}</span> (EIN{' '}
              <span className='font-mono text-foreground'>{campaign.fiscalSponsorEin}</span>) in your company portal and note &ldquo;New World Kids — Lowrider Bike Build.&rdquo;
            </p>
          </div>
        </div>

        {/* Sponsor-a-Part Donation Tiers */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10'>
          {DONATION_TIERS.map((tier) => (
            <div
              key={tier.amount}
              className='bg-background border border-border rounded-xl p-6 hover:border-blue-600 transition-colors flex flex-col'
            >
              <div className='text-3xl sm:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2'>
                ${tier.amount.toLocaleString()}
              </div>
              <h3 className='text-lg font-semibold mb-2 text-foreground'>{tier.part}</h3>
              <p className='text-sm text-muted-foreground mb-6 flex-grow leading-relaxed'>
                {tier.benefit}
              </p>
              <a
                href={campaign.donationUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='w-full inline-flex items-center justify-center min-h-[44px] py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-sm'
              >
                Sponsor ${tier.amount.toLocaleString()}
              </a>
            </div>
          ))}
        </div>

        <div className='text-center'>
          <p className='text-sm text-muted-foreground mb-4'>
            Want to give a custom amount or donate materials in-kind?
          </p>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-3'>
            <a
              href={campaign.donationUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-base'
            >
              Give Any Amount on FundRazr
            </a>
            <a
              href='#sponsor-inquiry'
              className='inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 border border-border bg-background hover:bg-muted text-foreground font-semibold rounded-lg transition-colors text-base'
            >
              In-Kind / Shop Sponsorship
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
