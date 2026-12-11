'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Check, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import SectionHeading from '@/components/sections/section-heading';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/motion';

export type Product = {
  id: string;
  name: string;
  domain: string;
  badgeLabel: string;
  tagline: string;
  description: string;
  bgImage: string;
  tintClasses: string;
  badgeClasses: string;
  chipIconClasses: string;
  features: string[];
};

export const products: Product[] = [
  {
    id: 'ecbills',
    name: 'ECBills.in',
    domain: 'ecbills.in',
    badgeLabel: 'Intelligent & Rapid Billing System',
    tagline: 'Billing & Inventory, Perfected.',
    description:
      'Our flagship PaaS platform that completely automates retail and enterprise operations. Built for infinite retail scale, precision inventory tracking and high-availability selling.',
    bgImage: '/assets/products/ecbills-bg.webp',
    tintClasses: 'bg-gradient-to-br from-emerald-500/50 to-cyan-600/40',
    badgeClasses: 'border-emerald-300/30 bg-emerald-400/15 text-emerald-100',
    chipIconClasses: 'text-emerald-300',
    features: ['Fast & Easy Billing', 'Live Stock Tracking', 'Multi-Store & Staff', 'Secure Cloud Sync'],
  },
  {
    id: 'blendly',
    name: 'Blendly.sbs',
    domain: 'blendly.sbs',
    badgeLabel: 'Social Network for Literature Lovers',
    tagline: 'Where Readers Meet.',
    description:
      'A community-driven platform to lend books nearby and read poetry online. Connecting readers, fostering sharing and building a culture of knowledge exchange.',
    bgImage: '/assets/products/blendly-bg.webp',
    tintClasses: 'bg-gradient-to-br from-violet-500/45 to-pink-500/35',
    badgeClasses: 'border-violet-300/30 bg-violet-400/15 text-violet-100',
    chipIconClasses: 'text-violet-300',
    features: ['Lend & Borrow Books', 'Read & Write Poetry', 'Discover Nearby Readers'],
  },
];

const ProductCard = ({ product }: { product: Product }) => (
  <StaggerItem className="h-full">
    <Link
      href={`/main/${product.id}`}
      aria-label={`${product.name} — view the platform`}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2"
    >
      <article className="relative flex h-full min-h-[30rem] flex-col overflow-hidden rounded-2xl border border-border/80 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary-ink/30 hover:shadow-[0_30px_70px_-42px_rgba(9,48,36,0.65)] sm:min-h-[32rem]">
        <Image
          src={product.bgImage}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25" />
        <div
          className={cn(
            'absolute inset-0 opacity-40 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-70',
            product.tintClasses
          )}
        />

        <div className="relative z-10 mt-auto p-7 text-left sm:p-8">
          <span
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm',
              product.badgeClasses
            )}
          >
            <span className="h-1 w-1 rounded-full bg-current" aria-hidden />
            {product.badgeLabel}
          </span>

          <h3 className="mt-4 font-headline text-3xl font-bold leading-none tracking-[-0.03em] text-white sm:text-4xl">
            {product.name}
          </h3>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
            {product.tagline}
          </p>

          <p className="mt-4 line-clamp-3 text-sm font-medium leading-relaxed text-white/75">
            {product.description}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-1.5 text-[11px] font-medium text-white/85"
              >
                <Check className={cn('mt-0.5 h-3 w-3 shrink-0', product.chipIconClasses)} aria-hidden />
                {feature}
              </li>
            ))}
          </ul>

          <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black transition-colors duration-300 group-hover:bg-primary-ink group-hover:text-white">
            View platform
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </article>
    </Link>
  </StaggerItem>
);

const ProductsSection = () => {
  return (
    <section id="products" className="section-pad bg-surface">
      <div className="page-shell">
        <SectionHeading
          eyebrow="02 — Products"
          title="Platforms we build and run."
          description="Our own products are the proof. Every one is designed, engineered, hosted and maintained in-house — the same team you would hire."
        />

        <StaggerContainer staggerDelay={0.1} className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mx-auto mt-8 flex max-w-5xl items-center gap-2 text-xs text-muted-foreground">
          <Layers className="h-3.5 w-3.5 text-primary-ink" aria-hidden />
          Dvenue, our client workspace, is available on request.
        </FadeIn>
      </div>
    </section>
  );
};

export default ProductsSection;
