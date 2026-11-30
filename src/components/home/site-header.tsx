"use client";

import { useEffect, useRef } from "react";

type NavItem = { href: string; label: string };

type SiteHeaderProps = { name: string; items: NavItem[]; label: string };

// Distance before a change of direction counts, so a trembling finger or
// trackpad does not make the header flicker.
const TOLERANCE = 6;

// Fixed header: hidden while reading down, back as soon as the reader scrolls
// up. Keyboard focus also brings it back (in CSS, with :focus-within).
export function SiteHeader({ name, items, label }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      header.dataset.top = String(y < 24);
      if (Math.abs(y - last) < TOLERANCE) return;
      header.dataset.hidden = String(y > last && y > 120);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={headerRef} className="site-header" data-top="true">
      <div className="shell site-header-inner">
        <a className="site-name" href="#top">
          {name}
        </a>
        <nav aria-label={label}>
          <ul className="site-nav label">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
