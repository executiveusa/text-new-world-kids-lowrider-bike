'use client';

import { Camera, Palette, Flame, Sparkles, Gavel, HeartHandshake } from 'lucide-react';
import { campaign } from '@/config/campaign';

const TIMELINE_STEPS = [
  {
    step: '01',
    title: 'Document the Real Bike',
    description: 'Completed: 15 unedited workshop photos of the starting Rocky Mountain EDGE 24.',
    status: 'Complete',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Recruit PNW Artists & Sponsors',
    description: 'Open now: assemble local painters, welders, upholsterers, and Seattle shop partners.',
    status: 'In Progress',
    icon: Palette,
  },
  {
    step: '03',
    title: 'Sidecar Welding & Candy Paint',
    description: 'Fabricate the detachable sidecar, strip the frame, and lay metallic candy paint & pinstripes.',
    status: 'Upcoming',
    icon: Flame,
  },
  {
    step: '04',
    title: 'Document the Teardown & Assembly',
    description: 'Capture every build stage and render open-source HyperFrames reels for donors & collectors.',
    status: 'Upcoming',
    icon: Sparkles,
  },
  {
    step: '05',
    title: 'Seattle Reveal Night & Zeffy Auction',
    description: 'Unveil the finished bike + sidecar live in Seattle alongside a 7-day 0%-fee Zeffy auction and signed print drop.',
    status: 'Upcoming',
    icon: Gavel,
  },
  {
    step: '06',
    title: 'Fund the First 12 Project',
    description: `Net proceeds go directly to ${campaign.programName} at ${campaign.nonprofitName} through our 501(c)(3) fiscal sponsor.`,
    status: 'Goal',
    icon: HeartHandshake,
  },
];

export function TransformationTimeline() {
  return (
    <section
      id='timeline'
      className='bg-background text-foreground py-20 lg:py-28 border-t border-border scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6'>
        <div className='mb-14 max-w-2xl'>
          <p className='text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3'>
            Seattle Build &amp; Fundraising Roadmap
          </p>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>How the Build Raises Funds</h2>
          <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
            A transparent path from donated mountain bike to finished lowrider art piece—raising funds at every milestone for {campaign.programName}.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {TIMELINE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className='bg-muted/60 border border-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5'
              >
                <div className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <div className='w-10 h-10 rounded-lg bg-blue-600/15 flex items-center justify-center'>
                      <Icon className='w-5 h-5 text-blue-600 dark:text-blue-400' />
                    </div>
                    <span className='text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-background border border-border text-muted-foreground'>
                      Step {item.step} • {item.status}
                    </span>
                  </div>
                  <h3 className='text-xl font-semibold text-foreground'>{item.title}</h3>
                  <p className='text-sm text-muted-foreground leading-relaxed'>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
