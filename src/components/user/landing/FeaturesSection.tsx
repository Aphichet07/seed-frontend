import Link from "next/link";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import type { ResearchRoleCardDto } from "@/types/user/landing";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";

interface FeaturesSectionProps {
  cards: ResearchRoleCardDto[];
  t: LandingTranslations["features"];
}

/**
 * Dark "Designed from User Research" section with responsive layout, motion, and EN/TH support.
 */
export function FeaturesSection({ cards, t }: FeaturesSectionProps) {
  return (
    <section
      id="features"
      data-dark-surface="true"
      className="w-full lg:snap-start lg:snap-always lg:min-h-[100svh] flex flex-col justify-center bg-[var(--color-secondary)] text-white px-4 sm:px-8 lg:px-12 xl:px-20 pt-[80px] lg:pt-[84px] pb-[72px] lg:pb-[36px]"
    >
      <div className="mx-auto max-w-[1215px]">
        {/* Centered Header */}
        <RevealOnScroll>
          <div className="mx-auto max-w-[600px] text-center">
            <p className="text-[19px] sm:text-[24px] font-bold text-[var(--color-action)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-[10px] text-[26px] sm:text-[34px] font-bold leading-[1.22] text-white">
              {t.heading}
            </h2>
            <p className="mt-[14px] text-[14px] sm:text-[16px] font-normal text-white/80">
              {t.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        {/* Two White Role Cards */}
        <div className="mt-[52px] sm:mt-[64px] grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-[56px]">
          {cards.map((card, index) => {
            const isPrimary = card.theme === "primary";
            const accentBg = isPrimary
              ? "bg-[var(--color-action)]"
              : "bg-[var(--color-secondary)]";
            const buttonHover = isPrimary
              ? "hover:bg-[var(--color-action-hover)]"
              : "hover:bg-neutral-800";
            const cardCopy = t.cards[card.id];

            return (
              <RevealOnScroll key={card.id} delayMs={index * 120}>
                <article className="flex flex-col justify-between rounded-[28px] sm:rounded-[30px] bg-white text-[var(--color-secondary)] px-6 sm:px-[32px] pt-[26px] pb-[26px] h-full lg:min-h-[clamp(360px,48svh,460px)] transition-transform duration-300 hover:-translate-y-1.5">
                  <div>
                    {/* Role Badge */}
                    <div
                      className={`inline-flex items-center justify-center rounded-[20px] px-4 sm:px-[22px] py-[7px] text-[13px] sm:text-[15px] font-semibold text-white ${accentBg}`}
                    >
                      {cardCopy.badgeText}
                    </div>

                    {/* Card Title */}
                    <h3 className="mt-[26px] max-w-[420px] text-[20px] font-medium leading-[1.3] text-[var(--color-secondary)]">
                      {cardCopy.title}
                    </h3>

                    {/* Card Description */}
                    <p className="mt-[12px] max-w-[440px] text-[14px] font-normal leading-[1.5] text-[var(--color-text-muted)]">
                      {cardCopy.description}
                    </p>

                    {/* Bullet List */}
                    <ul className="mt-[22px] space-y-[16px] pl-5 list-disc text-[15px] leading-[1.5] text-[var(--color-secondary)]">
                      {cardCopy.bullets.map((bullet) => (
                        <li key={bullet.title}>
                          <span className="font-medium text-[var(--color-secondary)]">
                            {bullet.title}{" "}
                          </span>
                          <span className="font-normal text-[var(--color-text-muted)]">
                            {bullet.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Full-width CTA Button */}
                  <Link
                    href={card.ctaHref}
                    className={`btn-shimmer group mt-[32px] flex items-center justify-center gap-[10px] h-[44px] w-full rounded-[12px] text-[15px] font-medium text-white transition-all ${accentBg} ${buttonHover}`}
                  >
                    <span>{cardCopy.ctaLabel}</span>
                    <span className="inline-flex items-center justify-center w-[18px] h-[18px] -scale-y-100 rotate-180 transition-transform duration-200 group-hover:translate-x-1">
                      <img
                        src="/assets/landing/icon-arrow-right-lg.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="block w-[18px] h-[18px]"
                      />
                    </span>
                  </Link>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
