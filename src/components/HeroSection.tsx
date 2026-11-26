import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { HERO_STATS } from '../data/skyData';

interface HeroSectionProps {
  onExploreSolutions: () => void;
  onRequestQuote: () => void;
}

export default function HeroSection({ onExploreSolutions, onRequestQuote }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-white">
      {/* Main Hero Visual Carrier */}
      <div className="relative overflow-hidden bg-[#081120]">
        <img
          src="/assets/sky/hero-engineers.jpg"
          alt="SKY Solar Energy engineers reviewing solar installation plans beside photovoltaic panels"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Measured scrim for >7:1 contrast across hero copy */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081120]/92 via-[#0B1628]/78 to-[#0B1628]/42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081120]/70 via-transparent to-[#081120]/30"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
              Solar expertise since 2001 · Lahore · Gujranwala · Sialkot
            </p>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:mt-4 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
              Powering a brighter, cleaner future.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
              Thoughtful solar systems for homes, businesses, industries, and farms across Pakistan — from the first site visit to long-term support.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
              <button
                type="button"
                onClick={onExploreSolutions}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-4 py-2.5 text-sm font-semibold text-[#0B1628] transition-colors duration-150 hover:bg-[#e5ad27] sm:px-5 sm:py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2BA36]"
              >
                <span>Explore solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/20 sm:px-5 sm:py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Get a free quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs text-slate-300 sm:mt-10 sm:pt-5 sm:text-sm">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#F2BA36] shrink-0" aria-hidden="true" />
                <span>Design · Supply · Installation · After-sales care</span>
              </div>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Proof Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-4 py-5 sm:px-6 sm:py-6 lg:py-7 ${
                idx % 2 === 0 ? 'border-r border-slate-200' : 'sm:border-r sm:border-slate-200'
              } ${idx < 2 ? 'border-b border-slate-200 sm:border-b-0' : ''} ${
                idx === 3 ? 'sm:border-r-0' : ''
              }`}
            >
              <p className="font-display text-2xl font-bold tracking-tight text-[#0B1628] tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
