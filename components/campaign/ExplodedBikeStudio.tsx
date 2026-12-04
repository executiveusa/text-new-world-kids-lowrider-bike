'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Layers, RotateCw, Sparkles, Wrench } from 'lucide-react';
import { PAINT_FINISHES, type BikePartId } from './Bike3D';

const Bike3D = dynamic(() => import('./Bike3D').then((m) => m.Bike3D), {
  ssr: false,
  loading: () => (
    <div className='w-full h-[380px] sm:h-[460px] lg:h-[520px] rounded-2xl border border-border bg-slate-950 flex items-center justify-center text-slate-300 text-sm'>
      Loading interactive 3D exploded studio...
    </div>
  ),
});

const PART_DETAILS: Record<
  BikePartId,
  {
    label: string;
    artistRole: string;
    vision: string;
    sponsorLabel: string;
  }
> = {
  frame: {
    label: 'Candy-Painted Frame',
    artistRole: 'Candy Painter & Pinstriper',
    vision:
      'Strip the Rocky Mountain EDGE 24 aluminum frame, lay silver metallic basecoat, deep translucent candy color, hand pinstriping, and multi-stage clearcoat.',
    sponsorLabel: 'Sponsor Paint ($100)',
  },
  sidecar: {
    label: 'Custom Welded Sidecar',
    artistRole: 'TIG Welder, Metalworker & Upholsterer',
    vision:
      'Fabricate a detachable tubular chrome subframe and curved candy-painted mini sidecar with a matching tucked cushion and spoked third wheel.',
    sponsorLabel: 'Sponsor Sidecar ($500)',
  },
  forkAndBars: {
    label: 'Chrome Fork & Lowrider Bars',
    artistRole: 'Chrome Finisher & Bike Mechanic',
    vision:
      'Refinish the front assembly with polished chrome truss accents and sweeping cruiser bars so the stance reads unmistakably lowrider.',
    sponsorLabel: 'Sponsor Hardware ($25+)',
  },
  frontWheel: {
    label: 'Front Spoked Wheel',
    artistRole: 'Wheel Builder',
    vision:
      'Trued chrome rim, gleaming spokes, and whitewall tire treatment to balance classic lowrider style with the mountain bike proportions.',
    sponsorLabel: 'Sponsor Spokes ($25)',
  },
  rearWheel: {
    label: 'Rear Drive Wheel',
    artistRole: 'Wheel Builder & Mechanic',
    vision:
      'Matched rear chrome rim and whitewall tire built to handle the added balance of the detachable sidecar.',
    sponsorLabel: 'Sponsor Spokes ($25)',
  },
  drivetrain: {
    label: 'Crank & Drivetrain',
    artistRole: 'Bike Mechanic',
    vision:
      'Cleaned, polished, and tuned crankset and chainring so the finished art piece remains a fully functional rideable bicycle.',
    sponsorLabel: 'Sponsor Tune-Up ($25)',
  },
  saddle: {
    label: 'Upholstered Saddle & Sissy Bar',
    artistRole: 'Custom Upholsterer',
    vision:
      'Diamond-stitched lowrider saddle with color-matched piping and a chrome rear sissy bar echoing the sidecar upholstery.',
    sponsorLabel: 'Sponsor Upholstery ($100)',
  },
};

export function ExplodedBikeStudio() {
  const [explodePercent, setExplodePercent] = useState(35);
  const [finishId, setFinishId] = useState(PAINT_FINISHES[0].id);
  const [showSidecar, setShowSidecar] = useState(true);
  const [selectedPart, setSelectedPart] = useState<BikePartId>('sidecar');
  const [autoRotate, setAutoRotate] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setAutoRotate(false);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const currentFinish =
    PAINT_FINISHES.find((f) => f.id === finishId) ?? PAINT_FINISHES[0];
  const activePart = PART_DETAILS[selectedPart];

  return (
    <div className='space-y-6'>
      {/* 3D Canvas + Floating Badges */}
      <div className='relative'>
        <Bike3D
          explodeAmount={explodePercent / 100}
          finish={currentFinish}
          showSidecar={showSidecar}
          selectedPart={selectedPart}
          onSelectPart={(part) => setSelectedPart(part)}
          autoRotate={autoRotate}
          reducedMotion={reducedMotion}
        />

        {/* Top-left honesty badge */}
        <div className='pointer-events-none absolute top-3 left-3 flex flex-wrap gap-2'>
          <span className='px-3 py-1 rounded-full bg-slate-950/85 border border-white/15 text-xs font-semibold text-white backdrop-blur'>
            Interactive 3D Concept — Exploded View
          </span>
          <span className='hidden sm:inline-flex px-3 py-1 rounded-full bg-blue-600/90 text-xs font-semibold text-white'>
            Drag to Rotate • Click Any Part
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 bg-background border border-border rounded-2xl p-4 sm:p-6'>
        {/* Explode Slider */}
        <div className='lg:col-span-5 space-y-2'>
          <div className='flex items-center justify-between gap-2'>
            <label
              htmlFor='explode-slider'
              className='text-sm font-semibold text-foreground flex items-center gap-2'
            >
              <Layers className='w-4 h-4 text-blue-600 dark:text-blue-400' />
              Explode Assembly: <span className='font-mono'>{explodePercent}%</span>
            </label>
            <button
              type='button'
              onClick={() => setExplodePercent((prev) => (prev > 50 ? 0 : 100))}
              className='min-h-[36px] px-3 py-1 text-xs font-semibold rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors'
            >
              {explodePercent > 50 ? 'Reassemble' : 'Take It Apart'}
            </button>
          </div>
          <input
            id='explode-slider'
            type='range'
            min={0}
            max={100}
            step={1}
            value={explodePercent}
            onChange={(e) => setExplodePercent(Number(e.target.value))}
            className='w-full h-3 accent-blue-600 cursor-pointer'
            aria-label='Exploded view separation percentage'
          />
          <div className='flex justify-between text-[11px] text-muted-foreground'>
            <span>Assembled</span>
            <span>Exploded Teardown</span>
          </div>
        </div>

        {/* Candy Paint Switcher */}
        <div className='lg:col-span-4 space-y-2'>
          <p className='text-sm font-semibold text-foreground flex items-center gap-1.5'>
            <Sparkles className='w-4 h-4 text-blue-600 dark:text-blue-400' />
            Candy Paint Finish
          </p>
          <div className='grid grid-cols-4 gap-2'>
            {PAINT_FINISHES.map((paint) => {
              const active = paint.id === finishId;
              return (
                <button
                  key={paint.id}
                  type='button'
                  onClick={() => setFinishId(paint.id)}
                  aria-pressed={active}
                  title={paint.name}
                  className={`min-h-[44px] rounded-lg border-2 p-1 transition-all flex items-center justify-center ${
                    active
                      ? 'border-blue-600 ring-2 ring-blue-600/30'
                      : 'border-border hover:border-foreground/40'
                  }`}
                >
                  <span
                    className='w-full h-7 rounded-md block'
                    style={{ backgroundImage: paint.swatch }}
                  />
                  <span className='sr-only'>{paint.name}</span>
                </button>
              );
            })}
          </div>
          <p className='text-xs text-muted-foreground'>{currentFinish.name}</p>
        </div>

        {/* Sidecar & Spin Toggles */}
        <div className='lg:col-span-3 flex flex-col justify-between gap-2'>
          <button
            type='button'
            onClick={() => {
              setShowSidecar((prev) => {
                const next = !prev;
                if (!next && selectedPart === 'sidecar') setSelectedPart('frame');
                if (next) setSelectedPart('sidecar');
                return next;
              });
            }}
            aria-pressed={showSidecar}
            className={`min-h-[44px] w-full px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
              showSidecar
                ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                : 'bg-muted text-foreground border-border hover:bg-muted/80'
            }`}
          >
            Sidecar: {showSidecar ? 'Attached' : 'Hidden'}
          </button>

          <button
            type='button'
            onClick={() => setAutoRotate((prev) => !prev)}
            disabled={reducedMotion}
            aria-pressed={autoRotate}
            className='min-h-[44px] w-full px-4 py-2 rounded-lg text-sm font-medium border border-border bg-background hover:bg-muted text-foreground transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50'
          >
            <RotateCw className='w-4 h-4' />
            {reducedMotion ? 'Spin Off (Reduced Motion)' : autoRotate ? 'Pause Spin' : 'Auto-Spin'}
          </button>
        </div>
      </div>

      {/* Part Selector Pills + Selected Assembly Card */}
      <div className='bg-background border border-border rounded-2xl p-5 sm:p-6 space-y-5'>
        <div className='flex flex-wrap gap-2'>
          {(Object.keys(PART_DETAILS) as BikePartId[])
            .filter((id) => showSidecar || id !== 'sidecar')
            .map((partId) => {
              const isSelected = selectedPart === partId;
              return (
                <button
                  key={partId}
                  type='button'
                  onClick={() => {
                    setSelectedPart(partId);
                    if (explodePercent < 40) setExplodePercent(75);
                  }}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-muted text-foreground border-border hover:border-blue-600/50'
                  }`}
                >
                  {PART_DETAILS[partId].label}
                </button>
              );
            })}
        </div>

        <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-border'>
          <div className='space-y-1.5 max-w-2xl'>
            <div className='flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400'>
              <Wrench className='w-3.5 h-3.5' />
              Maker Role Needed: {activePart.artistRole}
            </div>
            <h3 className='text-xl font-bold text-foreground'>{activePart.label}</h3>
            <p className='text-sm text-muted-foreground leading-relaxed'>{activePart.vision}</p>
          </div>
          <div className='flex flex-col sm:flex-row gap-2.5 shrink-0'>
            <a
              href='#donate'
              className='inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm transition-colors'
            >
              {activePart.sponsorLabel}
            </a>
            <a
              href='#artist-application'
              className='inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-border hover:bg-muted text-foreground font-semibold rounded-lg text-sm transition-colors'
            >
              Apply to Craft This
            </a>
          </div>
        </div>
      </div>

      <p className='text-xs text-muted-foreground text-center'>
        Interactive 3D concept model built with open-source Three.js to visualize the candy-paint finish, sidecar attachment, and part breakdown. Final paint, metalwork, and upholstery will be crafted by participating Pacific Northwest artists.
      </p>
    </div>
  );
}
