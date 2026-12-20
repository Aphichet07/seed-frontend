import Link from "next/link";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import type { ImpactMetricDto } from "@/types/user/landing";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";

interface ImpactMetricsSectionProps {
  metrics: ImpactMetricDto[];
  t: LandingTranslations["impact"];
}

/**
 * Supporter-focused Impact Metrics strip with animated counters and full EN/TH support.
 */
export function ImpactMetricsSection({
  metrics,
  t,
}: ImpactMetricsSectionProps) {
  return (
    <section
      id="impact"
      className="w-full px-5 sm:px-10 lg:px-[132px] pb-[56px] lg:pb-[88px]"
    >
      <RevealOnScroll>
        <div className="mx-auto max-w-[1215px] rounded-[28px] border border-[var(--color-border-subtle)]/80 bg-gradient-to-br from-[#f8fbff] via-white to-[#fff7f6] p-6 sm:p-8 lg:p-10 shadow-[0_14px_45px_-20px_rgba(29,108,226,0.16)]">
          {/* Top bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-black/8">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-status-success)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-status-success)]" />
              </span>
              <p className="text-[13px] sm:text-[14px] font-medium text-black/80">
                {t.liveBanner}
              </p>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-[var(--color-action)] hover:underline"
            >
              <span>{t.ctaLink}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Metrics Grid */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {metrics.map((metric) => {
              const translated = t.metrics[metric.id];
              return (
                <div
                  key={metric.id}
                  className="group rounded-[20px] bg-white/85 border border-black/[0.05] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_32px_-14px_rgba(29,108,226,0.25)]"
                >
                  <p
                    className={`text-[28px] sm:text-[36px] lg:text-[40px] font-semibold [:lang(th)_&]:font-extrabold tracking-tight leading-none ${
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
                  <p className="mt-2.5 text-[14px] sm:text-[15px] font-medium text-[var(--color-secondary)]">
                    {translated?.label ?? metric.label}
                  </p>
                  <p className="mt-1 text-[12px] sm:text-[13px] font-normal text-[var(--color-text-muted)] leading-snug">
                    {translated?.sublabel ?? metric.sublabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
