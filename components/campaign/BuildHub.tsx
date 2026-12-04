'use client';

import { useState } from 'react';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { campaign } from '@/config/campaign';
import { CampaignForm } from './CampaignForms';

type BuildTab = 'donate' | 'artist' | 'sponsor';

const DONATION_TIERS = [
  {
    amount: 25,
    title: 'Spoke and Hardware Supporter',
    detail: 'Digital thank-you and your name listed in the official Build Ledger.',
  },
  {
    amount: 100,
    title: 'Candy Paint and Clearcoat',
    detail: 'Funds metallic base, candy color, and clearcoat supplies plus Build Wall credit.',
  },
  {
    amount: 500,
    title: 'Sidecar Fabrication and Trim',
    detail: 'Supports TIG welding, steel tubing, and upholstery plus a Seattle Reveal Night invite.',
  },
  {
    amount: 2500,
    title: 'First 12 Project Patron',
    detail: 'Directly underwrites the First 12 project with featured recognition at the Zeffy auction.',
  },
];

const MAKER_ROLES = [
  { title: 'Candy Painters', note: 'Metallic basecoat, translucent candy, and gloss clearcoat' },
  { title: 'Pinstripers', note: 'Hand-laid silver or gold leaf scrollwork' },
  { title: 'Sidecar Welders', note: 'Custom tubular subframe and curved fender fabrication' },
  { title: 'Upholsterers', note: 'Diamond-stitched saddle and matching sidecar cushion' },
  { title: 'Bike Mechanics', note: 'Chrome wheel lacing, hardware, and full rideable tune-up' },
  { title: 'Printmakers & Photo', note: 'Numbered exploded-view art print and shop documentation' },
];

const SPONSOR_TIERS = [
  {
    title: 'Presenting Sponsor',
    level: '$15,000+',
    detail: 'Lead billing on the campaign page, Build Ledger, Reveal Night, and VIP seating for four guests.',
  },
  {
    title: 'Featured Local Partner',
    level: '$7,500+',
    detail: 'Logo placement across campaign materials and the Zeffy auction page, plus two Reveal Night passes.',
  },
  {
    title: 'Shop and In-Kind Partner',
    level: '$2,500+ or Materials',
    detail: 'Built for Seattle bike shops, paint suppliers, welding shops, breweries, and galleries donating cash, materials, or venue space.',
  },
];

export function BuildHub() {
  const [tab, setTab] = useState<BuildTab>('donate');

  return (
    <section
      id='build'
      className='bg-background text-foreground py-20 lg:py-28 border-b border-border scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 space-y-10'>
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
          <div className='max-w-2xl space-y-3'>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight'>
              Three ways to back the build.
            </h2>
            <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
              Sponsor a part on FundRazr toward our $50,000 goal, join the Seattle maker crew, or underwrite materials as a local Pacific Northwest business.
            </p>
          </div>

          {/* Sculptural oval tab selector */}
          <div
            role='tablist'
            aria-label='Ways to participate'
            className='inline-flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-1 p-1.5 rounded-3xl sm:rounded-full bg-muted border border-border self-start lg:self-auto'
          >
            {(
              [
                { id: 'donate', label: 'Donate' },
                { id: 'artist', label: 'Apply as an Artist' },
                { id: 'sponsor', label: 'Local Sponsor' },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type='button'
                  role='tab'
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all active:scale-95 ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: DONATE & SPONSOR A PART */}
        {tab === 'donate' && (
          <div id='donate' className='space-y-6'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
              {DONATION_TIERS.map((tier) => (
                <div
                  key={tier.amount}
                  className='rounded-3xl bg-surface border border-border p-6 sm:p-8 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5'
                >
                  <div className='space-y-2'>
                    <div className='flex items-baseline justify-between gap-4'>
                      <h3 className='text-xl font-bold text-foreground'>{tier.title}</h3>
                      <span className='text-2xl sm:text-3xl font-display font-bold text-blue-600 dark:text-blue-400'>
                        ${tier.amount.toLocaleString()}
                      </span>
                    </div>
                    <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
                      {tier.detail}
                    </p>
                  </div>

                  <div>
                    <a
                      href={campaign.donationUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95'
                    >
                      Sponsor ${tier.amount.toLocaleString()} on FundRazr
                      <ArrowUpRight className='w-4 h-4' />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* PNW Employer Matching strip */}
            <div className='rounded-3xl bg-muted border border-border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6'>
              <div className='space-y-2 max-w-2xl'>
                <div className='inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400'>
                  <Building2 className='w-4 h-4' />
                  Pacific Northwest Employer Gift Matching
                </div>
                <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
                  If you work at Microsoft, Amazon, Boeing, Starbucks, Expedia, or another matching employer, search{' '}
                  <span className='font-semibold text-foreground'>{campaign.fiscalSponsorName}</span> (EIN{' '}
                  <span className='font-semibold text-foreground'>{campaign.fiscalSponsorEin}</span>) and add &ldquo;New World Kids Lowrider Bike Build&rdquo; in the note.
                </p>
              </div>
              <a
                href={campaign.donationUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full border border-border bg-surface hover:bg-background text-foreground font-semibold text-sm transition-all active:scale-95 shrink-0'
              >
                Give Any Amount
                <ArrowUpRight className='w-4 h-4' />
              </a>
            </div>
          </div>
        )}

        {/* TAB 2: APPLY AS AN ARTIST */}
        {tab === 'artist' && (
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
            <div className='lg:col-span-5 space-y-6'>
              <div className='space-y-2'>
                <h3 className='text-2xl font-bold'>Seattle and PNW makers needed</h3>
                <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
                  Every collaborating artist co-signs the Build Ledger and Collector Certificate of Authenticity, and is featured at Seattle Reveal Night.
                </p>
              </div>

              <div className='divide-y divide-border border-y border-border'>
                {MAKER_ROLES.map((role) => (
                  <div key={role.title} className='py-3.5'>
                    <p className='font-semibold text-foreground text-sm sm:text-base'>{role.title}</p>
                    <p className='text-sm text-muted-foreground'>{role.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className='lg:col-span-7'>
              <CampaignForm
                id='artist-application'
                type='artist'
                title='Apply to join the build crew'
                description='Share your specialty and a link to your work. Our Seattle team replies from info@nwkids.org.'
                submitLabel='Submit Artist Application'
                roleLabel='Primary Craft'
                roleOptions={[
                  'Candy Paint and Clearcoat',
                  'Pinstriping and Gold Leaf',
                  'TIG Welding / Sidecar Fabrication',
                  'Custom Upholstery',
                  'Bike Mechanic / Wheel Building',
                  'Printmaking / Photography',
                  'Other Maker Skill',
                ]}
                showPortfolio={true}
              />
            </div>
          </div>
        )}

        {/* TAB 3: LOCAL SPONSOR */}
        {tab === 'sponsor' && (
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
            <div className='lg:col-span-5 space-y-4'>
              {SPONSOR_TIERS.map((tier) => (
                <div
                  key={tier.title}
                  className='rounded-2xl bg-surface border border-border p-6 space-y-2'
                >
                  <div className='flex items-baseline justify-between gap-3'>
                    <h3 className='text-lg font-bold text-foreground'>{tier.title}</h3>
                    <span className='text-sm font-semibold text-blue-600 dark:text-blue-400'>
                      {tier.level}
                    </span>
                  </div>
                  <p className='text-sm text-muted-foreground leading-relaxed'>{tier.detail}</p>
                </div>
              ))}
            </div>

            <div className='lg:col-span-7'>
              <CampaignForm
                id='sponsor-inquiry'
                type='sponsor'
                title='Local business or in-kind inquiry'
                description='Underwrite paint, metalwork, Reveal Night space, or a cash sponsorship for the First 12 project.'
                submitLabel='Send Sponsor Inquiry'
                roleLabel='Partnership Type'
                roleOptions={[
                  'Presenting Sponsor ($15,000+)',
                  'Featured Local Partner ($7,500+)',
                  'Shop and In-Kind Partner ($2,500+ or Materials)',
                  'Reveal Night Venue or Hospitality',
                  'Custom Local Partnership',
                ]}
                showOrganization={true}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
