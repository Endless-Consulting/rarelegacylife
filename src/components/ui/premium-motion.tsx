"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function MotionReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
      viewport={{ once: true, margin: "0px 0px 120px 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function HeroReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    // Hero content stays fully visible from the first paint (no opacity fade) so the
    // headline counts as Largest Contentful Paint immediately; only a subtle lift animates.
    <motion.div
      className={className}
      initial={reduceMotion ? false : { y: 10 }}
      animate={reduceMotion ? undefined : { y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(delay, 0.2) }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedGoldOrb({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      animate={
        reduceMotion
          ? undefined
          : {
              scale: [1, 1.12, 0.96, 1],
              opacity: [0.22, 0.42, 0.24, 0.22],
            }
      }
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

export function FloatingQuoteCard() {
  const reduceMotion = useReducedMotion();
  const checklist = [
    ["Family income protection", "Priority"],
    ["Mortgage safety net", "Recommended"],
    ["Final expense planning", "Optional"],
  ];

  return (
    <motion.aside
      className="gold-border surface-card relative overflow-hidden rounded-[1.75rem] p-6 text-ink shadow-2xl backdrop-blur-xl"
      animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
      transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        aria-hidden="true"
        className="bg-brand-soft absolute left-0 top-0 h-px w-2/3"
        animate={reduceMotion ? undefined : { x: ["-40%", "140%"], opacity: [0, 1, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-brand text-xs font-semibold uppercase tracking-[0.22em]">
            Coverage Preview
          </p>
          <h2 className="font-premium mt-3 max-w-[17rem] text-3xl font-semibold leading-tight">
            Build your protection plan
          </h2>
        </div>
        <span className="bg-brand-soft inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold leading-none text-brand shadow-[0_10px_28px_rgba(230,222,201,0.16)]">
          Guided Quote
        </span>
      </div>
      <div className="mt-7 grid gap-3">
        {checklist.map(([label, meta], index) => (
          <motion.div
            key={label}
            className="rounded-card border border-line bg-canvas p-4"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.58, delay: 0.35 + index * 0.12 }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-sm font-medium text-ink">
                <CheckCircle2 className="h-4 w-4 text-brand" />
                {label}
              </span>
              <span className="text-xs text-ink-muted">{meta}</span>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 rounded-card bg-brand-cream-100 p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-ink-soft">Estimated range</p>
        <p className="font-premium mt-2 text-4xl font-semibold">$250K-$1M</p>
      </div>
      <Link
        className="btn-action mt-6 w-full"
        href="/quote"
      >
        Start the guided quote
        <ArrowRight className="h-4 w-4" />
      </Link>
      <div className="mt-5 flex items-center gap-2 text-xs text-ink-soft">
        <ShieldCheck className="h-4 w-4 text-brand" />
        Private. Secure. Built around your goals.
      </div>
    </motion.aside>
  );
}
