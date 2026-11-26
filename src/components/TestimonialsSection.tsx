import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { HAPPY_CLIENTS, TESTIMONIALS } from '../data/skyData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-b border-slate-200/80 bg-[#F3F6F3] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Happy Clients Logo Wall (from Business Profile Page 20) */}
        <div>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              Our clients
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Happy clients across Pakistan.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Trusted by leading banks, industrial manufacturers, mills, and hospitality businesses for clean, cost-efficient solar solutions.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {HAPPY_CLIENTS.map((client, idx) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.05, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="flex flex-col items-center justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition-shadow duration-200 hover:border-slate-300 hover:shadow-sm"
              >
                <div className="flex h-20 w-full items-center justify-center p-1">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="mt-2.5 w-full truncate border-t border-slate-100 pt-2 text-center text-xs font-medium text-slate-600">
                  {client.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Client Feedback Testimonials (from Business Profile Page 21) */}
        <div className="mt-16 border-t border-slate-200/80 pt-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              Client feedback
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-3xl">
              Trusted for the work that matters.
            </h3>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              Our clients value a transparent engineering process, disciplined installation, and dependable after-sales support.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((item, idx) => (
              <motion.article
                key={item.author}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -5 }}
                className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6 transition-shadow duration-200 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#F2BA36]" aria-label="5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 font-display text-xs font-bold text-emerald-800">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-[#0B1628]">
                      {item.author}
                    </p>
                    <p className="truncate text-xs text-slate-500">{item.company}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
