"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatedProjectDto } from "@/types/user/project-create";

interface ExploreHeroBannerProps {
  locale: SupportedLocale;
  projects?: CreatedProjectDto[];
}

type GalleryMode = "sphere" | "ring";

interface SpherePoint {
  lat: number; // radians
  lon: number; // radians
}

/**
 * Computes evenly distributed 3D Fibonacci sphere coordinates (lat/lon)
 * so every project tile sits cleanly on the globe with zero clustering.
 */
function buildFibonacciSphere(count: number): SpherePoint[] {
  const pts: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2; // 1 to -1
    const lat = Math.asin(Math.max(-0.92, Math.min(0.92, y * 0.88)));
    const lon = goldenAngle * i;
    pts.push({ lat, lon });
  }
  return pts;
}

const FALLBACK_IMAGES = [
  "/assets/auth/collage-iot.png",
  "/assets/landing/portfolio-boardgame.png",
  "/assets/landing/portfolio-character.png",
  "/assets/landing/portfolio-wave.png",
  "/assets/auth/collage-app.png",
  "/assets/landing/portfolio-cat-burger.png",
  "/assets/auth/collage-standout.png",
  "/assets/auth/collage-board.png",
];

/**
 * Museum-grade Interactive 3D `SEEDS SPHERE` & `SEEDS RING` Hero Showcase
 * for authenticated `/explore` — pure `#000000` canvas, Swiss monospace index
 * matrix, real 3D Fibonacci sphere & curved orbital ring with pointer drag
 * inertia and smooth auto-rotation.
 */
export function ExploreHeroBanner({
  locale,
  projects = [],
}: ExploreHeroBannerProps) {
  const isTh = locale === "TH";
  const [mode, setMode] = useState<GalleryMode>("sphere");
  const [activeIndex, setActiveIndex] = useState(0);

  // Use up to 16 real projects for the 3D gallery
  const items = useMemo(() => {
    const slice = projects.slice(0, 16);
    return slice.map((p, idx) => {
      const cover = p.media.find((m) => m.isCover) ?? p.media[0];
      return {
        id: p.publicId,
        slug: p.slug,
        title: p.title,
        category: p.category,
        creator: p.creatorName,
        fundingGoalThb: p.fundingGoalThb,
        imageUrl: cover?.dataUrl ?? FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
      };
    });
  }, [projects]);

  const spherePoints = useMemo(
    () => buildFibonacciSphere(Math.max(items.length, 1)),
    [items.length]
  );

  // Live 3D rotation angles (radians) driven by rAF + pointer drag inertia
  const [rot, setRot] = useState({ rx: -0.18, ry: 0.4 });
  const [ringAngle, setRingAngle] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(960);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => setStageWidth(el.clientWidth || 960);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    vx: 0.0045,
    vy: 0,
    targetRx: null as number | null,
    targetRy: null as number | null,
    targetRing: null as number | null,
  });

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const d = dragRef.current;

      if (mode === "sphere") {
        setRot((prev) => {
          if (d.dragging) return prev;
          if (d.targetRy !== null && d.targetRx !== null) {
            const nextRx = prev.rx + (d.targetRx - prev.rx) * 0.09;
            const nextRy = prev.ry + (d.targetRy - prev.ry) * 0.09;
            if (
              Math.abs(d.targetRx - nextRx) < 0.003 &&
              Math.abs(d.targetRy - nextRy) < 0.003
            ) {
              d.targetRx = null;
              d.targetRy = null;
            }
            return { rx: nextRx, ry: nextRy };
          }
          // Smooth inertia decay back to gentle auto-spin
          d.vx = d.vx * 0.95 + 0.0038 * 0.05;
          d.vy = d.vy * 0.92;
          const nextRx = Math.max(-0.75, Math.min(0.75, prev.rx + d.vy));
          return { rx: nextRx, ry: prev.ry + d.vx };
        });
      } else {
        setRingAngle((prev) => {
          if (d.dragging) return prev;
          if (d.targetRing !== null) {
            const next = prev + (d.targetRing - prev) * 0.1;
            if (Math.abs(d.targetRing - next) < 0.003) {
              d.targetRing = null;
            }
            return next;
          }
          d.vx = d.vx * 0.94 + 0.0022 * 0.06;
          return prev + d.vx;
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.dragging = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.targetRx = null;
    dragRef.current.targetRy = null;
    dragRef.current.targetRing = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    if (mode === "sphere") {
      const deltaY = dx * 0.0075;
      const deltaX = -dy * 0.0055;
      dragRef.current.vx = deltaY;
      dragRef.current.vy = deltaX;
      setRot((prev) => ({
        rx: Math.max(-0.85, Math.min(0.85, prev.rx + deltaX)),
        ry: prev.ry + deltaY,
      }));
    } else {
      const delta = dx * 0.006;
      dragRef.current.vx = delta;
      setRingAngle((prev) => prev + delta);
    }
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  const focusItem = (idx: number) => {
    setActiveIndex(idx);
    if (mode === "sphere" && spherePoints[idx]) {
      // Rotate sphere so selected tile comes front-and-center
      dragRef.current.targetRy = -spherePoints[idx].lon;
      dragRef.current.targetRx = -spherePoints[idx].lat * 0.7;
    } else if (mode === "ring" && items.length > 0) {
      const step = (Math.PI * 2) / items.length;
      dragRef.current.targetRing = -idx * step;
    }
  };

  if (items.length === 0) return null;

  const activeItem = items[activeIndex % items.length];
  const activeAccent = getCategoryColor(activeItem.category);
  const isCompactStage = stageWidth < 520;
  const sphereRadius = isCompactStage
    ? Math.max(68, Math.min(84, stageWidth * 0.22))
    : Math.min(130, stageWidth * 0.21);
  const ringArcRadiusX = isCompactStage
    ? Math.max(150, stageWidth * 0.44)
    : Math.min(430, stageWidth * 0.42);
  const ringArcDipY = isCompactStage ? 40 : 74;

  return (
    <section
      data-dark-surface="true"
      aria-label="SEEDS 3D Project Gallery"
      className="relative overflow-hidden rounded-[14px] bg-black text-white border border-white/[0.1] select-none"
    >
      {/* Rich Ambient Blue + White Wave Motion (SEEDS Brand Palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-[380px] w-[500px] rounded-full blur-[95px] opacity-65 animate-profile-aurora-a"
        style={{ backgroundColor: "#1D6CE2" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-[360px] w-[460px] rounded-full blur-[100px] opacity-40 animate-profile-aurora-b"
        style={{ backgroundColor: "#E0F2FE" }}
      />
      {/* Top Row: Minimal Hint (Left) + Mode Switcher (Right) — single clean row on Mobile & Desktop */}
      <div className="relative z-20 flex items-center justify-between gap-2 px-4 sm:px-8 pt-3.5 sm:pt-5">
        <p className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/80 truncate">
          <span className="sm:hidden">
            {isTh ? "ลากหมุน 360°" : "DRAG 360° · TAP WORK"}
          </span>
          <span className="hidden sm:inline">
            {isTh
              ? "ลากเพื่อหมุน 360° · คลิกผลงานเพื่อสำรวจ"
              : "DRAG TO ROTATE 360° · CLICK ANY WORK"}
          </span>
        </p>

        {/* Mode Switcher (SPHERE / RING) */}
        <div className="flex items-center gap-0.5 sm:gap-1 border border-white/20 bg-white/[0.06] p-0.5 sm:p-1 font-mono text-[10px] sm:text-[11px] shrink-0">
          <button
            type="button"
            onClick={() => setMode("sphere")}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 tracking-wider transition-colors cursor-pointer ${
              mode === "sphere"
                ? "bg-white text-black font-semibold"
                : "text-white/70 hover:text-white"
            }`}
          >
            SPHERE
          </button>
          <button
            type="button"
            onClick={() => setMode("ring")}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 tracking-wider transition-colors cursor-pointer ${
              mode === "ring"
                ? "bg-white text-black font-semibold"
                : "text-white/70 hover:text-white"
            }`}
          >
            RING
          </button>
        </div>
      </div>

      {/* Interactive 3D Stage (Clipped cleanly so tiles never overlap top toggle or bottom matrix) */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative w-full h-[236px] sm:h-[275px] lg:h-[clamp(260px,36svh,320px)] overflow-hidden touch-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1100px" }}
      >
        {/* Ring Mode: Compact Swiss 3-Column Index Table anchored at top of stage */}
        {mode === "ring" && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="hidden md:grid absolute top-2 inset-x-8 z-20 grid-cols-3 gap-x-6 gap-y-0 font-mono text-[10px] tracking-wider"
          >
            {items.slice(0, 9).map((item, idx) => {
              const isSel = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => focusItem(idx)}
                  className={`flex items-center justify-between gap-3 border-b border-white/[0.1] py-0.5 text-left transition-colors cursor-pointer ${
                    isSel ? "text-white" : "text-white/40 hover:text-white/75"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span style={{ color: isSel ? activeAccent : undefined }}>
                      {String(idx).padStart(2, "0")}
                    </span>
                    <span className="truncate uppercase">{item.title}</span>
                  </span>
                  <span className="shrink-0 uppercase text-[9.5px] opacity-70">
                    {item.category.split("-")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
        {/* Left Editorial Gallery Manifesto (fills left negative space on Desktop Sphere mode) */}
        {mode === "sphere" && (
          <div className="hidden lg:flex pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 z-10 max-w-[250px] flex-col gap-4">
            <div className="space-y-1.5">
              <p className="text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                {isTh ? "ไอเดียที่ควรค่าแก่การสนับสนุน" : "Ideas Worth Backing."}
              </p>
              <p className="text-[12.5px] leading-relaxed text-white/85">
                {isTh
                  ? "สำรวจต้นแบบที่ผ่านการยืนยันตัวตน และร่วมสนับสนุนทุนพัฒนาเริ่มต้นเพียง ฿20"
                  : "Explore real prototypes from KMUTT creators and back any milestone from ฿20."}
              </p>
            </div>

            <div className="space-y-1.5 border-t border-white/25 pt-3 font-mono text-[10px] tracking-[0.12em] uppercase">
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/75">
                  {isTh ? "คัดสรรแล้ว" : "CURATED"}
                </span>
                <span className="text-white font-medium tabular-nums">
                  {String(items.length).padStart(2, "0")}{" "}
                  {isTh ? "ผลงาน" : "WORKS"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/75">
                  {isTh ? "สนับสนุนขั้นต่ำ" : "MIN BACKING"}
                </span>
                <span className="text-white font-medium tabular-nums">฿20 THB</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/75">
                  {isTh ? "ครอบคลุม" : "DISCIPLINES"}
                </span>
                <span className="text-white font-medium tabular-nums">
                  04 {isTh ? "สาขา" : "FIELDS"}
                </span>
              </div>
            </div>
          </div>
        )}
        {mode === "sphere" ? (
          /* ==================== 3D FIBONACCI SPHERE ==================== */
          <div className="absolute inset-0 flex items-center justify-center">
            {items.map((item, idx) => {
              const pt = spherePoints[idx];
              if (!pt) return null;

              // 3D sphere point (x, y, z)
              const x0 = Math.cos(pt.lat) * Math.sin(pt.lon);
              const y0 = Math.sin(pt.lat);
              const z0 = Math.cos(pt.lat) * Math.cos(pt.lon);

              // Rotate around Y axis
              const cosY = Math.cos(rot.ry);
              const sinY = Math.sin(rot.ry);
              const x1 = x0 * cosY + z0 * sinY;
              const z1 = -x0 * sinY + z0 * cosY;

              // Rotate around X axis
              const cosX = Math.cos(rot.rx);
              const sinX = Math.sin(rot.rx);
              const y2 = y0 * cosX - z1 * sinX;
              const z2 = y0 * sinX + z1 * cosX;

              // Depth normalization (-1 back -> +1 front)
              const depth = (z2 + 1) / 2; // 0..1
              const scale = 0.52 + depth * 0.56;
              const opacity = 0.16 + Math.pow(depth, 1.55) * 0.84;
              const tx = x1 * sphereRadius;
              const ty = y2 * sphereRadius * 0.92;
              const tileRotY = Math.atan2(x1, z2) * (180 / Math.PI) * 0.55;
              const tileRotX = -y2 * 24;
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    focusItem(idx);
                  }}
                  style={{
                    transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${tileRotY.toFixed(1)}deg) rotateX(${tileRotX.toFixed(1)}deg)`,
                    opacity: Number(opacity.toFixed(3)),
                    zIndex: Math.round(depth * 100),
                  }}
                  className={`absolute h-[58px] w-[58px] sm:h-[76px] sm:w-[76px] lg:h-[82px] lg:w-[82px] overflow-hidden bg-[#111] transition-[box-shadow] cursor-pointer ${
                    isSelected
                      ? "ring-2 ring-white shadow-[0_0_28px_rgba(255,255,255,0.28)]"
                      : "ring-1 ring-white/15 hover:ring-white/60"
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        ) : (
          /* ==================== 3D CURVED GALLERY RING ==================== */
          <div className="absolute inset-0 md:pt-16 flex items-center justify-center overflow-hidden">
            {items.map((item, idx) => {
              const step = (Math.PI * 2) / items.length;
              const theta = idx * step + ringAngle;
              // Normalize angle to [-PI, PI]
              const norm = Math.atan2(Math.sin(theta), Math.cos(theta));
              const visible = Math.abs(norm) < 1.35;
              if (!visible) return null;

              const tx = Math.sin(norm) * ringArcRadiusX;
              const ty = (1 - Math.cos(norm)) * -ringArcDipY + 14;
              const rotZ = norm * -24; // curved fan angle matching reference
              const scale = 1.04 - Math.abs(norm) * 0.16;
              const opacity = Math.max(0.25, 1 - Math.abs(norm) * 0.55);
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    focusItem(idx);
                  }}
                  style={{
                    transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                    opacity: Number(opacity.toFixed(3)),
                    zIndex: Math.round((1.5 - Math.abs(norm)) * 50),
                  }}
                  className={`absolute h-[112px] w-[84px] sm:h-[144px] sm:w-[106px] lg:h-[158px] lg:w-[116px] overflow-hidden bg-[#111] cursor-pointer transition-[box-shadow] ${
                    isSelected
                      ? "ring-2 ring-white shadow-[0_18px_40px_rgba(0,0,0,0.8)]"
                      : "ring-1 ring-white/15 hover:ring-white/50"
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Row: Swiss Index Matrix (Left) + Active Project Metadata (Right) */}
      <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-6 px-4 sm:px-8 pt-2 sm:pt-0 pb-4 sm:pb-5 border-t border-white/[0.08] sm:border-t-0">
        {/* Swiss Monospace Index Matrix (00..15) */}
        <div
          aria-label="Project index matrix"
          className="grid grid-cols-8 border-t border-l border-white/25 w-full sm:w-fit shrink-0 font-mono text-[10px]"
        >
          {items.map((item, idx) => {
            const isSel = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => focusItem(idx)}
                className={`h-[26px] sm:h-[28px] sm:w-[34px] border-r border-b border-white/25 transition-colors cursor-pointer ${
                  isSel
                    ? "bg-white text-black font-bold"
                    : "bg-transparent text-white/75 hover:bg-white/15 hover:text-white"
                }`}
              >
                {String(idx).padStart(2, "0")}
              </button>
            );
          })}
        </div>

        {/* Minimal Editorial Caption + Direct Inspect Link (Never clips past right edge) */}
        <div className="w-full sm:flex-1 min-w-0 sm:text-right space-y-1">
          <div className="flex sm:justify-end items-center gap-3.5 font-mono text-[11px] font-medium tracking-wider">
            <span className="brightness-125" style={{ color: activeAccent }}>
              SD26-{String(activeIndex).padStart(2, "0")}
            </span>
            <span className="text-white/85 tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
          </div>
          <Link
            href={`/projects/${activeItem.slug}?from=explore`}
            className="group flex sm:inline-flex max-w-full items-center sm:justify-end gap-2 text-[17px] sm:text-[20px] lg:text-[22px] font-medium tracking-tight text-white hover:text-white/85 transition-colors"
          >
            <span className="truncate">{activeItem.title}</span>
            <span
              aria-hidden="true"
              className="text-[15px] text-white/85 group-hover:translate-x-0.5 group-hover:text-white transition-all shrink-0"
            >
              →
            </span>
          </Link>
          <p className="text-[12px] text-white/85 truncate">
            {activeItem.creator}
            {activeItem.fundingGoalThb
              ? ` · ${isTh ? "เป้าหมาย" : "Goal"} ฿${activeItem.fundingGoalThb.toLocaleString()}`
              : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
