import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { OFFICES } from '../data/skyData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';
import { PageView } from './Navbar';

interface FooterSectionProps {
  onTalkToTeam: () => void;
  onNavigate?: (page: PageView, sectionId?: string) => void;
}

export default function FooterSection({ onTalkToTeam, onNavigate }: FooterSectionProps) {
  return (
    <footer id="contact" className="bg-[#081120] text-white">
      {/* Ready to Explore CTA Band */}
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-20">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
              Let’s talk solar
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Ready to explore a brighter way forward?
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={onTalkToTeam}
            className="inline-flex items-center gap-2 self-start whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-5 py-3 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#e5ad27] sm:self-auto"
          >
            <span>Talk to our team</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </Reveal>

        {/* 3 Regional Offices */}
        <div className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-3">
          {OFFICES.map((office, idx) => (
            <motion.div
              key={office.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              className="space-y-3"
            >
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{office.label}</span>
              </p>
              <h3 className="font-display text-xl font-bold text-white">{office.city}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{office.address}</p>

              <div className="space-y-1.5 pt-2 text-sm">
                <a
                  href={office.phoneHref}
                  className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F2BA36]" aria-hidden="true" />
                  <span className="tabular-nums">{office.phone}</span>
                </a>
                <a
                  href={office.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 transition-colors hover:text-[#F2BA36]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#F2BA36]" aria-hidden="true" />
                  <span className="tabular-nums">WhatsApp {office.whatsapp}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quiet Brand & Contact Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 py-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/assets/sky/sky-logo.png"
              alt="SKY Solar Energy"
              referrerPolicy="no-referrer"
              className="h-9 w-auto rounded-md bg-white p-1 object-contain"
            />
            <div>
              <p className="font-display text-sm font-bold text-white">SKY Solar Energy</p>
              <p className="text-xs text-slate-400">Since 2001 · Clean energy solutions</p>
            </div>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-slate-400">
            Powering a brighter, cleaner future — one thoughtfully planned solar system at a time.
          </p>

          <div className="space-y-1.5 text-xs text-slate-300">
            <a
              href="mailto:skysolarenerg2001@gmail.com"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#F2BA36]" aria-hidden="true" />
              <span>skysolarenerg2001@gmail.com</span>
            </a>
            <a
              href="https://www.skysolarenergy.pk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Globe className="h-3.5 w-3.5 text-[#F2BA36]" aria-hidden="true" />
              <span>www.skysolarenergy.pk</span>
            </a>
          </div>
        </div>

        {/* Bottom Navigation & Copyright */}
        <div className="flex flex-col justify-between gap-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SKY Solar Energy · Pakistan · Solar design, installation &amp; support</p>
          {onNavigate && (
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('home', 'top')}
                className="transition-colors hover:text-white"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'solutions')}
                className="transition-colors hover:text-white"
              >
                Solutions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="transition-colors hover:text-white"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="transition-colors hover:text-white"
              >
                Team
              </button>
              <button
                type="button"
                onClick={() => onNavigate('calculator')}
                className="transition-colors hover:text-white"
              >
                Solar Calculator
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'faqs')}
                className="transition-colors hover:text-white"
              >
                FAQs
              </button>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
