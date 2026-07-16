import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group min-w-0">
          <span className="font-display text-xl font-semibold tracking-tight text-teal-700 transition-colors group-hover:text-teal-600 sm:text-2xl">
            Ogadental
          </span>
          <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-slate">
            Learn dentistry
          </span>
        </Link>
        <p className="max-w-[10rem] text-right text-[10px] leading-snug text-slate/80 sm:max-w-xs sm:text-[11px]">
          For education only — not clinical advice.
        </p>
      </div>
    </header>
  );
}
