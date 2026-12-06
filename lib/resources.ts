import { asLink, isFilled } from "@prismicio/client";
import type { ResourceDocument } from "#prismicio-types.js";
import { getModulePath } from "@/lib/module-routes";
import { createClient } from "@/prismicio";

export const RESOURCES_PATH = "/resources";
export const SWMS_SHIFT_CHECK_PDF_PATH =
  "/resources/downloads/swms-shift-check.pdf";
export const SWMS_ARTICLE_UID = "what-happens-when-a-swms-is-not-followed";
export const SWMS_ARTICLE_PATH = `${RESOURCES_PATH}/${SWMS_ARTICLE_UID}`;

export type RelatedReadingLink = {
  href: string;
  label: string;
  description: string;
};

export const SWMS_RELATED_READING: RelatedReadingLink[] = [
  {
    href: getModulePath("forms"),
    label: "Digital Safety Forms",
    description:
      "Build and deploy digital forms for pre-starts, sign-offs, and site checks.",
  },
  {
    href: getModulePath("training"),
    label: "Safety Training Management",
    description:
      "Deliver and track inductions, e-learning, and competency records.",
  },
  {
    href: getModulePath("inspections"),
    label: "Workplace Inspection Software",
    description:
      "Schedule, run, and track inspections from any device with a clear audit trail.",
  },
  {
    href: "/industry/construction",
    label: "Construction Safety Compliance",
    description:
      "See how Your Safety Portal supports WHS compliance on construction sites.",
  },
];

export function getResourcePath(uid: string): string {
  return `${RESOURCES_PATH}/${uid}`;
}

export async function getResourceDocuments(): Promise<ResourceDocument[]> {
  const client = createClient();
  return client.getAllByType("resource").catch(() => []);
}

export async function getResourceBySlug(
  slug: string,
): Promise<ResourceDocument | null> {
  const client = createClient();
  return client.getByUID("resource", slug).catch(() => null);
}

export function getResourcePdfUrl(resource: ResourceDocument): string | null {
  if (isFilled.link(resource.data.pdf_file)) {
    return asLink(resource.data.pdf_file);
  }

  if (resource.uid === SWMS_ARTICLE_UID) {
    return SWMS_SHIFT_CHECK_PDF_PATH;
  }

  return null;
}

export function formatResourceDate(value: string | null | undefined): string | null {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
