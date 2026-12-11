'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Brain,
  Check,
  Cloud,
  Database,
  Globe,
  Layout,
  LifeBuoy,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import SectionHeading from '@/components/sections/section-heading';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/motion';

const services = [
  {
    title: 'SEO & Digital Presence',
    slug: 'seo-optimization',
    description:
      'Improve search rankings and online visibility so the right customers can find you.',
    icon: TrendingUp,
    features: ['Keyword strategy', 'Content marketing', 'Technical SEO'],
  },
  {
    title: 'Strategic Business Analysis',
    slug: 'business-analyst',
    description:
      'A clear read on performance and operations, turned into decisions you can act on.',
    icon: BarChart3,
    features: ['Operational efficiency', 'Market analysis', 'Strategic planning'],
  },
  {
    title: 'Custom Software Solutions',
    slug: 'software-engineering',
    description:
      'Bespoke applications built around how your business actually works — not the other way round.',
    icon: Database,
    features: ['Enterprise software', 'Web applications', 'Scalable systems'],
  },
  {
    title: 'Business Intelligence Dashboards',
    slug: 'ai-dashboard',
    description:
      'One place to see live operations, with reporting your team will actually open.',
    icon: Globe,
    features: ['Real-time reporting', 'Data visualisation', 'Operational oversight'],
  },
  {
    title: 'Process Automation & AI',
    slug: 'ai-ecosystems',
    description:
      'Remove repetitive work and add AI where it measurably saves time or money.',
    icon: Brain,
    features: ['Workflow automation', 'AI integration', 'Process optimisation'],
  },
  {
    title: 'UI/UX Design & Strategy',
    slug: 'software-design',
    description:
      'Interfaces designed around real tasks, tested with real users before they ship.',
    icon: Layout,
    features: ['User research', 'Interface design', 'Usability testing'],
  },
  {
    title: 'Cloud Infrastructure',
    slug: 'cloud-hosting',
    description:
      'Secure, cost-aware hosting and architecture that keeps your product online.',
    icon: Cloud,
    features: ['Cloud migration', 'Hosting solutions', 'Architecture design'],
  },
  {
    title: 'Professional Cybersecurity',
    slug: 'cyber-security',
    description:
      'Proactive monitoring and defence for your systems, data and customer trust.',
    icon: ShieldCheck,
    features: ['Security audits', 'Data protection', 'Threat mitigation'],
  },
  {
    title: 'Business Support & Consulting',
    slug: 'technical-sla',
    description:
      'On-demand technical support and guidance to keep the whole stack running smoothly.',
    icon: LifeBuoy,
    features: ['Technical consulting', 'Maintenance support', 'Process guidance'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="page-shell">
        <SectionHeading
          eyebrow="01 — Services"
          title="From first analysis to production operations."
          description="Nine service lines that stand alone or combine into one delivery team. Every engagement is run by the founder — there are no hand-offs."
        />

        <StaggerContainer as="ul" staggerDelay={0.05} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, slug, description, icon: Icon, features }, index) => (
            <StaggerItem key={slug} as="li" className="h-full">
              <div className="group relative flex h-full flex-col rounded-2xl border border-border/80 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-ink/30 hover:shadow-[0_18px_44px_-32px_rgba(9,48,36,0.45)]">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary-ink/10 bg-secondary/70 text-primary-ink">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-muted-foreground/50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-headline text-lg font-semibold leading-snug tracking-[-0.01em] text-foreground">
                    <Link
                      href={`/main/${slug}`}
                      prefetch={true}
                      className="transition-colors hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2"
                    >
                      {title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

                  <ul className="mt-5 space-y-1.5">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-ink" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <Link
                      href={`/main/${slug}`}
                      prefetch={true}
                      className="group/link inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-ink transition-colors hover:text-foreground"
                    >
                      Read more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden />
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('delvare:autofill', {
                            detail: { message: `I am interested in ${title}.` },
                          })
                        )
                      }
                      aria-label={`Enquire about ${title}`}
                      className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary-ink/40 hover:bg-secondary/60 hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-muted-foreground">
            Not sure where to start? Describe the problem and we will scope the right engagement.
          </p>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent('open-contact-form', { detail: { type: 'contact' } }))
            }
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-primary-ink/25 bg-secondary/50 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-ink transition-colors hover:border-primary-ink hover:bg-primary-ink hover:text-white"
          >
            Talk through a project
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
