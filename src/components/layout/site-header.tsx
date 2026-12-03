"use client";

import type { Locale } from "next-intl";
import { useRef } from "react";
import { ArrowIcon } from "@/components/icons";
import { Marker } from "@/components/ui/marker";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useSlidingMarker } from "@/hooks/use-sliding-marker";
import { linkedSection } from "@/lib/sections";

type NavItem = { id: string; label: string };

type Language = { href: string; locale: Locale; code: string; name: string };

type SiteHeaderProps = {
  name: string;
  items: NavItem[];
  label: string;
  // Path of the home page, empty on the home page itself.
  base: string;
  // On the other pages.
  back?: { href: string; label: string };
  // The same page in the other language.
  language: Language;
};

// Sections without a link: the opening screen hides the marker, the others
// mark the link they belong under.
const UNLINKED_SECTIONS = ["top", "others"];

// Large screens. The name and the links are fixed one by one, not the header
// around them: each needs its own blending with the page.
export function SiteHeader({
  name,
  items,
  label,
  base,
  back,
  language,
}: SiteHeaderProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [section, select] = useScrollSpy([
    ...items.map((item) => item.id),
    ...UNLINKED_SECTIONS,
  ]);
  const current = linkedSection(section);
  useSlidingMarker({ listRef, markerRef, current, axis: "x" });

  return (
    <header className="site-header">
      <a className="site-name display text-xl" href={`${base}#top`}>
        {name}
      </a>
      <div className="site-tools">
        <nav
          className="site-nav font-label text-label uppercase"
          aria-label={label}
        >
          <ul ref={listRef} className="flex gap-x-8">
            {back && (
              <li>
                <a className="back-link" href={back.href}>
                  <ArrowIcon size={14} />
                  {back.label}
                </a>
              </li>
            )}
            {items.map((item) => (
              <li key={item.id}>
                <a
                  className="block py-1.5"
                  href={`${base}#${item.id}`}
                  aria-current={current === item.id ? "true" : undefined}
                  onClick={() => select(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Marker ref={markerRef} axis="x" />
        </nav>
        <a
          className="site-language font-label text-label uppercase"
          href={language.href}
          lang={language.locale}
          hrefLang={language.locale}
        >
          {language.code} <span className="sr-only">{language.name}</span>
        </a>
      </div>
    </header>
  );
}
