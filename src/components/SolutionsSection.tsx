import {
  ArrowRight,
  ArrowUpRight,
  Battery,
  Building2,
  Check,
  Factory,
  Home,
  Sprout,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  PROJECT_PROCESS,
  PropertyCategory,
  SOLAR_SOLUTIONS,
  SolutionItem,
} from '../data/skyData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface SolutionsSectionProps {
  onSelectSolutionForQuote: (category: PropertyCategory, suggestedBill: number, label: string) => void;
}

const ICON_MAP: Record<string, typeof Home> = {
  residential: Home,
  commercial: Building2,
  industrial: Factory,
  agricultural: Sprout,
  hybrid: Battery,
  maintenance: Wrench,
};

export default function SolutionsSection({ onSelectSolutionForQuote }: SolutionsSectionProps) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);
  const [showProcess, setShowProcess] = useState(false);

  return (
    <section id="solutions" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              Solar solutions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              One team, from planning through support.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-slate-600">
            Choose a system that fits your property, energy demand, and plans for reliable power.
          </p>
        </Reveal>

        {/* 6 Numbered Solutions Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLAR_SOLUTIONS.map((item, idx) => {
            const Icon = ICON_MAP[item.id] ?? Sun;
            const isMaintenance = item.id === 'maintenance';
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedSolution(item)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-shadow duration-200 hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                        isMaintenance
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#0B1628]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.shortDesc}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    {item.suggestedCapacity} · {item.systemType}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors group-hover:border-[#0B1628] group-hover:bg-[#0B1628] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Full-Width Made-to-Measure Banner + Toggleable 6-Step Delivery Process */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2BA36] text-[#0B1628]">
                <Sun className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="text-sm text-slate-700">
                <strong className="font-semibold text-[#0B1628]">Made to measure.</strong> Every system starts with a detailed load assessment, shadow analysis, and site evaluation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setShowProcess((prev) => !prev)}
                aria-expanded={showProcess}
                className="whitespace-nowrap text-xs font-semibold text-sky-700 transition-colors hover:text-sky-900"
              >
                {showProcess ? 'Hide 6-step process' : 'View 6-step process'}
              </button>
              <button
                type="button"
                onClick={() => onSelectSolutionForQuote('Residential', 65000, 'Site Consultation')}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0B1628] transition-colors hover:text-sky-700"
              >
                <span>Plan a consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showProcess && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                  {PROJECT_PROCESS.map((step, i) => (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05, ease: EASE_OUT_EXPO }}
                      className="rounded-lg border border-slate-200 bg-white p-4"
                    >
                      <p className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                        {step.number}. {step.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Solution Detail Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="solution-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081120]/65 p-4 backdrop-blur-xs"
            onClick={() => setSelectedSolution(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-sky-700">
                  Solution {selectedSolution.number} · {selectedSolution.systemType}
                </p>
                <h3
                  id="solution-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#0B1628]"
                >
                  {selectedSolution.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close solution details"
                onClick={() => setSelectedSolution(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B1628]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedSolution.shortDesc}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-xs text-slate-500">Suggested Capacity</p>
                <p className="mt-1 font-display text-base font-bold text-[#0B1628] tabular-nums">
                  {selectedSolution.suggestedCapacity}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-xs text-slate-500">Key Benefit</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1628]">
                  {selectedSolution.keyBenefit}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs text-slate-500">Suitable For</p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {selectedSolution.suitableFor}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Engineering &amp; Delivery Scope
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedSolution.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const s = selectedSolution;
                  setSelectedSolution(null);
                  onSelectSolutionForQuote(s.defaultCategory, s.defaultBillPkr, s.title);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1628] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#162642]"
              >
                <span>Estimate this system</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}
