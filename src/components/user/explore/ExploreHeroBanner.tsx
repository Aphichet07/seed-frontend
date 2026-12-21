import type { ExploreTranslations } from "@/i18n/user/explore.translations";
import type {
  ExploreHeroCollageColumnDto,
  ExploreHeroCollageTileDto,
} from "@/types/user/explore";

interface ExploreHeroBannerProps {
  collage: ExploreHeroCollageColumnDto[];
  t: ExploreTranslations["hero"];
}

/**
 * Explore hero banner: black rounded frame + endlessly left-scrolling photo collage
 * with a frosted centre panel holding badge, headline and subtitle.
 * Tiles show a placeholder until `imageUrl` is provided in the data.
 */
export function ExploreHeroBanner({ collage, t }: ExploreHeroBannerProps) {
  return (
    <section
      aria-labelledby="explore-hero-heading"
      className="relative w-full h-[340px] sm:h-[310px] overflow-hidden rounded-[28px] bg-[var(--color-secondary)] p-[10px]"
    >
      {/* Collage marquee: the set is rendered twice and slides left by 50%,
          so the second copy takes the first one's place and the loop is seamless. */}
      <div aria-hidden="true" className="h-full overflow-hidden rounded-[18px]">
        <div className="flex h-full w-max animate-collage-marquee">
        {[...collage, ...collage].map((column, index) => (
          <div
            key={`${column.id}-${index}`}
            className="flex flex-col gap-[10px] h-full w-[150px] sm:w-[210px] shrink-0 pr-[10px]"
          >
            <CollageTile
              tile={column.tiles[0]}
              heightPercent={column.topRatio * 100}
              placeholderLabel={t.imagePlaceholder}
            />
            <CollageTile
              tile={column.tiles[1]}
              heightPercent={(1 - column.topRatio) * 100}
              placeholderLabel={t.imagePlaceholder}
            />
          </div>
        ))}
        </div>
      </div>

      {/* Dark overlay so white text stays readable over any photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--color-secondary)]/45"
      />

      {/* Centre frosted panel + copy */}
      <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-[40px]">
        <div className="flex w-full max-w-[1100px] flex-col items-center rounded-[36px] bg-[var(--color-primary)]/15 backdrop-blur-[6px] px-5 sm:px-10 py-6 sm:py-[28px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/35 bg-[var(--color-primary)]/20 px-3.5 py-1.5 text-[11px] sm:text-[13px] font-normal text-[var(--color-primary)]">
            <span className="h-[12px] w-[12px] shrink-0 rounded-full bg-[var(--color-status-success)]" />
            {t.badge}
          </span>

          <h1
            id="explore-hero-heading"
            className="mt-[14px] text-[24px] sm:text-[32px] lg:text-[38px] font-medium leading-[1.2] text-[var(--color-primary)]"
          >
            {t.heading}
          </h1>

          <p className="mt-[12px] max-w-[760px] text-[13px] sm:text-[16px] lg:text-[17px] font-normal leading-[1.5] text-[var(--color-primary)]/90">
            {t.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

interface CollageTileProps {
  tile: ExploreHeroCollageTileDto;
  heightPercent: number;
  placeholderLabel: string;
}

function CollageTile({ tile, heightPercent, placeholderLabel }: CollageTileProps) {
  return (
    <div
      className="relative min-h-0 overflow-hidden rounded-[18px]"
      style={{ height: `${heightPercent}%` }}
    >
      {tile.imageUrl ? (
        <img
          src={tile.imageUrl}
          alt={tile.alt}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center border border-dashed border-[var(--color-primary)]/25 rounded-[18px] bg-[var(--color-primary)]/10 text-[11px] text-[var(--color-primary)]/50">
          {placeholderLabel}
        </div>
      )}
    </div>
  );
}
