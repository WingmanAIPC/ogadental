import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopic, modules } from "@/lib/curriculum";
import { topicImage } from "@/lib/assets";
import { MediaImage } from "@/components/MediaImage";
import { MarkLearned } from "@/components/MarkLearned";
import { VisitTracker } from "@/components/VisitTracker";
import { ToothChart } from "@/components/ToothChart";
import { HotspotDiagram } from "@/components/HotspotDiagram";
import { TopicExplorer } from "@/components/TopicExplorer";
import { ProcedureStepper } from "@/components/ProcedureStepper";

export function generateStaticParams() {
  return modules.flatMap((m) =>
    m.topics.map((t) => ({ module: m.id, topic: t.id })),
  );
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ module: string; topic: string }>;
}) {
  const { module: moduleId, topic: topicId } = await params;
  const result = getTopic(moduleId, topicId);
  if (!result) notFound();

  const { module: mod, topic } = result;
  const imageSrc = topic.imageKey
    ? topicImage[topic.imageKey] ?? null
    : null;
  const topicIndex = mod.topics.findIndex((t) => t.id === topic.id);
  const prev = topicIndex > 0 ? mod.topics[topicIndex - 1] : null;
  const next =
    topicIndex >= 0 && topicIndex < mod.topics.length - 1
      ? mod.topics[topicIndex + 1]
      : null;

  return (
    <article className="space-y-6 pb-4">
      <VisitTracker moduleId={mod.id} topicId={topic.id} />

      <div>
        <Link
          href={`/learn/${mod.id}`}
          className="text-sm font-semibold text-teal-700 hover:text-teal-600"
        >
          ← {mod.title}
        </Link>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
          {topic.title}
        </h1>
        <p className="mt-2 text-base text-slate">{topic.summary}</p>
      </div>

      <MediaImage
        src={imageSrc}
        alt={topic.title}
        aspect="4/3"
        className="rounded-2xl border border-line"
      />

      <section className="space-y-4">
        <LessonBlock title="What" body={topic.what} />
        <LessonBlock title="Why it matters" body={topic.why} />
        <LessonBlock title="How to learn it" body={topic.how} />
      </section>

      {topic.interactive === "tooth-chart" && (
        <section>
          <h2 className="mb-3 font-display text-xl text-ink">
            Interactive tooth chart
          </h2>
          <ToothChart />
        </section>
      )}

      {topic.interactive === "anatomy-hotspots" && (
        <section>
          <h2 className="mb-3 font-display text-xl text-ink">
            Layer hotspots
          </h2>
          <HotspotDiagram />
        </section>
      )}

      {topic.interactive === "explorer" && (
        <TopicExplorer
          title={topic.title}
          specs={topic.specs}
          related={topic.related}
          moduleId={mod.id}
        />
      )}

      {topic.interactive === "stepper" && topic.steps && (
        <ProcedureStepper steps={topic.steps} />
      )}

      {topic.interactive !== "explorer" && topic.specs.length > 0 && (
        <section>
          <h2 className="mb-3 font-display text-xl text-ink">Key specs</h2>
          <dl className="space-y-2">
            {topic.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-line bg-paper/80 px-4 py-3"
              >
                <dt className="text-sm font-semibold text-teal-800">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 text-sm text-slate">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {topic.interactive !== "explorer" && topic.related.length > 0 && (
        <section>
          <h2 className="mb-2 font-display text-xl text-ink">Related</h2>
          <ul className="flex flex-wrap gap-2">
            {topic.related.map((id) => {
              const related = getTopic(mod.id, id);
              return (
                <li key={id}>
                  <Link
                    href={`/learn/${mod.id}/${id}`}
                    className="inline-flex min-h-10 items-center rounded-lg border border-line bg-white px-3 text-sm font-medium text-teal-700 hover:border-teal-300 hover:bg-teal-50"
                  >
                    {related?.topic.title ?? id}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <MarkLearned moduleId={mod.id} topicId={topic.id} />
        <Link
          href={`/quiz/${mod.id}`}
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-teal-300 hover:bg-teal-50"
        >
          Module quiz
        </Link>
      </div>

      <nav className="grid grid-cols-2 gap-3">
        {prev ? (
          <Link
            href={`/learn/${mod.id}/${prev.id}`}
            className="min-h-12 rounded-xl border border-line bg-white px-3 py-3 text-sm font-semibold text-ink hover:bg-mist"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/learn/${mod.id}/${next.id}`}
            className="min-h-12 rounded-xl bg-teal-600 px-3 py-3 text-right text-sm font-semibold text-white hover:bg-teal-700"
          >
            {next.title} →
          </Link>
        ) : (
          <Link
            href={`/quiz/${mod.id}`}
            className="min-h-12 rounded-xl bg-teal-600 px-3 py-3 text-right text-sm font-semibold text-white hover:bg-teal-700"
          >
            Take quiz →
          </Link>
        )}
      </nav>
    </article>
  );
}

function LessonBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="font-display text-xl text-ink">{title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate sm:text-base">
        {body}
      </p>
    </div>
  );
}
