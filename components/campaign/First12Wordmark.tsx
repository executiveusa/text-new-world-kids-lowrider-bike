'use client';

interface First12WordmarkProps {
  showSubline?: boolean;
  size?: 'sm' | 'lg';
}

export function First12Wordmark({ showSubline = false, size = 'sm' }: First12WordmarkProps) {
  const isLarge = size === 'lg';

  return (
    <span className='inline-flex flex-col leading-none select-none'>
      <span className='inline-flex items-baseline gap-1.5'>
        <span
          className={`font-display font-extrabold uppercase tracking-[-0.04em] text-foreground ${
            isLarge ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-[1.35rem]'
          }`}
        >
          FIRST
        </span>
        <span
          className={`inline-flex items-center justify-center rounded-full bg-blue-600 text-white font-display font-extrabold tracking-[-0.04em] ${
            isLarge ? 'px-3 py-0.5 text-xl sm:text-2xl' : 'px-2.5 py-0.5 text-base sm:text-lg'
          }`}
        >
          12
        </span>
      </span>
      {showSubline && (
        <span className='mt-1.5 text-xs font-medium text-muted-foreground tracking-normal'>
          New World Kids · nwkids.org
        </span>
      )}
    </span>
  );
}
