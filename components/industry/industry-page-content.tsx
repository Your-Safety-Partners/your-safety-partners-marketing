import type { ReactNode } from "react";
import Link from "next/link";
import { isFilled, type RichTextField } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";

import { inter } from "@/lib/fonts/inter";
import { cn } from "@/lib/utils";

type IndustryPageContentProps = {
  title: string;
  description?: string | null;
  body: RichTextField;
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
}: IndustryPageContentProps) {
  return (
    <article className={cn(inter.className, "bg-white")}>
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="rounded-sm transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/industry"
                  className="rounded-sm transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  Industries
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-slate-700">{title}</li>
            </ol>
          </nav>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description?.trim() ? (
            <p className="mt-4 text-lg leading-relaxed text-gray-600 md:text-xl">
              {description.trim()}
            </p>
          ) : null}
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16 lg:px-10">
        {isFilled.richText(body) ? (
          <div className="[&_p+p]:mt-4">
            <PrismicRichText field={body} components={bodyComponents} />
          </div>
        ) : null}

        <div className="mt-12 flex flex-wrap gap-3 border-t border-slate-200 pt-8">
          <Link
            href="/book-a-demo"
            className="inline-flex items-center justify-center rounded-md bg-violet-700 px-5 py-3 text-base font-medium text-white transition-colors hover:bg-violet-700/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2"
          >
            Book a Demo
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-violet-700 px-5 py-3 text-base font-medium text-violet-700 transition-colors hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </article>
  );
}
