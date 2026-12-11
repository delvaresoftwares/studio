import { Eye, Quote, Target } from 'lucide-react';
import SectionHeading from '@/components/sections/section-heading';
import { FadeIn } from '@/components/ui/motion';

const cards = [
  {
    number: '01',
    icon: Eye,
    title: 'Our vision',
    body: (
      <>
        To be the <strong className="font-semibold text-foreground">#pioneer</strong> of technological{' '}
        <strong className="font-semibold text-foreground">evolution</strong> — engineering computing{' '}
        <strong className="font-semibold text-foreground">hardware and software</strong> that acts as
        an entire company, letting founders and C-suites automate their pipeline, deployment and
        maintenance across every digital aspect.
      </>
    ),
    tags: ['Automation-first', 'End to end', 'Hardware + software'],
  },
  {
    number: '02',
    icon: Target,
    title: 'Our mission',
    body: (
      <>
        To empower <strong className="font-semibold text-foreground">businesses</strong> and{' '}
        <strong className="font-semibold text-foreground">start-ups</strong> with radiant{' '}
        <strong className="font-semibold text-primary-ink">#technology</strong> that drives{' '}
        <strong className="font-semibold text-foreground">innovation</strong>,{' '}
        <strong className="font-semibold text-foreground">efficiency</strong> and{' '}
        <strong className="font-semibold text-foreground">growth</strong> in the digital age.
      </>
    ),
    tags: ['Innovation', 'Efficiency', 'Radiant growth'],
  },
];

export default function VisionSection() {
  return (
    <section id="vision" className="section-pad bg-surface">
      <div className="page-shell">
        <SectionHeading
          eyebrow="04 — Our motto"
          title="Vision and mission, in plain terms."
          description="We analyse how your business actually works, then build the smallest system that can carry the whole operation — and keep carrying it."
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {cards.map(({ number, icon: Icon, title, body, tags }, index) => (
            <FadeIn key={number} delay={0.08 * index} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary-ink/10 bg-secondary/70 text-primary-ink">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-muted-foreground/60">
                    {number}
                  </span>
                </div>

                <h3 className="mt-6 font-headline text-xl font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {body}
                </p>

                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-surface px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <figure className="mt-10 max-w-3xl border-l-2 border-primary-ink/30 pl-5 sm:mt-12 sm:pl-6">
            <Quote className="mb-3 h-5 w-5 text-primary-ink/40" aria-hidden />
            <blockquote className="font-headline text-xl font-medium leading-snug tracking-[-0.01em] text-foreground sm:text-2xl">
              The perfect and optimal solution, built to last a lifetime.
            </blockquote>
            <figcaption className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Grow ahead of the curve — Delvare
            </figcaption>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
