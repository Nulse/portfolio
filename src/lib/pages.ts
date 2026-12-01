// Place of the home page a page goes back to.
export type Back = { to: "projects" | "home"; hash?: string };

export type StudyId = "archie" | "agents";

export type Page = {
  path: string;
  back: Back;
  next: StudyId;
  // Not written yet: kept out of search engines.
  pending?: boolean;
};

// Where each page comes from and what it leads to. The studies read as a loop;
// a page that is not one enters it.
export const PAGES = {
  archie: {
    path: "/archie",
    back: { to: "projects", hash: "verify" },
    next: "agents",
  },
  agents: {
    path: "/agents",
    back: { to: "home", hash: "agents" },
    next: "archie",
  },
  cockpit: {
    path: "/cockpit-medical",
    back: { to: "projects", hash: "design" },
    next: "archie",
    pending: true,
  },
  designSystem: {
    path: "/design-system",
    back: { to: "home", hash: "agents" },
    next: "agents",
  },
} satisfies Record<string, Page>;
