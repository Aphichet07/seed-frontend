"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { IpRiskAnalysisResult } from "@/lib/ip-risk-detector";
import { normalizeRichTextHtml, stripHtmlToText } from "@/lib/sanitize-html";
import { aiIpGuardService } from "@/services/user/ai-ip-guard.service";
import type { SupportedLocale } from "@/types/shared";

interface IpProtectionAdvisorProps {
  /** Rich-text HTML from the project description editor */
  descriptionHtml: string;
  locale: SupportedLocale;
  /** Idle wait duration in seconds before auto-analyzing (default 10s) */
  idleDelaySeconds?: number;
  /** Replaces the editor content with the AI-rewritten safe version */
  onApplySafeVersion?: (safeHtml: string) => void;
}

type AdvisorState = "idle" | "waiting" | "analyzing" | "ready";

/**
 * AI IP-Protection Suggestion Box paired with `RichTextEditor`.
 * Automatically analyzes the user's description 10 seconds after they finish
 * typing, warns about potential idea-theft / IP leaks, and offers an AI-rewritten
 * safe version that can be applied in one click.
 */
export function IpProtectionAdvisor({
  descriptionHtml,
  locale,
  idleDelaySeconds = 10,
  onApplySafeVersion,
}: IpProtectionAdvisorProps) {
  const plainText = useMemo(
    () => stripHtmlToText(descriptionHtml),
    [descriptionHtml]
  );

  const [state, setState] = useState<AdvisorState>("idle");
  const [countdown, setCountdown] = useState(idleDelaySeconds);
  const [result, setResult] = useState<IpRiskAnalysisResult | null>(null);
  const [copiedRewrite, setCopiedRewrite] = useState(false);
  const [appliedRewrite, setAppliedRewrite] = useState(false);
  const requestSeqRef = useRef(0);

  const runAnalysisNow = async (textToCheck: string) => {
    const seq = ++requestSeqRef.current;
    setState("analyzing");
    setAppliedRewrite(false);
    try {
      const analysis = await aiIpGuardService.analyzeDescription({
        text: textToCheck,
        locale,
      });
      if (seq !== requestSeqRef.current) return;
      setResult(analysis);
      setState("ready");
    } catch {
      if (seq !== requestSeqRef.current) return;
      setState("idle");
    }
  };

  useEffect(() => {
    if (plainText.length < 12) {
      requestSeqRef.current += 1;
      setState("idle");
      setResult(null);
      setCountdown(idleDelaySeconds);
      return;
    }

    setState("waiting");
    setCountdown(idleDelaySeconds);
    setAppliedRewrite(false);

    const intervalId = window.setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      window.clearInterval(intervalId);
      void runAnalysisNow(plainText);
    }, idleDelaySeconds * 1000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plainText, locale, idleDelaySeconds]);

  const handleCopyRewrite = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRewrite(true);
      window.setTimeout(() => setCopiedRewrite(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleApplyRewrite = (text: string) => {
    if (!onApplySafeVersion) return;
    onApplySafeVersion(normalizeRichTextHtml(text));
    setAppliedRewrite(true);
  };

  const badgeTone =
    state === "ready" && result
      ? result.riskLevel === "high"
        ? "bg-[var(--color-status-error)]/10 text-[var(--color-status-error)]"
        : result.riskLevel === "medium" || result.riskLevel === "low"
          ? "bg-[var(--color-status-pending)]/15 text-[#9a5800]"
          : "bg-[var(--color-status-success)]/12 text-[#008a00]"
      : "bg-[var(--color-action)]/10 text-[var(--color-action)]";

  return (
    <div className="mt-3 rounded-[14px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-4 space-y-3">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-action)]/10 text-[var(--color-action)]">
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
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[13.5px] font-medium text-[var(--color-secondary)] leading-tight">
              {locale === "TH"
                ? "AI ตรวจสอบความเสี่ยงการถูกขโมยไอเดีย (IP Guard)"
                : "AI IP-Protection Advisor"}
            </p>
            <p className="text-[11.5px] text-[var(--color-text-muted)]">
              {locale === "TH"
                ? "วิเคราะห์ข้อความอัตโนมัติหลังหยุดพิมพ์ 10 วินาที เพื่อเตือนข้อมูลลับหรือเสี่ยงถูกคัดลอก"
                : "Automatically scans 10s after you stop typing for idea-theft or sensitive data risks."}
            </p>
          </div>
        </div>

        {/* Status / Manual Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          {state === "waiting" && (
            <>
              <span
                className={`rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium tabular-nums ${badgeTone}`}
              >
                {locale === "TH"
                  ? `รอตรวจใน ${countdown} วิ`
                  : `Scanning in ${countdown}s`}
              </span>
              <button
                type="button"
                onClick={() => void runAnalysisNow(plainText)}
                className="h-[26px] px-2.5 rounded-[7px] border border-[var(--color-border-subtle)] bg-white text-[11.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
              >
                {locale === "TH" ? "ตรวจทันที" : "Check Now"}
              </button>
            </>
          )}

          {state === "analyzing" && (
            <span
              className={`rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium ${badgeTone}`}
            >
              {locale === "TH" ? "กำลังวิเคราะห์..." : "Analyzing..."}
            </span>
          )}

          {state === "ready" && result && (
            <span
              className={`rounded-[6px] px-2.5 py-0.5 text-[11.5px] font-medium ${badgeTone}`}
            >
              {result.riskLevel === "safe"
                ? locale === "TH"
                  ? "ปลอดภัย"
                  : "Looks Safe"
                : result.riskLevel === "high"
                  ? locale === "TH"
                    ? "ความเสี่ยงสูง"
                    : "High Risk"
                  : locale === "TH"
                    ? "ควรตรวจสอบ"
                    : "Review Suggested"}
            </span>
          )}
        </div>
      </div>

      {/* Body Content */}
      {state === "idle" && (
        <p className="text-[12.5px] text-[var(--color-text-muted)] leading-relaxed">
          {locale === "TH"
            ? "พิมพ์รายละเอียดผลงานด้านบนอย่างน้อย 12 ตัวอักษร แล้วหยุดพิมพ์ 10 วินาที AI จะช่วยตรวจหาสูตรลับ, API Key, หรือข้อมูลที่เสี่ยงต่อการถูกขโมยไอเดียพร้อมเรียบเรียงข้อความใหม่ให้ปลอดภัย"
            : "Type your project description above (12+ chars) and pause for 10 seconds. AI will check for exposed secrets or proprietary details and suggest a safe rewrite."}
        </p>
      )}

      {state === "ready" && result && result.findings.length === 0 && (
        <div className="rounded-[10px] border border-[var(--color-status-success)]/30 bg-[var(--color-status-success)]/8 px-3.5 py-2.5 text-[12.5px] text-[#007a00] leading-relaxed">
          {locale === "TH"
            ? "✓ ไม่พบข้อมูลลับหรือข้อความที่เสี่ยงต่อการถูกขโมยไอเดีย รายละเอียดของคุณเหมาะสมสำหรับการเผยแพร่แล้ว"
            : "✓ No exposed secrets, private contacts, or high-risk IP leaks detected. Your description looks safe to share."}
        </div>
      )}

      {state === "ready" && result && result.findings.length > 0 && (
        <div className="space-y-2.5">
          {result.findings.map((item) => {
            const borderTone =
              item.severity === "high"
                ? "border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/[0.04]"
                : "border-[var(--color-status-pending)]/40 bg-[var(--color-status-pending)]/[0.06]";
            const titleTone =
              item.severity === "high"
                ? "text-[var(--color-status-error)]"
                : "text-[#9a5800]";

            return (
              <div
                key={item.id}
                className={`rounded-[10px] border px-3.5 py-2.5 space-y-1 ${borderTone}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={`text-[13px] font-medium ${titleTone}`}>
                    {item.title}
                  </p>
                  <code className="rounded bg-black/[0.06] px-1.5 py-0.5 text-[11px] text-black/70">
                    {item.matchedHint}
                  </code>
                </div>
                <p className="text-[12.5px] text-black/75 leading-relaxed">
                  {item.suggestion}
                </p>
              </div>
            );
          })}

          {/* AI Safe Rewrite Box */}
          {result.rewrittenSafeText && (
            <div className="rounded-[12px] border border-[var(--color-status-success)]/35 bg-white p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-[#007a00]">
                  {locale === "TH"
                    ? "✓ ข้อความที่ AI เรียบเรียงใหม่ให้ปลอดภัยแล้ว"
                    : "✓ AI Safe Rewrite Suggestion"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyRewrite(result.rewrittenSafeText!)
                    }
                    className="h-[28px] px-2.5 rounded-[7px] border border-[var(--color-border-subtle)] bg-white text-[11.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
                  >
                    {copiedRewrite
                      ? locale === "TH"
                        ? "✓ คัดลอกแล้ว"
                        : "✓ Copied"
                      : locale === "TH"
                        ? "คัดลอก"
                        : "Copy"}
                  </button>
                  {onApplySafeVersion && (
                    <button
                      type="button"
                      onClick={() =>
                        handleApplyRewrite(result.rewrittenSafeText!)
                      }
                      className="h-[28px] px-3 rounded-[7px] bg-[var(--color-action)] text-[11.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer"
                    >
                      {appliedRewrite
                        ? locale === "TH"
                          ? "✓ นำไปใช้แล้ว"
                          : "✓ Applied"
                        : locale === "TH"
                          ? "ใช้ข้อความนี้แทน"
                          : "Apply Safe Version"}
                    </button>
                  )}
                </div>
              </div>
              <p className="rounded-[8px] bg-[#f7f9fc] px-3 py-2.5 text-[13px] text-[var(--color-secondary)] leading-relaxed whitespace-pre-line">
                {result.rewrittenSafeText}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
