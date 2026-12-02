"use client";

import type { Locale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/icons";
import { Marker } from "@/components/ui/marker";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useSlidingMarker } from "@/hooks/use-sliding-marker";

type NavItem = { id: string; label: string };

type Language = { href: string; locale: Locale; code: string; name: string };

type SiteHeaderProps = {
  name: string;
  // Under the name once the title of the page has scrolled away.
  role: string;
  items: NavItem[];
  label: string;
  // Path of the home page, empty on the home page itself.
  base: string;
  // On the other pages.
  back?: { href: string; label: string };
  // The same page in the other language.
  language: Language;
};

// Sections without a link: reaching them hides the marker.
const UNLINKED_SECTIONS = ["top", "others"];

// The name and the links are fixed one by one, not the header around them:
// each needs its own blending with the page.
export function SiteHeader({
  name,
  role,
  items,
  label,
  base,
  back,
  language,
}: SiteHeaderProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [current, select] = useScrollSpy([
    ...items.map((item) => item.id),
    ...UNLINKED_SECTIONS,
  ]);
  useSlidingMarker({ listRef, markerRef, current, axis: "x" });
  const isPastTitle = usePastTitle();

  return (
    <header className="site-header">
      <a
        className="site-name"
        href={`${base}#top`}
        data-past-title={isPastTitle}
      >
        <span className="site-name-text display text-xl">{name}</span>
        {/* Repeats the title of the home page: kept from assistive technologies. */}
        <span
          className="site-role font-label text-label uppercase"
          aria-hidden="true"
        >
          {role}
        </span>
      </a>
      <div className="site-tools">
        <nav
          className="site-nav font-label text-label uppercase max-lg:tracking-wider"
          aria-label={label}
        >
          <ul
            ref={listRef}
            className="flex flex-wrap gap-x-4.5 gap-y-1 lg:gap-x-8"
          >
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

// True once the first heading of the page has left the screen.
function usePastTitle() {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    const title = document.querySelector("main h1");
    if (!title) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsPast(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  return isPast;
}
