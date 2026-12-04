'use client';

import { ExplodedBikeStudio } from './ExplodedBikeStudio';
import { PAINT_FINISHES } from './Bike3D';

export function ConceptGallery() {
  return (
    <section
      id='vision'
      className='bg-muted/40 text-foreground py-20 lg:py-28 border-t border-border scroll-mt-16'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 space-y-14'>
        {/* Section Header */}
        <div className='max-w-3xl'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-4'>
            Part 2 — After (Concept Vision, Not Final Artwork)
          </div>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>
            The Concept Build: Candy Paint, Sidecar &amp; Exploded 3D View
          </h2>
          <p className='text-base sm:text-lg text-muted-foreground leading-relaxed'>
            Slide to take the concept build apart along its mechanical axes, attach or hide the custom lowrider sidecar, and preview candy-paint clearcoat directions. Every part you click shows the Seattle maker skill needed to bring it to life.
          </p>
        </div>

        {/* Interactive 3D Exploded View Studio */}
        <ExplodedBikeStudio />

        {/* Concept Finish Direction Cards */}
        <div className='space-y-6'>
          <div>
            <h3 className='text-2xl sm:text-3xl font-bold mb-2'>Candy Paint &amp; Finish Directions</h3>
            <p className='text-sm sm:text-base text-muted-foreground'>
              Potential aesthetic directions—final color, pinstriping, and sidecar trim will be shaped by collaborating Seattle artists and community feedback.
            </p>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
            {PAINT_FINISHES.map((concept) => (
              <div
                key={concept.id}
                className='bg-background border border-border rounded-2xl overflow-hidden flex flex-col'
              >
                <div
                  className='h-24 w-full'
                  style={{ backgroundImage: concept.swatch }}
                />
                <div className='p-5 flex-grow flex flex-col justify-between space-y-4'>
                  <div>
                    <h4 className='text-lg font-semibold text-foreground mb-1.5'>
                      {concept.name}
                    </h4>
                    <p className='text-sm text-muted-foreground leading-relaxed'>
                      {concept.description}
                    </p>
                  </div>
                  <p className='text-[11px] font-semibold uppercase tracking-wider text-muted-foreground pt-2 border-t border-border'>
                    Concept direction, not final artwork
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
