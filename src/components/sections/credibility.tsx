const stats = [
  { value: '2025', label: 'Founded in Kerala' },
  { value: '13', label: 'Brand partners' },
  { value: '04', label: 'Products built & run' },
  { value: '09', label: 'Service lines' },
];

/**
 * A quiet credibility band directly below the hero. It replaces the previous
 * double marquee: same job (give the eye a rest and signal scale) without the
 * decorative noise.
 */
export default function CredibilityBand() {
  return (
    <section
      aria-labelledby="credibility-heading"
      className="border-y border-white/10 bg-[#0b1411] text-white"
    >
      <div className="page-shell py-10 sm:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-xs">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
              Delvare at a glance
            </p>
            <h2
              id="credibility-heading"
              className="mt-3 font-headline text-lg font-semibold leading-snug text-white/90"
            >
              A small studio with a growing body of work.
            </h2>
          </div>

          <dl className="grid w-full grid-cols-2 gap-y-8 sm:grid-cols-4 lg:max-w-2xl">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-white/10 pl-5 lg:pl-6">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-headline text-3xl font-bold tabular-nums tracking-[-0.03em] text-white">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
