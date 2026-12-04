'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { CheckCircle2, MoveHorizontal, ShieldCheck, Wrench } from 'lucide-react';

const Bike3DStudio = dynamic(() => import('./Bike3DStudio').then((m) => m.Bike3DStudio), {
  ssr: false,
  loading: () => (
    <div className='aspect-[16/9] w-full rounded-3xl border border-white/12 bg-[#080c14] flex items-center justify-center text-slate-300 text-sm'>
      Loading 360° interactive Blender 3D studio...
    </div>
  ),
});

type VisionMode = 'studio3d' | 'exploded' | 'compare' | 'finished' | 'blueprint';

interface ExplodedHotspot {
  id: string;
  pill: string;
  label: string;
  maker: string;
  detail: string;
  sponsorText: string;
  x: number;
  y: number;
}

const HOTSPOTS: ExplodedHotspot[] = [
  {
    id: 'frame',
    pill: 'Frame',
    label: 'Candy-Painted 6061 Aluminum Frame',
    maker: 'Candy Painter and Pinstriper',
    detail:
      'Media-blast the Rocky Mountain EDGE 24 aluminum frame, lay self-etching alloy primer, metallic silver basecoat, translucent candy cobalt blue, hand pinstripes, and 2K automotive clearcoat.',
    sponsorText: 'Sponsor Paint ($100)',
    x: 47,
    y: 41,
  },
  {
    id: 'sidecar',
    pill: 'Sidecar',
    label: 'Bolt-On Chromoly Sidecar',
    maker: 'TIG Welder and Upholsterer',
    detail:
      'Welded 1-inch chromoly steel subframe attached to the aluminum frame via three urethane-lined split clamps (zero welding on the aluminum tubes), topped with a candy-painted mini tub, cushion, and spoked third wheel.',
    sponsorText: 'Sponsor Sidecar ($500)',
    x: 75,
    y: 77,
  },
  {
    id: 'fork',
    pill: 'Fork & Bars',
    label: 'Front Fork and High-Rise Bars',
    maker: 'Chrome Finisher and Mechanic',
    detail:
      'Shown here with the stripped front fork and high-rise chrome cruiser bars; makers can polish and detail the stock 1-1/8 inch fork or swap in a chrome springer fork for the final lowrider stance.',
    sponsorText: 'Sponsor Hardware ($25+)',
    x: 34,
    y: 52,
  },
  {
    id: 'wheels',
    pill: 'Wheels',
    label: '24-Inch Whitewall Spoked Wheels',
    maker: 'Wheel Builder',
    detail:
      'Chrome spoked 24-inch wheels with crisp whitewall tires front and rear, paired with a matched spoked sidecar wheel while keeping full braking and rideability.',
    sponsorText: 'Sponsor Spokes ($25)',
    x: 20,
    y: 64,
  },
  {
    id: 'saddle',
    pill: 'Saddle',
    label: 'Quilted Saddle and Chrome Post',
    maker: 'Custom Upholsterer',
    detail:
      'Diamond-stitched custom saddle on a polished chrome seatpost (upgradable to a lowrider banana saddle and axle-mounted sissy bar), color-matched to the sidecar interior cushion.',
    sponsorText: 'Sponsor Upholstery ($100)',
    x: 57,
    y: 20,
  },
  {
    id: 'drivetrain',
    pill: 'Drivetrain',
    label: 'Crankset, Chainring, and Pedals',
    maker: 'Seattle Bike Mechanic',
    detail:
      'Rebuild the bottom bracket, chainring, crank arms, and platform pedals so the collector receives a tuned, smooth-riding bicycle.',
    sponsorText: 'Sponsor Tune-Up ($25)',
    x: 53,
    y: 69,
  },
];

const FABRICATION_SPECS = [
  {
    title: 'Zero Welds on the Aluminum Frame',
    body: 'Because the Rocky Mountain EDGE 24 uses a heat-treated 6061-T6 aluminum frame, we never weld steel brackets to the bike. Our Seattle fabricator builds a 1-inch chromoly steel sidecar chassis that mounts with three CNC-machined, urethane-lined split clamps at the seat tube, down tube, and rear dropout. It is structurally rigid, safe to ride, and completely detachable for transport.',
  },
  {
    title: 'Four-Stage Candy Paint on 6061 Alloy',
    body: 'Aluminum requires proper adhesion chemistry: gentle media blast, self-etching epoxy primer, silver metallic flake basecoat, translucent candy cobalt coats, hand-laid silver pinstriping, and 2K automotive urethane clearcoat for museum-grade depth.',
  },
  {
    title: 'Standard 1-1/8" Fork & 24" Wheel Fitment',
    body: 'The EDGE 24 headtube accepts standard 1-1/8 inch threadless cruiser or springer forks, high-rise chrome bars, and 24-inch 72-spoke whitewall wheels. The rear axle dropout supports both the chrome sissy bar and the lower sidecar strut.',
  },
  {
    title: 'Transparent Seattle Shop Budget',
    body: 'Estimated build materials run $3,600 to $5,100 (wheels, fork, chrome, candy paint, chromoly tubing, clamps, and upholstery), offset by local Seattle shop sponsors and in-kind donations so over 90% of our $50,000 target funds nwkids.org and the First 12 project.',
  },
];

const BEFORE_URL =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8761.JPEG-l1RA55MqwmUxyvpnIyaJiNqHzF0e3A.jpeg';

export function VisionShowcase() {
  const [mode, setMode] = useState<VisionMode>('studio3d');
  const [activeId, setActiveId] = useState<string>('sidecar');
  const [sliderPercent, setSliderPercent] = useState<number>(52);

  const activeHotspot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  return (
    <section
      id='vision'
      className='bg-[#0b0e15] text-[#f4f6fa] py-20 lg:py-28 border-b border-white/10 scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 space-y-10'>
        <div className='flex flex-col xl:flex-row xl:items-end justify-between gap-6'>
          <div className='max-w-2xl space-y-3'>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-white'>
              After: the candy-paint and sidecar vision.
            </h2>
            <p className='text-base sm:text-lg text-slate-300 leading-relaxed'>
              Explore the exploded parts breakdown, slide between the real starting bike and the concept vision, or review the exact engineering blueprint proving how Seattle makers will build it.
            </p>
          </div>

          {/* Balanced grid on mobile, single horizontal capsule on sm+ */}
          <div
            role='tablist'
            aria-label='Concept view mode'
            className='grid grid-cols-2 sm:inline-flex sm:flex-nowrap shrink-0 items-center gap-1 p-1.5 rounded-3xl sm:rounded-full bg-white/8 border border-white/12 w-full sm:w-auto'
          >
            {(
              [
                { id: 'studio3d', label: '360° 3D' },
                { id: 'exploded', label: 'Exploded' },
                { id: 'compare', label: 'Before & After' },
                { id: 'finished', label: 'Finished' },
                { id: 'blueprint', label: 'How It Is Built' },
              ] as const
            ).map((tab) => {
              const selected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type='button'
                  role='tab'
                  aria-selected={selected}
                  onClick={() => setMode(tab.id)}
                  className={`min-h-[42px] px-3.5 sm:px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all active:scale-95 ${
                    selected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* MODE 0: 360° INTERACTIVE BLENDER-BUILT 3D STUDIO */}
        {mode === 'studio3d' && <Bike3DStudio />}

        {/* MODE 1: PHOTOREAL EXPLODED TEARDOWN WITH INTERACTIVE HOTSPOTS */}
        {mode === 'exploded' && (
          <div className='space-y-6'>
            <div className='relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/12 bg-[#080a0f]'>
              <Image
                src='/assets/bike/concepts/lowrider-exploded-teardown.jpg'
                alt='Photoreal studio exploded view teardown of the candy-blue lowrider bike and custom mini sidecar'
                fill
                loading='eager'
                sizes='(max-width: 768px) 100vw, 1200px'
                quality={88}
                className='object-cover'
              />

              {HOTSPOTS.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type='button'
                    onClick={() => setActiveId(spot.id)}
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={active}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 font-bold text-sm transition-all active:scale-95 ${
                      active
                        ? 'bg-blue-600 border-white text-white scale-110 shadow-lg'
                        : 'bg-[#0b0e15]/85 border-white/75 text-white hover:bg-blue-600 hover:border-white'
                    }`}
                  >
                    +
                  </button>
                );
              })}
            </div>

            <div className='rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-7 space-y-5'>
              {/* Balanced 3x2 mobile / 6-across desktop pill strip */}
              <div className='grid grid-cols-3 sm:flex sm:flex-wrap gap-2'>
                {HOTSPOTS.map((spot) => {
                  const active = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type='button'
                      onClick={() => setActiveId(spot.id)}
                      className={`min-h-[42px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap transition-all active:scale-95 ${
                        active
                          ? 'bg-blue-600 border-blue-500 text-white'
                          : 'bg-white/5 border-white/12 text-slate-300 hover:text-white hover:border-white/30'
                      }`}
                    >
                      {spot.pill}
                    </button>
                  );
                })}
              </div>

              <div className='flex flex-col md:flex-row md:items-center justify-between gap-5 pt-4 border-t border-white/10'>
                <div className='space-y-1.5 max-w-2xl'>
                  <div className='inline-flex items-center gap-2 text-xs font-semibold text-blue-400'>
                    <Wrench className='w-3.5 h-3.5' />
                    Seattle Craft Needed: {activeHotspot.maker}
                  </div>
                  <h3 className='text-xl sm:text-2xl font-bold text-white'>
                    {activeHotspot.label}
                  </h3>
                  <p className='text-sm sm:text-base text-slate-300 leading-relaxed'>
                    {activeHotspot.detail}
                  </p>
                </div>

                <div className='flex flex-col sm:flex-row gap-2.5 shrink-0'>
                  <a
                    href='#build'
                    className='inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95'
                  >
                    {activeHotspot.sponsorText}
                  </a>
                  <button
                    type='button'
                    onClick={() => setMode('blueprint')}
                    className='inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-full border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-all active:scale-95'
                  >
                    Read Fabrication Spec
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: INTERACTIVE BEFORE / AFTER DRAG SLIDER */}
        {mode === 'compare' && (
          <div className='space-y-5'>
            <div className='relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/12 bg-[#080a0f] select-none'>
              <Image
                src='/assets/bike/concepts/lowrider-sidecar-concept.jpg'
                alt='Concept vision of the finished candy-cobalt-blue lowrider bike with custom sidecar'
                fill
                loading='eager'
                sizes='(max-width: 768px) 100vw, 1200px'
                quality={88}
                className='object-cover'
              />

              <div
                className='absolute inset-0 overflow-hidden'
                style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
              >
                <Image
                  src={BEFORE_URL}
                  alt='Real starting Rocky Mountain EDGE 24 bike before customization'
                  fill
                  loading='eager'
                  sizes='(max-width: 768px) 100vw, 1200px'
                  quality={88}
                  className='object-cover'
                />
              </div>

              <div
                aria-hidden='true'
                style={{ left: `${sliderPercent}%` }}
                className='pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-md'
              >
                <div className='absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-slate-950 shadow-lg flex items-center justify-center'>
                  <MoveHorizontal className='w-5 h-5' />
                </div>
              </div>

              <span className='pointer-events-none absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/75 border border-white/15 text-xs font-semibold text-white'>
                Before: Real Bike
              </span>
              <span className='pointer-events-none absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-blue-600/90 text-xs font-semibold text-white'>
                After: Concept Vision
              </span>

              <input
                type='range'
                min={5}
                max={95}
                value={sliderPercent}
                onChange={(e) => setSliderPercent(Number(e.target.value))}
                aria-label='Compare real bike before and concept build after'
                className='absolute inset-0 w-full h-full opacity-0 cursor-ew-resize'
              />
            </div>

            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-300'>
              <span>Drag left or right to compare the real starting bike against the candy-paint and sidecar concept.</span>
              <span className='text-slate-400'>Concept art, not final build photography</span>
            </div>
          </div>
        )}

        {/* MODE 3: FULL FINISHED CONCEPT STUDIO VIEW */}
        {mode === 'finished' && (
          <div className='space-y-6'>
            <div className='relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/12 bg-[#080a0f]'>
              <Image
                src='/assets/bike/concepts/lowrider-sidecar-concept.jpg'
                alt='Studio concept rendering of the candy-cobalt-blue lowrider bike and matching sidecar'
                fill
                loading='eager'
                sizes='(max-width: 768px) 100vw, 1200px'
                quality={88}
                className='object-cover'
              />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8'>
              <div className='space-y-2'>
                <h3 className='text-xl font-bold text-white'>Candy Cobalt, Chrome, and Detachable Sidecar</h3>
                <p className='text-sm sm:text-base text-slate-300 leading-relaxed'>
                  Keeps the compact 24-inch geometry of the Rocky Mountain EDGE 24 while adding deep metallic candy paint, silver pinstriping, whitewall spoked wheels, and a bolt-on custom sidecar fabricated in Seattle.
                </p>
              </div>
              <div className='flex flex-col sm:flex-row items-stretch sm:items-center md:justify-end gap-3'>
                <a
                  href='#build'
                  className='inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95'
                >
                  Join as a Maker
                </a>
                <a
                  href='#auction'
                  className='inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-all active:scale-95'
                >
                  Join Zeffy Auction List
                </a>
              </div>
            </div>
          </div>
        )}

        {/* MODE 4: REAL FABRICATION FEASIBILITY BLUEPRINT */}
        {mode === 'blueprint' && (
          <div className='space-y-6'>
            <div className='rounded-3xl bg-blue-600/12 border border-blue-500/30 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4'>
              <div className='space-y-1.5 max-w-2xl'>
                <div className='inline-flex items-center gap-2 text-sm font-semibold text-blue-300'>
                  <ShieldCheck className='w-4 h-4' />
                  Engineered for Real Seattle Shop Fabrication
                </div>
                <p className='text-sm sm:text-base text-slate-200 leading-relaxed'>
                  Every modification is verified for a heat-treated 6061-T6 aluminum Rocky Mountain EDGE 24 frame: zero unsafe welding on alloy tubes, standard bicycle fitment, and reversible bolt-on sidecar mounting.
                </p>
              </div>
              <a
                href='#build'
                className='inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95 shrink-0'
              >
                Apply as a Fabricator
              </a>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
              {FABRICATION_SPECS.map((spec) => (
                <div
                  key={spec.title}
                  className='rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 space-y-3'
                >
                  <div className='flex items-start gap-2.5'>
                    <CheckCircle2 className='w-5 h-5 text-blue-400 shrink-0 mt-0.5' />
                    <h3 className='text-lg sm:text-xl font-bold text-white'>{spec.title}</h3>
                  </div>
                  <p className='text-sm sm:text-base text-slate-300 leading-relaxed'>
                    {spec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
