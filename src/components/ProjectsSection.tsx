import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Headphones,
  MapPin,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  FEATURED_PROJECTS,
  IMPACT_STATS,
  ProjectItem,
  PropertyCategory,
} from '../data/skyData';
import { AnimatedMetric, EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface ProjectsSectionProps {
  onSelectProjectSector: (sector: PropertyCategory, projectTitle: string) => void;
  onAskMaintenance: () => void;
  onOpenGallery: () => void;
}

export default function ProjectsSection({
  onSelectProjectSector,
  onAskMaintenance,
  onOpenGallery,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const solarFarm = FEATURED_PROJECTS[0];
  const cityRooftop = FEATURED_PROJECTS[1];
  const homeSolar = FEATURED_PROJECTS[2];
  const rooftopSystem = FEATURED_PROJECTS[3];

  return (
    <div id="projects">
      {/* Portfolio Bento Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                Our work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
                Clean energy in action.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <p className="max-w-xs text-sm text-slate-600 sm:text-right">
                Solar solutions delivered for homes, businesses, industry, and agriculture across Pakistan.
              </p>
              <button
                type="button"
                onClick={onOpenGallery}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1628] transition-colors hover:text-sky-700"
              >
                <span>Explore full project gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Asymmetric Bento Grid */}
          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            {/* Large Left Feature */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedProject(solarFarm)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900 text-left sm:aspect-[16/10] lg:col-span-5 lg:row-span-2 lg:aspect-auto lg:min-h-[460px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
            >
              <img
                src={solarFarm.image}
                alt={solarFarm.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081120]/90 via-[#081120]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                    {solarFarm.kicker}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {solarFarm.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">{solarFarm.capacity}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors group-hover:bg-[#F2BA36] group-hover:text-[#0B1628]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </motion.button>

            {/* Top-Right Two Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[cityRooftop, homeSolar].map((proj, idx) => (
                <motion.button
                  key={proj.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.5, delay: 0.08 + idx * 0.08, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedProject(proj)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900 text-left lg:aspect-auto lg:min-h-[220px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081120]/90 via-[#081120]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                        {proj.kicker}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                        {proj.title}
                      </h3>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors group-hover:bg-[#F2BA36] group-hover:text-[#0B1628]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Bottom-Right Wide Card */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedProject(rooftopSystem)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900 text-left sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[220px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
            >
              <img
                src={rooftopSystem.image}
                alt={rooftopSystem.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081120]/90 via-[#081120]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                    {rooftopSystem.kicker}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {rooftopSystem.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">{rooftopSystem.capacity}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors group-hover:bg-[#F2BA36] group-hover:text-[#0B1628]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          </div>

          {/* 4-Column Project Impact Metrics */}
          <div className="mt-8 grid grid-cols-2 border-y border-slate-200 sm:grid-cols-4">
            {IMPACT_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className={`px-4 py-5 sm:px-6 sm:py-6 ${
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

      {/* Dark Navy Care Beyond Installation Split */}
      <section className="bg-[#0B1628] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal x={-24} y={0} className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#132238] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px]">
                <img
                  src="/assets/sky/maintenance-tech.jpg"
                  alt="SKY Solar Energy technician performing preventive inspection and cleaning on solar panels"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                Care beyond installation
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Keep your system performing.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Regular professional panel cleaning, system diagnostics, and rapid engineering guidance protect your solar yield and warranty for years to come.
              </p>

              <ul className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm text-slate-200">
                <li className="flex items-center gap-3">
                  <Wrench className="h-4 w-4 shrink-0 text-[#F2BA36]" aria-hidden="true" />
                  <span>Operation &amp; maintenance — regular inspections and preventive torque checks</span>
                </li>
                <li className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F2BA36]" aria-hidden="true" />
                  <span>Expert solar panel cleaning — safe dust and residue removal for peak yield</span>
                </li>
                <li className="flex items-center gap-3">
                  <Activity className="h-4 w-4 shrink-0 text-[#F2BA36]" aria-hidden="true" />
                  <span>System monitoring — real-time SCADA &amp; mobile performance alerts</span>
                </li>
                <li className="flex items-center gap-3">
                  <Headphones className="h-4 w-4 shrink-0 text-[#F2BA36]" aria-hidden="true" />
                  <span>Technical support — quick response from regional service teams</span>
                </li>
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onAskMaintenance}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F2BA36]"
                >
                  <span>Ask about maintenance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081120]/70 p-4 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="relative aspect-[16/10] w-full bg-slate-900 sm:aspect-auto sm:h-64">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#081120]/75 text-white transition-colors hover:bg-[#081120]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                {selectedProject.kicker} · {selectedProject.sector}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#0B1628]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>{selectedProject.location}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {selectedProject.summary}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Installed Size</p>
                  <p className="mt-1 text-xs font-bold text-[#0B1628]">{selectedProject.capacity}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Annual Output</p>
                  <p className="mt-1 font-mono text-xs font-bold text-emerald-700 tabular-nums">
                    {selectedProject.annualOutput}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">CO₂ Offset</p>
                  <p className="mt-1 font-mono text-xs font-bold text-sky-700 tabular-nums">
                    {selectedProject.co2Saved}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const p = selectedProject;
                    setSelectedProject(null);
                    onSelectProjectSector(p.sector, p.title);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F2BA36] px-4 py-2 text-sm font-semibold text-[#0B1628] hover:bg-[#e5ad27]"
                >
                  <span>Estimate similar system</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
