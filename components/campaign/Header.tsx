'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { campaign } from '@/config/campaign';
import { First12Wordmark } from './First12Wordmark';

const emptySubscribe = () => () => {};

export function Header() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const navLinks = [
    { label: 'The Bike', href: '#bike' },
    { label: 'The Vision', href: '#vision' },
    { label: 'Join the Build', href: '#build' },
    { label: 'Auction', href: '#auction' },
  ];

  return (
    <header className='sticky top-0 z-50 w-full border-b border-border/80 bg-background/92 backdrop-blur-md'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6'>
        <div className='grid grid-cols-[auto_1fr_auto] h-[76px] items-center gap-4'>
          {/* Left: FIRST 12 Wordmark */}
          <Link
            href='#'
            aria-label='First 12 by New World Kids — Back to top'
            className='inline-flex items-center gap-3 min-h-[44px] pr-2 transition-opacity hover:opacity-90'
          >
            <First12Wordmark size='sm' />
            <span className='hidden xl:inline-block pl-3 border-l border-border text-xs font-medium text-muted-foreground'>
              nwkids.org
            </span>
          </Link>

          {/* Center: Clean 4-link navigation */}
          <nav
            aria-label='Primary'
            className='hidden md:flex items-center justify-center gap-1'
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className='px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors whitespace-nowrap'
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Circular theme toggle + sculptural oval Donate CTA */}
          <div className='flex items-center justify-end gap-2.5'>
            <button
              type='button'
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className='inline-flex items-center justify-center w-11 h-11 rounded-full border border-border bg-surface hover:bg-muted transition-all active:scale-95'
              aria-label='Toggle theme'
            >
              {mounted && resolvedTheme === 'dark' ? (
                <Sun className='w-4 h-4 text-foreground' />
              ) : (
                <Moon className='w-4 h-4 text-foreground' />
              )}
            </button>

            <a
              href={campaign.donationUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95 whitespace-nowrap'
            >
              Donate
              <ArrowUpRight className='w-3.5 h-3.5' />
            </a>

            <button
              type='button'
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className='md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-border bg-surface hover:bg-muted transition-all active:scale-95'
              aria-label='Toggle menu'
              aria-expanded={isMenuOpen}
              aria-controls='mobile-campaign-nav'
            >
              {isMenuOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <nav
            id='mobile-campaign-nav'
            aria-label='Mobile navigation'
            className='md:hidden pb-5 pt-3 border-t border-border space-y-1.5'
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className='flex items-center min-h-[46px] px-4 py-2 text-base font-medium text-foreground hover:bg-muted rounded-full transition-colors'
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={campaign.donationUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center justify-center gap-2 min-h-[48px] w-full mt-3 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base transition-colors'
              onClick={() => setIsMenuOpen(false)}
            >
              Donate on FundRazr
              <ArrowUpRight className='w-4 h-4' />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
