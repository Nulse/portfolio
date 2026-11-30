"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "language-banner";

type LanguageBannerProps = {
  locale: string;
  // The same page in the other language.
  href: string;
  text: string;
  link: string;
  close: string;
};

// Offers the other language to a reader whose browser does not use the language
// of the page. No redirect: the reader chooses, once.
export function LanguageBanner({
  locale,
  href,
  text,
  link,
  close,
}: LanguageBannerProps) {
  const [visible, setVisible] = useState(false);
  const other = locale === "fr" ? "en" : "fr";

  useEffect(() => {
    const readsFrench = navigator.language.toLowerCase().startsWith("fr");
    const matches = readsFrench === (locale === "fr");
    setVisible(!matches && !isDismissed());
  }, [locale]);

  if (!visible) return null;

  const dismiss = () => {
    remember();
    setVisible(false);
  };

  return (
    <aside
      className="glass [--glass-opacity:90%] fixed bottom-4 left-1/2 z-40 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-x-4 rounded-3xl px-6 py-2 text-sm motion-safe:animate-rise"
      lang={other}
      aria-label={text}
    >
      <p className="leading-7">
        {text}{" "}
        <a className="link ml-1 font-medium" href={href} hrefLang={other}>
          {link}
        </a>
      </p>
      <button
        className="-mr-2 grid size-8 flex-none cursor-pointer place-items-center text-muted hover:text-ink"
        type="button"
        aria-label={close}
        onClick={dismiss}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path
            d="M2 2l12 12M14 2L2 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </button>
    </aside>
  );
}

// Storage can be refused by the browser: the banner then comes back.
function isDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "closed";
  } catch {
    return false;
  }
}

function remember() {
  try {
    localStorage.setItem(STORAGE_KEY, "closed");
  } catch {
    // Nothing to keep.
  }
}
