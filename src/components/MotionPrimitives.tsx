import { MessageCircle } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { OFFICES } from '../data/skyData';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: 0.12 } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  x = 0,
  scale = 1,
  duration = 0.55,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

export function AnimatedMetric({ value, className = '' }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const parsed = useMemo(() => {
    const match = value.trim().match(/^([\d,]+)(.*)$/);
    if (!match) return null;
    const numeric = Number(match[1].replace(/,/g, ''));
    if (!Number.isFinite(numeric)) return null;
    return {
      target: numeric,
      hasComma: match[1].includes(','),
      suffix: match[2] ?? '',
    };
  }, [value]);

  const [displayNum, setDisplayNum] = useState<number>(parsed ? 0 : 0);

  useEffect(() => {
    if (!parsed || !isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayNum(parsed.target);
      return;
    }

    let rafId = 0;
    const durationMs = 1150;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(parsed.target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, parsed]);

  if (!parsed) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  const formatted = parsed.hasComma ? displayNum.toLocaleString() : String(displayNum);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {parsed.suffix}
    </span>
  );
}

export function FloatingWhatsAppButton() {
  const headOffice = OFFICES[0];
  return (
    <motion.a
      href={headOffice.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SKY Solar Energy on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.75, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.9, ease: EASE_OUT_EXPO }}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-5 bottom-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white/80 transition-colors hover:bg-[#16b853] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1628]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </motion.a>
  );
}
