import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { IndustryPageContent } from "@/components/industry/industry-page-content";
import {
  getIndustryBySlug,
  getIndustryDocuments,
  getIndustryPath,
} from "@/lib/industry";
import { SWMS_ARTICLE_PATH } from "@/lib/resources";
import {
  BRAND_NAME,
  canonicalAlternates,
  formatTitleWithBrand,
} from "@/lib/seo-metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const industries = await getIndustryDocuments();
  return industries.map((industry) => ({ slug: industry.uid }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getIndustryBySlug(slug);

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

  return {
    title,
    description,
    alternates: canonicalAlternates(getIndustryPath(slug)),
    openGraph: {
      title,
      description,
      images: page.data.meta_image?.url ? [page.data.meta_image.url] : [],
    },
  };
}

export default async function IndustrySlugPage({ params }: Props) {
  const { slug } = await params;
  const page = await getIndustryBySlug(slug);

  if (!page) {
    notFound();
  }

  const title =
    page.data.title?.trim() ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const relatedResources =
    slug === "construction"
      ? [
          {
            href: SWMS_ARTICLE_PATH,
            label: "What happens when a SWMS is not followed",
            description:
              "Four prosecution cases and a practical shift check for high risk construction work.",
          },
        ]
      : [];

  return (
    <IndustryPageContent
      title={title || BRAND_NAME}
      description={page.data.description}
      body={page.data.body}
      slug={slug}
      relatedResources={relatedResources}
    />
  );
}
