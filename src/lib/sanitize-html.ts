/**
 * Strict allowlist HTML sanitizer & rich-text helpers for Jira PS-09 (SCRUM-79).
 * Prevents XSS by stripping scripts, event handlers, dangerous protocols, and
 * all non-allowlisted tags/attributes both on save and on render.
 */

const ALLOWED_TAGS = new Set([
  "h2",
  "h3",
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "ul",
  "ol",
  "li",
  "a",
  "blockquote",
  "code",
]);

const FORBIDDEN_WITH_CONTENT = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "svg",
  "math",
  "noscript",
  "template",
  "form",
  "input",
  "textarea",
  "select",
  "button",
]);

/**
 * Validates that a link URL uses a safe protocol (`http:`, `https:`, or `mailto:`).
 * Rejects `javascript:`, `data:`, `vbscript:`, etc.
 */
export function sanitizeLinkUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Reject control characters and whitespace tricks like "java\nscript:"
  const normalized = trimmed.replace(/[\u0000-\u001F\u007F\s]+/g, "");
  const lower = normalized.toLowerCase();

  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("data:")
  ) {
    return null;
  }

  // Allow relative anchors or standard http(s)/mailto; auto-prefix https:// for bare domains
  const candidate =
    lower.startsWith("http://") ||
    lower.startsWith("https://") ||
    lower.startsWith("mailto:")
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      parsed.protocol === "mailto:"
    ) {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeNode(node: Node, doc: Document): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return doc.createTextNode(node.textContent ?? "");
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const el = node as Element;
  const tag = el.tagName.toLowerCase();

  // Drop dangerous tags and all of their children completely
  if (FORBIDDEN_WITH_CONTENT.has(tag)) {
    return null;
  }

  // Convert <h1>..<h6> outside h2/h3 into h3, and <div> into <p>
  let targetTag = tag;
  if (tag === "h1") targetTag = "h2";
  else if (tag === "h4" || tag === "h5" || tag === "h6") targetTag = "h3";
  else if (tag === "div") targetTag = "p";

  // If tag is not allowlisted, unwrap its sanitized children
  if (!ALLOWED_TAGS.has(targetTag)) {
    const fragment = doc.createDocumentFragment();
    Array.from(el.childNodes).forEach((child) => {
      const cleanChild = sanitizeNode(child, doc);
      if (cleanChild) fragment.appendChild(cleanChild);
    });
    return fragment;
  }

  const cleanEl = doc.createElement(targetTag);

  // Only allow safe href on <a> tags; strip every other attribute (onclick, onerror, style, etc.)
  if (targetTag === "a") {
    const rawHref = el.getAttribute("href") ?? "";
    const safeHref = sanitizeLinkUrl(rawHref);
    if (safeHref) {
      cleanEl.setAttribute("href", safeHref);
      cleanEl.setAttribute("target", "_blank");
      cleanEl.setAttribute("rel", "noopener noreferrer nofollow");
    } else {
      // Unwrap invalid/unsafe link into plain text
      const fragment = doc.createDocumentFragment();
      Array.from(el.childNodes).forEach((child) => {
        const cleanChild = sanitizeNode(child, doc);
        if (cleanChild) fragment.appendChild(cleanChild);
      });
      return fragment;
    }
  }

  Array.from(el.childNodes).forEach((child) => {
    const cleanChild = sanitizeNode(child, doc);
    if (cleanChild) cleanEl.appendChild(cleanChild);
  });

  return cleanEl;
}

/**
 * Fallback regex-based sanitizer for SSR / non-DOM environments.
 */
function sanitizeHtmlFallback(rawHtml: string): string {
  return rawHtml
    .replace(
      /<\s*(script|style|iframe|object|embed|svg|math|form)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
      ""
    )
    .replace(/<\s*(script|style|iframe|object|embed|svg|math|form)[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript\s*:/gi, "");
}

/**
 * Sanitizes arbitrary HTML string using a strict allowlist to block XSS attacks.
 */
export function sanitizeRichTextHtml(rawHtml: string): string {
  if (!rawHtml) return "";

  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return sanitizeHtmlFallback(rawHtml).trim();
  }

  const parser = new DOMParser();
  const parsedDoc = parser.parseFromString(rawHtml, "text/html");
  const outDoc = document.implementation.createHTMLDocument("");
  const container = outDoc.createElement("div");

  Array.from(parsedDoc.body.childNodes).forEach((child) => {
    const cleanChild = sanitizeNode(child, outDoc);
    if (cleanChild) container.appendChild(cleanChild);
  });

  return container.innerHTML.trim();
}

/**
 * Converts legacy plain-text descriptions (without HTML tags) into clean `<p>`
 * blocks, then sanitizes the result so both legacy and rich-text records render
 * consistently.
 */
export function normalizeRichTextHtml(raw: string): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return "";

  const looksLikeHtml =
    /<\/?(h[1-6]|p|br|strong|b|em|i|u|ul|ol|li|a|blockquote|code|div|span|img|script|iframe|svg|style|object|embed|form)\b/i.test(
      trimmed
    );

  if (!looksLikeHtml) {
    const paragraphs = trimmed
      .split(/\n{2,}/)
      .map((para) => `<p>${escapeHtml(para).replace(/\n/g, "<br />")}</p>`)
      .join("");
    return sanitizeRichTextHtml(paragraphs);
  }

  return sanitizeRichTextHtml(trimmed);
}

/**
 * Extracts plain text from rich-text HTML for character counting & required validation.
 */
export function stripHtmlToText(html: string): string {
  if (!html) return "";

  if (typeof window !== "undefined" && typeof DOMParser !== "undefined") {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return (doc.body.textContent ?? "").replace(/\u00A0/g, " ").trim();
  }

  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
