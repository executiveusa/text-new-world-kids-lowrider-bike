'use client';

import { campaign } from '@/config/campaign';
import { CampaignForm } from './CampaignForms';

const SPONSOR_BENEFITS = [
  {
    tier: 'Presenting Sponsor',
    investment: '$15,000+',
    benefits: [
      'Lead recognition on campaign page, Build Ledger, and Seattle Reveal Night',
      'VIP Reveal Night access for 4 guests',
      'Featured shoutout in the HyperFrames build reveal reel',
      'Private first-look at the finished candy-painted bike + sidecar',
    ],
  },
  {
    tier: 'Featured Local Partner',
    investment: '$7,500+',
    benefits: [
      'Logo on website, Reveal Night signage, and Zeffy auction page',
      'Reveal Night access for 2 guests',
      'Behind-the-scenes shop visit during the paint & fabrication phase',
    ],
  },
  {
    tier: 'Shop & Community Partner',
    investment: '$2,500+ or In-Kind',
    benefits: [
      'Ideal for PNW bike shops, paint/metal suppliers, breweries, and studios',
      'Logo on website and Build Wall credit for cash or donated materials',
      'Reveal Night access for 1 guest',
    ],
  },
];

export function SponsorPanel() {
  return (
    <section id='sponsors' className='bg-background text-foreground py-20 lg:py-28 border-t border-border'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6'>
        <div className='mb-14 max-w-3xl'>
          <p className='text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3'>
            Pacific Northwest Partners
          </p>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>
            Local Sponsorship & In-Kind Support
          </h2>
          <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
            Seattle bike shops, custom auto & paint suppliers, local breweries, and community businesses can underwrite materials or sponsor the Reveal Night so more proceeds go straight to {campaign.programName}.
          </p>
        </div>

        {/* Sponsor Tiers */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {SPONSOR_BENEFITS.map((sponsor) => (
            <div
              key={sponsor.tier}
              className='bg-muted border border-border rounded-2xl p-7 hover:border-blue-600 transition-colors flex flex-col'
            >
              <h3 className='text-2xl font-bold mb-2'>{sponsor.tier}</h3>
              <p className='text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6'>
                {sponsor.investment}
              </p>

              <ul className='space-y-3 flex-grow'>
                {sponsor.benefits.map((benefit, i) => (
                  <li key={i} className='flex gap-3 text-sm text-foreground/90 leading-relaxed'>
                    <span className='text-blue-600 dark:text-blue-400 shrink-0 font-bold'>✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <a
                href='#sponsor-inquiry'
                className='mt-8 w-full inline-flex items-center justify-center min-h-[44px] py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-sm'
              >
                Inquire About {sponsor.tier}
              </a>
            </div>
          ))}
        </div>

        {/* Working Sponsor Inquiry Form */}
        <div className='mt-12'>
          <CampaignForm
            id='sponsor-inquiry'
            type='sponsor'
            title='Local Shop & Business Sponsor Inquiry'
            description='Interested in underwriting candy paint, chrome, sidecar fabrication, Reveal Night space, or a cash sponsorship? Send your details to info@nwkids.org.'
            submitLabel='Send Sponsor Inquiry'
            roleLabel='Sponsorship Level or In-Kind Type'
            roleOptions={[
              'Presenting Sponsor ($15,000+)',
              'Featured Local Partner ($7,500+)',
              'Shop & Community Partner ($2,500+)',
              'In-Kind Materials (Paint / Metal / Parts)',
              'Seattle Reveal Night Venue / Hospitality',
              'Employer Match / Custom Partnership',
            ]}
            showOrganization={true}
          />
        </div>
      </div>
    </section>
  );
}
