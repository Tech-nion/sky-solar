import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { FAQ_ITEMS, FaqCategory } from '../data/skyData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface FaqSectionProps {
  onAskQuestion: () => void;
}

const CATEGORIES: FaqCategory[] = ['All', 'Residential', 'Commercial', 'Maintenance'];

export default function FaqSection({ onAskQuestion }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const handleCategoryChange = (cat: FaqCategory) => {
    setSelectedCategory(cat);
    const nextList =
      cat === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === cat);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faqs" className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro, Category Tabs & Direct Escalation */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              Frequently asked questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Clear answers before you go solar.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Practical details on system sizing, hybrid backup, net metering approvals, and long-term maintenance for homes and businesses.
            </p>

            {/* Interactive Category Filter */}
            <div
              role="tablist"
              aria-label="Filter questions by topic"
              className="mt-6 inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selectedCategory === category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    selectedCategory === category
                      ? 'bg-white text-[#0B1628] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1628]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm text-slate-600">
                Have a specific site layout or industrial load question?
              </p>
              <button
                type="button"
                onClick={onAskQuestion}
                className="mt-2.5 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1628] transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1628]"
              >
                <span>Ask our engineering desk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Right Column: Accessible Accordion List */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {visibleFaqs.map((faq, index) => {
                const isOpen = openId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                const buttonId = `faq-button-${faq.id}`;
                return (
                  <div key={faq.id} className="px-5 py-4 sm:px-6 sm:py-5">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(faq.id)}
                      className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1628]"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">
                          <span className="font-mono tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>{' '}
                          · {faq.category}
                        </p>
                        <h3 className="font-display text-base font-semibold text-[#0B1628] sm:text-lg">
                          {faq.question}
                        </h3>
                      </div>

                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                          isOpen
                            ? 'border-[#0B1628] bg-[#0B1628] text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 pr-10 text-sm leading-relaxed text-slate-600 sm:text-base">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
