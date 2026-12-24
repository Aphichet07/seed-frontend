"use client";

import { useMemo } from "react";
import { normalizeRichTextHtml } from "@/lib/sanitize-html";

interface RichTextContentProps {
  html: string;
  className?: string;
}

/**
 * Renders rich-text project descriptions using the exact same `.seeds-richtext`
 * typography rules as `RichTextEditor`, while always sanitizing HTML against XSS
 * (Jira PS-09: SCRUM-78 + SCRUM-79).
 */
export function RichTextContent({
  html,
  className = "",
}: RichTextContentProps) {
  const safeHtml = useMemo(() => normalizeRichTextHtml(html), [html]);

  if (!safeHtml) return null;

  return (
    <div
      className={`seeds-richtext ${className}`}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
