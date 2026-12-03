// Sections without a link of their own, and the link that stays marked while
// they are in view: the one just before them, so the marker never goes back
// against the scroll.
const PARENTS: Record<string, string> = { others: "agents" };

// The section whose link marks where the reader is.
export function linkedSection(id: string | null) {
  return (id && PARENTS[id]) ?? id;
}
