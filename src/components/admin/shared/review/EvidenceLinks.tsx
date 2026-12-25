import type { AdminProjectLinkDto } from "@/types/admin/project-approvals";
import { AdminIcon } from "../../shell/AdminIcons";
import { fillTemplate } from "../utils/admin-format";

/** Copy of the Evidence Links section (same keys on both review pages). */
export interface AdminEvidenceLinksCopy {
  heading: string;
  video: string;
  videoHint: string;
  evidence: string;
  evidenceHint: string;
  design: string;
  designHint: string;
  missing: string;
  /** `{label}` */
  open: string;
}

/** The three link fields of the creator's submit form, and the `link_type`s each holds. */
const LINK_GROUPS: {
  key: "video" | "evidence" | "design";
  types: AdminProjectLinkDto["linkType"][];
  wide?: boolean;
}[] = [
  { key: "video", types: ["video"], wide: true },
  { key: "evidence", types: ["github", "demo", "website"] },
  { key: "design", types: ["figma"] },
];

/**
 * One evidence field, laid out like the creator's form: label + hint
 * ("Evidence Link (GitHub Repo / Deployed URL)"), then each link in an
 * input-shaped box that opens in a new tab, or "Not provided".
 */
function EvidenceLinkField({
  label,
  hint,
  links,
  t,
  className = "",
}: {
  label: string;
  hint: string;
  links: AdminProjectLinkDto[];
  t: AdminEvidenceLinksCopy;
  className?: string;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <p className="text-[12px] font-medium">
        {label} <span className="font-normal text-[var(--color-text-muted)]">({hint})</span>
      </p>
      {links.length === 0 ? (
        <p className="mt-1.5 flex h-10 items-center rounded-[10px] border border-dashed border-[var(--color-border-subtle)] px-3 text-[12px] text-[var(--color-text-muted)]">
          {t.missing}
        </p>
      ) : (
        <ul className="mt-1.5 space-y-1.5">
          {links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={fillTemplate(t.open, { label })}
                className="flex h-10 min-w-0 items-center gap-2 rounded-[10px] border border-[var(--color-border-subtle)] px-3 text-[12px] text-[var(--color-action)] transition-[border-color,background-color] duration-200 hover:border-[var(--color-action)]/50 hover:bg-[var(--color-action)]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]/40"
              >
                <span className="truncate">{link.url.replace(/^https?:\/\//, "")}</span>
                <AdminIcon name="externalLink" className="ml-auto h-3.5 w-3.5 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Evidence Links section (`project_links`), shared by Project Approvals and
 * Funding Requests (rendered on the server): the creator's three form fields —
 * presentation video (full width), evidence and design / prototype side by side.
 */
export function EvidenceLinks({
  links,
  t,
}: {
  links: AdminProjectLinkDto[];
  t: AdminEvidenceLinksCopy;
}) {
  return (
    <section className="space-y-3">
      <h3 className="text-[13px] font-medium">{t.heading}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {LINK_GROUPS.map((group) => (
          <EvidenceLinkField
            key={group.key}
            label={t[group.key]}
            hint={t[`${group.key}Hint`]}
            links={links.filter((link) => group.types.includes(link.linkType))}
            t={t}
            className={group.wide ? "sm:col-span-2" : ""}
          />
        ))}
      </div>
    </section>
  );
}
