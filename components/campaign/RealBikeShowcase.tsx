'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const REAL_BIKE_PHOTOS = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8761.JPEG-l1RA55MqwmUxyvpnIyaJiNqHzF0e3A.jpeg',
    label: 'Complete Side View',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8762.JPEG-VjwGSYZer9kcby0qLUhpFLCLcJ0c1Z.jpeg',
    label: 'Workshop Stand Profile',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8764.JPEG-7XTvjYwqasYQI9pzA1c2oIYMTjsIbo.jpeg',
    label: 'Front Assembly',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8765.JPEG-9WKzrZVi5FFlEWU0oghy886q8f8Uk6.jpeg',
    label: 'Wheel Assembly',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8766.JPEG-bClCJDV8HPQhgMVksl8NC6RmLMBJL4.jpeg',
    label: 'Rear Wheel',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8767.JPEG-3ih0T56AEZrdlpvCM3KBCB3zZFNRTw.jpeg',
    label: 'Hub and Spokes',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8769.JPEG-CnCcE7N7WiWQ9cDUSJPxOxLX0FKxDT.jpeg',
    label: 'Rear Wheel Profile',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8770.JPEG-hmiSgeOTZ7wWh5KtoMWAJSMGta4Gbw.jpeg',
    label: 'Frame and Crankset',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8771.JPEG-VCGyxbWzWjSSbOOrqriBxzX6n4mBID.jpeg',
    label: 'Rear Dropout',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8772.JPEG-y1Ucqbk5v4ITPliQQwMnmQEMfDGmn1.jpeg',
    label: 'Crankset Assembly',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8773.JPEG-bx9eyRg1BDKAas4LrFDbHOcIRI32II.jpeg',
    label: 'Frame Joint',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8780.JPEG-lxlhImWxPPaTLj2xLEq9GmwWQ6mrZW.jpeg',
    label: 'Fork Blade',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8782.JPEG-bwOZh2u7VXHGcHUs791bxr7vMC45F5.jpeg',
    label: 'Handlebar Assembly',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8783.JPEG-zbjVuLUcV1LqrDORUGmbPnyA018oRh.jpeg',
    label: 'Frame Structure',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8787.JPEG-vfIS1gehuQequ1L6BQTSS4iToqSjYF.jpeg',
    label: 'Headtube and Branding',
  },
];

export function RealBikeShowcase() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? REAL_BIKE_PHOTOS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === REAL_BIKE_PHOTOS.length - 1 ? 0 : i + 1));

  return (
    <section
      id='bike'
      className='bg-muted/45 text-foreground py-20 lg:py-28 border-b border-border scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 items-start'>
          {/* Large real workshop photo */}
          <div className='lg:col-span-7'>
            <div className='relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-border bg-surface'>
              <Image
                src={REAL_BIKE_PHOTOS[index].url}
                alt={`Rocky Mountain EDGE 24 workshop photograph: ${REAL_BIKE_PHOTOS[index].label}`}
                fill
                sizes='(max-width: 1024px) 100vw, 58vw'
                quality={88}
                className='object-contain p-3 sm:p-5'
              />

              <div className='absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-background/90 backdrop-blur border border-border text-xs font-semibold text-foreground'>
                Before: Real Bike ({index + 1} of {REAL_BIKE_PHOTOS.length})
              </div>

              <button
                type='button'
                onClick={prev}
                aria-label='Previous workshop photo'
                className='absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/90 hover:bg-background border border-border flex items-center justify-center transition-transform active:scale-95'
              >
                <ChevronLeft className='w-5 h-5 text-foreground' />
              </button>

              <button
                type='button'
                onClick={next}
                aria-label='Next workshop photo'
                className='absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/90 hover:bg-background border border-border flex items-center justify-center transition-transform active:scale-95'
              >
                <ChevronRight className='w-5 h-5 text-foreground' />
              </button>
            </div>
          </div>

          {/* Right: Documentary context + 15-thumbnail selector */}
          <div className='lg:col-span-5 space-y-6'>
            <div className='space-y-3'>
              <h2 className='text-3xl sm:text-4xl font-bold tracking-tight'>
                Before: the real Rocky Mountain EDGE 24.
              </h2>
              <p className='text-base text-muted-foreground leading-relaxed'>
                Gifted to our crew during a Seattle family move, this 24-inch aluminum mountain bike is now the canvas for our First 12 fundraiser. Every weld, fork blade, and wheel is photographed unedited in our workshop before disassembly begins.
              </p>
            </div>

            <div className='flex items-center justify-between text-sm py-3 border-y border-border'>
              <span className='font-medium text-foreground'>{REAL_BIKE_PHOTOS[index].label}</span>
              <span className='text-muted-foreground'>
                {index + 1} of {REAL_BIKE_PHOTOS.length}
              </span>
            </div>

            <div className='grid grid-cols-5 gap-2.5'>
              {REAL_BIKE_PHOTOS.map((photo, i) => (
                <button
                  key={photo.url}
                  type='button'
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${photo.label}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all active:scale-95 ${
                    i === index
                      ? 'border-blue-600 ring-2 ring-blue-600/25'
                      : 'border-border hover:border-foreground/40'
                  }`}
                >
                  <Image
                    src={photo.url}
                    alt={photo.label}
                    fill
                    sizes='84px'
                    quality={60}
                    className='object-cover'
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
