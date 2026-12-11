import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  /** Editorial chapter label, e.g. "02 — Products". */
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

/**
 * The single section-header pattern used across the landing page: a short
 * chapter label, a large left-aligned title, and an optional supporting
 * paragraph set opposite it. Keeping one pattern is what stops the page from
 * reading like a stack of unrelated blocks.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn('mb-12 md:mb-16', className)}>
      <div className="flex items-center gap-3">
        <span className="h-px w-7 bg-primary-ink/50" aria-hidden />
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-ink">
          {eyebrow}
        </p>
      </div>

      <div
        className={cn(
          'mt-5',
          description &&
            'grid gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-end md:gap-12'
        )}
      >
        <h2 className="text-balance font-headline text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description ? (
          <div className="max-w-md text-sm font-medium leading-relaxed text-muted-foreground sm:text-base md:justify-self-end">
            {description}
          </div>
        ) : null}
      </div>

      {action ? <div className="mt-6">{action}</div> : null}
    </header>
  );
}
