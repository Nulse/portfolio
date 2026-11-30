import { notFound } from "next/navigation";

// Any address without a page, in the language of its path.
export default function CatchAllPage() {
  notFound();
}
