import { tieLastWords } from "@/lib/text";

// The last words of a study, set apart on the panel tint: a sentence to keep,
// then what supports it.
export function Closing({ lead, body }: { lead: string; body: string }) {
  return (
    <div className="panel grid gap-5 rounded-2xl p-[clamp(1.5rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-gutter">
      <p className="display text-2xl text-balance">{lead}</p>
      <p className="max-w-[60ch] text-pretty">{tieLastWords(body)}</p>
    </div>
  );
}
