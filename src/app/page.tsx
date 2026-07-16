import Link from "next/link";
import { modules } from "@/lib/curriculum";
import { moduleCover } from "@/lib/assets";
import { MediaImage } from "@/components/MediaImage";
import { ContinueLearning } from "@/components/ContinueLearning";

export default function HomePage() {
  return (
    <div className="space-y-10 pb-4">
      <section className="reveal relative overflow-hidden rounded-3xl border border-line/60">
        <div className="absolute inset-0">
          <MediaImage
            src="/images/brand/hero.jpg"
            alt="Modern dental operatory"
            aspect="16/9"
            className="h-full min-h-[22rem] rounded-none sm:min-h-[26rem]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/35 to-teal-800/20" />
        </div>
        <div className="relative flex min-h-[22rem] flex-col justify-end px-5 py-8 sm:min-h-[26rem] sm:px-8 sm:py-10">
          <p className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
            Ogadental
          </p>
          <h1 className="mt-3 max-w-md font-display text-2xl leading-tight text-white/95 sm:text-3xl">
            Learn dentistry by exploring
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/80 sm:text-base">
            Interactive lessons on anatomy, instruments, machines, materials,
            procedures, and clinic basics.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/learn/anatomy"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-600"
            >
              Start with Tooth Anatomy
            </Link>
            <Link
              href="/progress"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              View progress
            </Link>
          </div>
        </div>
      </section>

      <ContinueLearning />

      <section className="reveal reveal-delay-1">
        <h2 className="font-display text-2xl text-ink">Explore modules</h2>
        <p className="mt-1 text-sm text-slate">
          Pick a path — each module builds clinic-ready vocabulary.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <Link
              key={mod.id}
              href={`/learn/${mod.id}`}
              className="group overflow-hidden rounded-2xl border border-line bg-paper/80 transition-colors hover:border-teal-300"
            >
              <MediaImage
                src={moduleCover[mod.id]}
                alt={mod.title}
                aspect="4/3"
                className="rounded-none transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="px-4 py-4">
                <h3 className="font-display text-xl text-ink group-hover:text-teal-700">
                  {mod.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate">
                  {mod.blurb}
                </p>
                <p className="mt-2 text-xs font-semibold text-teal-600">
                  {mod.topics.length} topics
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <p className="text-center text-[11px] leading-relaxed text-slate/80">
        Ogadental is for educational use only and is not a substitute for
        professional training or clinical judgment.
      </p>
    </div>
  );
}
