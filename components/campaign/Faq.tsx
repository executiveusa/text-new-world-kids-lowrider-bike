'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { campaign } from '@/config/campaign';

const FAQ_ITEMS = [
  {
    question: 'Is this an official sports team or league campaign?',
    answer:
      'No. This is a nonprofit Seattle community fundraiser by New World Kids. It is not affiliated with, sponsored by, or endorsed by any professional sports team, league, or rights holder.',
  },
  {
    question: 'Where does the money go?',
    answer:
      'Donations on FundRazr and auction proceeds on Zeffy (0% platform fees) fund build materials, local Seattle artist compensation, documentation, and the First 12 project at New World Kids. Gifts are tax-deductible through Humanitarian Social Innovations (501(c)(3), EIN 46-4779591).',
  },
  {
    question: 'Why are the Before photos and the After concept shown separately?',
    answer:
      'We want supporters and artists to see the real starting Rocky Mountain EDGE 24 unedited, completely separate from our candy-paint and sidecar concept art. Final paint, pinstriping, upholstery, and sidecar metalwork will be crafted by the Seattle artists who join the build.',
  },
  {
    question: 'How does the Zeffy auction work?',
    answer:
      'When the custom build finishes, we will host a Seattle Reveal Night alongside a 7-day online auction on Zeffy. Because Zeffy charges zero platform or card fees for nonprofits, every dollar of the winning bid supports the First 12 project.',
  },
  {
    question: 'Can I support the auction if I am not bidding on the bike?',
    answer:
      'Yes. Alongside the 1-of-1 bike and sidecar auction, we are releasing 50 numbered, artist-signed Exploded-View Art Prints ($75 to $100) on Zeffy at Reveal Night.',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id='faq' className='bg-background text-foreground py-20 lg:py-24 border-b border-border'>
      <div className='mx-auto max-w-3xl px-4 sm:px-6'>
        <div className='mb-10 space-y-2'>
          <h2 className='text-3xl sm:text-4xl font-bold tracking-tight'>Common questions</h2>
          <p className='text-base text-muted-foreground'>
            Anything else? Email{' '}
            <a
              href={`mailto:${campaign.contactEmail}`}
              className='text-blue-600 dark:text-blue-400 font-semibold hover:underline'
            >
              {campaign.contactEmail}
            </a>
            .
          </p>
        </div>

        <div className='space-y-3'>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className='rounded-2xl border border-border bg-surface overflow-hidden'
              >
                <button
                  type='button'
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className='w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left hover:bg-muted/50 transition-colors min-h-[56px]'
                >
                  <span className='text-base sm:text-lg font-semibold text-foreground'>
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden='true'
                    className={`w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className='px-5 sm:px-6 pb-5 pt-1 border-t border-border/70'>
                    <p className='text-sm sm:text-base text-muted-foreground leading-relaxed'>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
