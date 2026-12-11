'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/sections/section-heading';
import { FadeIn } from '@/components/ui/motion';
import { clientBrands, clients, domainOf, type Client } from '@/lib/clients';
import { cn } from '@/lib/utils';

const LogoPlate = ({ client, size }: { client: Client; size: string }) => (
  <span
    className={cn(
      'flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/70 bg-white',
      size
    )}
  >
    {client.logo ? (
      <img
        src={client.logo}
        alt={`${client.name} logo`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-105"
      />
    ) : (
      <span className="font-headline text-base font-bold text-primary-ink" aria-hidden>
        {client.name.charAt(0).toUpperCase()}
      </span>
    )}
  </span>
);

const sublineOf = (client: Client) => client.label || domainOf(client.url) || 'Delvare client';

const ClientCell = ({ client }: { client: Client }) => {
  const body = (
    <>
      <LogoPlate client={client} size="h-10 w-10 sm:h-11 sm:w-11" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-foreground">
          {client.name}
        </span>
        <span className="mt-0.5 block truncate text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {sublineOf(client)}
        </span>
      </span>
      {client.url ? (
        <ArrowUpRight
          className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground/40 transition-colors duration-300 group-hover:text-primary-ink sm:block"
          aria-hidden
        />
      ) : null}
    </>
  );

  const shell =
    'group flex h-full items-center gap-3 bg-white p-4 transition-colors duration-300 hover:bg-surface sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-ink';

  if (!client.url) {
    return <div className={shell}>{body}</div>;
  }

  return (
    <a
      href={client.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${client.name} — opens in a new tab`}
      className={shell}
    >
      {body}
    </a>
  );
};

export default function ClientsSection() {
  const delvare = clients.find((client) => client.name === 'Delvare') ?? clients[0];

  return (
    <section id="clients" className="section-pad bg-white">
      <div className="page-shell">
        <SectionHeading
          eyebrow="03 — Clients"
          title="The brands behind the work."
          description="We design, build, host and grow the platforms these teams rely on. Most relationships start with one project and continue for years."
        />

        <FadeIn delay={0.08}>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-4">
            {clientBrands.map((client) => (
              <li key={client.name} className="min-w-0">
                <ClientCell client={client} />
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.14} className="mt-5">
          <div className="flex flex-col gap-5 rounded-2xl border border-primary-ink/15 bg-secondary/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3.5">
              <LogoPlate client={delvare} size="h-11 w-11" />
              <div className="min-w-0">
                <p className="font-headline text-base font-semibold tracking-[-0.01em] text-foreground">
                  One partner behind every brand.
                </p>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  Delvare designs, builds, hosts and maintains these digital products end to end —
                  from the first wireframe to ongoing operations.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('open-contact-form', { detail: { type: 'contact' } })
                )
              }
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-ink ring-1 ring-primary-ink/20 transition-colors hover:bg-primary-ink hover:text-white hover:ring-primary-ink"
            >
              Become our next client
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
