"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  type DotItemDotProps,
} from "recharts";
import { DESIGN_TOKENS } from "@/styles/design-tokens";

const RINGS = 4;
/** Four evenly spaced rings, innermost first. */
const RING_RADII = Array.from(
  { length: RINGS },
  (_, ring) => `${((ring + 1) / RINGS) * 100}%` as const,
);
/** Grow-from-centre intro of the shape and dots (Recharts animation), ms. */
const INTRO_MS = 900;
/** Ease-out cubic, 1 − (1 − t)³. */
const INTRO_EASING = "cubic-bezier(0.33,1,0.68,1)";
/**
 * Each ring draws itself clockwise from the top, a little faster than the
 * shape grows so the rings finish first: `pathLength` 1 + dash "1 1" makes one
 * dash the whole ring, and @starting-style (`starting:`) starts it fully offset
 * when the ring is inserted. The rotation moves the start point to 12 o'clock.
 */
const RING_DRAW_CLASS =
  "[stroke-dashoffset:0] -rotate-90 origin-center [transform-box:fill-box] transition-[stroke-dashoffset] duration-[750ms] ease-[cubic-bezier(0.33,1,0.68,1)] starting:[stroke-dashoffset:1] motion-reduce:transition-none";

export type CategoryRadarSeriesKey = "submitted" | "credibility" | "funding";

export interface CategoryRadarDatum {
  slug: string;
  name: string;
  /** Category colour (design tokens). */
  color: string;
  /** All projects submitted in the category. */
  submitted: number;
  /** Of those, waiting for the credibility review. */
  credibility: number;
  /** Of those, waiting for the funding review. */
  funding: number;
  /** "12 projects" per series, already translated on the server. */
  countLabels: Record<CategoryRadarSeriesKey, string>;
}

/**
 * One radar per series, each with its own line colour from design-tokens.ts:
 * action blue for submitted projects, status red for pending credibility,
 * status yellow for pending funding.
 */
const SERIES: { key: CategoryRadarSeriesKey; color: string }[] = [
  { key: "submitted", color: DESIGN_TOKENS.colors.action },
  { key: "credibility", color: DESIGN_TOKENS.colors.status.error },
  { key: "funding", color: DESIGN_TOKENS.colors.status.pending },
];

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

/**
 * One radar drawn with Recharts (`RadarChart`): black rings, one spoke per
 * category, the series shape and a dot per category in its own colour.
 * Every radar has the same RINGS rings; the outer value is a "nice" number
 * from its own data (max 18 → rings of 5 → outer 20; max 1 → outer 4).
 * Intro: each ring draws itself clockwise from the top (0.75s, CSS), while
 * Recharts grows the shape and dots out of the centre (0.9s). Recharts skips
 * its animation when the system asks for reduced motion, and so do the rings.
 * The hovered category's count shows on a line under the radar.
 */
function RadarPanel({
  data,
  seriesKey,
  color,
  title,
  activeIndex,
  onActiveChange,
}: {
  data: CategoryRadarDatum[];
  seriesKey: CategoryRadarSeriesKey;
  color: string;
  title: string;
  activeIndex: number | null;
  onActiveChange: (index: number | null) => void;
}) {
  const scaleMax = ringStep(Math.max(0, ...data.map((category) => category[seriesKey]))) * RINGS;
  const active = activeIndex === null ? null : data[activeIndex];

  /** Category-coloured dot; grows while its category is hovered (here or in the legend). */
  const renderDot = ({ cx, cy, index }: DotItemDotProps) => (
    <g
      key={data[index].slug}
      onMouseEnter={() => onActiveChange(index)}
      onMouseLeave={() => onActiveChange(null)}
    >
      <circle
        cx={cx}
        cy={cy}
        r={activeIndex === index ? 8.5 : 6}
        fill={data[index].color}
        stroke="var(--color-primary)"
        strokeWidth={1.8}
      />
      {/* Larger invisible hit area so small dots are easy to hover */}
      <circle cx={cx} cy={cy} r={16} fill="transparent" />
    </g>
  );

  return (
    <figure className="flex min-w-0 flex-col items-center">
      <div
        role="img"
        aria-label={`${title}: ${data.map((c) => `${c.name} ${c[seriesKey]}`).join(", ")}`}
        // Fixed width (shrinks on very narrow cards): Recharts sizes itself from this box.
        className="w-[240px] max-w-full [&_.recharts-surface]:overflow-visible"
      >
        <RadarChart
          responsive
          data={data}
          outerRadius="80%"
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          accessibilityLayer={false}
          style={{ width: "100%", aspectRatio: 1 }}
        >
          {/* Rings (no spokes) */}
          <PolarGrid
            gridType="circle"
            radialLines={false}
            polarRadius={RING_RADII}
            stroke="var(--color-secondary)"
            strokeWidth={1.2}
            pathLength={1}
            strokeDasharray="1 1"
            className={RING_DRAW_CLASS}
          />
          {/* Spokes (no rings) */}
          <PolarGrid polarRadius={[]} stroke="var(--color-border-subtle)" strokeWidth={1.2} />
          <PolarAngleAxis dataKey="name" tick={false} tickLine={false} axisLine={false} />
          <PolarRadiusAxis domain={[0, scaleMax]} tick={false} tickLine={false} axisLine={false} />
          <Radar
            dataKey={seriesKey}
            stroke={color}
            strokeWidth={2.4}
            strokeLinejoin="round"
            fill={color}
            fillOpacity={0.12}
            dot={renderDot}
            activeDot={false}
            animationDuration={INTRO_MS}
            animationEasing={INTRO_EASING}
          />
        </RadarChart>
      </div>

      {/* Count of the hovered category (dot or legend) */}
      <p
        aria-live="polite"
        className="mt-2 flex h-4 max-w-full items-center gap-1 text-[11px] leading-none"
      >
        {active && (
          <>
            <span
              aria-hidden="true"
              style={{ backgroundColor: active.color }}
              className="h-2 w-2 shrink-0 rounded-full"
            />
            <span className="truncate tabular-nums">{active.countLabels[seriesKey]}</span>
          </>
        )}
      </p>
    </figure>
  );
}

/**
 * The interactive part of the category radar card: three series pills in one
 * row on top (submitted projects · pending credibility · pending funding, each
 * with its total) and one Recharts radar at a time below it, then the
 * category legend.
 *
 * Switching replays the intro (rings drawing, shape growing) for the chosen series.
 * Hovering a dot or a category in the legend (or focusing it) enlarges that
 * category's dot and shows its count under the radar.
 * Everything around it (card, title, empty state) is rendered on the server.
 *
 * Reduced motion: the final shape is shown straight away.
 */
export function CategoryRadarChart({
  data,
  seriesLabels,
  switchLabel,
  legendLabel,
}: {
  data: CategoryRadarDatum[];
  seriesLabels: Record<CategoryRadarSeriesKey, string>;
  /** Accessible name of the series switch. */
  switchLabel: string;
  legendLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [seriesIndex, setSeriesIndex] = useState(0);
  const series = SERIES[seriesIndex];
  /** A radar needs at least a triangle; with fewer axes the legend shows counts inline. */
  const canDrawRadar = data.length >= 3;

  // Fade whichever edge of the pill row still has pills scrolled out of view.
  const rowRef = useRef<HTMLDivElement>(null);
  const [rowFade, setRowFade] = useState({ left: false, right: false });
  const updateRowFade = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    const left = row.scrollLeft > 4;
    const right = row.scrollLeft < max - 4;
    setRowFade((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  }, []);
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    updateRowFade();
    const observer = new ResizeObserver(updateRowFade);
    observer.observe(row);
    return () => observer.disconnect();
  }, [updateRowFade]);
  /** Brings the chosen pill to the middle of the row (scrollTo clamps at both ends). */
  const centrePill = (pill: HTMLElement) => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({
      left: pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };
  const rowMask =
    rowFade.left || rowFade.right
      ? `linear-gradient(to right, ${rowFade.left ? "transparent" : "var(--color-secondary)"}, var(--color-secondary) 24px, var(--color-secondary) calc(100% - 24px), ${rowFade.right ? "transparent" : "var(--color-secondary)"})`
      : undefined;

  return (
    <div className="flex h-full flex-col items-center gap-4">
      {/* Series switch: three separate pills in one row, left to right. The
          chosen one is filled with its own colour and has white text; its dot
          collapses away (same as the queue filter chips) and comes back once
          another pill is chosen. The others are white with black text and a
          colour dot. Submitted projects is the default. When the card is too
          narrow the row scrolls sideways (hidden scrollbar, faded edges). */}
      <div
        ref={rowRef}
        role="tablist"
        aria-label={switchLabel}
        onScroll={updateRowFade}
        style={{ maskImage: rowMask, WebkitMaskImage: rowMask }}
        className="relative -my-1 flex w-full flex-nowrap gap-2 overflow-x-auto px-0.5 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SERIES.map((option, index) => {
          const selected = index === seriesIndex;
          const total = data.reduce((sum, category) => sum + category[option.key], 0);
          return (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={(event) => {
                setSeriesIndex(index);
                centrePill(event.currentTarget);
              }}
              style={
                selected ? { backgroundColor: option.color, borderColor: option.color } : undefined
              }
              className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-[11px] font-medium transition-[background-color,border-color,color,box-shadow] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]/40 motion-reduce:transition-none ${
                selected
                  ? "text-[var(--color-primary)] shadow-sm"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-primary)] text-[var(--color-secondary)] hover:border-[var(--color-secondary)]/40"
              }`}
            >
              {/* Collapses (width + gap + opacity) instead of vanishing, so the
                  pills glide rather than jump when the selection moves. */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: option.color }}
                className={`h-2 shrink-0 rounded-full transition-[width,margin,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  selected ? "-mr-1.5 w-0 opacity-0" : "w-2 opacity-100"
                }`}
              />
              {seriesLabels[option.key]}
              <span className="tabular-nums">{total}</span>
            </button>
          );
        })}
      </div>

      {canDrawRadar && (
        <div role="tabpanel" className="flex w-full justify-center">
          {/* Keyed: switching series remounts the radar so its intro plays again. */}
          <RadarPanel
            key={series.key}
            data={data}
            seriesKey={series.key}
            color={series.color}
            title={seriesLabels[series.key]}
            activeIndex={activeIndex}
            onActiveChange={setActiveIndex}
          />
        </div>
      )}

      <ul
        aria-label={legendLabel}
        // As wide as its items and centred under the radar; the two columns stay aligned.
        className="grid w-fit max-w-full grid-cols-1 gap-x-10 gap-y-2 min-[420px]:grid-cols-[repeat(2,max-content)]"
      >
        {data.map((category, index) => (
          <li
            key={category.slug}
            tabIndex={canDrawRadar ? 0 : undefined}
            {...(canDrawRadar
              ? {
                  onMouseEnter: () => setActiveIndex(index),
                  onMouseLeave: () => setActiveIndex(null),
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
            {/* Below 3 categories there is no chart to hover, so show the chosen count inline */}
            {!canDrawRadar && (
              <span className="ml-auto tabular-nums text-[var(--color-text-muted)]">
                {category[series.key]}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// BACKUP: earlier Recharts version ("Radar Multiple Series": the three series
// overlaid on one chart, with Tooltip), kept for reference. Not compiled —
// restore by uncommenting it into this file in place of the version above.
// ---------------------------------------------------------------------------
// "use client";
//
// import { useState } from "react";
// import {
//   PolarAngleAxis,
//   PolarGrid,
//   PolarRadiusAxis,
//   Radar,
//   RadarChart,
//   Tooltip,
//   type TooltipContentProps,
// } from "recharts";
// import { DESIGN_TOKENS } from "@/styles/design-tokens";
//
// const RINGS = 4;
// /** Longest line (in characters) for a label beside the left / right axis before it wraps. */
// const SIDE_LABEL_CHARS = 11;
// const LABEL_LINE_HEIGHT = 13;
//
// export type CategoryRadarSeriesKey = "submitted" | "credibility" | "funding";
//
// export interface CategoryRadarDatum {
//   slug: string;
//   name: string;
//   /** Category colour (design tokens). */
//   color: string;
//   /** All projects submitted in the category. */
//   submitted: number;
//   /** Of those, waiting for the credibility review. */
//   credibility: number;
//   /** Of those, waiting for the funding review. */
//   funding: number;
// }
//
// /**
//  * The three series, outermost first. Colours come from design-tokens.ts:
//  * action blue for all submitted projects, status red for pending credibility,
//  * status yellow for pending funding.
//  */
// const SERIES: { key: CategoryRadarSeriesKey; color: string; fillOpacity: number }[] = [
//   { key: "submitted", color: DESIGN_TOKENS.colors.action, fillOpacity: 0.16 },
//   { key: "credibility", color: DESIGN_TOKENS.colors.status.error, fillOpacity: 0.22 },
//   { key: "funding", color: DESIGN_TOKENS.colors.status.pending, fillOpacity: 0.28 },
// ];
//
// /**
//  * Smallest "nice" whole-number ring step so that RINGS rings cover `max`.
//  * e.g. max 18 → step 5 → outer ring 20; max 21 → step 6 → outer ring 24.
//  */
// function ringStep(max: number) {
//   const raw = Math.max(1, max) / RINGS;
//   const magnitude = 10 ** Math.floor(Math.log10(raw));
//   const step = [1, 2, 3, 4, 5, 6, 8, 10].find((n) => n * magnitude >= raw)! * magnitude;
//   return Math.max(1, step);
// }
//
// /**
//  * Greedy word wrap, so long names beside the left / right axis stay inside
//  * the card. Word boundaries come from Intl.Segmenter, which also splits Thai
//  * (written without spaces, e.g. "ภาพยนตร์และแอนิเมชัน" → "ภาพยนตร์และ" + "แอนิเมชัน").
//  */
// function wrapLabel(text: string, maxChars: number): string[] {
//   const words =
//     typeof Intl.Segmenter === "function"
//       ? Array.from(
//           new Intl.Segmenter(undefined, { granularity: "word" }).segment(text),
//           (s) => s.segment,
//         )
//       : text.split(/(?<= )/);
//   const lines: string[] = [""];
//   for (const word of words) {
//     const current = lines[lines.length - 1];
//     if (current.trim() !== "" && (current + word).trimEnd().length > maxChars) {
//       lines.push(word.trimStart());
//     } else {
//       lines[lines.length - 1] = current + word;
//     }
//   }
//   return lines.map((line) => line.trim()).filter(Boolean);
// }
//
// /** Category name at the end of each axis, in the category's colour. */
// function AxisLabel({
//   x,
//   y,
//   textAnchor,
//   payload,
//   data,
// }: {
//   x?: number | string;
//   y?: number | string;
//   textAnchor?: "inherit" | "end" | "middle" | "start";
//   payload?: { value: string; index: number };
//   data: CategoryRadarDatum[];
// }) {
//   if (!payload) return null;
//   const category = data[payload.index];
//   const isSide = textAnchor === "start" || textAnchor === "end";
//   const lines = isSide ? wrapLabel(payload.value, SIDE_LABEL_CHARS) : [payload.value];
//   const top = Number(y);
//   // Centre multi-line side labels vertically on their axis.
//   const firstLineY = isSide ? top - ((lines.length - 1) * LABEL_LINE_HEIGHT) / 2 : top;
//
//   return (
//     <text
//       x={Number(x)}
//       y={firstLineY}
//       textAnchor={textAnchor}
//       dominantBaseline="central"
//       fill={category?.color ?? DESIGN_TOKENS.colors.secondary}
//       fontSize={11}
//       fontWeight={500}
//     >
//       {lines.map((line, i) => (
//         <tspan key={i} x={Number(x)} dy={i === 0 ? 0 : LABEL_LINE_HEIGHT}>
//           {line}
//         </tspan>
//       ))}
//     </text>
//   );
// }
//
// /** Scale number along the east axis, upright and just below the axis line (as in the Figma). */
// function RadiusTick({
//   x,
//   y,
//   payload,
// }: {
//   x?: number | string;
//   y?: number | string;
//   payload?: { value: number };
// }) {
//   if (!payload) return null;
//   return (
//     <text
//       x={Number(x)}
//       y={Number(y) + 9}
//       textAnchor="middle"
//       fill={DESIGN_TOKENS.colors.textMuted}
//       fontSize={10}
//     >
//       {payload.value}
//     </text>
//   );
// }
//
// /** Tooltip card: the category and its three counts, one row per series. */
// function RadarTooltipCard({
//   active,
//   payload,
//   labels,
// }: Pick<TooltipContentProps<number, string>, "active" | "payload"> & {
//   labels: Record<CategoryRadarSeriesKey, string>;
// }) {
//   const category = payload?.[0]?.payload as CategoryRadarDatum | undefined;
//   if (!active || !category) return null;
//
//   return (
//     <div className="pointer-events-none min-w-[168px] rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-3 py-2 text-[12px] shadow-sm">
//       <p className="mb-1.5 font-medium" style={{ color: category.color }}>
//         {category.name}
//       </p>
//       <ul className="space-y-1">
//         {SERIES.map((series) => (
//           <li key={series.key} className="flex items-center gap-2">
//             <span
//               aria-hidden="true"
//               style={{ backgroundColor: series.color }}
//               className="h-2 w-2 shrink-0 rounded-full"
//             />
//             <span className="text-[var(--color-text-muted)]">{labels[series.key]}</span>
//             <span className="ml-auto pl-3 font-medium tabular-nums">{category[series.key]}</span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
//
// /**
//  * The interactive part of the category radar (Recharts "Radar Multiple
//  * Series"): one axis per category, circular grid, scale ticks along the east
//  * axis, and three overlaid series — all submitted projects (blue), pending
//  * credibility reviews (red) and pending funding requests (yellow).
//  *
//  * Below the chart: a key for the three colours, then the per-category totals
//  * in the same two-column list as before. Hovering / focusing a category there
//  * opens the chart's tooltip on that category's axis (all three counts) and
//  * highlights its points; hovering the chart does the same.
//  *
//  * The card around it (title, empty state, translations) is rendered on the
//  * server. Recharts animates the shapes in on mount and skips the animation
//  * when the system asks for reduced motion.
//  */
// export function CategoryRadarChart({
//   data,
//   ariaLabel,
//   seriesLabels,
//   legendLabel,
// }: {
//   data: CategoryRadarDatum[];
//   ariaLabel: string;
//   seriesLabels: Record<CategoryRadarSeriesKey, string>;
//   legendLabel: string;
// }) {
//   const [activeIndex, setActiveIndex] = useState<number | null>(null);
//
//   /** A radar needs at least a triangle; with fewer axes only the list is shown. */
//   const canDrawRadar = data.length >= 3;
//   const step = ringStep(Math.max(0, ...data.map((c) => c.submitted)));
//   const ticks = Array.from({ length: RINGS + 1 }, (_, i) => i * step);
//
//   const legendHandlers = (index: number) =>
//     canDrawRadar
//       ? {
//           tabIndex: 0,
//           onMouseEnter: () => setActiveIndex(index),
//           onMouseLeave: () => setActiveIndex(null),
//           onFocus: () => setActiveIndex(index),
//           onBlur: () => setActiveIndex(null),
//         }
//       : {};
//
//   return (
//     <div className="flex h-full flex-col items-center gap-4">
//       {canDrawRadar && (
//         <div
//           role="img"
//           aria-label={ariaLabel}
//           className="w-full max-w-[360px] shrink-0 [&_.recharts-surface]:overflow-visible"
//         >
//           <RadarChart
//             responsive
//             data={data}
//             outerRadius="70%"
//             // Side margins leave room for the left / right category names.
//             margin={{ top: 12, right: 44, bottom: 12, left: 44 }}
//             accessibilityLayer={false}
//             style={{ width: "100%", aspectRatio: 1.2 }}
//           >
//             <PolarGrid gridType="circle" stroke={DESIGN_TOKENS.colors.borderSubtle} />
//             <PolarAngleAxis dataKey="name" tick={(props) => <AxisLabel {...props} data={data} />} />
//             <PolarRadiusAxis
//               angle={0}
//               domain={[0, ticks.at(-1)!]}
//               ticks={ticks}
//               axisLine={false}
//               tick={(props) => <RadiusTick {...props} />}
//               tickLine={false}
//             />
//             {SERIES.map((series) => (
//               <Radar
//                 key={series.key}
//                 name={seriesLabels[series.key]}
//                 dataKey={series.key}
//                 stroke={series.color}
//                 strokeWidth={2}
//                 fill={series.color}
//                 fillOpacity={series.fillOpacity}
//                 dot={{ r: 3, fill: series.color, strokeWidth: 0 }}
//                 activeDot={{
//                   r: 5,
//                   fill: series.color,
//                   stroke: DESIGN_TOKENS.colors.primary,
//                   strokeWidth: 2,
//                 }}
//                 animationDuration={900}
//                 animationEasing="ease-out"
//               />
//             ))}
//             <Tooltip
//               // Hovering a category in the list below drives the same tooltip.
//               active={activeIndex === null ? undefined : true}
//               defaultIndex={activeIndex ?? undefined}
//               cursor={{ stroke: DESIGN_TOKENS.colors.borderSubtle }}
//               isAnimationActive={false}
//               content={(props) => (
//                 <RadarTooltipCard
//                   active={props.active}
//                   payload={props.payload}
//                   labels={seriesLabels}
//                 />
//               )}
//             />
//           </RadarChart>
//         </div>
//       )}
//
//       {/* Colour key */}
//       <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[var(--color-text-muted)]">
//         {SERIES.map((series) => (
//           <li key={series.key} className="flex items-center gap-1.5">
//             <span
//               aria-hidden="true"
//               style={{ backgroundColor: series.color }}
//               className="h-2 w-2 shrink-0 rounded-full"
//             />
//             {seriesLabels[series.key]}
//           </li>
//         ))}
//       </ul>
//
//       {/* Per-category totals (same two-column layout as before) */}
//       <ul
//         aria-label={legendLabel}
//         className="grid w-full grid-cols-1 gap-x-6 gap-y-2 min-[420px]:grid-cols-2"
//       >
//         {data.map((category, index) => (
//           <li
//             key={category.slug}
//             {...legendHandlers(index)}
//             data-active={activeIndex === index ? "" : undefined}
//             className="rounded-[6px] px-1.5 py-1 text-[12px] outline-none transition-colors duration-150 data-[active]:bg-[var(--color-action)]/5 focus-visible:ring-2 focus-visible:ring-[var(--color-action)]"
//           >
//             <span className="flex items-center gap-2">
//               <span
//                 aria-hidden="true"
//                 style={{ backgroundColor: category.color }}
//                 className="h-2.5 w-2.5 shrink-0 rounded-full"
//               />
//               <span className="truncate font-medium uppercase" style={{ color: category.color }}>
//                 {category.name}
//               </span>
//             </span>
//             <dl className="mt-1 flex items-center gap-3 pl-[18px] tabular-nums">
//               {SERIES.map((series) => (
//                 <div
//                   key={series.key}
//                   className="flex items-center gap-1"
//                   title={seriesLabels[series.key]}
//                 >
//                   <dt className="sr-only">{seriesLabels[series.key]}</dt>
//                   <span
//                     aria-hidden="true"
//                     style={{ backgroundColor: series.color }}
//                     className="h-1.5 w-1.5 shrink-0 rounded-full"
//                   />
//                   <dd>{category[series.key]}</dd>
//                 </div>
//               ))}
//             </dl>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
