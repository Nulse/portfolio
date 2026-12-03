// A line break on large screens; on small ones, the text runs on. For the
// `<line></line>` tag of the messages.
export function LargeBreak() {
  return <br className="max-lg:hidden" />;
}
