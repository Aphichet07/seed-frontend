"use client";

import Link from "next/link";
import { FullFrameImage } from "@/components/shared/FullFrameImage";
import type { SupportedLocale } from "@/types/shared";
import type { ProjectProgressUpdateDto } from "@/types/user/project-create";

interface ProjectProgressFeedProps {
  updates: ProjectProgressUpdateDto[];
  locale: SupportedLocale;
  isLoggedIn: boolean;
  isOwner: boolean;
  onCreateUpdate: () => void;
  onEditUpdate: (upd: ProjectProgressUpdateDto) => void;
  onDeleteUpdate: (upd: ProjectProgressUpdateDto) => void;
  onSelectUpdate: (upd: ProjectProgressUpdateDto) => void;
}

/**
 * Project Progress Feed section on `/projects/[slug]`.
 * Locked for unauthenticated guests to protect student team devlogs;
 * supports creating, editing, deleting (owner only), and lightbox viewing.
 */
export function ProjectProgressFeed({
  updates,
  locale,
  isLoggedIn,
  isOwner,
  onCreateUpdate,
  onEditUpdate,
  onDeleteUpdate,
  onSelectUpdate,
}: ProjectProgressFeedProps) {
  return (
    <section className="pt-5 border-t border-[var(--color-border-subtle)]/70">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-medium text-[var(--color-secondary)]">
            {locale === "TH"
              ? `ความคืบหน้าโปรเจกต์ (${updates.length})`
              : `Progress Feed (${updates.length})`}
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
            {locale === "TH"
              ? "อัปเดตพัฒนาการล่าสุดพร้อมรูปภาพประกอบให้ผู้สนับสนุนติดตาม"
              : "Photo-backed development updates shared with supporters."}
          </p>
        </div>
        {isOwner && (
          <button
            type="button"
            onClick={onCreateUpdate}
            className="inline-flex items-center gap-1.5 h-[36px] px-3.5 rounded-[8px] border border-[var(--color-action)]/40 bg-white text-[13px] font-medium text-[var(--color-action)] hover:bg-[var(--color-action)]/8 transition-colors cursor-pointer"
          >
            <span>+</span>
            <span>{locale === "TH" ? "โพสต์ความคืบหน้า" : "Post Update"}</span>
          </button>
        )}
      </div>

      {!isLoggedIn ? (
        <div className="mt-4 rounded-[16px] border border-[var(--color-border-subtle)] bg-[#fafbfd] px-5 py-7 text-center">
          <div className="mx-auto flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[var(--color-action)]/10 text-[var(--color-action)]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <p className="mt-2.5 text-[14.5px] font-medium text-[var(--color-secondary)]">
            {locale === "TH"
              ? "เข้าสู่ระบบเพื่อติดตาม Progress Feed ของโปรเจกต์นี้"
              : "Sign in to view this project's Progress Feed"}
          </p>
          <p className="mt-1 text-[12.5px] text-[var(--color-text-muted)] max-w-[380px] mx-auto">
            {locale === "TH"
              ? "ดูภาพอัปเดตความคืบหน้า รายละเอียดแต่ละ Sprint และหลักฐานการทำงานจริงของทีม"
              : "Protect team devlogs & milestone evidence — log in to follow every update."}
          </p>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center h-[36px] px-4 rounded-[9px] bg-[var(--color-action)] text-[13px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
            >
              {locale === "TH" ? "เข้าสู่ระบบ" : "Log In"}
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center h-[36px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
            >
              {locale === "TH" ? "สมัครสมาชิก" : "Sign Up"}
            </Link>
          </div>
        </div>
      ) : updates.length === 0 ? (
        <div className="mt-4 rounded-[16px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-5 py-9 text-center">
          <p className="text-[14px] text-[var(--color-text-muted)]">
            {locale === "TH"
              ? "ยังไม่มีการอัปเดตความคืบหน้า กดปุ่มด้านบนเพื่อแชร์รูปและสรุปงานรอบล่าสุด"
              : "No progress updates yet. Share your first milestone photo update with supporters."}
          </p>
        </div>
      ) : (
        <div className="relative mt-5 pl-7 sm:pl-8 space-y-4">
          {/* Clean SEEDS Vertical Timeline Spine */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[6.5px] sm:left-[7px] top-3 bottom-6 w-[3px] rounded-full bg-[var(--color-action)]/75"
          />

          {updates.map((upd, idx) => {
            const isLatest = idx === 0;
            const isSinglePhoto = upd.images.length === 1;
            const formattedDate = new Intl.DateTimeFormat(
              locale === "TH" ? "th-TH" : "en-US",
              { day: "numeric", month: "short", year: "numeric" }
            ).format(new Date(upd.createdAt));

            const actionButtons = isOwner ? (
              <div
                className="flex items-center gap-1.5 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onEditUpdate(upd)}
                  className="inline-flex items-center h-[28px] rounded-[7px] border border-[var(--color-border-subtle)] bg-white px-2.5 text-[11.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  {locale === "TH" ? "แก้ไข" : "Edit"}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteUpdate(upd)}
                  className="inline-flex items-center h-[28px] rounded-[7px] border border-[var(--color-status-error)]/25 bg-white px-2.5 text-[11.5px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
                >
                  {locale === "TH" ? "ลบ" : "Delete"}
                </button>
              </div>
            ) : null;

            return (
              <div key={upd.id} className="group/item relative">
                {/* Refined Circular Timeline Node aligned with the Date Header */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -left-7 sm:-left-8 top-[5px] h-[16px] w-[16px] sm:h-[17px] sm:w-[17px] rounded-full ring-[3px] ring-white transition-all duration-200 group-hover/item:scale-110 ${
                    isLatest
                      ? "bg-[var(--color-action)]"
                      : "bg-[#d4d8e0] group-hover/item:bg-[var(--color-action)]"
                  }`}
                />

                {/* Prominent Date Badge outside & above the card */}
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-[7px] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums transition-colors ${
                      isLatest
                        ? "bg-[var(--color-action)]/12 text-[var(--color-action)]"
                        : "bg-black/[0.06] text-[var(--color-secondary)] group-hover/item:bg-[var(--color-action)]/12 group-hover/item:text-[var(--color-action)]"
                    }`}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    {formattedDate}
                  </span>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectUpdate(upd)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectUpdate(upd);
                    }
                  }}
                  className="rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-4 sm:p-5 transition-all duration-200 hover:-translate-y-[2px] hover:border-[var(--color-action)]/45 hover:shadow-[0_14px_34px_-18px_rgba(29,108,226,0.22)] cursor-pointer text-left"
                >
                  {isSinglePhoto ? (
                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <div className="w-full sm:w-[230px] aspect-[16/10] shrink-0 overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)]">
                        <FullFrameImage
                          src={upd.images[0].dataUrl}
                          alt={upd.images[0].fileName}
                          imgClassName="transition-transform duration-300 group-hover/item:scale-[1.03]"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            {upd.sprintTitle && (
                              <span className="rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--color-action)]">
                                {upd.sprintTitle}
                              </span>
                            )}
                            <span className="text-[12px] text-[var(--color-text-muted)]">
                              {upd.authorName}
                            </span>
                          </div>
                          {actionButtons}
                        </div>
                        <h3 className="text-[16px] font-medium text-[var(--color-secondary)] group-hover/item:text-[var(--color-action)] transition-colors">
                          {upd.title}
                        </h3>
                        <p className="text-[13.5px] text-black/75 leading-relaxed whitespace-pre-line line-clamp-3">
                          {upd.summary}
                        </p>
                        <p className="pt-0.5 text-[12px] font-medium text-[var(--color-action)] opacity-0 group-hover/item:opacity-100 transition-opacity">
                          {locale === "TH" ? "ดูรายละเอียด →" : "View update →"}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          {upd.sprintTitle && (
                            <span className="rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--color-action)]">
                              {upd.sprintTitle}
                            </span>
                          )}
                          <span className="text-[12px] text-[var(--color-text-muted)]">
                            {upd.authorName}
                          </span>
                        </div>
                        {actionButtons}
                      </div>
                      <div>
                        <h3 className="text-[16px] font-medium text-[var(--color-secondary)] group-hover/item:text-[var(--color-action)] transition-colors">
                          {upd.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] text-black/75 leading-relaxed whitespace-pre-line">
                          {upd.summary}
                        </p>
                      </div>
                      {upd.images.length > 0 && (
                        <div
                          className={`grid gap-2.5 pt-1 ${
                            upd.images.length === 2
                              ? "grid-cols-2"
                              : "grid-cols-2 sm:grid-cols-3"
                          }`}
                        >
                          {upd.images.map((img) => (
                            <div
                              key={img.id}
                              className="aspect-[16/10] overflow-hidden rounded-[10px] border border-[var(--color-border-subtle)]"
                            >
                              <FullFrameImage
                                src={img.dataUrl}
                                alt={img.fileName}
                                imgClassName="transition-transform duration-300 group-hover/item:scale-[1.03]"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
