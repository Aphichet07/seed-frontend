"use client";

import { useEffect, useRef, useState } from "react";
import {
  normalizeRichTextHtml,
  sanitizeLinkUrl,
  sanitizeRichTextHtml,
  stripHtmlToText,
} from "@/lib/sanitize-html";
import type { SupportedLocale } from "@/types/shared";

interface RichTextEditorProps {
  id?: string;
  value: string;
  onChange: (sanitizedHtml: string) => void;
  placeholder?: string;
  locale: SupportedLocale;
  maxChars?: number;
  hasError?: boolean;
}

/**
 * Clean, zero-dependency WYSIWYG Rich Text Editor for Jira PS-09 (SCRUM-78).
 * Supports Headings (H2, H3), Bold, Italic, Underline, Bullet & Numbered Lists,
 * and safe external Links, with automatic XSS sanitization on edit & paste.
 */
export function RichTextEditor({
  id,
  value,
  onChange,
  placeholder,
  locale,
  maxChars = 2000,
  hasError = false,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const lastEmittedRef = useRef<string>("");
  const savedRangeRef = useRef<Range | null>(null);

  const [isEmpty, setIsEmpty] = useState(true);
  const [linkBarOpen, setLinkBarOpen] = useState(false);
  const [linkUrlInput, setLinkUrlInput] = useState("");
  const [linkError, setLinkError] = useState<string | null>(null);
  const [xssStrippedNotice, setXssStrippedNotice] = useState(false);

  // Sync external value changes (e.g. Edit Project hydration or Reset) into contentEditable
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value === lastEmittedRef.current) return;

    const normalized = value ? normalizeRichTextHtml(value) : "";
    el.innerHTML = normalized;
    lastEmittedRef.current = normalized;
    setIsEmpty(stripHtmlToText(normalized).length === 0);
  }, [value]);

  const emitChange = () => {
    const el = editorRef.current;
    if (!el) return;
    const rawHtml = el.innerHTML;
    const textOnly = stripHtmlToText(rawHtml);

    if (!textOnly) {
      // Clear residual empty <h2>/<h3>/<b> wrappers so typing starts fresh at default 14px
      if (el.innerHTML !== "") {
        el.innerHTML = "";
      }
      lastEmittedRef.current = "";
      setIsEmpty(true);
      onChange("");
      return;
    }

    const sanitized = sanitizeRichTextHtml(rawHtml);
    lastEmittedRef.current = sanitized;
    setIsEmpty(false);
    onChange(sanitized);
  };

  const runCommand = (command: string, arg?: string) => {
    editorRef.current?.focus();
    try {
      document.execCommand(command, false, arg);
    } catch {
      // Ignore unsupported browser commands
    }
    emitChange();
  };

  const handleOpenLinkBar = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
    setLinkError(null);
    setLinkUrlInput("");
    setLinkBarOpen((prev) => !prev);
  };

  const handleApplyLink = () => {
    const safeUrl = sanitizeLinkUrl(linkUrlInput);
    if (!safeUrl) {
      setLinkError(
        locale === "TH"
          ? "กรุณากรอก URL ที่ถูกต้อง (http:// หรือ https://)"
          : "Please enter a valid http:// or https:// URL."
      );
      return;
    }

    const el = editorRef.current;
    if (!el) return;
    el.focus();

    const sel = window.getSelection();
    if (sel && savedRangeRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }

    const selectedText = sel?.toString().trim() ?? "";
    if (selectedText) {
      document.execCommand("createLink", false, safeUrl);
    } else {
      // Insert clickable link directly when no text is selected
      const safeAnchorHtml = `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer nofollow">${safeUrl}</a> `;
      document.execCommand("insertHTML", false, safeAnchorHtml);
    }

    // Ensure every inserted link has safe target/rel attributes
    el.querySelectorAll("a").forEach((anchor) => {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer nofollow");
    });

    setLinkBarOpen(false);
    setLinkUrlInput("");
    setLinkError(null);
    savedRangeRef.current = null;
    emitChange();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const htmlData = e.clipboardData.getData("text/html");
    const textData = e.clipboardData.getData("text/plain");

    // If plain text itself looks like raw HTML/XSS markup (e.g. copied from a code block,
    // chat bubble, or text editor), sanitize `textData` directly so `<script>` / `<img onerror>`
    // are stripped cleanly instead of preserved as escaped `<code>&lt;script&gt;...</code>`.
    const plainLooksLikeRawHtml = /<[a-z!/][^>]*>/i.test(textData);
    const rawSource = plainLooksLikeRawHtml ? textData : htmlData || textData;

    const hasDangerousMarkup =
      /<\s*(script|iframe|object|embed|svg|style|form|img)\b|\son[a-z]+\s*=|javascript\s*:/i.test(
        rawSource
      );

    let safeToInsert: string;
    if (plainLooksLikeRawHtml) {
      safeToInsert = sanitizeRichTextHtml(textData);
    } else if (htmlData) {
      safeToInsert = sanitizeRichTextHtml(htmlData);
    } else {
      safeToInsert = normalizeRichTextHtml(textData);
    }

    if (hasDangerousMarkup) {
      setXssStrippedNotice(true);
      window.setTimeout(() => setXssStrippedNotice(false), 3500);
    }

    if (safeToInsert) {
      try {
        document.execCommand("insertHTML", false, safeToInsert);
      } catch {
        document.execCommand("insertText", false, stripHtmlToText(safeToInsert));
      }
    }
    emitChange();
  };

  const plainCharCount = stripHtmlToText(value).length;
  const isNearLimit = plainCharCount > maxChars;

  const toolBtnClass =
    "inline-flex items-center justify-center h-[30px] min-w-[30px] px-2 rounded-[7px] text-[12.5px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.07] active:bg-black/[0.12] transition-colors cursor-pointer select-none";

  return (
    <div
      className={`mt-1.5 rounded-[12px] border bg-white overflow-hidden transition-all focus-within:ring-2 ${
        hasError
          ? "border-[var(--color-status-error)] focus-within:border-[var(--color-status-error)] focus-within:ring-[var(--color-status-error)]/15"
          : "border-[var(--color-border-subtle)] focus-within:border-[var(--color-action)] focus-within:ring-[var(--color-action)]/15"
      }`}
    >
      {/* Formatting Toolbar */}
      <div
        role="toolbar"
        aria-label={locale === "TH" ? "เครื่องมือจัดรูปแบบข้อความ" : "Formatting toolbar"}
        className="flex flex-wrap items-center gap-1 border-b border-[var(--color-border-subtle)]/75 bg-[#fafbfd] px-2.5 py-1.5"
      >
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("formatBlock", "H2");
          }}
          title={locale === "TH" ? "หัวข้อหลัก (H2)" : "Heading 2"}
          className={toolBtnClass}
        >
          H2
        </button>
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("formatBlock", "H3");
          }}
          title={locale === "TH" ? "หัวข้อย่อย (H3)" : "Heading 3"}
          className={toolBtnClass}
        >
          H3
        </button>
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("formatBlock", "P");
          }}
          title={locale === "TH" ? "ข้อความปกติ" : "Paragraph"}
          className={toolBtnClass}
        >
          P
        </button>

        <span
          aria-hidden="true"
          className="mx-1 h-4 w-[1px] bg-[var(--color-border-subtle)]"
        />

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("bold");
          }}
          title={locale === "TH" ? "ตัวหนา (Ctrl+B)" : "Bold (Ctrl+B)"}
          className={`${toolBtnClass} font-bold`}
        >
          B
        </button>
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("italic");
          }}
          title={locale === "TH" ? "ตัวเอียง (Ctrl+I)" : "Italic (Ctrl+I)"}
          className={`${toolBtnClass} italic`}
        >
          I
        </button>
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("underline");
          }}
          title={locale === "TH" ? "ขีดเส้นใต้ (Ctrl+U)" : "Underline (Ctrl+U)"}
          className={`${toolBtnClass} underline`}
        >
          U
        </button>

        <span
          aria-hidden="true"
          className="mx-1 h-4 w-[1px] bg-[var(--color-border-subtle)]"
        />

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("insertUnorderedList");
          }}
          title={locale === "TH" ? "รายการแบบจุด" : "Bullet List"}
          className={toolBtnClass}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="8" x2="21" y1="6" y2="6" />
            <line x1="8" x2="21" y1="12" y2="12" />
            <line x1="8" x2="21" y1="18" y2="18" />
            <line x1="3" x2="3.01" y1="6" y2="6" />
            <line x1="3" x2="3.01" y1="12" y2="12" />
            <line x1="3" x2="3.01" y1="18" y2="18" />
          </svg>
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("insertOrderedList");
          }}
          title={locale === "TH" ? "รายการแบบตัวเลข" : "Numbered List"}
          className={toolBtnClass}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="10" x2="21" y1="6" y2="6" />
            <line x1="10" x2="21" y1="12" y2="12" />
            <line x1="10" x2="21" y1="18" y2="18" />
            <path d="M4 6h1v4" />
            <path d="M4 10h2" />
            <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
          </svg>
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            handleOpenLinkBar();
          }}
          title={locale === "TH" ? "แทรกลิงก์" : "Insert Link"}
          className={`${toolBtnClass} ${
            linkBarOpen ? "bg-[var(--color-action)]/12 text-[var(--color-action)]" : ""
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            runCommand("removeFormat");
          }}
          title={locale === "TH" ? "ล้างรูปแบบข้อความ" : "Clear formatting"}
          className={`${toolBtnClass} ml-auto text-[11.5px] text-[var(--color-text-muted)]`}
        >
          {locale === "TH" ? "ล้างรูปแบบ" : "Clear"}
        </button>
      </div>

      {/* Inline Insert Link Bar */}
      {linkBarOpen && (
        <div className="border-b border-[var(--color-border-subtle)]/75 bg-[#f4f7fc] px-3 py-2 space-y-1.5">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={linkUrlInput}
              onChange={(e) => {
                setLinkUrlInput(e.target.value);
                setLinkError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleApplyLink();
                } else if (e.key === "Escape") {
                  setLinkBarOpen(false);
                }
              }}
              placeholder="https://example.com"
              className="flex-1 h-[34px] rounded-[8px] border border-[var(--color-border-subtle)] bg-white px-3 text-[13px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)]"
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleApplyLink}
                className="h-[34px] px-3.5 rounded-[8px] bg-[var(--color-action)] text-[12.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer"
              >
                {locale === "TH" ? "แทรกลิงก์" : "Add Link"}
              </button>
              <button
                type="button"
                onClick={() => setLinkBarOpen(false)}
                className="h-[34px] px-3 rounded-[8px] border border-[var(--color-border-subtle)] bg-white text-[12.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 cursor-pointer"
              >
                {locale === "TH" ? "ยกเลิก" : "Cancel"}
              </button>
            </div>
          </div>
          {linkError && (
            <p className="text-[12px] font-normal text-[var(--color-status-error)]">
              {linkError}
            </p>
          )}
        </div>
      )}

      {/* Editable Content Surface (shares exact `.seeds-richtext` styling with Project Detail) */}
      <div className="relative">
        {isEmpty && placeholder && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-3 text-[14px] text-black/40 leading-relaxed select-none"
          >
            {placeholder}
          </div>
        )}
        <div
          id={id}
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          onInput={emitChange}
          onBlur={emitChange}
          onPaste={handlePaste}
          className="seeds-richtext min-h-[150px] max-h-[380px] overflow-y-auto px-4 py-3 text-[14px] font-normal text-[var(--color-secondary)] focus:outline-none"
        />
      </div>

      {/* Subtle Footer Hint */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border-subtle)]/60 bg-[#fafbfd] px-3.5 py-1.5 text-[11.5px] text-[var(--color-text-muted)]">
        <span
          className={
            xssStrippedNotice ? "text-[#9a5800] font-medium" : undefined
          }
        >
          {xssStrippedNotice
            ? locale === "TH"
              ? "ตรวจพบและลบโค้ดที่ไม่ปลอดภัย (XSS) ออกอัตโนมัติแล้ว"
              : "Unsafe script/HTML tags were stripped automatically."
            : locale === "TH"
              ? "รองรับหัวข้อ ตัวหนา รายการ และลิงก์ (กรอง XSS อัตโนมัติ)"
              : "Supports headings, bold, lists & links (auto XSS-sanitized)"}
        </span>
        <span
          className={`tabular-nums ${
            isNearLimit ? "text-[var(--color-status-error)] font-medium" : ""
          }`}
        >
          {plainCharCount.toLocaleString()} / {maxChars.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
