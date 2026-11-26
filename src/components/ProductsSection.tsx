import { ArrowRight, CheckCircle2, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { CERTIFICATIONS, PRODUCTS_CATALOG, ProductItem } from '../data/skyData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface ProductsSectionProps {
  onInquireProduct: (productName: string) => void;
}

type ProductTab = 'hardware' | 'monitoring' | 'supply';

export default function ProductsSection({ onInquireProduct }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<ProductTab>('hardware');

  const filteredProducts: ProductItem[] = PRODUCTS_CATALOG.filter(
    (p) => p.category === (activeTab === 'monitoring' ? 'monitoring' : 'hardware'),
  );

  return (
    <section id="products" className="border-y border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              Products &amp; smart monitoring
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Reliable hardware for long-term performance.
            </h2>
          </div>

          {/* Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Product catalog categories"
            className="inline-flex flex-wrap gap-1 self-start rounded-lg bg-slate-200/70 p-1 md:self-auto"
          >
            <button
              role="tab"
              aria-selected={activeTab === 'hardware'}
              type="button"
              onClick={() => setActiveTab('hardware')}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'hardware'
                  ? 'bg-white text-[#0B1628] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1628]'
              }`}
            >
              Core Hardware
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'monitoring'}
              type="button"
              onClick={() => setActiveTab('monitoring')}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'monitoring'
                  ? 'bg-white text-[#0B1628] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1628]'
              }`}
            >
              Smart Energy &amp; SCADA
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'supply'}
              type="button"
              onClick={() => setActiveTab('supply')}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === 'supply'
                  ? 'bg-white text-[#0B1628] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1628]'
              }`}
            >
              Supply &amp; Standards
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          {activeTab !== 'supply' ? (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProducts.map((product, idx) => (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex h-48 items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-5 sm:h-52">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-medium text-sky-700">{product.specLabel}</p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1628]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => onInquireProduct(product.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1628] transition-colors hover:text-sky-700"
                    >
                      <span>Inquire for availability &amp; sizing</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            /* Trading & Supply + Standards Panel */
            <motion.div
              key="supply"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="mt-10 grid gap-6 lg:grid-cols-12"
            >
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <div>
                <img
                  src="/assets/sky/supply-tech.jpg"
                  alt="Technician performing precision solar module quality inspection"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full rounded-lg object-cover lg:aspect-auto lg:h-52"
                />
                <h3 className="mt-5 font-display text-xl font-bold text-[#0B1628]">
                  Trusted supply for residential, commercial &amp; government projects
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We source original, certified solar equipment directly from leading global manufacturers to ensure verified efficiency and long-term warranty support.
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                  <p className="text-sm text-slate-700">
                    <strong className="font-semibold text-[#0B1628]">Original Products</strong> — Genuine tier-1 modules, inverters, and batteries.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                  <p className="text-sm text-slate-700">
                    <strong className="font-semibold text-[#0B1628]">Bulk Supply Capability</strong> — Ready inventory for multi-hundred kW and MW schedules.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                  <p className="text-sm text-slate-700">
                    <strong className="font-semibold text-[#0B1628]">Timely Delivery</strong> — Reliable nationwide dispatch across Pakistan.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                Standards that build confidence
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B1628]">
                Certifications &amp; regulatory compliance
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Every project adheres to recognized national engineering bodies and international hardware safety benchmarks.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.code}
                    className="flex items-start gap-3.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white p-1">
                      <img
                        src={cert.logo}
                        alt={`${cert.title} logo`}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display text-sm font-bold text-[#0B1628]">
                          {cert.code}
                        </span>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-slate-700">{cert.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <span className="text-xs text-slate-500">
                  Authorized solar equipment partner for residential &amp; industrial buyers.
                </span>
                <button
                  type="button"
                  onClick={() => onInquireProduct('Bulk Solar Equipment & Supply')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B1628] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#162642]"
                >
                  <span>Request supply quote</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
