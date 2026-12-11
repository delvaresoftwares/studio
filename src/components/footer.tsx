'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, CalendarCheck, Mail, MapPin, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LegalModals, type PolicyType } from '@/components/legal-modals';
import { siteConfig } from '@/lib/site-config';
import { footerServices } from '@/lib/footer-services';
import { useTrackClick } from '@/hooks/use-track-click';

const columnHeading = 'text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55';
const linkTone = 'text-[13px] font-medium text-white/65 transition-colors hover:text-white';
const iconBox =
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white/50 transition-colors duration-300 group-hover:border-primary/40 group-hover:text-primary';

const Footer = () => {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const trackFooterSchedule = useTrackClick('footer-schedule');

  const openPolicy = (type: PolicyType) => {
    setActivePolicy(type);
    setIsModalOpen(true);
  };

  return (
    <footer className="relative overflow-hidden bg-[#0b1411] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl"
      />

      <div className="page-shell relative pb-8 pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pb-14 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="col-span-2 space-y-6 lg:col-span-1">
            <div className="inline-flex items-center rounded-xl border border-white/10 bg-white p-2.5">
              <img
                src="/assets/logo.png"
                alt="Delvare"
                width={530}
                height={424}
                decoding="async"
                className="h-8 w-auto object-contain"
                onError={(event) => {
                  event.currentTarget.src =
                    'https://res.cloudinary.com/dt4mweku7/image/upload/v1751266408/buissware_h6bmig.png';
                }}
              />
            </div>
            <p className="max-w-xs text-sm font-medium leading-relaxed text-white/55">
              Custom software, SaaS platforms and AI automation — designed, built and run end to end.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">
                Accepting new projects
              </span>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className={columnHeading}>Services</h3>
            <ul className="mt-5 space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/main/${service.slug}`}
                    className={cn('group inline-flex items-center gap-1.5', linkTone)}
                  >
                    {service.title}
                    <ArrowRight className="h-3 w-3 -translate-x-1 text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#services"
                  className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary transition-all hover:gap-2"
                >
                  All services <ArrowUpRight className="h-3 w-3" aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>

          {/* Products */}
          <nav aria-label="Products">
            <h3 className={columnHeading}>Products</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a href="https://ecbills.in" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                  <span className={iconBox}>
                    <Package className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-white">ECBills.in</span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-white/55">
                      Billing &amp; inventory
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a href="https://blendly.sbs" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                  <span className={iconBox}>
                    <Package className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-white">Blendly.sbs</span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-white/55">
                      Literature network
                    </span>
                  </span>
                </a>
              </li>
            </ul>
            <Link
              href="/#products"
              className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary transition-all hover:gap-2"
            >
              Explore products <ArrowUpRight className="h-3 w-3" aria-hidden />
            </Link>
          </nav>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className={columnHeading}>Get in touch</h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={siteConfig.contact.emailHref} className="group flex items-start gap-3">
                  <span className={iconBox}>
                    <Mail className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[9px] font-medium uppercase tracking-[0.14em] text-white/55">
                      Email
                    </span>
                    <span className="block break-all text-[13px] font-medium text-white/80">
                      {siteConfig.contact.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className={iconBox}>
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[9px] font-medium uppercase tracking-[0.14em] text-white/55">
                    Headquarters
                  </span>
                  <span className="block max-w-[28ch] text-[12px] font-medium leading-relaxed text-white/55">
                    {siteConfig.contact.address}
                  </span>
                </span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    trackFooterSchedule();
                    window.dispatchEvent(new CustomEvent('open-contact-form', { detail: { type: 'contact' } }));
                  }}
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#04120d] transition-colors hover:bg-white"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden />
                  Schedule a meeting
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/55">
            &copy; {currentYear} Delvare.in — Software development company. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/60">
            {pathname !== '/' && (
              <Link href="/" className="group flex items-center gap-2 transition-colors hover:text-primary">
                <Image
                  src="/assets/arrow-transparent.png"
                  alt=""
                  width={610}
                  height={520}
                  sizes="20px"
                  className="h-4 w-auto object-contain opacity-60 group-hover:opacity-100"
                />
                Visit Delvare
              </Link>
            )}
            <Link href="/blogs" className="transition-colors hover:text-primary">
              Journal
            </Link>
            <button onClick={() => openPolicy('privacy')} className="transition-colors hover:text-primary">
              Privacy
            </button>
            <button onClick={() => openPolicy('terms')} className="transition-colors hover:text-primary">
              Terms
            </button>
            <button onClick={() => openPolicy('security')} className="transition-colors hover:text-primary">
              Security
            </button>
          </div>
        </div>
      </div>

      <LegalModals isOpen={isModalOpen} onOpenChange={setIsModalOpen} type={activePolicy} />
    </footer>
  );
};

export default Footer;
