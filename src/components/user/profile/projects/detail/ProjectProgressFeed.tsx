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
        <div className="mt-4 space-y-4">
          {updates.map((upd) => {
            const isSinglePhoto = upd.images.length === 1;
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
              <div
                key={upd.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectUpdate(upd)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectUpdate(upd);
                  }
                }}
                className="group rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-4 sm:p-5 hover:border-black/30 hover:shadow-[0_10px_28px_-16px_rgba(15,23,42,0.18)] transition-all cursor-pointer text-left"
              >
                {isSinglePhoto ? (
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <div className="w-full sm:w-[230px] aspect-[16/10] shrink-0 overflow-hidden rounded-[12px] border border-[var(--color-border-subtle)]">
                      <FullFrameImage
                        src={upd.images[0].dataUrl}
                        alt={upd.images[0].fileName}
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
                            {upd.authorName} ·{" "}
                            {new Date(upd.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        {actionButtons}
                      </div>
                      <h3 className="text-[16px] font-medium text-[var(--color-secondary)]">
                        {upd.title}
                      </h3>
                      <p className="text-[13.5px] text-black/75 leading-relaxed whitespace-pre-line">
                        {upd.summary}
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
                          {upd.authorName} ·{" "}
                          {new Date(upd.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {actionButtons}
                    </div>
                    <div>
                      <h3 className="text-[16px] font-medium text-[var(--color-secondary)]">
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
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
