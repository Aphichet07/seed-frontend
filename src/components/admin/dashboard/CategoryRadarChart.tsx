"use client";

import { useLayoutEffect, useRef, useState } from "react";

const SIZE = 200;
const CENTER = SIZE / 2;
const RADIUS = 80;
const RINGS = 4;
/** Grow-from-centre intro on page load. */
const INTRO = "0.9s";
/** Ease-out cubic, 1 − (1 − t)³ — same curve the intro used before. */
const INTRO_SPLINE = "0.33 1 0.68 1";

export interface CategoryRadarDatum {
  slug: string;
  name: string;
  color: string;
  projectCount: number;
  /** "12 projects", already translated on the server. */
  countLabel: string;
}

/** Point on axis `index` of `total` (axis 0 points straight up, clockwise). */
function pointOnAxis(index: number, total: number, distance: number) {
  const angle = -Math.PI / 2 + (index / total) * Math.PI * 2;
  return {
    x: CENTER + Math.cos(angle) * distance,
    y: CENTER + Math.sin(angle) * distance,
  };
}

/**
 * Smallest "nice" whole-number ring step so that RINGS rings cover `max`.
 * e.g. max 18 → step 5 → outer ring 20; max 21 → step 6 → outer ring 24.
 */
function ringStep(max: number) {
  const raw = Math.max(1, max) / RINGS;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 3, 4, 5, 6, 8, 10].find((n) => n * magnitude >= raw)! * magnitude;
  return Math.max(1, step);
}

/** One SMIL tween from the centre to the final value; started once in a layout effect. */
function IntroTween({ attribute, from, to }: { attribute: string; from: string; to: string }) {
  return (
    <animate
      data-radar-intro=""
      attributeName={attribute}
      from={from}
      to={to}
      dur={INTRO}
      begin="indefinite"
      fill="freeze"
      calcMode="spline"
      keyTimes="0;1"
      keySplines={INTRO_SPLINE}
    />
  );
}

/**
 * The interactive part of the category radar: chart + legend, with the count
 * tooltip on hover / focus. Everything around it (card, title, empty state)
 * is rendered on the server.
 *
 * The intro (shape and dots grow out of the centre) is a native SVG animation
 * started once, so React does not re-render the chart on every frame.
 * Reduced motion: the final shape is shown straight away.
 */
export function CategoryRadarChart({
  data,
  ariaLabel,
}: {
  data: CategoryRadarDatum[];
  ariaLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const total = data.length;
  /** A radar needs at least a triangle; with fewer axes the legend shows counts inline. */
  const canDrawRadar = total >= 3;
  const scaleMax = ringStep(Math.max(0, ...data.map((c) => c.projectCount))) * RINGS;
  const points = data.map((category, index) =>
    pointOnAxis(index, total, (category.projectCount / scaleMax) * RADIUS),
  );
  const centrePoints = points.map(() => `${CENTER},${CENTER}`).join(" ");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    svgRef.current
      ?.querySelectorAll<SVGAnimationElement>("[data-radar-intro]")
      .forEach((tween) => tween.beginElement());
  }, []);

  const active = activeIndex === null ? null : data[activeIndex];
  const activePoint = activeIndex === null ? null : points[activeIndex];
  const hoverHandlers = (index: number) => ({
    onMouseEnter: () => setActiveIndex(index),
    onMouseLeave: () => setActiveIndex(null),
  });

  return (
    <div className="flex h-full flex-col items-center gap-5">
      {canDrawRadar && (
        <div className="relative aspect-square w-full max-w-[240px] shrink-0">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={ariaLabel}
            className="h-full w-full overflow-visible"
          >
            {Array.from({ length: RINGS }, (_, ring) => (
              <circle
                key={ring}
                cx={CENTER}
                cy={CENTER}
                r={(RADIUS / RINGS) * (ring + 1)}
                fill="none"
                stroke="var(--color-secondary)"
                strokeWidth={1}
              />
            ))}

            {data.map((category, index) => {
              const end = pointOnAxis(index, total, RADIUS);
              return (
                <line
                  key={category.slug}
                  x1={CENTER}
                  y1={CENTER}
                  x2={end.x}
                  y2={end.y}
                  stroke="var(--color-border-subtle)"
                  strokeWidth={1}
                />
              );
            })}

            <polygon
              points={points.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke="var(--color-action)"
              strokeWidth={2}
              strokeLinejoin="round"
            >
              <IntroTween
                attribute="points"
                from={centrePoints}
                to={points.map((p) => `${p.x},${p.y}`).join(" ")}
              />
            </polygon>

            {points.map((p, index) => (
              <g key={data[index].slug} {...hoverHandlers(index)}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={activeIndex === index ? 5.5 : 4}
                  fill={data[index].color}
                  stroke="var(--color-primary)"
                  strokeWidth={1.5}
                >
                  <IntroTween attribute="cx" from={String(CENTER)} to={String(p.x)} />
                  <IntroTween attribute="cy" from={String(CENTER)} to={String(p.y)} />
                </circle>
                {/* Larger invisible hit area so small dots are easy to hover */}
                <circle cx={p.x} cy={p.y} r={12} fill="transparent" />
              </g>
            ))}
          </svg>

          {active && activePoint && (
            <div
              role="tooltip"
              style={{
                left: `${(activePoint.x / SIZE) * 100}%`,
                top: `${(activePoint.y / SIZE) * 100}%`,
              }}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-2.5 py-1.5 text-[12px] shadow-sm"
            >
              <span className="font-medium" style={{ color: active.color }}>
                {active.name}
              </span>
              <span className="ml-1.5 tabular-nums">{active.countLabel}</span>
            </div>
          )}
        </div>
      )}

      <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-2 min-[420px]:grid-cols-2">
        {data.map((category, index) => (
          <li
            key={category.slug}
            tabIndex={canDrawRadar ? 0 : undefined}
            {...(canDrawRadar
              ? {
                  ...hoverHandlers(index),
                  onFocus: () => setActiveIndex(index),
                  onBlur: () => setActiveIndex(null),
                }
              : {})}
            className="flex items-center gap-2 rounded-[6px] text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: category.color }}
              className="h-2.5 w-2.5 shrink-0 rounded-full"
            />
            <span className="font-medium uppercase" style={{ color: category.color }}>
              {category.name}
            </span>
            {/* Below 3 categories there is no chart to hover, so show the count inline */}
            {!canDrawRadar && (
              <span className="ml-auto tabular-nums text-[var(--color-text-muted)]">
                {category.projectCount}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
