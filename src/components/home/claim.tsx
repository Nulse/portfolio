import { Lede } from "@/components/ui/lede";

// The sentence that opens a step: what it means, under a short accent.
export function Claim({ children }: { children: string }) {
  return (
    <Lede
      size="md"
      className="reveal relative max-w-[30ch] pt-5 text-balance whitespace-pre-line before:absolute before:top-0 before:left-0 before:h-0.5 before:w-[18px] before:bg-accent"
    >
      {children}
    </Lede>
  );
}
