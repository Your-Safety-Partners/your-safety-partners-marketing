import Link from "next/link";
import type { Metadata } from "next";
import { isFilled } from "@prismicio/client";
import { ArrowRight } from "lucide-react";

import { SliceEntrance, SliceEntranceGroup } from "@/components/slices/slice-entrance";
import {
  formatResourceDate,
  getResourceDocuments,
  getResourcePath,
  RESOURCES_PATH,
} from "@/lib/resources";
import { PAGE_SEO, pageMetadata } from "@/lib/seo-metadata";
import { inter } from "@/lib/fonts/inter";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(RESOURCES_PATH, PAGE_SEO.resources);

export default async function ResourcesIndexPage() {
  const resources = await getResourceDocuments();

  return (
    <section
      className={cn(
        inter.className,
        "relative isolate overflow-hidden bg-gray-50 py-16 md:py-20 lg:py-24",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_at_top,rgba(109,40,217,0.12),transparent_68%)]"
      />

      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SliceEntrance from="left">
            <p className="mx-auto w-fit rounded-full bg-violet-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-violet-700 md:text-sm">
              Resources
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-800 md:text-4xl lg:text-5xl">
              WHS Guides &amp; Resources
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
              Guides and case notes to help Australian businesses keep WHS
              documentation clear, current, and followed on site.
            </p>
          </SliceEntrance>
        </div>

        {resources.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">
            Resources will appear here once they are published in Prismic.
          </p>
        ) : (
          <SliceEntranceGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
            {resources.map((resource, index) => {
              const title =
                resource.data.title?.trim() ||
                resource.uid.replace(/-/g, " ");
              const description = resource.data.description?.trim();
              const published = formatResourceDate(resource.data.published_date);
              const hasImage = isFilled.image(resource.data.hero_image);

              return (
                <SliceEntrance
                  key={resource.id}
                  from="left"
                  delayMs={index * 40}
                >
                  <Link
                    href={getResourcePath(resource.uid)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-transparent bg-white shadow-sm transition-colors hover:border-violet-700 hover:bg-violet-700/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {hasImage ? (
                      // eslint-disable-next-line @next/next/no-img-element -- Prismic card thumbnail
                      <img
                        src={resource.data.hero_image.url ?? ""}
                        alt={resource.data.hero_image.alt || title}
                        width={resource.data.hero_image.dimensions?.width ?? 800}
                        height={
                          resource.data.hero_image.dimensions?.height ?? 450
                        }
                        className="aspect-[16/9] w-full object-cover"
                      />
                    ) : (
                      <div className="aspect-[16/9] w-full bg-violet-100" />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      {published ? (
                        <p className="text-xs font-medium uppercase tracking-wide text-violet-700">
                          {published}
                        </p>
                      ) : null}
                      <h2 className="mt-2 text-lg font-semibold tracking-tight text-gray-800 transition-colors group-hover:text-violet-700">
                        {title}
                      </h2>
                      {description ? (
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                          {description}
                        </p>
                      ) : null}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-700">
                        Read article
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </SliceEntrance>
              );
            })}
          </SliceEntranceGroup>
        )}
      </div>
    </section>
  );
}
