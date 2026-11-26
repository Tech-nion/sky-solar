import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export type PageView = 'home' | 'team' | 'calculator' | 'projects';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNav = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home', 'top');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1628]"
        >
          <motion.img
            whileHover={{ rotate: [0, -4, 4, 0] }}
            transition={{ duration: 0.45 }}
            src="/assets/sky/sky-logo.png"
            alt="SKY Solar Energy emblem"
            referrerPolicy="no-referrer"
            className="h-8 w-auto object-contain"
          />
          <span className="font-display text-base font-bold tracking-tight text-[#0B1628] sm:text-lg">
            SKY Solar Energy
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links (5 concise items) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          <button
            type="button"
            onClick={() => handleNav('home', 'solutions')}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 hover:text-[#0B1628] hover:underline hover:underline-offset-4 ${
              currentPage === 'home' ? 'text-slate-700' : 'text-slate-600'
            }`}
          >
            Solutions
          </button>
          <button
            type="button"
            onClick={() => handleNav('projects')}
            aria-current={currentPage === 'projects' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 hover:text-[#0B1628] hover:underline hover:underline-offset-4 ${
              currentPage === 'projects'
                ? 'font-semibold text-[#0B1628] underline underline-offset-4'
                : 'text-slate-600'
            }`}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleNav('team')}
            aria-current={currentPage === 'team' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 hover:text-[#0B1628] hover:underline hover:underline-offset-4 ${
              currentPage === 'team'
                ? 'font-semibold text-[#0B1628] underline underline-offset-4'
                : 'text-slate-600'
            }`}
          >
            Team
          </button>
          <button
            type="button"
            onClick={() => handleNav('calculator')}
            aria-current={currentPage === 'calculator' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 hover:text-[#0B1628] hover:underline hover:underline-offset-4 ${
              currentPage === 'calculator'
                ? 'font-semibold text-[#0B1628] underline underline-offset-4'
                : 'text-slate-600'
            }`}
          >
            Calculator
          </button>
          <button
            type="button"
            onClick={() => handleNav(currentPage, 'contact')}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0B1628] hover:underline hover:underline-offset-4"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleNav('calculator')}
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-4 py-2 text-sm font-semibold text-[#0B1628] transition-colors duration-150 hover:bg-[#e5ad27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
          >
            <span>Get a free quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#F2BA36]"
      />

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4">
              <button
                type="button"
                onClick={() => handleNav('home', 'solutions')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1628]"
              >
                Solutions
              </button>
              <button
                type="button"
                onClick={() => handleNav('projects')}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50 hover:text-[#0B1628] ${
                  currentPage === 'projects'
                    ? 'bg-slate-100 font-semibold text-[#0B1628]'
                    : 'text-slate-700'
                }`}
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => handleNav('team')}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50 hover:text-[#0B1628] ${
                  currentPage === 'team' ? 'bg-slate-100 font-semibold text-[#0B1628]' : 'text-slate-700'
                }`}
              >
                Team
              </button>
              <button
                type="button"
                onClick={() => handleNav('calculator')}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50 hover:text-[#0B1628] ${
                  currentPage === 'calculator'
                    ? 'bg-slate-100 font-semibold text-[#0B1628]'
                    : 'text-slate-700'
                }`}
              >
                Calculator
              </button>
              <button
                type="button"
                onClick={() => handleNav(currentPage, 'contact')}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1628]"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => handleNav('calculator')}
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F2BA36] px-4 py-2.5 text-sm font-semibold text-[#0B1628] hover:bg-[#e5ad27]"
              >
                <span>Get a free quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
