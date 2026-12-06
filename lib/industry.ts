import type { IndustryDocument } from "#prismicio-types.js";
import { createClient } from "@/prismicio";

export function getIndustryPath(uid: string): string {
  return `/industry/${uid}`;
}

/** Normalize a tile title or UID into a comparable slug. */
export function slugifyIndustryLabel(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getIndustryDocuments(): Promise<IndustryDocument[]> {
  const client = createClient();
  return client.getAllByType("industry").catch(() => []);
}

export async function getIndustryBySlug(
  slug: string,
): Promise<IndustryDocument | null> {
  const client = createClient();
  return client.getByUID("industry", slug).catch(() => null);
}

/**
 * Match a homepage tile title to a published Industry document UID.
 * Prefers exact UID match from the slugified title.
 */
export function resolveIndustryUidFromTitle(
  title: string,
  industries: IndustryDocument[],
): string | null {
  const normalizedTitle = slugifyIndustryLabel(title);
  if (!normalizedTitle) return null;

  const byUid = industries.find((doc) => doc.uid === normalizedTitle);
  if (byUid) return byUid.uid;

  const byDocTitle = industries.find((doc) => {
    const docTitle = doc.data.title?.trim() ?? "";
    return slugifyIndustryLabel(docTitle) === normalizedTitle;
  });

  return byDocTitle?.uid ?? null;
}
