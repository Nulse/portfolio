"use client";

import { useEffect, useState } from "react";

type NavItem = { id: string; label: string };

type SiteHeaderProps = { name: string; items: NavItem[]; label: string };

// Fixed, transparent header. CSS blends it in difference with the page, so
// letters passing underneath stay readable as a negative.
export function SiteHeader({ name, items, label }: SiteHeaderProps) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const section of document.querySelectorAll("main > section[id]")) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <a className="site-name" href="#top">
          {name}
        </a>
        <nav aria-label={label}>
          <ul className="site-nav label">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={current === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
