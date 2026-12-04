'use client';

import { Palette, Zap, Wrench, Camera, Box, Brush, Armchair, Flame } from 'lucide-react';
import { CampaignForm } from './CampaignForms';
import { campaign } from '@/config/campaign';

const ARTIST_ROLES = [
  { icon: Palette, title: 'Candy Painters', description: 'Basecoat, metallic flake, translucent candy & clearcoat' },
  { icon: Zap, title: 'Pinstripers', description: 'Hand-laid line work & gold leaf accents' },
  { icon: Flame, title: 'Sidecar Welders', description: 'TIG welding & custom tubular subframe fabrication' },
  { icon: Armchair, title: 'Upholsterers', description: 'Tucked lowrider saddle & sidecar cushion trim' },
  { icon: Wrench, title: 'Bike Mechanics', description: 'Wheel lacing, chrome hardware & rideable tune-up' },
  { icon: Brush, title: 'Muralists & Illustrators', description: 'Exploded-view art print & gallery presentation' },
  { icon: Camera, title: 'Photo & Video', description: 'Shop progress reels & reveal night documentation' },
  { icon: Box, title: '3D & CAD Makers', description: 'Blender scan, mesh cleanup & part breakdown' },
];

export function ArtistCall() {
  return (
    <section id='artists' className='bg-muted/50 text-foreground py-20 lg:py-28 border-t border-border scroll-mt-16'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 space-y-12'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
          {/* Left: Role Grid & Value Prop */}
          <div className='lg:col-span-6 space-y-8'>
            <div>
              <p className='text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3'>
                Seattle &amp; PNW Maker Call
              </p>
              <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>
                Artists &amp; Fabricators Build the Piece Together
              </h2>
              <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
                We are assembling a local Pacific Northwest build crew—painters, welders, upholsterers, and bike mechanics—to transform this Rocky Mountain EDGE 24 into a collectible lowrider with a custom sidecar for {campaign.programName}.
              </p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {ARTIST_ROLES.map((role) => {
                const IconComponent = role.icon;
                return (
                  <div
                    key={role.title}
                    className='flex items-start gap-3 p-4 rounded-xl bg-background border border-border'
                  >
                    <IconComponent className='w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5' />
                    <div>
                      <p className='font-semibold text-foreground text-sm'>{role.title}</p>
                      <p className='text-xs text-muted-foreground mt-0.5 leading-relaxed'>
                        {role.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className='bg-blue-600/10 border border-blue-600/20 rounded-2xl p-6 space-y-3'>
              <h3 className='text-lg font-semibold text-foreground'>
                Why Local Makers Join This Build
              </h3>
              <ul className='space-y-2 text-sm text-foreground/90'>
                <li className='flex gap-2.5'>
                  <span className='text-blue-600 dark:text-blue-400 font-bold'>✓</span>
                  <span>Co-sign the official Build Ledger &amp; Collector Certificate of Authenticity</span>
                </li>
                <li className='flex gap-2.5'>
                  <span className='text-blue-600 dark:text-blue-400 font-bold'>✓</span>
                  <span>Featured showcase at Seattle Reveal Night and in our HyperFrames build reels</span>
                </li>
                <li className='flex gap-2.5'>
                  <span className='text-blue-600 dark:text-blue-400 font-bold'>✓</span>
                  <span>Materials covered by campaign sponsors + stipends where budget allows</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Working Artist Application Form */}
          <div className='lg:col-span-6'>
            <CampaignForm
              id='artist-application'
              type='artist'
              title='Apply to Join the Build Crew'
              description='Share your craft specialty and a link to your work. Our Seattle team reviews every application and replies from info@nwkids.org.'
              submitLabel='Submit Artist Application'
              roleLabel='Primary Craft / Specialty'
              roleOptions={[
                'Candy Paint & Clearcoat',
                'Pinstriping & Gold Leaf',
                'TIG Welding / Sidecar Fabrication',
                'Custom Upholstery (Saddle & Sidecar)',
                'Bike Mechanic / Wheel Building',
                'Mural / Print Illustration',
                'Photography / Video / 3D',
                'Other Maker Skill',
              ]}
              showPortfolio={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
