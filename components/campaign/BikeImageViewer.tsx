'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BIKE_IMAGES = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8761.JPEG-l1RA55MqwmUxyvpnIyaJiNqHzF0e3A.jpeg',
    caption: 'Complete Side View',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8762.JPEG-VjwGSYZer9kcby0qLUhpFLCLcJ0c1Z.jpeg',
    caption: 'Bike Stand Profile',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8764.JPEG-7XTvjYwqasYQI9pzA1c2oIYMTjsIbo.jpeg',
    caption: 'Front Assembly Detail',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8765.JPEG-9WKzrZVi5FFlEWU0oghy886q8f8Uk6.jpeg',
    caption: 'Wheel Assembly Close-up',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8766.JPEG-bClCJDV8HPQhgMVksl8NC6RmLMBJL4.jpeg',
    caption: 'Rear Wheel Detail',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8767.JPEG-3ih0T56AEZrdlpvCM3KBCB3zZFNRTw.jpeg',
    caption: 'Wheel Hub Spokes',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8769.JPEG-CnCcE7N7WiWQ9cDUSJPxOxLX0FKxDT.jpeg',
    caption: 'Rear Wheel Profile',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8770.JPEG-hmiSgeOTZ7wWh5KtoMWAJSMGta4Gbw.jpeg',
    caption: 'Frame & Crankset Detail',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8771.JPEG-VCGyxbWzWjSSbOOrqriBxzX6n4mBID.jpeg',
    caption: 'Rear Dropout Detail',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8772.JPEG-y1Ucqbk5v4ITPliQQwMnmQEMfDGmn1.jpeg',
    caption: 'Crankset Assembly',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8773.JPEG-bx9eyRg1BDKAas4LrFDbHOcIRI32II.jpeg',
    caption: 'Frame Joint Close-up',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8780.JPEG-lxlhImWxPPaTLj2xLEq9GmwWQ6mrZW.jpeg',
    caption: 'Fork Blade Detail',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8782.JPEG-bwOZh2u7VXHGcHUs791bxr7vMC45F5.jpeg',
    caption: 'Handlebar Assembly',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8783.JPEG-zbjVuLUcV1LqrDORUGmbPnyA018oRh.jpeg',
    caption: 'Frame Structure',
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8787.JPEG-vfIS1gehuQequ1L6BQTSS4iToqSjYF.jpeg',
    caption: 'Headtube & Branding',
  },
];

export function BikeImageViewer() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? BIKE_IMAGES.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === BIKE_IMAGES.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className='w-full space-y-5'>
      {/* Main Display */}
      <div className='relative aspect-[4/3] lg:aspect-video bg-muted rounded-2xl overflow-hidden border border-border'>
        <Image
          src={BIKE_IMAGES[currentIndex].url}
          alt={`Real Rocky Mountain EDGE 24 — ${BIKE_IMAGES[currentIndex].caption}`}
          fill
          sizes='(max-width: 1024px) 100vw, 1200px'
          quality={85}
          className='object-contain p-3 sm:p-6'
        />

        <div className='absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur border border-border text-xs font-semibold text-foreground'>
          Real Workshop Photo • {currentIndex + 1} / {BIKE_IMAGES.length}
        </div>

        {/* Navigation Buttons */}
        <button
          type='button'
          onClick={goToPrevious}
          className='absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-background/90 hover:bg-background border border-border rounded-full transition-colors'
          aria-label='Previous image'
        >
          <ChevronLeft className='w-5 h-5 text-foreground' />
        </button>

        <button
          type='button'
          onClick={goToNext}
          className='absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-background/90 hover:bg-background border border-border rounded-full transition-colors'
          aria-label='Next image'
        >
          <ChevronRight className='w-5 h-5 text-foreground' />
        </button>

        {/* Caption */}
        <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/70 to-transparent px-4 sm:px-6 py-4'>
          <p className='text-foreground font-semibold text-base sm:text-lg'>
            {BIKE_IMAGES[currentIndex].caption}
          </p>
        </div>
      </div>

      {/* Thumbnail Grid */}
      <div className='grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-15 gap-2'>
        {BIKE_IMAGES.map((image, index) => (
          <button
            key={image.url}
            type='button'
            onClick={() => setCurrentIndex(index)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
              index === currentIndex
                ? 'border-blue-600 ring-2 ring-blue-600/30'
                : 'border-border hover:border-foreground/40'
            }`}
            aria-label={`View ${image.caption}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          >
            <Image
              src={image.url}
              alt={image.caption}
              fill
              sizes='80px'
              quality={60}
              className='object-cover'
            />
          </button>
        ))}
      </div>
    </div>
  );
}
