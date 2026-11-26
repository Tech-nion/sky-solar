import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useMemo, useState } from 'react';
import { OFFICES, PropertyCategory } from '../data/skyData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface CalculatorPageProps {
  initialCategory?: PropertyCategory;
  initialBill?: number | null;
  initialContext?: string | null;
  onBackHome: () => void;
}

type CalcMode = 'bill' | 'appliances';

interface ApplianceSpec {
  id: string;
  name: string;
  watts: number;
  defaultQty: number;
  note: string;
}

const APPLIANCE_CATALOG: ApplianceSpec[] = [
  { id: 'ac', name: 'Inverter AC (1.5 Ton)', watts: 1500, defaultQty: 2, note: 'Running load ~1.5 kW' },
  { id: 'fridge', name: 'Refrigerator / Freezer', watts: 250, defaultQty: 1, note: 'Compressor average' },
  { id: 'fan', name: 'Ceiling Fans', watts: 75, defaultQty: 5, note: 'AC/DC fan load' },
  { id: 'lights', name: 'LED Lights & Fixtures', watts: 18, defaultQty: 12, note: 'Standard household LED' },
  { id: 'pump', name: 'Water Motor / Tube Pump', watts: 750, defaultQty: 1, note: '1 HP domestic pump' },
  { id: 'workstation', name: 'Computers / TV / Router', watts: 200, defaultQty: 2, note: 'Office & electronics' },
];

const QUICK_BILLS = [
  { label: 'Rs. 45,000', value: 45000 },
  { label: 'Rs. 120,000', value: 120000 },
  { label: 'Rs. 350,000', value: 350000 },
  { label: 'Rs. 1,200,000', value: 1200000 },
];

const PROPERTY_TYPES: PropertyCategory[] = [
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
];

export default function CalculatorPage({
  initialCategory = 'Residential',
  initialBill = null,
  initialContext = null,
  onBackHome,
}: CalculatorPageProps) {
  const [mode, setMode] = useState<CalcMode>('bill');
  const [billInput, setBillInput] = useState<string>(String(initialBill ?? 75000));
  const [propertyType, setPropertyType] = useState<PropertyCategory>(initialCategory);
  const [systemMode, setSystemMode] = useState<'On-Grid + Net Metering' | 'Hybrid + Battery Backup'>(
    'Hybrid + Battery Backup',
  );
  const [officeId, setOfficeId] = useState<'lahore' | 'gujranwala' | 'sialkot'>('lahore');
  const [backupHours, setBackupHours] = useState<number>(4);

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    APPLIANCE_CATALOG.forEach((a) => {
      map[a.id] = a.defaultQty;
    });
    return map;
  });

  // Assessment form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState(initialContext ? `Interested in: ${initialContext}` : '');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const numericBill = useMemo(() => {
    const cleaned = Number(billInput.replace(/[^0-9]/g, ''));
    return Number.isFinite(cleaned) ? cleaned : 0;
  }, [billInput]);

  const totalApplianceWatts = useMemo(() => {
    return APPLIANCE_CATALOG.reduce(
      (sum, item) => sum + item.watts * (quantities[item.id] ?? 0),
      0,
    );
  }, [quantities]);

  const sizing = useMemo(() => {
    const tariff =
      propertyType === 'Commercial'
        ? 68
        : propertyType === 'Industrial'
          ? 56
          : propertyType === 'Agricultural'
            ? 45
            : 58;

    let rawKw = 0;
    if (mode === 'bill') {
      const monthlyUnits = numericBill > 0 ? numericBill / tariff : 0;
      rawKw = monthlyUnits / 130;
    } else {
      // Peak simultaneous factor ~0.75 + 25% charging headroom for hybrid
      const peakLoadKw = (totalApplianceWatts / 1000) * 0.78;
      rawKw = systemMode === 'Hybrid + Battery Backup' ? peakLoadKw * 1.25 : peakLoadKw;
    }

    const recommendedKw =
      rawKw <= 0
        ? 0
        : rawKw < 5
          ? 5
          : rawKw < 12
            ? Math.ceil(rawKw)
            : rawKw < 50
              ? Math.ceil(rawKw / 5) * 5
              : Math.ceil(rawKw / 10) * 10;

    const panelCount = Math.ceil((recommendedKw * 1000) / 585);
    const roofAreaSqFt = panelCount * 30;
    const monthlyGenKwh = recommendedKw * 130;
    const annualGenKwh = monthlyGenKwh * 12;
    const estMonthlySavings = Math.round(monthlyGenKwh * tariff * 0.92);
    const estAnnualSavings = estMonthlySavings * 12;
    const annualCo2Tonnes = +(recommendedKw * 1.48).toFixed(1);

    const recommendedBatteryKwh =
      systemMode === 'Hybrid + Battery Backup'
        ? Math.max(5, Math.ceil(((totalApplianceWatts / 1000) * 0.45 * backupHours) / 5) * 5)
        : 0;

    const tierLabel =
      recommendedKw <= 30
        ? 'Residential Solar (10 – 30 kW)'
        : recommendedKw <= 75
          ? 'Commercial Systems (30 – 75 kW)'
          : recommendedKw <= 200
            ? 'Industrial Solutions (75 – 200 kW)'
            : recommendedKw <= 500
              ? 'Agricultural / Large Facility (200 – 500 kW)'
              : 'Industrial Max (500 kW – 1 MW+)';

    return {
      recommendedKw,
      panelCount,
      roofAreaSqFt,
      monthlyGenKwh,
      annualGenKwh,
      estMonthlySavings,
      estAnnualSavings,
      annualCo2Tonnes,
      recommendedBatteryKwh,
      tierLabel,
    };
  }, [mode, numericBill, propertyType, totalApplianceWatts, systemMode, backupHours]);

  const selectedOffice = OFFICES.find((o) => o.id === officeId) ?? OFFICES[0];

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  const resetAppliances = () => {
    const map: Record<string, number> = {};
    APPLIANCE_CATALOG.forEach((a) => {
      map[a.id] = a.defaultQty;
    });
    setQuantities(map);
  };

  const whatsappUrl = useMemo(() => {
    const lines = [
      `Assalam-o-Alaikum SKY Solar Energy (${selectedOffice.city} Engineering Desk),`,
      `I used the Solar Calculator and would like a formal proposal:`,
      `• Name: ${fullName.trim() || 'Not provided'}`,
      `• Phone: ${phone.trim() || 'Not provided'}`,
      `• Property Type: ${propertyType}`,
      `• System Mode: ${systemMode}`,
      mode === 'bill'
        ? `• Monthly Bill: PKR ${numericBill.toLocaleString()}`
        : `• Connected Load: ${(totalApplianceWatts / 1000).toFixed(2)} kW`,
      `• Estimated Solar Size: ${sizing.recommendedKw} kW (${sizing.panelCount} × 585W panels)`,
      sizing.recommendedBatteryKwh > 0
        ? `• Est. Battery Storage: ${sizing.recommendedBatteryKwh} kWh (${backupHours} hrs backup)`
        : '',
      notes.trim() ? `• Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${selectedOffice.whatsappHref}?text=${encodeURIComponent(lines)}`;
  }, [
    selectedOffice,
    fullName,
    phone,
    propertyType,
    systemMode,
    mode,
    numericBill,
    totalApplianceWatts,
    sizing,
    backupHours,
    notes,
  ]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (sizing.recommendedKw <= 0) {
      setErrorMsg('Please enter a valid monthly bill or select at least one appliance.');
      return;
    }
    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/[^0-9]/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10+ digit phone or WhatsApp number.');
      return;
    }

    const refCode = `SKY-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refCode);
  };

  const handleCopy = async () => {
    const summary = `SKY Solar Estimate (${submittedRef}) | ${sizing.recommendedKw} kW (${sizing.panelCount} panels) | ${propertyType} | ${systemMode} | Est. Monthly Savings: PKR ${sizing.estMonthlySavings.toLocaleString()}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Hero */}
      <section className="bg-[#0B1628] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-[#F2BA36]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to overview</span>
          </button>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#F2BA36] uppercase">
                Solar sizing &amp; savings calculator
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Size your solar system with clarity.
              </h1>
              <p className="mt-3 text-base text-slate-300">
                Calculate recommended kW capacity, panel count, roof footprint, and monthly savings from either your electricity bill or your appliance load.
              </p>
            </div>

            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Calculator input mode"
              className="flex w-full shrink-0 gap-1 rounded-lg bg-white/10 p-1 sm:inline-flex sm:w-auto"
            >
              <button
                role="tab"
                aria-selected={mode === 'bill'}
                type="button"
                onClick={() => setMode('bill')}
                className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-center text-xs font-semibold transition-colors sm:flex-initial sm:px-3.5 sm:text-sm ${
                  mode === 'bill'
                    ? 'bg-[#F2BA36] text-[#0B1628]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                By Electricity Bill
              </button>
              <button
                role="tab"
                aria-selected={mode === 'appliances'}
                type="button"
                onClick={() => setMode('appliances')}
                className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-center text-xs font-semibold transition-colors sm:flex-initial sm:px-3.5 sm:text-sm ${
                  mode === 'appliances'
                    ? 'bg-[#F2BA36] text-[#0B1628]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                By Appliance Load
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator Workspace */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left Workspace: Inputs */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Calculator className="h-5 w-5 text-sky-700" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-[#0B1628]">
                      {mode === 'bill' ? 'Monthly electricity bill input' : 'Connected appliance load'}
                    </h2>
                  </div>
                  {mode === 'appliances' && (
                    <button
                      type="button"
                      onClick={resetAppliances}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B1628]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset defaults</span>
                    </button>
                  )}
                </div>

                {mode === 'bill' ? (
                  <div className="mt-5 space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label htmlFor="calc-bill" className="text-xs font-semibold text-[#0B1628]">
                          Monthly bill amount (PKR)
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {QUICK_BILLS.map((preset) => (
                            <button
                              key={preset.value}
                              type="button"
                              onClick={() => setBillInput(String(preset.value))}
                              className={`rounded-md px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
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
                          id="calc-bill"
                          type="number"
                          min={5000}
                          step={1000}
                          value={billInput}
                          onChange={(e) => setBillInput(e.target.value)}
                          className="w-full px-3.5 py-2.5 font-mono text-sm text-[#0B1628] tabular-nums outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {APPLIANCE_CATALOG.map((item) => {
                      const qty = quantities[item.id] ?? 0;
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3"
                        >
                          <div className="min-w-0">
                            <p className="font-display text-sm font-semibold text-[#0B1628]">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              <span className="font-mono tabular-nums">{item.watts}W</span> each ·{' '}
                              {item.note}
                            </p>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name}`}
                              onClick={() => updateQty(item.id, -1)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center font-mono text-sm font-semibold text-[#0B1628] tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name}`}
                              onClick={() => updateQty(item.id, 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                      <span className="font-medium text-slate-600">Total Connected Load</span>
                      <span className="font-mono font-bold text-[#0B1628] tabular-nums">
                        {(totalApplianceWatts / 1000).toFixed(2)} kW (
                        {totalApplianceWatts.toLocaleString()} W)
                      </span>
                    </div>
                  </div>
                )}

                {/* Shared Property & System Options */}
                <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="calc-property" className="text-xs font-semibold text-[#0B1628]">
                      Property sector
                    </label>
                    <select
                      id="calc-property"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628]"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="calc-system" className="text-xs font-semibold text-[#0B1628]">
                      System configuration
                    </label>
                    <select
                      id="calc-system"
                      value={systemMode}
                      onChange={(e) =>
                        setSystemMode(
                          e.target.value as 'On-Grid + Net Metering' | 'Hybrid + Battery Backup',
                        )
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628]"
                    >
                      <option value="Hybrid + Battery Backup">Hybrid + Battery Backup</option>
                      <option value="On-Grid + Net Metering">On-Grid + Net Metering</option>
                    </select>
                  </div>
                </div>

                {systemMode === 'Hybrid + Battery Backup' && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#0B1628]">
                      <label htmlFor="backup-hours">Desired evening battery backup</label>
                      <span className="font-mono text-sky-700 tabular-nums">{backupHours} hours</span>
                    </div>
                    <input
                      id="backup-hours"
                      type="range"
                      min={2}
                      max={10}
                      step={1}
                      value={backupHours}
                      onChange={(e) => setBackupHours(Number(e.target.value))}
                      className="mt-2 w-full accent-[#0B1628]"
                    />
                  </div>
                )}
              </div>

              {/* Submit / WhatsApp Dispatch Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#0B1628]">
                  Book your physical site survey
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Lock in these numbers for a formal PEC-engineered proposal from our regional desk.
                </p>

                {submittedRef ? (
                  <div className="mt-5 space-y-4">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                        <p className="text-sm text-slate-800">
                          Assessment <strong>#{submittedRef}</strong> prepared for{' '}
                          <strong>{fullName}</strong> —{' '}
                          <span className="font-mono font-semibold tabular-nums">
                            {sizing.recommendedKw} kW
                          </span>{' '}
                          ({sizing.tierLabel}) routed to our <strong>{selectedOffice.city}</strong> office.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1628] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#162642] sm:flex-1 sm:whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0 text-[#F2BA36]" aria-hidden="true" />
                        <span>Send to {selectedOffice.city} on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:w-auto"
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-[#0B1628]"
                    >
                      Adjust calculation
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <label htmlFor="page-name" className="text-xs font-semibold text-[#0B1628]">
                          Full name
                        </label>
                        <input
                          id="page-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B1628]"
                        />
                      </div>
                      <div>
                        <label htmlFor="page-phone" className="text-xs font-semibold text-[#0B1628]">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="page-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B1628]"
                        />
                      </div>
                      <div>
                        <label htmlFor="page-office" className="text-xs font-semibold text-[#0B1628]">
                          Regional office
                        </label>
                        <select
                          id="page-office"
                          value={officeId}
                          onChange={(e) =>
                            setOfficeId(e.target.value as 'lahore' | 'gujranwala' | 'sialkot')
                          }
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B1628]"
                        >
                          <option value="lahore">Lahore (Head Office)</option>
                          <option value="gujranwala">Gujranwala</option>
                          <option value="sialkot">Sialkot</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="page-notes" className="text-xs font-semibold text-[#0B1628]">
                        Additional site details (optional)
                      </label>
                      <input
                        id="page-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Roof type, 3-phase meter status, or target timeline"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B1628]"
                      />
                    </div>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-800"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.015, y: -1 }}
                      whileTap={{ scale: 0.985 }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1628] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#162642]"
                    >
                      <span>Generate formal assessment</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Panel: Live Engineering Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 lg:sticky lg:top-24">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F2BA36] text-[#0B1628]">
                    <Sun className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
                      Recommended system
                    </p>
                    <p className="font-display text-sm font-bold text-[#0B1628]">
                      {sizing.tierLabel}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-slate-500">Suggested Solar Array Capacity</p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={sizing.recommendedKw}
                      initial={{ opacity: 0.6, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="mt-1 font-display text-4xl font-bold tracking-tight text-[#0B1628] tabular-nums"
                    >
                      {sizing.recommendedKw > 0 ? `${sizing.recommendedKw} kW` : '—'}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <p className="text-xs text-slate-500">585W Bifacial Panels</p>
                    <p className="mt-1 font-mono text-base font-bold text-[#0B1628] tabular-nums">
                      {sizing.panelCount > 0 ? `${sizing.panelCount} panels` : '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <p className="text-xs text-slate-500">Est. Roof Footprint</p>
                    <p className="mt-1 font-mono text-base font-bold text-[#0B1628] tabular-nums">
                      {sizing.roofAreaSqFt > 0
                        ? `${sizing.roofAreaSqFt.toLocaleString()} sq ft`
                        : '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <p className="text-xs text-slate-500">Monthly Generation</p>
                    <p className="mt-1 font-mono text-base font-bold text-sky-700 tabular-nums">
                      {sizing.monthlyGenKwh > 0
                        ? `${sizing.monthlyGenKwh.toLocaleString()} kWh`
                        : '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <p className="text-xs text-slate-500">Est. Monthly Savings</p>
                    <p className="mt-1 font-mono text-base font-bold text-emerald-700 tabular-nums">
                      {sizing.estMonthlySavings > 0
                        ? `PKR ${sizing.estMonthlySavings.toLocaleString()}`
                        : '—'}
                    </p>
                  </div>
                </div>

                {sizing.recommendedBatteryKwh > 0 && (
                  <div className="mt-3.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0B1628]">
                        Recommended LiFePO4 Battery Bank
                      </span>
                      <span className="font-mono font-bold text-amber-800 tabular-nums">
                        {sizing.recommendedBatteryKwh} kWh
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Projected Annual Output</span>
                    <span className="font-mono font-semibold text-[#0B1628] tabular-nums">
                      {sizing.annualGenKwh.toLocaleString()} kWh/yr
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Projected Annual Bill Savings</span>
                    <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                      PKR {sizing.estAnnualSavings.toLocaleString()}/yr
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Annual Carbon Offset</span>
                    <span className="font-mono font-semibold text-[#0B1628] tabular-nums">
                      {sizing.annualCo2Tonnes} tonnes CO₂
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
