import { isFilled, type RichTextField } from "@prismicio/client";
import type { ResourceDocumentDataArticleSectionItem } from "#prismicio-types.js";

export type ResourceSection = {
  id: string;
  title: string | null;
  content: RichTextField;
};

export function slugifySectionId(value: string, index: number): string {
  const base = value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return base || `section-${index + 1}`;
}

export function normalizeResourceSections(
  sections: ResourceDocumentDataArticleSectionItem[] | null | undefined,
): ResourceSection[] {
  const usedIds = new Set<string>();

  return (sections ?? [])
    .map((section, index) => {
      const title = section.section_title?.trim() || null;
      const hasContent = isFilled.richText(section.section_content);
      if (!title && !hasContent) return null;

      let id = slugifySectionId(title ?? `section-${index + 1}`, index);
      if (usedIds.has(id)) {
        id = `${id}-${index + 1}`;
      }
      usedIds.add(id);

      return {
        id,
        title,
        content: section.section_content,
      };
    })
    .filter((section): section is ResourceSection => section !== null);
}
