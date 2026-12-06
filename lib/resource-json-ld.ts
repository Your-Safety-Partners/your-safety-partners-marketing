import type { ResourceDocument } from "#prismicio-types.js";
import { SITE_URL } from "@/lib/seo-metadata";
import {
  SWMS_ARTICLE_UID,
  getResourcePath,
} from "@/lib/resources";

export type FaqItem = {
  question: string;
  answer: string;
};

/** FAQ answers from the SWMS SEO guide / preview article. */
export const SWMS_ARTICLE_FAQS: FaqItem[] = [
  {
    question: "Is a SWMS a legal requirement?",
    answer:
      "For high risk construction work, yes, under the model WHS Regulations. Victoria and Western Australia have their own laws, so check with your state regulator.",
  },
  {
    question: "Can a business be fined even if it has a SWMS?",
    answer:
      "Yes. In the June 2026 case, the company had a SWMS and was fined an extra $5,000 for not ensuring the work followed it.",
  },
  {
    question: "What should happen if work departs from the SWMS?",
    answer:
      "The work must stop immediately, or as soon as it is safe to do so. The SWMS should then be reviewed and revised if needed.",
  },
  {
    question: "How long must a SWMS be kept?",
    answer:
      "Until the high risk work is finished. Check your state regulator's guidance for any longer record-keeping rules.",
  },
  {
    question: "Who is responsible for a subcontractor's SWMS?",
    answer:
      "The subcontractor must prepare it. A principal contractor must take reasonable steps to get it before the subcontractor starts work.",
  },
  {
    question: "Does a SWMS replace a site risk assessment?",
    answer:
      "The June 2026 case recorded both findings. The company had a SWMS, and the site risk assessment that was required that day was still not carried out.",
  },
];

function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function buildResourceJsonLd(resource: ResourceDocument): object[] {
  const title = resource.data.title?.trim() || resource.uid;
  const description =
    resource.data.meta_description?.trim() ||
    resource.data.description?.trim() ||
    undefined;
  const pageUrl = absoluteUrl(getResourcePath(resource.uid));
  const imageUrl =
    resource.data.meta_image.url ||
    resource.data.hero_image.url ||
    undefined;
  const authorName = resource.data.author_name?.trim() || undefined;
  const datePublished = resource.data.published_date || undefined;
  const dateModified =
    resource.data.last_reviewed_date ||
    resource.data.published_date ||
    undefined;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    url: pageUrl,
    inLanguage: "en-AU",
    ...(imageUrl
      ? {
          image: [absoluteUrl(imageUrl)],
        }
      : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(authorName
      ? {
          author: {
            "@type": "Person",
            name: authorName,
          },
        }
      : {}),
    publisher: {
      "@type": "Organization",
      name: "Your Safety Portal",
      url: SITE_URL,
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: absoluteUrl("/resources"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: pageUrl,
      },
    ],
  };

  const schemas: object[] = [article, breadcrumb];

  if (resource.uid === SWMS_ARTICLE_UID) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SWMS_ARTICLE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}
