'use client';

import { ArrowRight, ArrowUpRight, BookOpen, LayoutDashboard, MessageCircle, Phone, Receipt } from 'lucide-react';
import MouseTrackingArrow from '@/components/mouse-tracking-arrow';
import { siteConfig } from '@/lib/site-config';
import { smoothScrollTo } from '@/lib/smooth-scroll';
import { useTrackClick } from '@/hooks/use-track-click';

const platforms = [
  { name: 'ECBills.in', meta: 'Billing & inventory', icon: Receipt, status: 'Live' },
  { name: 'Blendly.sbs', meta: 'Literature network', icon: BookOpen, status: 'Live' },
  { name: 'Dvenue', meta: 'Client workspace', icon: LayoutDashboard, status: 'On request' },
];

const HeroSection = () => {
  const trackHeroEnquire = useTrackClick('hero-enquire');
  const trackHeroCall = useTrackClick('hero-call');
  const trackHeroWhatsapp = useTrackClick('hero-whatsapp');

  const startProject = () => {
    trackHeroEnquire();
    window.dispatchEvent(new CustomEvent('open-contact-form', { detail: { type: 'contact' } }));
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-white pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
      {/* One restrained background treatment instead of stacked glows and grids. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary-ink/[0.045] blur-3xl" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(circle, hsl(var(--border)) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'linear-gradient(to bottom, black, transparent 72%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 72%)',
          }}
        />
      </div>

      <div className="page-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          {/* ————— Message ————— */}
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inset-0 animate-ping rounded-full bg-primary-ink/50" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-primary-ink" />
              </span>
              Software development studio · Founded 2025
            </p>

            <h1 className="mt-7 max-w-2xl text-balance font-headline text-[2.7rem] font-bold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.1rem]">
              We build the software that <span className="text-primary-ink">runs your business.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-muted-foreground sm:text-lg">
              Custom software, SaaS platforms and AI automation — designed, engineered and operated
              end to end by one accountable team in Kerala, working worldwide.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={startProject}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-ink px-7 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#0a5f47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => smoothScrollTo('#services')}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-white px-7 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-primary-ink/40 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2"
              >
                Explore services
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
              <a
                href={siteConfig.contact.phoneHref}
                onClick={trackHeroCall}
                aria-label={`Call Delvare at ${siteConfig.contact.phone}`}
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-foreground"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {siteConfig.contact.phone}
              </a>
              <span className="hidden h-3 w-px bg-border sm:block" aria-hidden />
              <a
                href={siteConfig.contact.whatsappHref}
                onClick={trackHeroWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-foreground"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                WhatsApp us
              </a>
            </div>
          </div>

          {/* ————— Proof panel ————— */}
          <div className="relative">
            {/* Signature mouse-tracking arrow, docked in the column gutter on desktop. */}
            <MouseTrackingArrow className="left-[-4.75rem] top-1/2 hidden h-20 w-20 -translate-y-1/2 lg:grid" />

            <div
              aria-hidden
              className="absolute -inset-3 rounded-[1.35rem] bg-gradient-to-br from-primary-ink/[0.06] via-transparent to-transparent"
            />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_28px_80px_-48px_rgba(9,48,36,0.55)]">
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-ink" aria-hidden />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    delvare / platforms
                  </span>
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-primary-ink">
                  Live
                </span>
              </div>

              <ul className="divide-y divide-border">
                {platforms.map(({ name, meta, icon: Icon, status }) => (
                  <li key={name} className="flex items-center gap-3.5 px-5 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary/60 text-primary-ink">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-foreground">{name}</span>
                      <span className="block text-xs text-muted-foreground">{meta}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-primary-ink">
                      <span className="h-1 w-1 rounded-full bg-primary-ink" aria-hidden />
                      {status}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="grid grid-cols-3 divide-x divide-border border-t border-border bg-surface">
                {[
                  { value: '2025', label: 'Founded' },
                  { value: '13', label: 'Brands' },
                  { value: '04', label: 'Products' },
                ].map((stat) => (
                  <div key={stat.label} className="px-3 py-4 text-center">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-headline text-xl font-bold tracking-[-0.02em] text-foreground">
                        {stat.value}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-border bg-white px-5 py-3.5 text-xs text-muted-foreground">
              <span>One team. Discovery through production.</span>
              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-ink">
                End to end
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
