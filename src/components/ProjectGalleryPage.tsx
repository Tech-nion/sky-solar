import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GALLERY_PROJECTS,
  GalleryCategory,
  GalleryProject,
  IMPACT_STATS,
  PropertyCategory,
} from '../data/skyData';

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
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="font-display text-2xl font-bold text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
                </div>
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
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-150 hover:border-slate-300 hover:shadow-sm"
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
              </article>
            ))}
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
            <button
              type="button"
              onClick={() => onEstimateSimilar('Commercial', 280000, 'Project Gallery Inquiry')}
              className="inline-flex items-center gap-2 self-start whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-5 py-3 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#e5ad27] sm:self-auto"
            >
              <span>Estimate your system</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox & Technical Case Study Modal */}
      {activeProject && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081120]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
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
          </div>
        </div>
      )}
    </div>
  );
}
