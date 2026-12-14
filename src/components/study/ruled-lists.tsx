import { Heading } from "@/components/ui/heading";

export type RuledList = { title: string; items: string[] };

// Lists side by side, each point under a hairline.
export function RuledLists({ lists }: { lists: RuledList[] }) {
  return (
    <div className="grid gap-x-gutter gap-y-fluid-md lg:grid-cols-2">
      {lists.map(({ title, items }) => (
        <div key={title} className="grid content-start gap-4">
          <Heading as="h3" size="item">
            {title}
          </Heading>
          <ul className="grid">
            {items.map((item) => (
              <li
                key={item}
                className="max-w-[50ch] border-t border-rule py-4 text-pretty"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
