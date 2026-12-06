import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { JsonLd } from "@/components/resources/json-ld";
import { ResourcePageContent } from "@/components/resources/resource-page-content";
import { buildResourceJsonLd } from "@/lib/resource-json-ld";
import { normalizeResourceSections } from "@/lib/resource-sections";
import {
  formatResourceDate,
  getResourceBySlug,
  getResourceDocuments,
  getResourcePath,
  getResourcePdfUrl,
  SWMS_ARTICLE_UID,
  SWMS_RELATED_READING,
} from "@/lib/resources";
import {
  BRAND_NAME,
  SITE_URL,
  canonicalAlternates,
  formatTitleWithBrand,
} from "@/lib/seo-metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const resources = await getResourceDocuments();
  return resources.map((resource) => ({ slug: resource.uid }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getResourceBySlug(slug);

  if (!page) return {};

  const title =
    page.data.meta_title?.trim() ||
    (page.data.title?.trim()
      ? formatTitleWithBrand(page.data.title.trim())
      : formatTitleWithBrand(slug.replace(/-/g, " ")));
  const description =
    page.data.meta_description?.trim() ||
    page.data.description?.trim() ||
    undefined;
  const canonicalPath = getResourcePath(slug);
  const ogImage =
    page.data.meta_image.url || page.data.hero_image.url || undefined;

  return {
    title,
    description,
    alternates: {
      ...canonicalAlternates(canonicalPath),
      languages: {
        "en-AU": `${SITE_URL}${canonicalPath}`,
      },
    },
    openGraph: {
      type: "article",
      locale: "en_AU",
      title,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function ResourceSlugPage({ params }: Props) {
  const { slug } = await params;
  const page = await getResourceBySlug(slug);

  if (!page) {
    notFound();
  }

  const title = page.data.title?.trim() || BRAND_NAME;
  const pdfUrl = getResourcePdfUrl(page);
  const relatedReading =
    slug === SWMS_ARTICLE_UID ? SWMS_RELATED_READING : [];
  const sections = normalizeResourceSections(page.data.article_section);

  return (
    <>
      <JsonLd data={buildResourceJsonLd(page)} />
      <ResourcePageContent
        title={title}
        description={page.data.description}
        heroImage={page.data.hero_image}
        sections={sections}
        authorName={page.data.author_name}
        publishedLabel={formatResourceDate(page.data.published_date)}
        lastReviewedLabel={formatResourceDate(page.data.last_reviewed_date)}
        disclaimer={page.data.disclaimer}
        pdfUrl={pdfUrl}
        relatedReading={relatedReading}
      />
    </>
  );
}
