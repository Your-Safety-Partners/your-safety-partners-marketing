import Link from "next/link";
import type { Metadata } from "next";

import { getIndustryDocuments, getIndustryPath } from "@/lib/industry";
import { PAGE_SEO, pageMetadata } from "@/lib/seo-metadata";
import { inter } from "@/lib/fonts/inter";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata("/industry", PAGE_SEO.industry);

export default async function IndustryIndexPage() {
  const industries = await getIndustryDocuments();

  return (
    <section className={cn(inter.className, "bg-white py-16 md:py-20")}>
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Industries
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
            Explore how Your Safety Portal supports WHS compliance across
            Australian industries.
          </p>
        </div>

        {industries.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">
            Industry pages will appear here once they are published in Prismic.
          </p>
        ) : (
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const title =
                industry.data.title?.trim() ||
                industry.uid.replace(/-/g, " ");
              const description = industry.data.description?.trim();

              return (
                <li key={industry.id}>
                  <Link
                    href={getIndustryPath(industry.uid)}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-violet-700 hover:bg-violet-700/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <h2 className="text-lg font-semibold text-gray-800 transition-colors group-hover:text-violet-700">
                      {title}
                    </h2>
                    {description ? (
                      <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        {description}
                      </p>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
