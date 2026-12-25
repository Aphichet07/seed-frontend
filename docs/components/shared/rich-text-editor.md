# Rich Text Editor & XSS Sanitizer Guide (PS-09)

Implements **Jira PS-09** (`SCRUM-78` Rich Text Editor + `SCRUM-79` HTML XSS Sanitization) with zero external editor dependencies.

## Files

| File | Responsibility |
| --- | --- |
| `src/lib/sanitize-html.ts` | Strict allowlist HTML sanitizer (`sanitizeRichTextHtml`), safe URL validator (`sanitizeLinkUrl`), legacy plain-text normalizer (`normalizeRichTextHtml`), and plain-text extractor (`stripHtmlToText`). |
| `src/components/shared/RichTextEditor.tsx` | WYSIWYG editor supporting Headings (`H2`, `H3`, `P`), Bold, Italic, Underline, Bullet & Numbered Lists, inline Link insertion, and sanitized paste handling. |
| `src/components/shared/RichTextContent.tsx` | Read-only renderer that always sanitizes HTML before rendering and shares the exact `.seeds-richtext` CSS class from `src/app/globals.css` so displayed output matches the editor. |
| `src/lib/ip-risk-detector.ts` | Mock AI IP-protection analyzer (`analyzeIpProtectionRisks`) checking for exposed API keys/secrets, proprietary formulas, external drive links, and personal contact PII. |
| `src/components/user/profile/projects/create/IpProtectionAdvisor.tsx` | Paired AI IP-Guard box under `RichTextEditor` that waits 10 seconds after typing stops (with countdown + instant "Check Now" button) and displays actionable IP-protection suggestions. |

## Security (SCRUM-79: XSS Prevention)

- **Allowed tags only:** `h2`, `h3`, `p`, `br`, `strong`, `b`, `em`, `i`, `u`, `ul`, `ol`, `li`, `a`, `blockquote`, `code`.
- **Stripped with content:** `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<math>`, `<form>`, `<input>`, `<button>`.
- **Stripped attributes:** All `on*` event handlers (`onclick`, `onerror`, `onload`), `style`, `class`, `id`, `data-*`.
- **Safe links:** Only `http://`, `https://`, and `mailto:` are allowed (`javascript:`, `data:`, `vbscript:` are rejected). Every `<a>` enforces `target="_blank" rel="noopener noreferrer nofollow"`.
- **Double defense:** Sanitization runs on paste, on edit/save, AND again on render inside `RichTextContent`.
