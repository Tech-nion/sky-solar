import { motion } from 'motion/react';
import { CERTIFICATIONS, INTERNATIONAL_STANDARDS } from '../data/skyData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

export default function CertificationsSection() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              Certifications &amp; affiliations
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Standards that build confidence.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600">
            Registered national credentials and certified international hardware benchmarks behind every installation.
          </p>
        </Reveal>

        {/* 6 Regulatory & Industry Affiliations (Page 17) */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.article
              key={cert.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -4 }}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-shadow hover:border-slate-300 hover:shadow-sm"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white p-1.5">
                <img
                  src={cert.logo}
                  alt={`${cert.title} logo`}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {String(index + 1).padStart(2, '0')} · {cert.code}
                </p>
                <h3 className="mt-0.5 truncate font-display text-sm font-bold text-[#0B1628]">
                  {cert.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {cert.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 5 International Hardware Standards (Page 16) */}
        <div className="mt-10 border-t border-slate-200 pt-10">
          <p className="text-center text-xs font-semibold tracking-wider text-slate-500 uppercase">
            International product &amp; safety compliance
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {INTERNATIONAL_STANDARDS.map((std, index) => (
              <motion.div
                key={std.code}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 text-center transition-shadow hover:border-slate-300 hover:shadow-sm"
              >
                <div className="flex h-14 w-full items-center justify-center p-1">
                  <img
                    src={std.logo}
                    alt={`${std.code} certification logo`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="mt-2.5 font-display text-sm font-bold text-[#0B1628]">{std.code}</p>
                <p className="mt-0.5 text-xs leading-snug text-slate-500">{std.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
