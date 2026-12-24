import { DESIGN_TOKENS } from "@/styles/design-tokens";
import type { AdminCategorySlug } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";

const CATEGORY_COLORS: Record<string, string> = DESIGN_TOKENS.colors.category;

/**
 * Design-token colour for a category slug. Categories the palette does not
 * know yet (added later in the DB) fall back to the neutral text colour.
 */
export function getAdminCategoryColor(slug: AdminCategorySlug): string {
  return CATEGORY_COLORS[slug] ?? DESIGN_TOKENS.colors.secondary;
}

/** `categories.name_th` in Thai, `categories.name_en` otherwise. */
export function getAdminCategoryName(
  category: { nameEn: string; nameTh: string },
  locale: SupportedLocale
): string {
  return locale === "TH" ? category.nameTh : category.nameEn;
}
