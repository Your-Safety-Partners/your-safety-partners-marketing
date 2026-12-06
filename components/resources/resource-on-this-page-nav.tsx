"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type NavItem = {
  id: string;
  title: string;
};

type ResourceOnThisPageNavProps = {
  items: NavItem[];
  className?: string;
};

export function ResourceOnThisPageNav({
  items,
  className,
}: ResourceOnThisPageNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="On this page"
      className={cn("lg:sticky lg:top-28", className)}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
        On this page
      </p>
      <ul className="mt-4 border-l border-slate-200">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  "-ml-px block border-l-2 py-2 pl-4 text-sm leading-snug transition-colors",
                  isActive
                    ? "border-violet-700 font-medium text-violet-800"
                    : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
