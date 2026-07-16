import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule, modules } from "@/lib/curriculum";
import { moduleCover } from "@/lib/assets";
import { MediaImage } from "@/components/MediaImage";
import { TopicList } from "@/components/TopicList";

export function generateStaticParams() {
  return modules.map((m) => ({ module: m.id }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleId } = await params;
  const mod = getModule(moduleId);
  if (!mod) notFound();

  return (
    <div className="space-y-6 pb-4">
      <div className="overflow-hidden rounded-2xl border border-line">
        <MediaImage
          src={moduleCover[mod.id]}
          alt={mod.title}
          aspect="16/9"
          className="rounded-none max-h-56 sm:max-h-72"
        />
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Module
        </p>
        <h1 className="mt-1 font-display text-3xl text-ink sm:text-4xl">
          {mod.title}
        </h1>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-slate">
          {mod.blurb}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/learn/${mod.id}/${mod.topics[0]?.id}`}
          className="inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Start first topic
        </Link>
        <Link
          href={`/quiz/${mod.id}`}
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-teal-300 hover:bg-teal-50"
        >
          Take module quiz
        </Link>
      </div>

      <section>
        <h2 className="mb-3 font-display text-xl text-ink">Topics</h2>
        <TopicList moduleId={mod.id} topics={mod.topics} />
      </section>
    </div>
  );
}
