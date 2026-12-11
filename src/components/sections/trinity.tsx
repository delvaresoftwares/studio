'use client';

import { ArrowRight, Brain, Globe, Layout } from 'lucide-react';
import SectionHeading from '@/components/sections/section-heading';
import { StaggerContainer, StaggerItem } from '@/components/ui/motion';
import { smoothScrollTo } from '@/lib/smooth-scroll';

const pillars = [
  {
    number: '01',
    icon: Globe,
    title: 'E-Solutions',
    description: 'Delivering software and digital products to businesses and start-ups internationally.',
    stat: '12 brand partners',
    cta: 'Meet the clients',
    target: 'clients',
  },
  {
    number: '02',
    icon: Layout,
    title: 'Delvare systems',
    description: 'Running global workflows through our own platforms — billing, inventory and publishing.',
    stat: '4 products live',
    cta: 'See the products',
    target: 'products',
  },
  {
    number: '03',
    icon: Brain,
    title: 'Innovations',
    description:
      'Researching software-hardware systems that automate almost everything a company does digitally.',
    stat: 'Research in progress',
    cta: 'Talk to us',
    target: null,
  },
];

export default function TrinitySection() {
  return (
    <section id="trinity" className="section-pad bg-white">
      <div className="page-shell">
        <SectionHeading
          eyebrow="05 — Direction"
          title="Three pillars, one direction."
          description="Client work, our own platforms and long-horizon research reinforce each other. Everything we learn in one pillar lands in the other two."
        />

        <StaggerContainer as="ol" staggerDelay={0.1} className="grid gap-10 md:grid-cols-3 md:gap-8">
          {pillars.map(({ number, icon: Icon, title, description, stat, cta, target }) => (
            <StaggerItem key={number} as="li">
              <div className="flex h-full flex-col border-t border-border pt-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-muted-foreground/60">
                      {number}
                    </span>
                    <Icon className="h-5 w-5 text-primary-ink" aria-hidden />
                  </div>

                  <h3 className="mt-6 font-headline text-xl font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{description}</p>

                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-ink">
                    {stat}
                  </p>

                  {target ? (
                    <button
                      type="button"
                      onClick={() => smoothScrollTo(`#${target}`)}
                      className="group mt-6 inline-flex items-center gap-1.5 self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary-ink"
                    >
                      {cta}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('open-contact-form', { detail: { type: 'contact' } })
                        )
                      }
                      className="group mt-6 inline-flex items-center gap-1.5 self-start text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary-ink"
                    >
                      {cta}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
