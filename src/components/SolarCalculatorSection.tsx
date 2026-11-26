import { ArrowRight, CheckCircle2, Copy, MessageCircle, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { OFFICES, PropertyCategory } from '../data/skyData';
import { Reveal } from './MotionPrimitives';

interface SolarCalculatorSectionProps {
  preselectedCategory: PropertyCategory;
  preselectedBill: number | null;
  preselectedContext: string | null;
}

const PROPERTY_TYPES: PropertyCategory[] = [
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
];

const QUICK_BILLS = [
  { label: 'Rs. 45,000', value: 45000 },
  { label: 'Rs. 120,000', value: 120000 },
  { label: 'Rs. 350,000', value: 350000 },
  { label: 'Rs. 1,200,000', value: 1200000 },
];

export default function SolarCalculatorSection({
  preselectedCategory,
  preselectedBill,
  preselectedContext,
}: SolarCalculatorSectionProps) {
  const [billInput, setBillInput] = useState<string>('65000');
  const [propertyType, setPropertyType] = useState<PropertyCategory>('Residential');
  const [systemMode, setSystemMode] = useState<'On-Grid + Net Metering' | 'Hybrid + Battery Backup'>(
    'On-Grid + Net Metering',
  );
  const [officeId, setOfficeId] = useState<'lahore' | 'gujranwala' | 'sialkot'>('lahore');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPropertyType(preselectedCategory);
  }, [preselectedCategory]);

  useEffect(() => {
    if (preselectedBill !== null) {
      setBillInput(String(preselectedBill));
    }
  }, [preselectedBill]);

  useEffect(() => {
    if (preselectedContext) {
      setNotes(`Interested in: ${preselectedContext}`);
    }
  }, [preselectedContext]);

  const numericBill = useMemo(() => {
    const cleaned = Number(billInput.replace(/[^0-9]/g, ''));
    return Number.isFinite(cleaned) ? cleaned : 0;
  }, [billInput]);

  // Practical Pakistan tariff-aligned solar sizing model
  const estimate = useMemo(() => {
    const tariffPerUnit =
      propertyType === 'Commercial'
        ? 68
        : propertyType === 'Industrial'
          ? 56
          : propertyType === 'Agricultural'
            ? 45
            : 58;

    const monthlyUnits = numericBill > 0 ? Math.round(numericBill / tariffPerUnit) : 0;
    // Average 1 kW produces ~125-135 units/month across Punjab/Pakistan
    const rawKw = monthlyUnits / 130;
    const recommendedKw =
      rawKw <= 0
        ? 0
        : rawKw < 5
          ? 5
          : rawKw < 10
            ? Math.ceil(rawKw)
            : rawKw < 50
              ? Math.ceil(rawKw / 5) * 5
              : Math.ceil(rawKw / 10) * 10;

    const monthlyGenKwh = recommendedKw * 130;
    const estMonthlySavings = Math.min(numericBill, Math.round(monthlyGenKwh * tariffPerUnit * 0.92));
    const annualCo2Tonnes = +(recommendedKw * 1.48).toFixed(1);

    return {
      recommendedKw,
      monthlyGenKwh,
      estMonthlySavings,
      annualCo2Tonnes,
    };
  }, [numericBill, propertyType]);

  const selectedOffice = OFFICES.find((o) => o.id === officeId) ?? OFFICES[0];

  const whatsappUrl = useMemo(() => {
    const lines = [
      `Assalam-o-Alaikum SKY Solar Energy (${selectedOffice.city} Team),`,
      `I would like a solar site assessment:`,
      `• Name: ${fullName.trim() || 'Not provided'}`,
      `• Phone: ${phone.trim() || 'Not provided'}`,
      `• Property Type: ${propertyType}`,
      `• System Preference: ${systemMode}`,
      `• Monthly Bill: PKR ${numericBill.toLocaleString()}`,
      `• Suggested Size: ~${estimate.recommendedKw} kW`,
      notes.trim() ? `• Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${selectedOffice.whatsappHref}?text=${encodeURIComponent(lines)}`;
  }, [selectedOffice, fullName, phone, propertyType, systemMode, numericBill, estimate.recommendedKw, notes]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (numericBill < 5000) {
      setErrorMsg('Please enter a monthly electricity bill of at least PKR 5,000 to size a system.');
      return;
    }

    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your name so our engineering desk can address your assessment.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10+ digit phone or WhatsApp number.');
      return;
    }

    const refCode = `SKY-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refCode);
  };

  const handleCopySummary = async () => {
    const summary = `SKY Solar Assessment (${submittedRef}) | ${propertyType} | ${systemMode} | Bill: PKR ${numericBill.toLocaleString()} | Est. Size: ${estimate.recommendedKw} kW | Office: ${selectedOffice.city}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="calculator" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Explanation + Live Engineering Output */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              Solar estimate
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1628] text-balance sm:text-4xl">
              Start with your electricity bill.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your monthly bill and property type for an immediate system sizing estimate. Our engineers verify roof geometry and load before final recommendations.
            </p>

            {/* Live Tabular Sizing Preview */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Live preliminary estimate
              </p>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Suggested Capacity</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#0B1628] tabular-nums">
                    {estimate.recommendedKw > 0 ? `${estimate.recommendedKw} kW` : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Est. Monthly Output</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-sky-700 tabular-nums">
                    {estimate.monthlyGenKwh > 0
                      ? `${estimate.monthlyGenKwh.toLocaleString()} kWh`
                      : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Est. Monthly Savings</p>
                  <p className="mt-1 font-mono text-base font-semibold text-emerald-700 tabular-nums">
                    {estimate.estMonthlySavings > 0
                      ? `PKR ${estimate.estMonthlySavings.toLocaleString()}`
                      : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Annual CO₂ Offset</p>
                  <p className="mt-1 font-mono text-base font-semibold text-slate-700 tabular-nums">
                    {estimate.annualCo2Tonnes > 0 ? `${estimate.annualCo2Tonnes} tonnes` : '—'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 text-sm text-slate-600">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#0B1628]">No guesswork.</strong> Final sizing and investment require a load review and physical site assessment.
              </span>
            </div>
          </Reveal>

          {/* Right Column: Interactive Assessment Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-start gap-3.5 border-b border-slate-100 pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F2BA36] text-[#0B1628]">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B1628]">
                    Request a solar assessment
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Our engineering team will prepare your custom proposal.
                  </p>
                </div>
              </div>

              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 space-y-5"
                >
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                      <div>
                        <p className="font-display text-base font-bold text-[#0B1628]">
                          Assessment ready — Ref #{submittedRef}
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                          Prepared for <strong>{fullName}</strong> ({propertyType}, ~
                          <span className="tabular-nums">{estimate.recommendedKw} kW</span> recommended for PKR{' '}
                          <span className="tabular-nums">{numericBill.toLocaleString()}</span>/mo bill) via our{' '}
                          <strong>{selectedOffice.city}</strong> office.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1628] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#162642] sm:flex-1 sm:px-5 sm:whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#F2BA36]" aria-hidden="true" />
                      <span>Send to {selectedOffice.city} team on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copied ? 'Copied' : 'Copy summary'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-[#0B1628]"
                  >
                    Edit bill or calculate another property
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {/* Monthly Bill */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="bill-amount" className="text-xs font-semibold text-[#0B1628]">
                        Monthly electricity bill (PKR)
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_BILLS.map((preset) => (
                          <button
                            key={preset.value}
                            type="button"
                            onClick={() => setBillInput(String(preset.value))}
                            className={`rounded-md px-2 py-1 text-xs font-medium tabular-nums transition-colors ${
                              numericBill === preset.value
                                ? 'bg-[#0B1628] text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mt-2 flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-[#0B1628] focus-within:ring-1 focus-within:ring-[#0B1628]">
                      <span className="border-r border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-semibold text-slate-500">
                        PKR
                      </span>
                      <input
                        id="bill-amount"
                        type="number"
                        min={5000}
                        step={1000}
                        value={billInput}
                        onChange={(e) => setBillInput(e.target.value)}
                        placeholder="Enter monthly bill amount"
                        className="w-full px-3.5 py-2.5 font-mono text-sm text-[#0B1628] tabular-nums outline-none"
                      />
                    </div>
                  </div>

                  {/* Property Type + System Mode */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="property-type" className="text-xs font-semibold text-[#0B1628]">
                        Property type
                      </label>
                      <select
                        id="property-type"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628] focus:ring-1 focus:ring-[#0B1628]"
                      >
                        {PROPERTY_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="system-mode" className="text-xs font-semibold text-[#0B1628]">
                        System configuration
                      </label>
                      <select
                        id="system-mode"
                        value={systemMode}
                        onChange={(e) =>
                          setSystemMode(
                            e.target.value as 'On-Grid + Net Metering' | 'Hybrid + Battery Backup',
                          )
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628] focus:ring-1 focus:ring-[#0B1628]"
                      >
                        <option value="On-Grid + Net Metering">On-Grid + Net Metering</option>
                        <option value="Hybrid + Battery Backup">Hybrid + Battery Backup</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Name, Phone & Regional Office */}
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <label htmlFor="client-name" className="text-xs font-semibold text-[#0B1628]">
                        Your name
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628] focus:ring-1 focus:ring-[#0B1628]"
                      />
                    </div>

                    <div>
                      <label htmlFor="client-phone" className="text-xs font-semibold text-[#0B1628]">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628] focus:ring-1 focus:ring-[#0B1628]"
                      />
                    </div>

                    <div>
                      <label htmlFor="nearest-office" className="text-xs font-semibold text-[#0B1628]">
                        Nearest office
                      </label>
                      <select
                        id="nearest-office"
                        value={officeId}
                        onChange={(e) =>
                          setOfficeId(e.target.value as 'lahore' | 'gujranwala' | 'sialkot')
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628] focus:ring-1 focus:ring-[#0B1628]"
                      >
                        <option value="lahore">Lahore (Head Office)</option>
                        <option value="gujranwala">Gujranwala</option>
                        <option value="sialkot">Sialkot</option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Requirement Note */}
                  <div>
                    <label htmlFor="project-notes" className="text-xs font-semibold text-[#0B1628]">
                      Site notes or specific product interest (optional)
                    </label>
                    <input
                      id="project-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., 15 kW hybrid with lithium battery or factory roof assessment"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628] focus:ring-1 focus:ring-[#0B1628]"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015, y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1628] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#162642] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
                  >
                    <span>Request my assessment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>

                  <p className="text-center text-xs text-slate-500">
                    Your details can also be dispatched directly via WhatsApp to our {selectedOffice.city} engineering desk.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
