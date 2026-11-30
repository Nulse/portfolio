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
      className="glass [--glass-opacity:90%] fixed bottom-4 left-1/2 z-40 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl px-6 py-3 text-sm motion-safe:animate-rise"
      lang={other}
      aria-label={text}
    >
      <p>{text}</p>
      <a className="link font-medium" href={href} hrefLang={other}>
        {link}
      </a>
      <button
        className="cursor-pointer py-1 text-muted hover:text-ink"
        type="button"
        onClick={dismiss}
      >
        {close}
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
