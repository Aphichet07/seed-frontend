"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import type { SupportedLocale } from "@/types/shared";

export type AuthGateReason =
  | "search"
  | "filter"
  | "interact"
  | "support"
  | "comment"
  | "nav"
  | "pagination";

interface AuthGateModalProps {
  open: boolean;
  reason?: AuthGateReason;
  locale: SupportedLocale;
  onClose: () => void;
}

const REASON_COPY: Record<
  AuthGateReason,
  {
    en: { title: string; body: string };
    th: { title: string; body: string };
  }
> = {
  search: {
    en: {
      title: "Sign in to search & filter projects",
      body: "Create a free SEEDS account or log in to search across verified student projects, apply filters, and save your favorite teams.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อค้นหาและกรองผลงาน",
      body: "สมัครสมาชิกหรือเข้าสู่ระบบ SEEDS เพื่อค้นหาผลงานนักศึกษา ใช้ตัวกรองหมวดหมู่ และบันทึกโปรเจกต์ที่คุณสนใจ",
    },
  },
  filter: {
    en: {
      title: "Sign in to filter & sort Explore",
      body: "Log in or sign up to filter by discipline, funding status, and sort through all verified KMUTT student projects.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อใช้ตัวกรองและจัดเรียงผลงาน",
      body: "เข้าสู่ระบบหรือสมัครสมาชิกเพื่อกรองผลงานตามสาขา สถานะการระดมทุน และจัดเรียงผลงานทั้งหมด",
    },
  },
  interact: {
    en: {
      title: "Sign in to like & bookmark projects",
      body: "Join SEEDS to show appreciation, bookmark inspiring student projects, and follow their sprint progress.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อกดถูกใจและติดตามผลงาน",
      body: "เข้าสู่ระบบหรือสมัครสมาชิกเพื่อกดถูกใจ บันทึกผลงาน และติดตามความคืบหน้าของทีมนักศึกษา",
    },
  },
  comment: {
    en: {
      title: "Sign in to join the conversation",
      body: "Log in or create an account to post comments, give feedback, and ask questions directly to the student creators.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อแสดงความคิดเห็น",
      body: "เข้าสู่ระบบหรือสมัครสมาชิกเพื่อคอมเมนต์ แลกเปลี่ยนไอเดีย และสอบถามทีมผู้พัฒนาผลงานโดยตรง",
    },
  },
  support: {
    en: {
      title: "Sign in to support this student team",
      body: "Log in or sign up to back verified KMUTT projects with micro-funding starting from 20 THB and track milestone receipts.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อร่วมสนับสนุนผลงานนี้",
      body: "เข้าสู่ระบบหรือสมัครสมาชิกเพื่อร่วมสนับสนุนทุนพัฒนาผลงานนักศึกษาเริ่มต้นเพียง 20 บาท พร้อมติดตามใบเสร็จทุก Milestone",
    },
  },
  nav: {
    en: {
      title: "Sign in to access Progress & Profile",
      body: "Log in or create a SEEDS account to follow project progress feeds, manage your profile, and publish your own student projects.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อใช้งานหน้าความคืบหน้าและโปรไฟล์",
      body: "เข้าสู่ระบบหรือสมัครสมาชิก SEEDS เพื่อติดตามหน้าความคืบหน้า จัดการโปรไฟล์ และสร้างผลงานของคุณเอง",
    },
  },
  pagination: {
    en: {
      title: "Sign in to explore more projects",
      body: "Guests can preview the first 20 curated projects. Log in or sign up for free to browse all pages and discover more KMUTT teams.",
    },
    th: {
      title: "เข้าสู่ระบบเพื่อดูผลงานเพิ่มเติม",
      body: "ผู้เยี่ยมชมสามารถดูผลงานแนะนำได้ 20 ผลงานแรก เข้าสู่ระบบหรือสมัครสมาชิกฟรีเพื่อเปิดดูผลงานหน้าถัดไปทั้งหมด",
    },
  },
};

/**
 * Clean, responsive Auth Gate Modal triggered when an unauthenticated guest
 * attempts to use gated Explore/Detail features (Search, Filter, Sort, Like,
 * Comment, or Support). Guides the visitor cleanly to `/login` or `/signup`.
 */
export function AuthGateModal({
  open,
  reason = "search",
  locale,
  onClose,
}: AuthGateModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const copy = locale === "TH" ? REASON_COPY[reason].th : REASON_COPY[reason].en;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-gate-title"
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/50 backdrop-blur-[3px] p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-[420px] max-h-[92dvh] overflow-y-auto rounded-[20px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-7 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)] animate-fade-in-slide"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row: Brand Mark + Close Button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[var(--color-action)]/10 text-[var(--color-action)]">
              <svg
                width="20"
                height="20"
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
            <span className="text-[12.5px] font-medium text-[var(--color-action)]">
              {locale === "TH" ? "สำหรับสมาชิก SEEDS" : "SEEDS Member Access"}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "TH" ? "ปิดหน้าต่าง" : "Close modal"}
            className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[8px] text-black/45 hover:bg-black/5 hover:text-black transition-colors cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Heading & Description */}
        <h2
          id="auth-gate-title"
          className="mt-4 text-[20px] font-medium leading-snug text-[var(--color-secondary)]"
        >
          {copy.title}
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-text-muted)]">
          {copy.body}
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <Link
            href="/login"
            className="inline-flex w-full sm:flex-1 items-center justify-center min-h-[44px] py-2.5 px-4 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
          >
            {locale === "TH" ? "เข้าสู่ระบบ" : "Log In"}
          </Link>
          <Link
            href="/signup"
            className="inline-flex w-full sm:flex-1 items-center justify-center min-h-[44px] py-2.5 px-4 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
          >
            {locale === "TH" ? "สมัครสมาชิก" : "Sign Up"}
          </Link>
        </div>

        {/* Continue Browsing Link */}
        <button
          type="button"
          onClick={onClose}
          className="mt-3.5 w-full text-center text-[12.5px] font-medium text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors cursor-pointer"
        >
          {locale === "TH"
            ? "ดูผลงานต่อโดยยังไม่เข้าสู่ระบบ"
            : "Continue browsing as guest"}
        </button>
      </div>
    </div>,
    document.body
  );
}
