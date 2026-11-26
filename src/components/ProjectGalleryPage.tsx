import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Leaf,
  MapPin,
  ShieldCheck,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  GALLERY_PROJECTS,
  GalleryCategory,
  GalleryProject,
  IMPACT_STATS,
  PropertyCategory,
} from '../data/skyData';
import { AnimatedMetric, EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface ProjectGalleryPageProps {
  onBackHome: () => void;
  onEstimateSimilar: (category: PropertyCategory, bill: number, title: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
  'Maintenance',
];

const ENVIRONMENTAL_IMPACT = [
  {
    value: '50+ MW',
    label: 'Installed Solar Capacity',
    detail: 'Cumulative commissioned capacity across Punjab and nationwide.',
    icon: Zap,
    accent: 'text-sky-700 bg-sky-50',
  },
  {
    value: '78,000+ MWh',
    label: 'Annual Clean Energy Production',
    detail: 'High-efficiency daytime generation reducing grid dependency.',
    icon: Activity,
    accent: 'text-amber-700 bg-amber-50',
  },
  {
    value: '58,500+ Tons',
    label: 'Annual CO₂ Emission Reduction',
    detail: 'Verified carbon savings supporting cleaner communities.',
    icon: Leaf,
    accent: 'text-emerald-700 bg-emerald-50',
  },
];

const TECHNICAL_CAPABILITIES = [
  {
    icon: Users,
    title: 'In-House Design & R&D Teams',
    description:
      'Dedicated electrical, civil, structural, and R&D engineers handling custom load evaluation and shadow modeling.',
  },
  {
    icon: Zap,
    title: 'Multi-System Expertise',
    description:
      'Proven delivery across on-grid net-metered arrays, hybrid lithium backup systems, and heavy agricultural solar.',
  },
  {
    icon: Building2,
    title: 'DISCO & Net Metering Integration',
    description:
      'Complete Green Meter documentation, load sanctioning, and grid synchronization across LESCO, GEPCO, FESCO & IESCO.',
  },
  {
    icon: ShieldCheck,
    title: 'PEC, ISO, IEC & TUV Compliance',
    description:
      'Every project adheres to Pakistan Engineering Council norms alongside IEC, CE, RoHS, ISO, and TUV safety standards.',
  },
  {
    icon: Cpu,
    title: 'Smart Energy & SCADA Telemetry',
    description:
      'Bifacial N-Type modules paired with zero-export controllers, AMI metering, SCADA dashboards, and mobile app alerts.',
  },
];

const COVERAGE_CITIES = [
  { name: 'Lahore', role: 'Head Office · LESCO Hub' },
  { name: 'Gujranwala', role: 'Regional Office · Industrial Hub' },
  { name: 'Sialkot', role: 'Regional Office · Export Zone' },
  { name: 'Islamabad / Rawalpindi', role: 'Commercial & Residential' },
  { name: 'Faisalabad', role: 'Textile & Industrial Mills' },
  { name: 'Multan', role: 'Agri & Commercial Plants' },
  { name: 'Gujrat', role: 'Manufacturing & Homes' },
  { name: 'Sheikhupura', role: 'Factory & Feed Mill Sites' },
];

const DELIVERY_ADVANTAGES = [
  {
    icon: CheckCircle2,
    title: 'Turnkey Project Delivery',
    description:
      'End-to-end execution from physical roof survey and CAD layout to commissioning and grid handover.',
  },
  {
    icon: Clock,
    title: 'Time-Bound Execution',
    description:
      'Disciplined project schedules with ready Tier-1 inventory for residential rooftops and MW-scale industrial sites.',
  },
  {
    icon: Award,
    title: 'Tier-1 Certified Equipment',
    description:
      'Original solar modules, inverters, lithium battery banks, and DC protection gear backed by full warranties.',
  },
  {
    icon: Zap,
    title: 'Net Metering Specialists',
    description:
      'Streamlined AMI & Green Meter approvals enabling export credits that maximize your return on investment.',
  },
  {
    icon: Wrench,
    title: 'Dedicated O&M Support',
    description:
      'Scheduled panel cleaning, torque diagnostics, inverter health checks, and rapid regional service response.',
  },
];

export default function ProjectGalleryPage({
  onBackHome,
  onEstimateSimilar,
}: ProjectGalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  const activeProject: GalleryProject | null =
    selectedIndex !== null && filteredProjects[selectedIndex]
      ? filteredProjects[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredProjects.length]);

  const handleFilterChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  const toPropertyCategory = (cat: GalleryProject['category']): PropertyCategory => {
    if (cat === 'Maintenance') return 'Commercial';
    return cat;
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Hero */}
      <section className="bg-[#0B1628] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-[#F2BA36]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to overview</span>
          </button>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                Project gallery · Across 25+ cities
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Clean energy installations across Pakistan.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Explore completed residential hybrid homes, commercial rooftop plants, industrial manufacturing arrays, agricultural solar farms, and field maintenance operations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-6 lg:col-span-5 lg:border-t-0 lg:pt-0">
              {IMPACT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="font-display text-2xl font-bold text-white tabular-nums">
                    <AnimatedMetric value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Gallery Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Segmented Sector Filter */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter projects by sector"
              className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  type="button"
                  onClick={() => handleFilterChange(cat)}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    activeCategory === cat
                      ? 'bg-white text-[#0B1628] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1628]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="font-mono text-xs text-slate-500 tabular-nums">
              Showing {filteredProjects.length} of {GALLERY_PROJECTS.length} installations
            </p>
          </div>

          {/* Gallery Cards */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -5 }}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:border-slate-300 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#081120]/70 via-transparent to-transparent"
                    />
                    <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between">
                      <span className="font-mono text-xs font-semibold text-[#F2BA36] tabular-nums">
                        {project.capacity}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-[#F2BA36] group-hover:text-[#0B1628]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-sky-700">
                      {project.category} · {project.location}
                    </p>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-[#0B1628]">
                      {project.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>
                </button>

                <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
                  <span className="font-mono font-medium text-emerald-700 tabular-nums">
                    {project.annualOutput}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="font-semibold text-[#0B1628] hover:text-sky-700"
                  >
                    Inspect specs
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Additional Installations Summary Banner */}
          <Reveal
            delay={0.1}
            className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1628] text-[#F2BA36]">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1628]">
                  Additional Completed Installations (10 kW – 1 MW+)
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Beyond the highlighted case studies above, SKY Solar Energy has delivered{' '}
                  <strong className="font-semibold text-[#0B1628]">2,000+ hybrid systems</strong>,{' '}
                  <strong className="font-semibold text-[#0B1628]">200+ residential rooftops</strong>,{' '}
                  <strong className="font-semibold text-[#0B1628]">80+ commercial plazas</strong>, and{' '}
                  <strong className="font-semibold text-[#0B1628]">50+ industrial plants</strong>{' '}
                  across banks, textile mills, poultry farms, and manufacturing facilities since 2001.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section: Environmental Impact & Clean Energy Output */}
      <section className="border-y border-slate-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              Impact &amp; achievements
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Our environmental impact across Pakistan.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Measurable clean generation and carbon reduction delivered by SKY Solar Energy installations.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ENVIRONMENTAL_IMPACT.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -5 }}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-shadow hover:border-slate-300 hover:shadow-md"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-display text-3xl font-bold tracking-tight text-[#0B1628] tabular-nums">
                    <AnimatedMetric value={item.value} />
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#0B1628]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Technical Excellence — Engineering Expertise Behind Our Projects */}
      <section className="border-b border-slate-200/80 bg-[#F3F6F3] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                Technical excellence
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
                Engineering expertise behind every project.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-600">
              In-house structural, electrical, and grid-integration specialists ensuring dependable yield.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {TECHNICAL_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -5 }}
                  className={`rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:border-slate-300 hover:shadow-md ${
                    idx < 3 ? 'lg:col-span-2' : idx === 4 ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-3'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B1628]">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Nationwide Coverage — Projects Delivered Across Pakistan */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              Nationwide coverage
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Projects delivered across Pakistan.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Dedicated regional offices in Lahore, Gujranwala, and Sialkot supporting rapid site surveys across major commercial and industrial hubs.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COVERAGE_CITIES.map((city, idx) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.06, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-shadow hover:border-slate-300 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1628] text-[#F2BA36]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-[#0B1628]">
                    {city.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">{city.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal
            delay={0.12}
            className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#0B1628]">
                  25+ Cities Covered Nationwide
                </p>
                <p className="text-xs text-slate-600 sm:text-sm">
                  Comprehensive site evaluation, dispatch, and on-site maintenance support across Pakistan.
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
              3 Regional Offices · 100+ Professionals
            </span>
          </Reveal>
        </div>
      </section>

      {/* Section: Why Clients Choose SKY Solar Energy (Delivery Advantages) */}
      <section className="bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                Why choose SKY Solar Energy
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
                Consistent execution from survey to after-sales care.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-600">
              Trusted by banks, mills, factories, and homeowners for transparent engineering and long-term uptime.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {DELIVERY_ADVANTAGES.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -5 }}
                  className={`rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:border-slate-300 hover:shadow-md ${
                    idx < 3 ? 'lg:col-span-2' : idx === 4 ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-3'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0B1628]">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{adv.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#0B1628] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Planning a residential, commercial, or industrial solar plant?
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                Calculate recommended kW sizing from your electricity bill or request a physical roof evaluation.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onEstimateSimilar('Commercial', 280000, 'Project Gallery Inquiry')}
              className="inline-flex items-center gap-2 self-start whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-5 py-3 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#e5ad27] sm:self-auto"
            >
              <span>Estimate your system</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Lightbox & Technical Case Study Modal */}
      <AnimatePresence>
        {activeProject && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081120]/80 p-4 backdrop-blur-xs"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Large Lightbox Media */}
            <div className="relative aspect-[16/10] w-full bg-slate-900 sm:aspect-auto sm:h-[360px]">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                aria-label="Close gallery lightbox"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#081120]/75 text-white transition-colors hover:bg-[#081120]"
              >
                <X className="h-4 w-4" />
              </button>

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length,
                      )
                    }
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg bg-[#081120]/75 text-white transition-colors hover:bg-[#081120]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredProjects.length)
                    }
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg bg-[#081120]/75 text-white transition-colors hover:bg-[#081120]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Technical Details */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                  {activeProject.category} · {activeProject.systemType}
                </p>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {selectedIndex + 1} / {filteredProjects.length}
                </span>
              </div>

              <h2
                id="gallery-modal-title"
                className="mt-1.5 font-display text-2xl font-bold text-[#0B1628]"
              >
                {activeProject.title}
              </h2>

              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>{activeProject.location}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeProject.summary}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs text-slate-500">System Capacity</p>
                  <p className="mt-1 font-display text-base font-bold text-[#0B1628] tabular-nums">
                    {activeProject.capacity}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs text-slate-500">Yield / Output</p>
                  <p className="mt-1 font-mono text-sm font-bold text-emerald-700 tabular-nums">
                    {activeProject.annualOutput}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs text-slate-500">Impact / Offset</p>
                  <p className="mt-1 font-mono text-sm font-bold text-sky-700 tabular-nums">
                    {activeProject.co2Saved}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const p = activeProject;
                    setSelectedIndex(null);
                    onEstimateSimilar(
                      toPropertyCategory(p.category),
                      p.suggestedBillPkr,
                      `Similar to ${p.title} (${p.capacity})`,
                    );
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
