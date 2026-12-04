// Place of the home page a page goes back to.
export type Back = { to: "projects" | "home"; hash?: string };

export type StudyId = "archie" | "cockpit" | "agents";

export type Page = {
  path: string;
  back: Back;
  next: StudyId;
  // Kept out of search engines.
  unlisted?: boolean;
};

// Where each page comes from and what it leads to. The studies read as a loop;
// a page that is not one enters it.
export const PAGES = {
  archie: {
    path: "/archie",
    back: { to: "projects", hash: "verify" },
    next: "cockpit",
  },
  agents: {
    path: "/ai-agents",
    back: { to: "home", hash: "agents" },
    next: "archie",
  },
  cockpit: {
    path: "/cockpit-medical",
    back: { to: "projects", hash: "design" },
    next: "agents",
  },
  designSystem: {
    path: "/design-system",
    back: { to: "home", hash: "agents" },
    next: "agents",
  },
} satisfies Record<string, Page>;

// Outside the loop of the studies.
export const LEGAL = {
  path: "/legal",
  back: { to: "home", hash: "contact" },
  unlisted: true,
} satisfies Omit<Page, "next">;
