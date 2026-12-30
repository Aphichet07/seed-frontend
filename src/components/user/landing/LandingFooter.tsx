import Link from "next/link";
import type { LandingTranslations } from "@/i18n/user/landing.translations";

interface LandingFooterProps {
  t: LandingTranslations["footer"];
}

/**
 * Responsive Footer component with full EN/TH support.
 */
export function LandingFooter({ t }: LandingFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-dark-surface="true"
      className="w-full lg:snap-end bg-[#070709] text-white border-t border-white/10 px-4 sm:px-8 lg:px-12 xl:px-20 pt-16 pb-10"
    >
      <div className="mx-auto max-w-[1215px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-5 max-w-[380px]">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="/assets/landing/logo-seeds.svg"
                alt="SEEDS Logo"
                width={44}
                height={28}
                className="block h-[28px] w-[44px] transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-[20px] font-semibold tracking-tight text-white">
                SEEDs
              </span>
            </Link>

            <p className="mt-4 text-[14px] leading-[1.6] text-white/65">
              {t.tagline}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[12px] text-white/80">
              <img
                src="/assets/landing/icon-verify-filled.svg"
                alt=""
                width={15}
                height={15}
                className="block w-[15px] h-[15px]"
              />
              <span>{t.verifiedBadge}</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[14px] font-semibold text-white">
                {t.platformTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-white/60">
                <li>
                  <a
                    href="#impact"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.liveImpact}
                  </a>
                </li>
                <li>
                  <a
                    href="#showcase"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.talentShowcase}
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.userResearch}
                  </a>
                </li>
                <li>
                  <Link
                    href="/explore"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.exploreProjects}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-white">
                {t.forCreatorsTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-white/60">
                <li>
                  <Link
                    href="/projects/create"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.createProject}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.studentVerification}
                  </Link>
                </li>
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.privacyWatermarks}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[14px] font-semibold text-white">
                {t.forSupportersTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-white/60">
                <li>
                  <Link
                    href="/explore"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.microFunding}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.supporterLogin}
                  </Link>
                </li>
                <li>
                  <a
                    href="#showcase"
                    className="hover:text-white transition-colors"
                  >
                    {t.links.milestoneTracking}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/45">
          <p>
            © {currentYear} {t.copyright}
          </p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-white transition-colors">
              {t.links.privacyPolicy}
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              {t.links.termsOfService}
            </a>
            <a href="#showcase" className="hover:text-white transition-colors">
              {t.links.universityGuidelines}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
