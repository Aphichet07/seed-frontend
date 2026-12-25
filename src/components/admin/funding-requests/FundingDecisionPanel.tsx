"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AdminCheckbox } from "../shared/ui/AdminCheckbox";
import { DecisionStatus, PublishButton, RejectButton } from "../shared/review/AdminReviewActions";
import { useAdminReview } from "../shared/review/AdminReviewProvider";

export interface FundingDecisionCopy {
  microFundingTitle: string;
  /** Already filled with the minimum pledge. */
  microFundingCaption: string;
  reject: string;
  publish: string;
  published: string;
  publishedWithFunding: string;
  rejected: string;
  rejectedNote: string;
}

/**
 * End of a funding review pane: the micro-funding switch, then Reject /
 * Publish (or the decision line once decided). The rest of the pane is
 * rendered on the server; only this part runs in the browser.
 *
 * Micro-funding is unchecked by default — the admin decides. Pressing
 * Publish without it ticked highlights the box instead of publishing:
 * scrolls it into view, focuses its checkbox, turns red (border, tint and
 * glow) and gives a small shake ("highlight instead of a hint").
 */
export function FundingDecisionPanel({
  id,
  projectTitle,
  t,
}: {
  id: string;
  projectTitle: string;
  t: FundingDecisionCopy;
}) {
  const { decisionOf, update, requestReject } = useAdminReview();
  const decision = decisionOf(id);
  const decided = decision.status !== "pending";

  const microFundingRef = useRef<HTMLLabelElement>(null);
  const microFundingTitleId = useId();
  const [needsAttention, setNeedsAttention] = useState(false);
  useEffect(() => {
    if (!needsAttention) return;
    const timer = window.setTimeout(() => setNeedsAttention(false), 1800);
    return () => window.clearTimeout(timer);
  }, [needsAttention]);
  // Ticking the box clears the highlight straight away.
  if (needsAttention && decision.microFunding) setNeedsAttention(false);

  const highlightMicroFunding = () => {
    const box = microFundingRef.current;
    if (!box) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    box.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    setNeedsAttention(true);
    if (!reduceMotion && typeof box.animate === "function") {
      box.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-6px)" },
          { transform: "translateX(5px)" },
          { transform: "translateX(-3px)" },
          { transform: "translateX(2px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 420, easing: "ease-out" },
      );
    }
  };

  return (
    <>
      <label
        ref={microFundingRef}
        className={`relative flex items-start gap-3 rounded-[12px] border p-4 transition-[border-color,background-color,box-shadow] duration-300 ${
          needsAttention
            ? "border-[var(--color-status-error)] bg-[var(--color-status-error)]/[0.08] shadow-[0_0_0_4px_rgba(255,0,0,0.14)]"
            : "border-[var(--color-action)]/30 bg-[var(--color-action)]/[0.06]"
        } ${decided ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      >
        <AdminCheckbox
          checked={decision.microFunding}
          onChange={(next) => !decided && update(id, { microFunding: next })}
          className="mt-0.5"
        />
        <span>
          <span id={microFundingTitleId} className="block text-[13px] font-medium">
            {t.microFundingTitle}
          </span>
          <span className="mt-0.5 block text-[12px] text-[var(--color-text-muted)]">
            {t.microFundingCaption}
          </span>
        </span>
      </label>

      {/*
        Actions sit at the very end of the content (not pinned): the admin
        reaches Reject / Publish only after scrolling through the whole request.
      */}
      <footer className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5">
        {decision.status === "pending" ? (
          <>
            <RejectButton label={t.reject} onClick={() => requestReject(id, projectTitle)} />
            <PublishButton
              label={t.publish}
              locked={!decision.microFunding}
              describedBy={microFundingTitleId}
              onClick={
                decision.microFunding
                  ? () => update(id, { status: "published" })
                  : highlightMicroFunding
              }
            />
          </>
        ) : (
          <DecisionStatus
            status={decision.status}
            label={decision.status === "published" ? t.published : t.rejected}
            note={decision.status === "published" ? t.publishedWithFunding : t.rejectedNote}
          />
        )}
      </footer>
    </>
  );
}
