import { ArrowRight, Award, CheckCircle2, Quote, Sun, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { CERTIFICATIONS, CORE_VALUES, TEAM_MEMBERS } from '../data/skyData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface AboutSectionProps {
  onContactTeam: () => void;
  onOpenTeamPage: () => void;
}

type AboutTab = 'overview' | 'team' | 'credentials';

export default function AboutSection({ onContactTeam, onOpenTeamPage }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>('overview');
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Interactive Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Authentic Office Visual */}
          <Reveal x={-24} y={0} className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]">
              {!imgError ? (
                <img
                  src="/assets/sky/office-reception.jpg"
                  alt="SKY Solar Energy head office reception displaying solar panels and clean energy vision"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-sky-50 p-8 text-center">
                  <Sun className="h-10 w-10 text-sky-600" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-[#0B1628]">
                    SKY Solar Energy Head Office
                  </p>
                  <p className="mt-1 text-sm text-slate-500">Lahore · Gujranwala · Sialkot</p>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="absolute right-3 bottom-3 left-3 rounded-lg bg-[#F2BA36] p-3.5 shadow-sm sm:right-4 sm:bottom-4 sm:left-auto sm:max-w-[240px] sm:p-4"
              >
                <div className="flex items-start gap-2.5">
                  <Sun className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1628]" aria-hidden="true" />
                  <p className="font-display text-sm font-bold leading-snug text-[#0B1628]">
                    Local expertise. Long-term value.
                  </p>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Right: Editorial Copy & Interactive Tabs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                About SKY Solar Energy
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
                Energy solutions that work for real life.
              </h2>

              {/* Segmented Tab Control */}
              <div
                role="tablist"
                aria-label="Company profile sections"
                className="mt-6 inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
              >
                <button
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    activeTab === 'overview'
                      ? 'bg-white text-[#0B1628] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1628]'
                  }`}
                >
                  Overview
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'team'}
                  type="button"
                  onClick={() => setActiveTab('team')}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    activeTab === 'team'
                      ? 'bg-white text-[#0B1628] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1628]'
                  }`}
                >
                  Leadership &amp; Team
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'credentials'}
                  type="button"
                  onClick={() => setActiveTab('credentials')}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    activeTab === 'credentials'
                      ? 'bg-white text-[#0B1628] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1628]'
                  }`}
                >
                  Mission &amp; Credentials
                </button>
              </div>

              {/* Animated Tab Content */}
              <AnimatePresence mode="wait">
                {/* Tab Panel 1: Overview */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="mt-6 space-y-6"
                  >
                  <div className="space-y-4 text-base leading-relaxed text-slate-600">
                    <p>
                      We help homes, businesses, industries, and agricultural customers across Pakistan reduce electricity costs with dependable solar systems designed for their specific load requirements.
                    </p>
                    <p>
                      From initial consultation and engineering design to installation, net billing documentation, and after-sales support, our team combines trusted Tier-1 technology with disciplined execution.
                    </p>
                  </div>

                  <div className="grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#0B1628]">
                          Built on quality
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          Certified global components and careful engineering workmanship.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                        <Users className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#0B1628]">
                          Focused on people
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          Tailored solutions shaped around real household and factory demand.
                        </p>
                      </div>
                    </div>
                  </div>
                  </motion.div>
                )}

                {/* Tab Panel 2: Leadership & Team */}
                {activeTab === 'team' && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="mt-6 space-y-5"
                  >
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-start gap-3">
                      <Quote className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
                      <div>
                        <p className="text-sm leading-relaxed text-slate-700">
                          “Our journey is fueled by a passion for excellence and a commitment to making renewable energy accessible across Pakistan — bridging cutting-edge technology with local energy needs so every project contributes to energy independence.”
                        </p>
                        <p className="mt-2.5 text-xs font-semibold text-[#0B1628]">
                          Engr. Atiq Ur Rehman · Chief Executive Officer
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {TEAM_MEMBERS.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3"
                      >
                        <img
                          src={member.image}
                          alt={`${member.name} — ${member.role}`}
                          referrerPolicy="no-referrer"
                          className="h-12 w-12 shrink-0 rounded-lg object-cover object-top"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-semibold text-[#0B1628]">
                            {member.name}
                          </p>
                          <p className="truncate text-xs font-medium text-sky-700">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  </motion.div>
                )}

                {/* Tab Panel 3: Mission & Credentials */}
                {activeTab === 'credentials' && (
                  <motion.div
                    key="credentials"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="mt-6 space-y-5"
                  >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                        Our Mission
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        Provide high-quality, intelligent, and affordable solar solutions that help individuals and businesses achieve long-term energy savings.
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                        Our Vision
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        Become one of Pakistan’s most trusted renewable energy companies by delivering innovative, dependable, and customer-focused solar systems.
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Core Values
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
                      {CORE_VALUES.map((val) => (
                        <div key={val.title} className="text-slate-700">
                          <span className="font-semibold text-[#0B1628]">{val.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      <Award className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span>Registered &amp; Certified Standards</span>
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {CERTIFICATIONS.map((cert) => (
                        <div
                          key={cert.code}
                          className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                        >
                          <img
                            src={cert.logo}
                            alt={`${cert.code} logo`}
                            referrerPolicy="no-referrer"
                            className="h-8 w-8 shrink-0 object-contain"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-display text-xs font-bold text-[#0B1628]">
                              {cert.code}
                            </p>
                            <p className="truncate text-[11px] text-slate-500">{cert.title}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={onContactTeam}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1628] transition-colors hover:text-sky-700"
              >
                <span>Talk with our team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenTeamPage}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1628] hover:underline hover:underline-offset-4"
              >
                Explore full team page
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
