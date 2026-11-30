"use client";

import { useRef } from "react";
import { Marker } from "@/components/ui/marker";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useSlidingMarker } from "@/hooks/use-sliding-marker";

type NavItem = { id: string; label: string };

type Language = {
  href: string;
  locale: string;
  code: string;
  name: string;
  // Code of the language of the page.
  current: string;
};

type SiteHeaderProps = {
  name: string;
  items: NavItem[];
  label: string;
  // Path of the home page, empty on the home page itself.
  base: string;
  // The same page in the other language.
  language: Language;
};

// Sections without a link: reaching them hides the marker.
const UNLINKED_SECTIONS = ["top", "others"];

// The name and the links are fixed one by one, not the header around them:
// each needs its own blending with the page.
export function SiteHeader({
  name,
  items,
  label,
  base,
  language,
}: SiteHeaderProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [current, select] = useScrollSpy([
    ...items.map((item) => item.id),
    ...UNLINKED_SECTIONS,
  ]);
  useSlidingMarker({ listRef, markerRef, current, axis: "x" });

  return (
    <header className="site-header">
      <a className="site-name display text-xl" href={`${base}#top`}>
        {name}
      </a>
      <LanguageLink language={language} place="name" />
      <div className="site-tools">
        <nav
          className="site-nav font-label text-label uppercase max-lg:tracking-wider"
          aria-label={label}
        >
          <ul
            ref={listRef}
            className="flex flex-wrap gap-x-4.5 gap-y-1 lg:gap-x-8"
          >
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
        <LanguageLink language={language} place="nav" />
      </div>
    </header>
  );
}

type LanguageLinkProps = { language: Language; place: "name" | "nav" };

// On trial: the link is in both places, the development panel shows one.
function LanguageLink({ language, place }: LanguageLinkProps) {
  return (
    <p
      className="site-language font-label text-label uppercase"
      data-place={place}
    >
      <span className="site-language-current" aria-hidden="true">
        {language.current}
      </span>
      <a
        className="block py-1.5"
        href={language.href}
        lang={language.locale}
        hrefLang={language.locale}
      >
        {language.code}
        <span className="sr-only"> · {language.name}</span>
      </a>
    </p>
  );
}
