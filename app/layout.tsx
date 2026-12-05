import './globals.css';
import type { Metadata } from 'next';
import { Syne, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { Header } from '@/components/campaign/Header';

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://text-new-world-kids-lowrider-bike.vercel.app'),
  title: 'New World Kids Lowrider Bike Build | nwkids.org First 12 Project',
  description:
    'A real Seattle Rocky Mountain EDGE 24 rebuilt into a candy-painted lowrider with a bolt-on custom sidecar, auctioned on Zeffy (0% fees) to fund nwkids.org and the First 12 project.',
  openGraph: {
    title: 'First 12 Lowrider Bike Build | New World Kids',
    description:
      'One Seattle mountain bike rebuilt into a candy-painted lowrider with a bolt-on custom sidecar to raise $50,000 for nwkids.org and the First 12 project.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'First 12 Lowrider Bike Build | New World Kids',
    description:
      'Spin the 360° 3D lowrider + sidecar concept, sponsor a part on FundRazr, or join the 0%-fee Zeffy collector auction.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakarta.variable}`}
    >
      <body className='bg-background text-foreground font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600'>
        <ThemeProvider attribute='class' defaultTheme='dark' enableSystem disableTransitionOnChange>
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
