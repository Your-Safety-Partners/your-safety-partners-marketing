import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  isFilled,
  type ImageField,
  type RichTextField,
} from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { ChevronRight, Download, Phone } from "lucide-react";

import { ResourceOnThisPageNav } from "@/components/resources/resource-on-this-page-nav";
import { SliceEntrance } from "@/components/slices/slice-entrance";
import { Button } from "@/components/ui/button";
import type { ResourceSection } from "@/lib/resource-sections";
import type { RelatedReadingLink } from "@/lib/resources";
import { inter } from "@/lib/fonts/inter";
import { cn } from "@/lib/utils";

type ResourcePageContentProps = {
  title: string;
  description?: string | null;
  heroImage: ImageField;
  sections: ResourceSection[];
  authorName?: string | null;
  publishedLabel?: string | null;
  lastReviewedLabel?: string | null;
  disclaimer: RichTextField;
  pdfUrl?: string | null;
  relatedReading?: RelatedReadingLink[];
};

const buttonClassName = cn(
  "h-auto rounded-[8px] border border-violet-700 bg-violet-700 px-5 py-3 text-base font-medium text-white shadow-none",
  "hover:border-violet-800 hover:bg-violet-800 hover:text-white",
);

const outlineButtonClassName = cn(
  "h-auto rounded-[8px] border border-violet-700 bg-transparent px-5 py-3 text-base font-medium text-violet-700 shadow-none",
  "hover:bg-violet-50 hover:text-violet-800",
);

const sectionContentComponents = {
  heading2: ({ children }: { children: ReactNode }) => (
    <h3 className="mt-8 text-xl font-semibold tracking-tight text-gray-800">
      {children}
    </h3>
  ),
  heading3: ({ children }: { children: ReactNode }) => (
    <h4 className="mt-6 text-lg font-semibold tracking-tight text-gray-800">
      {children}
    </h4>
  ),
  paragraph: ({ children }: { children: ReactNode }) => (
    <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
      {children}
    </p>
  ),
  preformatted: ({ children }: { children: ReactNode }) => (
    <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-100 p-4 text-sm text-gray-700">
      {children}
    </pre>
  ),
  list: ({ children }: { children: ReactNode }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-gray-600 md:text-lg">
      {children}
    </ul>
  ),
  oList: ({ children }: { children: ReactNode }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-gray-600 md:text-lg">
      {children}
    </ol>
  ),
  listItem: ({ children }: { children: ReactNode }) => <li>{children}</li>,
  oListItem: ({ children }: { children: ReactNode }) => <li>{children}</li>,
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-semibold text-gray-800">{children}</strong>
  ),
  em: ({ children }: { children: ReactNode }) => <em>{children}</em>,
  hyperlink: ({
    children,
    node,
  }: {
    children: ReactNode;
    node: { data: { url?: string; target?: string | null } };
  }) => (
    <a
      href={node.data.url}
      target={node.data.target ?? undefined}
      rel={node.data.target === "_blank" ? "noopener noreferrer" : undefined}
      className="font-medium text-violet-700 underline-offset-2 hover:underline"
    >
      {children}
    </a>
  ),
};

const disclaimerComponents = {
  paragraph: ({ children }: { children: ReactNode }) => (
    <p className="text-sm leading-relaxed text-slate-500">{children}</p>
  ),
};

export function ResourcePageContent({
  title,
  description,
  heroImage,
  sections,
  authorName,
  publishedLabel,
  lastReviewedLabel,
  disclaimer,
  pdfUrl,
  relatedReading = [],
}: ResourcePageContentProps) {
  const hasHero = isFilled.image(heroImage);
  const heroUrl = hasHero
    ? (heroImage.url?.split("?")[0] ?? heroImage.url ?? "")
    : "";
  const heroAlt = hasHero ? heroImage.alt || title : "";
  const heroWidth = hasHero ? (heroImage.dimensions?.width ?? 1600) : 1600;
  const heroHeight = hasHero ? (heroImage.dimensions?.height ?? 900) : 900;

  const metaBits = [
    authorName?.trim() ? `By ${authorName.trim()}` : null,
    publishedLabel ? `Published ${publishedLabel}` : null,
    lastReviewedLabel ? `Last reviewed ${lastReviewedLabel}` : null,
  ].filter(Boolean);

  const navItems = sections
    .filter((section) => Boolean(section.title))
    .map((section) => ({
      id: section.id,
      title: section.title as string,
    }));

  return (
    <article className={cn(inter.className, "bg-white")}>
      <section className="relative isolate overflow-hidden bg-gray-50">
        {hasHero ? (
          <div className="relative min-h-[280px] md:min-h-[360px] lg:min-h-[420px]">
            <Image
              src={heroUrl}
              alt={heroAlt}
              width={heroWidth}
              height={heroHeight}
              priority
              loading="eager"
              fetchPriority="high"
              unoptimized
              className="absolute inset-0 h-full w-full object-cover"
              sizes="100vw"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/55 to-violet-950/40"
            />
            <div className="relative container mx-auto flex max-w-7xl flex-col justify-end px-4 py-12 md:px-6 md:py-16 lg:px-10 lg:py-20">
              <SliceEntrance from="left">
                <nav aria-label="Breadcrumb" className="mb-6">
                  <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/80">
                    <li>
                      <Link
                        href="/"
                        className="rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      >
                        Home
                      </Link>
                    </li>
                    <li aria-hidden>
                      <ChevronRight className="size-3.5" />
                    </li>
                    <li>
                      <Link
                        href="/resources"
                        className="rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      >
                        Resources
                      </Link>
                    </li>
                    <li aria-hidden>
                      <ChevronRight className="size-3.5" />
                    </li>
                    <li className="max-w-[18rem] truncate font-medium text-white md:max-w-none">
                      {title}
                    </li>
                  </ol>
                </nav>

                <p className="w-fit rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white md:text-sm">
                  Resources
                </p>
                <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl lg:leading-tight">
                  {title}
                </h1>
                {description?.trim() ? (
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">
                    {description.trim()}
                  </p>
                ) : null}
              </SliceEntrance>
            </div>
          </div>
        ) : (
          <div className="container mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16 lg:px-10 lg:py-20">
            <SliceEntrance from="left">
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                  <li>
                    <Link
                      href="/"
                      className="rounded-sm transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight className="size-3.5 text-slate-400" />
                  </li>
                  <li>
                    <Link
                      href="/resources"
                      className="rounded-sm transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      Resources
                    </Link>
                  </li>
                  <li aria-hidden>
                    <ChevronRight className="size-3.5 text-slate-400" />
                  </li>
                  <li className="font-medium text-slate-700">{title}</li>
                </ol>
              </nav>
              <p className="w-fit rounded-full bg-violet-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-violet-700 md:text-sm">
                Resources
              </p>
              <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-gray-800 md:text-4xl lg:text-5xl">
                {title}
              </h1>
              {description?.trim() ? (
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
                  {description.trim()}
                </p>
              ) : null}
            </SliceEntrance>
          </div>
        )}
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
          {metaBits.length > 0 ? (
            <SliceEntrance from="left">
              <p className="mb-8 text-sm text-slate-500 md:mb-10 md:text-base">
                {metaBits.join(" · ")}
              </p>
            </SliceEntrance>
          ) : null}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="min-w-0">
              <ResourceOnThisPageNav items={navItems} />
            </aside>

            <div className="min-w-0 max-w-3xl">
              <div className="space-y-12 md:space-y-14">
                {sections.map((section, index) => (
                  <SliceEntrance
                    key={section.id}
                    from="left"
                    delayMs={Math.min(index * 30, 120)}
                  >
                    <section
                      id={section.id}
                      className="scroll-mt-28 border-b border-slate-100 pb-12 last:border-b-0 last:pb-0 md:pb-14"
                    >
                      {section.title ? (
                        <h2 className="text-2xl font-bold tracking-tight text-gray-800 md:text-3xl">
                          {section.title}
                        </h2>
                      ) : null}
                      {isFilled.richText(section.content) ? (
                        <div
                          className={cn(
                            "[&_p+p]:mt-4",
                            section.title ? "mt-2" : null,
                          )}
                        >
                          <PrismicRichText
                            field={section.content}
                            components={sectionContentComponents}
                          />
                        </div>
                      ) : null}
                    </section>
                  </SliceEntrance>
                ))}
              </div>

              {pdfUrl ? (
                <SliceEntrance from="left" delayMs={80} className="mt-10">
                  <Button asChild className={buttonClassName}>
                    <a
                      href={pdfUrl}
                      download
                      data-gtm-event="pdf_download"
                      className="inline-flex items-center gap-2"
                    >
                      <Download className="size-4" aria-hidden />
                      Free download: SWMS shift check
                    </a>
                  </Button>
                </SliceEntrance>
              ) : null}

              {relatedReading.length > 0 ? (
                <SliceEntrance from="left" delayMs={90} className="mt-12">
                  <h2 className="text-xl font-bold tracking-tight text-gray-800 md:text-2xl">
                    Related reading
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {relatedReading.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group block rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-violet-700 hover:bg-violet-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          <span className="font-semibold text-violet-700 group-hover:underline">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-gray-500">
                            {item.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </SliceEntrance>
              ) : null}

              <SliceEntrance from="left" delayMs={100} className="mt-12">
                <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-6 md:p-8">
                  <h2 className="text-xl font-bold tracking-tight text-gray-800 md:text-2xl">
                    Want a second pair of eyes on your safety documentation?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-gray-600">
                    Talk to the team, book a walkthrough, or call us directly.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild className={buttonClassName}>
                      <Link href="/contact" data-gtm-event="cta_contact">
                        Contact Us
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className={outlineButtonClassName}
                    >
                      <Link href="/book-a-demo" data-gtm-event="cta_book_demo">
                        Book a Demo
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className={outlineButtonClassName}
                    >
                      <a
                        href="tel:1300033466"
                        data-gtm-event="cta_phone"
                        className="inline-flex items-center gap-2"
                      >
                        <Phone className="size-4" aria-hidden />
                        1300 033 466
                      </a>
                    </Button>
                  </div>
                </div>
              </SliceEntrance>

              {isFilled.richText(disclaimer) ? (
                <SliceEntrance
                  from="left"
                  delayMs={120}
                  className="mt-10 border-t border-slate-200 pt-6"
                >
                  <PrismicRichText
                    field={disclaimer}
                    components={disclaimerComponents}
                  />
                </SliceEntrance>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
