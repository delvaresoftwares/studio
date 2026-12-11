'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { FadeIn } from '@/components/ui/motion';

const FOUNDER_DATA = {
  name: 'Alfas B',
  role: 'Founder & CEO',
  company: 'Delvare',
  bio: 'I run Delvare end to end — from engineering decisions to the commercial ones. That means the person who scopes your project is the same person accountable for shipping and running it.',
  avatar: '/assets/avatar.webp',
  location: 'Kerala, India · Working worldwide',
};

const quickSkills = ['Software engineering', 'System architecture', 'Cybersecurity', 'AI & automation'];

export default function FounderHighlight() {
  return (
    <section id="founder" className="section-pad relative overflow-hidden bg-[#0b1411] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-primary/[0.08] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="page-shell relative">
        <header>
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-primary/60" aria-hidden />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              06 — Founder
            </p>
          </div>
          <h2 className="mt-5 max-w-2xl text-balance font-headline text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
            The person behind the work.
          </h2>
        </header>

        <FadeIn delay={0.1} className="mt-12 lg:mt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            <div className="relative mx-auto w-56 shrink-0 sm:w-64 lg:mx-0 lg:w-72">
              <div className="rounded-full bg-gradient-to-br from-primary/50 via-primary/10 to-transparent p-1.5">
                <div className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-black">
                  <Image
                    src={FOUNDER_DATA.avatar}
                    alt={`${FOUNDER_DATA.name} — ${FOUNDER_DATA.role} at ${FOUNDER_DATA.company}`}
                    fill
                    sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 224px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 text-center lg:text-left">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                {FOUNDER_DATA.role}
              </p>
              <h3 className="mt-2 font-headline text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                {FOUNDER_DATA.name}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-white/55">{FOUNDER_DATA.location}</p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-[15px] lg:mx-0">
                {FOUNDER_DATA.bio}
              </p>

              <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 lg:justify-start">
                {quickSkills.map((skill, index) => (
                  <li key={skill} className="flex items-center gap-4 text-[11px] font-medium text-white/60">
                    {index > 0 ? (
                      <span className="h-1 w-1 rounded-full bg-primary/70" aria-hidden />
                    ) : null}
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href="/founder"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#04120d] transition-colors hover:bg-white"
                >
                  Founder profile
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </Link>

                <a
                  href="https://github.com/living-tuna"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Alfas B on GitHub"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Github className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href="https://in.linkedin.com/in/alfas-b-717054222"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Alfas B on LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Linkedin className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
