"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import type { ImpactMetricDto, SupportedLocale } from "@/types/user/landing";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";

interface ImpactMetricsSectionProps {
  metrics: ImpactMetricDto[];
  t: LandingTranslations["impact"];
  locale: SupportedLocale;
}

const SUPPORTER_STEPS = {
  EN: [
    {
      id: "discover",
      step: "01",
      title: "Inspect Real Student Proof",
      desc: "Browse admin-verified @kmutt.ac.th teams with real prototypes, GitHub repos, and Figma links.",
      tag: "Zero Guesswork",
    },
    {
      id: "back",
      step: "02",
      title: "Back a Sprint from ฿20",
      desc: "Scan PromptPay QR in 10 seconds to fund a specific milestone — no huge commitment required.",
      tag: "10-Sec PromptPay",
    },
    {
      id: "follow",
      step: "03",
      title: "Watch Prototypes Ship",
      desc: "Track photo devlogs, unlocked sprint milestones, and public receipts straight from the team.",
      tag: "Live Devlogs",
    },
  ],
  TH: [
    {
      id: "discover",
      step: "01",
      title: "ดูหลักฐานและต้นแบบจริงก่อนช่วย",
      desc: "ทุกทีมยืนยันตัวตนด้วย @kmutt.ac.th พร้อมแนบต้นแบบจริง ลิงก์ GitHub และ Figma ที่ผ่านการตรวจแล้ว",
      tag: "ตรวจสอบแล้วทุกทีม",
    },
    {
      id: "back",
      step: "02",
      title: "สนับสนุนเริ่มต้น ฿20 ด้วย PromptPay",
      desc: "สแกน QR สนับสนุนเฉพาะ Sprint ที่คุณอยากเห็นเกิดขึ้นจริง ใช้เวลาไม่ถึง 10 วินาที",
      tag: "เริ่มต้นเพียง ฿20",
    },
    {
      id: "follow",
      step: "03",
      title: "ติดตามผลลัพธ์และใบเสร็จแบบโปร่งใส",
      desc: "เห็นทุกอัปเดตภาพการทำงานจริงบน Timeline ของโปรเจกต์ จนวันที่ต้นแบบเสร็จสมบูรณ์",
      tag: "อัปเดตจริงทุก Sprint",
    },
  ],
} as const;

const IMPACT_TIERS = {
  EN: [
    {
      amount: 20,
      label: "฿20",
      headline: "Fuel a Campus Prototype",
      impact:
        "Covers 1 IoT sensor module, microcontroller jumper kit, or Riso print proof sheet for a student thesis team.",
      example: "e.g. AquaSense Water Buoy · Sprint 1",
    },
    {
      amount: 50,
      label: "฿50",
      headline: "Power a Build Sprint",
      impact:
        "Funds edge-AI cloud inference credits, 3D-printer filament, or PCB soldering materials for a working demo.",
      example: "e.g. AgriScan AI Leaf Detector · Sprint 2",
    },
    {
      amount: 100,
      label: "฿100",
      headline: "Unlock a Public Playtest",
      impact:
        "Helps a student team print full board-game decks, run campus user testing, and publish open-source results.",
      example: "e.g. Siam Kingdom Board Game · Sprint 2",
    },
  ],
  TH: [
    {
      amount: 20,
      label: "฿20",
      headline: "จุดไฟให้ต้นแบบในห้องเรียน",
      impact:
        "ช่วยค่าโมดูลเซนเซอร์ IoT อุปกรณ์ต่อวงจร หรือกระดาษพิมพ์ตัวอย่าง Riso สำหรับโปรเจกต์จบของนักศึกษา",
      example: "เช่น AquaSense Water Buoy · Sprint 1",
    },
    {
      amount: 50,
      label: "฿50",
      headline: "ขับเคลื่อนรอบพัฒนา (Sprint)",
      impact:
        "ช่วยค่าเครดิตเทรนโมเดล AI เส้นพลาสติกพิมพ์ 3 มิติ หรืออุปกรณ์บัดกรีแผงวงจรให้ได้ตัวเดโมใช้งานได้จริง",
      example: "เช่น AgriScan AI Leaf Detector · Sprint 2",
    },
    {
      amount: 100,
      label: "฿100",
      headline: "ปลดล็อกรอบทดสอบกับผู้ใช้จริง",
      impact:
        "ช่วยให้ทีมนักศึกษาผลิตชุดทดสอบบอร์ดเกม จัดรอบ Playtest ในมหาลัย และเปิดเผยผลลัพธ์อย่างโปร่งใส",
      example: "เช่น Siam Kingdom Board Game · Sprint 2",
    },
  ],
} as const;

function StepIcon({ id }: { id: "discover" | "back" | "follow" }) {
  if (id === "discover") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (id === "back") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
        <path d="M14 14h3v3h-3z" />
        <path d="M20 14v7h-6" />
      </svg>
    );
  }
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

/**
 * Supporter-First Impact & Interactive Micro-Funding Flow section.
 * Combines realistic KMUTT launch metrics, an interactive 3-step Supporter Journey,
 * and a live "What Your ฿20–฿100 Builds" simulator to inspire micro-backing.
 */
export function ImpactMetricsSection({
  metrics,
  t,
  locale,
}: ImpactMetricsSectionProps) {
  const isTh = locale === "TH";
  const steps = SUPPORTER_STEPS[locale];
  const tiers = IMPACT_TIERS[locale];

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const [pauseAutoStep, setPauseAutoStep] = useState(false);

  useEffect(() => {
    if (pauseAutoStep) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % steps.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [pauseAutoStep, steps.length]);

  const activeTier = tiers[selectedTierIdx] ?? tiers[0];

  return (
    <section
      id="impact"
      className="relative w-full lg:snap-start lg:snap-always lg:min-h-[100svh] flex flex-col justify-center px-4 sm:px-8 lg:px-12 xl:px-20 py-[52px] lg:pt-[84px] lg:pb-[32px] overflow-hidden"
    >
      {/* Subtle Ambient Background Motion */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 22, 0], y: [0, -12, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-16 right-[10%] h-[280px] w-[340px] rounded-full bg-[var(--color-action)]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1215px] space-y-5">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[700px]"
        >
          <p className="text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.09em] text-[var(--color-action)]">
            {isTh ? "สำหรับผู้สนับสนุน (FOR SUPPORTERS)" : "FOR SUPPORTERS"}
          </p>
          <h2 className="mt-1 text-[26px] sm:text-[34px] lg:text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--color-secondary)]">
            {isTh
              ? "เงินสนับสนุนเล็กๆ ของคุณ สร้างต้นแบบจริงให้นักศึกษาได้"
              : "Small backing. Real student prototypes."}
          </h2>
        </motion.div>

        {/* Balanced Realistic 4-Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {metrics.map((metric, idx) => {
            const translated = t.metrics[metric.id];
            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between min-h-[136px] sm:min-h-[148px] rounded-[20px] border border-[var(--color-border-subtle)]/85 bg-white px-5 py-5 sm:px-6 sm:py-6 shadow-[0_10px_28px_-20px_rgba(15,23,42,0.16)] transition-shadow hover:shadow-[0_16px_34px_-18px_rgba(29,108,226,0.22)]"
              >
                <p
                  className={`text-[28px] sm:text-[34px] lg:text-[36px] font-semibold [:lang(th)_&]:font-extrabold tracking-tight leading-none tabular-nums ${
                    metric.highlight
                      ? "text-[var(--color-action)]"
                      : "text-[var(--color-secondary)]"
                  }`}
                >
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={translated?.suffix ?? metric.suffix}
                  />
                </p>
                <div className="mt-3">
                  <p className="text-[14px] sm:text-[14.5px] font-medium text-[var(--color-secondary)] leading-snug">
                    {translated?.label ?? metric.label}
                  </p>
                  <p className="mt-1 text-[12px] sm:text-[12.5px] text-[var(--color-text-muted)] leading-snug">
                    {translated?.sublabel ?? metric.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Supporter Interactive Flow + Live Backing Impact Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* LEFT (7 cols): Refined 3-Step Vertical Supporter Flow */}
          <div
            onMouseEnter={() => setPauseAutoStep(true)}
            onMouseLeave={() => setPauseAutoStep(false)}
            className="lg:col-span-7 rounded-[24px] border border-[var(--color-border-subtle)]/90 bg-white p-5 sm:p-6 flex flex-col justify-between shadow-[0_14px_38px_-24px_rgba(15,23,42,0.16)]"
          >
            {/* Header + Interactive Step Dots */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/[0.06]">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[var(--color-text-muted)]">
                {isTh
                  ? "ขั้นตอนการสนับสนุนบน SEEDS"
                  : "HOW BACKING WORKS ON SEEDS"}
              </p>
              <div className="flex items-center gap-1.5">
                {steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-label={`Step ${idx + 1}`}
                    className={`h-[6px] rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeStepIdx
                        ? "w-6 bg-[var(--color-action)]"
                        : "w-2 bg-black/15 hover:bg-black/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Connected Vertical Flow Steps */}
            <div className="relative mt-4 flex-1 flex flex-col justify-center space-y-2.5">
              {/* Vertical Connector Track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[32px] top-8 bottom-8 z-0 w-[2px] rounded-full bg-black/[0.07] overflow-hidden"
              >
                <motion.div
                  animate={{
                    height: `${
                      activeStepIdx === 0
                        ? 18
                        : activeStepIdx === 1
                          ? 56
                          : 100
                    }%`,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full rounded-full bg-[var(--color-action)]"
                />
              </div>

              {steps.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                const isDone = idx < activeStepIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className="group relative w-full text-left rounded-[16px] p-3.5 sm:p-4 transition-colors cursor-pointer"
                  >
                    {/* Animated Sliding Active Card Highlight */}
                    {isActive && (
                      <motion.div
                        layoutId="supporter-flow-active-card"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-[16px] bg-gradient-to-r from-[#f2f7ff] via-[#f8fbff] to-white border border-[var(--color-action)]/30 shadow-[0_10px_28px_-18px_rgba(29,108,226,0.3)]"
                      />
                    )}

                    <div className="relative z-10 flex items-start gap-4">
                      {/* Node Icon (opaque backgrounds so the connector rail stays cleanly behind) */}
                      <span
                        className={`relative z-20 mt-0.5 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-[var(--color-action)] text-white ring-4 ring-[var(--color-action)]/15 shadow-xs scale-105"
                            : isDone
                              ? "bg-[#eaf2ff] text-[var(--color-action)] border border-[var(--color-action)]/35"
                              : "bg-white text-black/50 border border-[var(--color-border-subtle)] group-hover:border-black/30 group-hover:text-[var(--color-secondary)]"
                        }`}
                      >
                        <StepIcon id={item.id} />
                      </span>

                      {/* Step Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                                isActive
                                  ? "text-[var(--color-action)]"
                                  : "text-black/35"
                              }`}
                            >
                              {item.step}
                            </span>
                            <p
                              className={`text-[14.5px] sm:text-[15.5px] font-medium leading-snug transition-colors ${
                                isActive
                                  ? "text-[var(--color-secondary)]"
                                  : "text-black/75 group-hover:text-[var(--color-secondary)]"
                              }`}
                            >
                              {item.title}
                            </p>
                          </div>

                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors shrink-0 ${
                              isActive
                                ? "bg-[var(--color-action)] text-white"
                                : "bg-black/[0.05] text-[var(--color-text-muted)]"
                            }`}
                          >
                            {item.tag}
                          </span>
                        </div>

                        <p
                          className={`mt-1 text-[12.5px] sm:text-[13px] leading-relaxed transition-colors ${
                            isActive
                              ? "text-black/70"
                              : "text-[var(--color-text-muted)]"
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT (5 cols): Interactive "What Your Backing Builds" Dark Conversion Card */}
          <div
            data-dark-surface="true"
            className="lg:col-span-5 relative overflow-hidden rounded-[24px] bg-[#0B0F19] text-white p-5 sm:p-6 flex flex-col justify-between shadow-[0_20px_50px_-22px_rgba(15,23,42,0.55)]"
          >
            {/* Ambient SEEDS Blue Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-[220px] w-[220px] rounded-full bg-[var(--color-action)]/35 blur-[75px]"
            />

            <div className="relative space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/70">
                  {isTh ? "พลังของเงินสนับสนุนคุณ" : "YOUR IMPACT SIMULATOR"}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#7dd3fc]">
                  PromptPay QR
                </span>
              </div>

              {/* Interactive Tier Selector */}
              <div className="grid grid-cols-3 gap-2 rounded-[14px] bg-white/[0.06] p-1.5 border border-white/10">
                {tiers.map((tier, idx) => {
                  const isSel = idx === selectedTierIdx;
                  return (
                    <button
                      key={tier.amount}
                      type="button"
                      onClick={() => setSelectedTierIdx(idx)}
                      className={`relative h-[38px] rounded-[10px] text-[14px] font-semibold tabular-nums transition-colors cursor-pointer ${
                        isSel ? "text-black" : "text-white/75 hover:text-white"
                      }`}
                    >
                      {isSel && (
                        <motion.span
                          layoutId="supporter-tier-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-[10px] bg-white shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tier.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Impact Copy */}
              <div className="min-h-[126px] pt-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${locale}-${activeTier.amount}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="space-y-2"
                  >
                    <p className="text-[19px] sm:text-[21px] font-medium leading-snug text-white">
                      {activeTier.headline}
                    </p>
                    <p className="text-[13px] sm:text-[13.5px] leading-relaxed text-white/75">
                      {activeTier.impact}
                    </p>
                    <p className="pt-1 text-[11.5px] font-mono text-[#7dd3fc]">
                      {activeTier.example}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Supporter CTA */}
            <div className="relative pt-4 border-t border-white/10 space-y-2.5">
              <Link
                href="/explore"
                className="inline-flex w-full items-center justify-center gap-2 h-[44px] rounded-[12px] bg-[var(--color-action)] px-5 text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
              >
                <span>
                  {isTh
                    ? "สำรวจโปรเจกต์ที่เปิดรับสนับสนุน"
                    : "Explore Projects to Back"}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <p className="text-center text-[11.5px] text-white/55">
                {isTh
                  ? "100% ส่งตรงถึงทีมนักศึกษา · ดูใบเสร็จและ Devlog ได้ทุกโปรเจกต์"
                  : "100% goes to student milestones · Public receipts & devlogs"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
