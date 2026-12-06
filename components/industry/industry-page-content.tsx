import type { ReactNode } from "react";
import Link from "next/link";
import { isFilled, type RichTextField } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { CheckCircle2, ChevronRight } from "lucide-react";

import { SliceEntrance } from "@/components/slices/slice-entrance";
import { iconForIndustryLabel } from "@/lib/industry-icons";
import { inter } from "@/lib/fonts/inter";
import { cn } from "@/lib/utils";

type RelatedResourceLink = {
  href: string;
  label: string;
  description: string;
};

type IndustryPageContentProps = {
  title: string;
  description?: string | null;
  body: RichTextField;
  slug?: string;
  relatedResources?: RelatedResourceLink[];
};

const bodyComponents = {
  heading2: ({ children }: { children: ReactNode }) => (
    <h2 className="mt-10 text-2xl font-bold tracking-tight text-gray-800 md:text-3xl">
      {children}
    </h2>
  ),
  heading3: ({ children }: { children: ReactNode }) => (
    <h3 className="mt-8 text-xl font-semibold tracking-tight text-gray-800">
      {children}
    </h3>
  ),
  paragraph: ({ children }: { children: ReactNode }) => (
    <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
      {children}
    </p>
  ),
  list: ({ children }: { children: ReactNode }) => (
    <ul className="mt-6 space-y-3">{children}</ul>
  ),
  oList: ({ children }: { children: ReactNode }) => (
    <ol className="mt-6 list-decimal space-y-3 pl-5 text-base leading-relaxed text-gray-600 md:text-lg">
      {children}
    </ol>
  ),
  listItem: ({ children }: { children: ReactNode }) => (
    <li className="flex items-start gap-3 text-base leading-relaxed text-gray-600 md:text-lg">
      <CheckCircle2
        className="mt-0.5 size-5 shrink-0 text-violet-600"
        aria-hidden
      />
      <span>{children}</span>
    </li>
  ),
  oListItem: ({ children }: { children: ReactNode }) => <li>{children}</li>,
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-semibold text-gray-800">{children}</strong>
  ),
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

export function IndustryPageContent({
  title,
  description,
  body,
  slug,
  relatedResources = [],
}: IndustryPageContentProps) {
  const Icon = iconForIndustryLabel(slug ?? title);
  const shortLabel = title
    .replace(/\s+(Safety|Compliance|WHS|& Safety).*$/i, "")
    .trim();

  return (
    <article className={cn(inter.className, "bg-white")}>
      <section
        className="relative isolate overflow-hidden bg-gray-50 py-14 md:py-16 lg:py-20"
        aria-labelledby="industry-page-heading"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_at_top,rgba(109,40,217,0.12),transparent_68%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[120%] w-[55%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(109,40,217,0.14),transparent_70%)]"
        />

        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
          <SliceEntrance from="left">
            <nav aria-label="Breadcrumb" className="mb-8">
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
                <li className="font-medium text-slate-700">{shortLabel || title}</li>
              </ol>
            </nav>
          </SliceEntrance>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
            <SliceEntrance from="left" delayMs={40}>
              <div className="flex min-w-0 flex-col items-start text-left">
                <p className="inline-flex w-fit items-center gap-2 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-violet-700 md:text-sm">
                  <Icon className="size-4" aria-hidden />
                  Industry
                </p>

                <h1
                  id="industry-page-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-gray-800 md:text-4xl lg:text-[2.75rem] lg:leading-tight"
                >
                  {title}
                </h1>

                {description?.trim() ? (
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                    {description.trim()}
                  </p>
                ) : null}
              </div>
            </SliceEntrance>

            <SliceEntrance from="right" delayMs={80}>
              <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
                <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.28)] md:p-8">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-violet-700 text-white">
                    <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                  </div>
                  <p className="mt-5 text-lg font-semibold text-gray-800">
                    Built for {shortLabel || "your industry"}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 md:text-base">
                    Digital inspections, inductions, hazard tracking, and training
                    records — adapted to the way your teams already work.
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-gray-600 md:text-base">
                    {[
                      "Mobile-ready site workflows",
                      "Contractor and staff inductions",
                      "Clear audit-ready records",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-violet-600"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SliceEntrance>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16 lg:py-20">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl">
            <SliceEntrance from="left">
              {isFilled.richText(body) ? (
                <div className="[&_p+p]:mt-4">
                  <PrismicRichText field={body} components={bodyComponents} />
                </div>
              ) : null}
            </SliceEntrance>

            {relatedResources.length > 0 ? (
              <SliceEntrance from="left" delayMs={60} className="mt-12">
                <h2 className="text-xl font-bold tracking-tight text-gray-800 md:text-2xl">
                  Related reading
                </h2>
                <ul className="mt-4 space-y-3">
                  {relatedResources.map((item) => (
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
          </div>
        </div>
      </section>
    </article>
  );
}
