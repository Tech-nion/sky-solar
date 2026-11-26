import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HERO_STATS } from '../data/skyData';
import { AnimatedMetric, EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroSectionProps {
  onExploreSolutions: () => void;
  onRequestQuote: () => void;
}

export default function HeroSection({ onExploreSolutions, onRequestQuote }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section id="top" className="relative bg-white">
      {/* Main Hero Visual Carrier */}
      <div ref={heroRef} className="relative overflow-hidden bg-[#081120]">
        <motion.div
          style={{ y: bgY }}
          initial={{ scale: 1.09, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: EASE_OUT_EXPO }}
          className="absolute inset-0"
        >
          <img
            src="/assets/sky/hero-engineers.jpg"
            alt="SKY Solar Energy engineers reviewing solar installation plans beside photovoltaic panels"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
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
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase"
            >
              Solar expertise since 2001 · Lahore · Gujranwala · Sialkot
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:mt-4 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
            >
              Powering a brighter, cleaner future.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg"
            >
              Thoughtful solar systems for homes, businesses, industries, and farms across Pakistan — from the first site visit to long-term support.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onExploreSolutions}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-4 py-2.5 text-sm font-semibold text-[#0B1628] transition-colors duration-150 hover:bg-[#e5ad27] sm:px-5 sm:py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2BA36]"
              >
                <span>Explore solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/20 sm:px-5 sm:py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Get a free quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs text-slate-300 sm:mt-10 sm:pt-5 sm:text-sm"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#F2BA36] shrink-0" aria-hidden="true" />
                <span>Design · Supply · Installation · After-sales care</span>
              </div>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
              >
                <span>Scroll to explore</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Animated Vertical Scroll Mouse Cue (Desktop) */}
        <motion.a
          href="#about"
          aria-label="Scroll down to company overview"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:flex"
        >
          <div className="flex h-9 w-5 justify-center rounded-full border border-white/40 p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-[#F2BA36]"
            />
          </div>
        </motion.a>
      </div>

      {/* Full-width 4-Column Proof Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              className={`px-4 py-5 sm:px-6 sm:py-6 lg:py-7 ${
                idx % 2 === 0 ? 'border-r border-slate-200' : 'sm:border-r sm:border-slate-200'
              } ${idx < 2 ? 'border-b border-slate-200 sm:border-b-0' : ''} ${
                idx === 3 ? 'sm:border-r-0' : ''
              }`}
            >
              <p className="font-display text-2xl font-bold tracking-tight text-[#0B1628] tabular-nums sm:text-3xl">
                <AnimatedMetric value={stat.value} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
