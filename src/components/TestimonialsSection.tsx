import { Star } from 'lucide-react';
import { CLIENT_ROSTER, TESTIMONIALS } from '../data/skyData';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-b border-slate-200/80 bg-[#F3F6F3] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
            Client feedback
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
            Trusted for the work that matters.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Our clients value a transparent engineering process, disciplined installation, and dependable after-sales support.
          </p>
        </div>

        {/* 4 Attributable Client Testimonials */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-[#F2BA36]" aria-label="5 out of 5 rating">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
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
            </article>
          ))}
        </div>

        {/* Client Roster */}
        <div className="mt-12 rounded-xl border border-slate-200/90 bg-white p-6">
          <p className="text-center text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Selected organizations powered across Pakistan
          </p>
          <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-center sm:grid-cols-3 lg:grid-cols-6">
            {CLIENT_ROSTER.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center rounded-lg border border-slate-100 bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-slate-700"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
