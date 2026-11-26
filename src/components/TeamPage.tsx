import { ArrowLeft, ArrowRight, Award, CheckCircle2, Quote, Users } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CERTIFICATIONS,
  CORE_VALUES,
  HERO_STATS,
  TEAM_MEMBERS,
} from '../data/skyData';
import { AnimatedMetric, EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface TeamPageProps {
  onBackHome: () => void;
  onOpenCalculator: () => void;
}

export default function TeamPage({ onBackHome, onOpenCalculator }: TeamPageProps) {
  const ceo = TEAM_MEMBERS[0];
  const executiveDirectors = TEAM_MEMBERS.slice(1, 3);
  const engineeringTeam = TEAM_MEMBERS.slice(3);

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
                Our team · Since 2001
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Engineers and leaders behind every watt.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                From initial load evaluation and PEC-compliant engineering design to commissioning and after-sales care, our dedicated specialists deliver dependable solar across Pakistan.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-6 lg:col-span-5 lg:border-t-0 lg:pt-0">
              {HERO_STATS.map((stat, idx) => (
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

      {/* CEO Statement Spotlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] max-h-[380px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:max-h-none lg:min-h-[340px]">
                <img
                  src={ceo.image}
                  alt={`${ceo.name} — ${ceo.role}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-8">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                CEO statement
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1628] sm:text-3xl">
                {ceo.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-500">{ceo.role}</p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
                <Quote className="h-5 w-5 text-sky-700" aria-hidden="true" />
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  “As the CEO, it is my privilege to lead a team dedicated to delivering innovative, reliable, and affordable solar solutions to our clients. Our journey is fueled by a passion for excellence and a commitment to making renewable energy accessible across Pakistan. With our strong presence in the country, we are bridging the gap between cutting-edge technology and local energy needs, ensuring that every project we undertake contributes meaningfully to energy independence and environmental preservation.”
                </p>
              </div>
            </div>
          </div>

          {/* Executive Leadership Row */}
          <div className="mt-14 border-t border-slate-200 pt-12">
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              Executive leadership
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0B1628]">
              Guiding strategy &amp; national operations
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {executiveDirectors.map((leader, idx) => (
                <motion.article
                  key={leader.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md sm:flex-row sm:items-center"
                >
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full shrink-0 rounded-lg object-cover object-top sm:aspect-auto sm:h-32 sm:w-32"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                      {leader.role}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B1628]">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{leader.bio}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Field & Engineering Team Showcase */}
      <section className="border-y border-slate-200/80 bg-[#F3F6F3] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                Qualified engineers &amp; field crew
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance">
                Technical precision from site survey to commissioning.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Our qualified engineers and certified installation technicians bring practical field discipline to every rooftop, ground-mount, and industrial shed across Lahore, Gujranwala, Sialkot, and beyond.
              </p>
              <div className="mt-6 flex items-center gap-3 text-sm font-medium text-slate-700">
                <Users className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>In-house electrical, structural, and software monitoring specialists</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <img
                  src="/assets/sky/team-group.jpg"
                  alt="SKY Solar Energy engineering and field installation crew in branded uniforms and safety helmets"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-center lg:aspect-auto lg:h-80"
                />
              </div>
            </Reveal>
          </div>

          {/* Engineering Specialists Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engineeringTeam.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -5 }}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 sm:aspect-[16/10] md:aspect-[4/3]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B1628]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & Regulatory Compliance */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                Driven by purpose
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1628] sm:text-3xl">
                Our core values
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <p className="font-display text-sm font-bold text-[#0B1628]">{val.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-sky-700 uppercase">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Certifications &amp; affiliations</span>
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1628] sm:text-3xl">
                Verified engineering standards
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.code}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1">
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
                      <p className="mt-1 text-xs text-slate-500">{cert.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#0B1628] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Ready to plan your solar installation with our engineers?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Use our interactive calculator to estimate system capacity or request an on-site load survey.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-2 self-start whitespace-nowrap shrink-0 rounded-lg bg-[#F2BA36] px-5 py-3 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#e5ad27] sm:self-auto"
            >
              <span>Open solar calculator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
