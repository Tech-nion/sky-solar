import { ArrowRight, BatteryCharging, Home, MonitorSmartphone, PanelTop, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

type TimeScenario = 'morning' | 'peak' | 'evening';

const SCENARIOS: Record<
  TimeScenario,
  {
    label: string;
    pvKw: string;
    loadKw: string;
    batteryPct: string;
    gridFlow: string;
    note: string;
  }
> = {
  morning: {
    label: 'Morning (09:00)',
    pvKw: '6.4 kW',
    loadKw: '3.1 kW',
    batteryPct: '78%',
    gridFlow: '+2.1 kW export',
    note: 'Panels power morning loads while topping up lithium storage and exporting surplus to the Green Meter.',
  },
  peak: {
    label: 'Peak Sun (13:00)',
    pvKw: '11.8 kW',
    loadKw: '5.2 kW',
    batteryPct: '100%',
    gridFlow: '+6.6 kW export',
    note: 'Peak solar irradiance supplies full daytime cooling & machinery while building net-metering export credits.',
  },
  evening: {
    label: 'Evening Backup (20:30)',
    pvKw: '0.0 kW',
    loadKw: '2.8 kW',
    batteryPct: '64%',
    gridFlow: '0.0 kW grid draw',
    note: 'Stored solar energy seamlessly runs evening lighting and appliances without drawing expensive peak grid units.',
  },
};

const STEPS = [
  {
    icon: PanelTop,
    title: 'Solar panels',
    subtitle: 'Capture sunlight',
    accent: 'text-emerald-700 bg-emerald-50',
  },
  {
    icon: Zap,
    title: 'Inverter',
    subtitle: 'Convert energy',
    accent: 'text-sky-700 bg-sky-50',
  },
  {
    icon: Home,
    title: 'Home or business',
    subtitle: 'Power your day',
    accent: 'text-emerald-700 bg-emerald-50',
  },
  {
    icon: BatteryCharging,
    title: 'Battery / grid',
    subtitle: 'Store or supplement',
    accent: 'text-amber-700 bg-amber-50',
  },
];

export default function EnergyFlowSection() {
  const [showAppPreview, setShowAppPreview] = useState(false);
  const [scenario, setScenario] = useState<TimeScenario>('peak');
  const activeData = SCENARIOS[scenario];

  return (
    <section className="border-y border-slate-200/80 bg-[#F3F6F3] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
            From sunlight to usable power
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
            A clear path to solar energy.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every system is planned around your site, your energy use, and the level of backup you need.
          </p>
        </Reveal>

        {/* 4-Step Energy Flow Card */}
        <Reveal delay={0.08} className="mt-10 rounded-xl border border-slate-200/90 bg-white p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-4 md:gap-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: 0.08 + index * 0.1, ease: EASE_OUT_EXPO }}
                  className="relative flex flex-col items-center text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                  <h3 className="mt-4 font-display text-sm font-semibold text-[#0B1628]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{step.subtitle}</p>

                  {index < STEPS.length - 1 && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [0.55, 1, 0.55], x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.25 }}
                      className="mt-4 inline-flex md:absolute md:top-4 md:-right-2 md:mt-0"
                    >
                      <ArrowRight className="h-4 w-4 rotate-90 text-[#F2BA36] md:rotate-0" />
                    </motion.span>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="flex items-center gap-2.5 text-sm text-slate-600">
              <MonitorSmartphone className="h-4 w-4 text-sky-700 shrink-0" aria-hidden="true" />
              <span>
                Includes the <strong className="font-semibold text-[#0B1628]">SKY Mobile Monitoring App</strong> for real-time production and battery visibility.
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowAppPreview((prev) => !prev)}
              aria-expanded={showAppPreview}
              className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0B1628] transition-colors hover:bg-slate-100"
            >
              {showAppPreview ? 'Hide monitoring preview' : 'Preview smart monitoring'}
            </button>
          </div>

          {/* Interactive Monitoring App Preview */}
          <AnimatePresence>
            {showAppPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid items-center gap-8 border-t border-slate-200 pt-6 lg:grid-cols-12">
                  <div className="flex justify-center lg:col-span-5">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="flex w-full max-w-[280px] justify-center overflow-hidden rounded-2xl bg-black px-4 pt-4 shadow-md sm:max-w-[300px]"
                    >
                      <img
                        src="/assets/sky/monitoring-app.jpg"
                        alt="SKY Solar Energy mobile monitoring app displaying live solar output and battery status"
                        referrerPolicy="no-referrer"
                        className="max-h-72 w-auto max-w-full object-contain sm:max-h-80"
                      />
                    </motion.div>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                      Interactive system flow preview
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B1628]">
                      See how your system behaves across the day
                    </h3>

                    <div className="mt-4 inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                      {(Object.keys(SCENARIOS) as TimeScenario[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setScenario(key)}
                          className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                            scenario === key
                              ? 'bg-white text-[#0B1628] shadow-xs'
                              : 'text-slate-600 hover:text-[#0B1628]'
                          }`}
                        >
                          {SCENARIOS[key].label}
                        </button>
                      ))}
                    </div>

                    <motion.div
                      key={scenario}
                      initial={{ opacity: 0.65, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    >
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                          <p className="text-xs text-slate-500">PV Generation</p>
                          <p className="mt-1 font-mono text-lg font-semibold text-[#0B1628] tabular-nums">
                            {activeData.pvKw}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                          <p className="text-xs text-slate-500">Facility Load</p>
                          <p className="mt-1 font-mono text-lg font-semibold text-[#0B1628] tabular-nums">
                            {activeData.loadKw}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                          <p className="text-xs text-slate-500">Battery SOC</p>
                          <p className="mt-1 font-mono text-lg font-semibold text-emerald-700 tabular-nums">
                            {activeData.batteryPct}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                          <p className="text-xs text-slate-500">Grid Meter</p>
                          <p className="mt-1 font-mono text-sm font-semibold text-sky-700 tabular-nums">
                            {activeData.gridFlow}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600">
                        {activeData.note}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
