"use client";

import { useId, useState } from "react";
import { AdminCheckbox } from "../ui/AdminCheckbox";
import { AdminDialog } from "../ui/AdminDialog";
import { fillTemplate } from "../utils/admin-format";

/** Max length of the free-text suggestion sent with a rejection. */
export const ADMIN_REJECT_SUGGESTION_MAX = 500;

export interface AdminRejectDialogCopy {
  title: string;
  /** `{project}` = project title. */
  subtitle: string;
  reasonsHeading: string;
  suggestionsLabel: string;
  suggestionsPlaceholder: string;
  close: string;
  send: string;
  pickReason: string;
}

export interface AdminRejection<K extends string> {
  reasons: K[];
  suggestion: string;
}

interface AdminRejectDialogProps<K extends string> {
  projectTitle: string;
  reasons: { key: K; label: string }[];
  t: AdminRejectDialogCopy;
  onClose: () => void;
  onSend: (rejection: AdminRejection<K>) => void;
}

/**
 * "Reject & Comments" dialog shared by Project Approvals and Funding Requests
 * (built on AdminDialog: blurred backdrop, rounded-square × that scrolls away,
 * hidden scrollbar with soft edges). Multi-select reasons (action-blue ticks),
 * an optional suggestion (≤ 500 chars) and a blue Send button bottom-right
 * that needs at least one reason.
 */
export function AdminRejectDialog<K extends string>({
  projectTitle,
  reasons: options,
  t,
  onClose,
  onSend,
}: AdminRejectDialogProps<K>) {
  const [reasons, setReasons] = useState<K[]>([]);
  const [suggestion, setSuggestion] = useState("");
  const suggestionId = useId();

  const toggle = (reason: K, checked: boolean) =>
    setReasons((current) =>
      checked ? [...current, reason] : current.filter((item) => item !== reason)
    );

  const canSend = reasons.length > 0;

  return (
    <AdminDialog
      title={t.title}
      subtitle={fillTemplate(t.subtitle, { project: projectTitle })}
      closeLabel={t.close}
      onClose={onClose}
      footer={
        <>
          {!canSend && (
            <p className="mr-auto text-[12px] text-[var(--color-text-muted)]">{t.pickReason}</p>
          )}
          <button
            type="button"
            disabled={!canSend}
            onClick={() => onSend({ reasons, suggestion: suggestion.trim() })}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] bg-[var(--color-action)] px-6 text-[13px] font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-action-hover)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[var(--color-action)]"
          >
            {t.send}
          </button>
        </>
      }
    >
      <fieldset className="mt-5">
        <legend className="text-[13px] font-medium">{t.reasonsHeading}</legend>
        <ul className="mt-2 space-y-2">
          {options.map(({ key, label }) => {
            const checked = reasons.includes(key);
            return (
              <li key={key}>
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-[10px] border px-3 py-2.5 text-[13px] transition-colors duration-150 ${
                    checked
                      ? "border-[var(--color-action)]/40 bg-[var(--color-action)]/[0.06]"
                      : "border-[var(--color-border-subtle)] hover:border-[var(--color-secondary)]/30"
                  }`}
                >
                  <AdminCheckbox checked={checked} onChange={(next) => toggle(key, next)} />
                  {label}
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <label htmlFor={suggestionId} className="text-[13px] font-medium">
            {t.suggestionsLabel}
          </label>
          <span aria-live="polite" className="text-[11px] tabular-nums text-[var(--color-text-muted)]">
            {suggestion.length}/{ADMIN_REJECT_SUGGESTION_MAX}
          </span>
        </div>
        <textarea
          id={suggestionId}
          value={suggestion}
          maxLength={ADMIN_REJECT_SUGGESTION_MAX}
          onChange={(event) => setSuggestion(event.target.value.slice(0, ADMIN_REJECT_SUGGESTION_MAX))}
          placeholder={t.suggestionsPlaceholder}
          rows={4}
          className="mt-2 w-full resize-none rounded-[10px] border border-[var(--color-border-subtle)] px-3 py-2.5 text-[13px] outline-none transition-colors placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-action)]"
        />
      </div>
    </AdminDialog>
  );
}
