// Sections without a link of their own, and the link they belong under: the
// other projects are still projects.
const PARENTS: Record<string, string> = { others: "projects" };

// The section whose link marks where the reader is.
export function linkedSection(id: string | null) {
  return (id && PARENTS[id]) ?? id;
}
