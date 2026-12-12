import Link from "next/link";

export function EdgeQuoteTab() {
  return (
    <Link
      href="/request-a-quote"
      aria-label="Request a Quote"
      style={{ writingMode: "vertical-rl" }}
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center justify-center rounded-l-sm border border-r-0 border-[#C7A66B] bg-[#C7A66B] px-2.5 py-5 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#091827] shadow-lg transition-colors hover:bg-[#d9be8d] lg:flex"
    >
      REQUEST A QUOTE
    </Link>
  );
}
