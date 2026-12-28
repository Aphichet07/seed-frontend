interface CollageCard {
  id: string;
  src: string;
  heightClass: string;
  radiusClass: string;
}

const LEFT_COLUMN_CARDS: CollageCard[] = [
  {
    id: "left-1",
    src: "/assets/auth/collage-app.png",
    heightClass: "h-[210px]",
    radiusClass: "rounded-[20px]",
  },
  {
    id: "left-2",
    src: "/assets/auth/collage-iot.png",
    heightClass: "h-[240px]",
    radiusClass: "rounded-[24px]",
  },
  {
    id: "left-3",
    src: "/assets/auth/collage-standout.png",
    heightClass: "h-[225px]",
    radiusClass: "rounded-[24px]",
  },
  {
    id: "left-4",
    src: "/assets/auth/collage-board.png",
    heightClass: "h-[215px]",
    radiusClass: "rounded-[20px]",
  },
];

const RIGHT_COLUMN_CARDS: CollageCard[] = [
  {
    id: "right-1",
    src: "/assets/auth/collage-board.png",
    heightClass: "h-[245px]",
    radiusClass: "rounded-[28px]",
  },
  {
    id: "right-2",
    src: "/assets/auth/collage-app.png",
    heightClass: "h-[230px]",
    radiusClass: "rounded-[28px]",
  },
  {
    id: "right-3",
    src: "/assets/auth/collage-iot.png",
    heightClass: "h-[250px]",
    radiusClass: "rounded-[28px]",
  },
  {
    id: "right-4",
    src: "/assets/auth/collage-standout.png",
    heightClass: "h-[220px]",
    radiusClass: "rounded-[28px]",
  },
];

function MarqueeColumn({
  cards,
  direction,
}: {
  cards: CollageCard[];
  direction: "up" | "down";
}) {
  const animationClass =
    direction === "up" ? "animate-marquee-up" : "animate-marquee-down";

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className={`flex flex-col w-full h-max ${animationClass}`}
        style={{
          animationName: direction === "up" ? "marqueeUp" : "marqueeDown",
          animationDuration: direction === "up" ? "18s" : "22s",
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
        }}
      >
        {[0, 1].map((duplicateIndex) => (
          <div
            key={duplicateIndex}
            className="flex flex-col gap-3 pb-3 shrink-0"
          >
            {cards.map((card) => (
              <div
                key={`${duplicateIndex}-${card.id}`}
                className={`${card.heightClass} ${card.radiusClass} w-full shrink-0 overflow-hidden bg-neutral-900`}
              >
                <img
                  src={card.src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Left vertical showcase collage panel with dual-column opposite vertical marquee animation.
 * Reusable across Login, Sign Up, and OTP pages.
 */
export function AuthVisualBanner() {
  return (
    <aside
      aria-hidden="true"
      className="auth-marquee-group relative hidden lg:block lg:w-[33%] lg:min-w-[300px] lg:max-w-[434px] shrink-0 h-[100dvh] sticky top-0 bg-black overflow-hidden select-none"
    >
      {/* Dual-column infinite vertical scrolling collage */}
      <div className="grid grid-cols-12 gap-3 px-3.5 h-full opacity-75">
        {/* Left column scrolls UP */}
        <div className="col-span-5 h-full">
          <MarqueeColumn cards={LEFT_COLUMN_CARDS} direction="up" />
        </div>

        {/* Right column scrolls DOWN */}
        <div className="col-span-7 h-full">
          <MarqueeColumn cards={RIGHT_COLUMN_CARDS} direction="down" />
        </div>
      </div>

      {/* Dark-to-Blue vertical gradient overlay (Figma node 453:372) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(29, 108, 226, 0.48) 100%)",
        }}
      />

      {/* Subtle top & bottom fade masks so scrolling cards enter/exit smoothly */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{
          background:
            "linear-gradient(0deg, rgba(8, 24, 56, 0.75) 0%, rgba(8, 24, 56, 0) 100%)",
        }}
      />

      {/* Minimal bottom-left credit watermark */}
      <span className="pointer-events-none absolute bottom-5 left-5 z-20 text-[13px] font-normal tracking-wide text-white/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
        @Pinterest
      </span>
    </aside>
  );
}
