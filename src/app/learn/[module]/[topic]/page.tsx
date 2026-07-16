import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopic, modules, resolveRelated } from "@/lib/curriculum";
import {
  getMinutes,
  getRelatedRefs,
  getSources,
  getTopicMedia,
} from "@/lib/enrichment";
import { MediaGallery } from "@/components/MediaGallery";
import { LessonVideo } from "@/components/LessonVideo";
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
  const media = getTopicMedia(mod.id, topic.id);
  const heroKey = media.hero ?? topic.imageKey;
  const detailKeys = media.details ?? topic.detailKeys ?? [];
  const videoKey = media.videoKey ?? topic.videoKey;
  const sources = topic.sources ?? getSources(mod.id, topic.id);
  const minutes = topic.minutes ?? getMinutes(mod.id, topic.id);
  const relatedRefs = getRelatedRefs(mod.id, topic.id, topic.related);
  const relatedHits = relatedRefs
    .map((ref) => resolveRelated(mod.id, ref))
    .filter((hit): hit is NonNullable<typeof hit> => Boolean(hit));

  const topicIndex = mod.topics.findIndex((t) => t.id === topic.id);
  const prev = topicIndex > 0 ? mod.topics[topicIndex - 1] : null;
  const next =
    topicIndex >= 0 && topicIndex < mod.topics.length - 1
      ? mod.topics[topicIndex + 1]
      : null;

  const interactiveBlock = (
    <>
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
          <h2 className="mb-3 font-display text-xl text-ink">Layer hotspots</h2>
          <HotspotDiagram />
        </section>
      )}

      {topic.interactive === "explorer" && (
        <TopicExplorer
          title={topic.title}
          specs={topic.specs}
          related={relatedRefs}
          moduleId={mod.id}
        />
      )}

      {topic.interactive === "stepper" && topic.steps && (
        <ProcedureStepper steps={topic.steps} />
      )}
    </>
  );

  const mediaPanel = (
    <div className="space-y-4">
      <MediaGallery
        heroKey={heroKey}
        detailKeys={detailKeys}
        alt={topic.title}
        compact
      />
      {videoKey && <LessonVideo videoKey={videoKey} />}
    </div>
  );

  return (
    <article className="pb-4">
      <VisitTracker moduleId={mod.id} topicId={topic.id} />

      <div className="mb-5">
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
        <p className="mt-2 text-xs font-semibold text-teal-700">
          ~{minutes} min
        </p>
      </div>

      {/* Mobile: single column */}
      <div className="space-y-6 lg:hidden">
        {topic.interactive && interactiveBlock}
        {mediaPanel}
        <LessonBlocks what={topic.what} why={topic.why} how={topic.how} />
        {topic.interactive !== "explorer" && topic.interactive !== "stepper" && (
          <SpecsList specs={topic.specs} />
        )}
        {topic.interactive === "stepper" && topic.specs.length > 0 && (
          <SpecsList specs={topic.specs} />
        )}
        <SourcesSection sources={sources} />
        {topic.interactive !== "explorer" && (
          <RelatedSection hits={relatedHits} />
        )}
        <FooterActions
          moduleId={mod.id}
          topicId={topic.id}
          prev={prev}
          next={next}
        />
      </div>

      {/* Desktop: two columns */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div className="min-w-0 space-y-6">
          {topic.interactive && interactiveBlock}
          <LessonBlocks what={topic.what} why={topic.why} how={topic.how} />
          {topic.interactive !== "explorer" &&
            topic.interactive !== "stepper" && (
              <SpecsList specs={topic.specs} />
            )}
          {topic.interactive === "stepper" && topic.specs.length > 0 && (
            <SpecsList specs={topic.specs} />
          )}
          <SourcesSection sources={sources} />
          {topic.interactive !== "explorer" && (
            <RelatedSection hits={relatedHits} />
          )}
          <FooterActions
            moduleId={mod.id}
            topicId={topic.id}
            prev={prev}
            next={next}
          />
        </div>
        <aside className="max-w-sm">
          <div className="sticky top-20 space-y-4">{mediaPanel}</div>
        </aside>
      </div>
    </article>
  );
}

function LessonBlocks({
  what,
  why,
  how,
}: {
  what: string;
  why: string;
  how: string;
}) {
  return (
    <section className="space-y-4">
      <LessonBlock title="What" body={what} />
      <LessonBlock title="Why it matters" body={why} />
      <LessonBlock title="How to learn it" body={how} />
    </section>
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

function SpecsList({ specs }: { specs: { label: string; value: string }[] }) {
  if (!specs.length) return null;
  return (
    <section>
      <h2 className="mb-3 font-display text-xl text-ink">Key specs</h2>
      <dl className="space-y-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="rounded-xl border border-line bg-paper/80 px-4 py-3"
          >
            <dt className="text-sm font-semibold text-teal-800">{spec.label}</dt>
            <dd className="mt-0.5 text-sm text-slate">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SourcesSection({
  sources,
}: {
  sources: { title: string; org: string; url: string }[];
}) {
  if (!sources.length) return null;
  return (
    <section>
      <h2 className="mb-2 font-display text-xl text-ink">
        Sources & further reading
      </h2>
      <ul className="space-y-2">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-line bg-white px-4 py-3 transition-colors hover:border-teal-300 hover:bg-teal-50"
            >
              <p className="text-sm font-semibold text-teal-800">
                {source.title}
              </p>
              <p className="mt-0.5 text-xs text-slate">{source.org}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RelatedSection({
  hits,
}: {
  hits: {
    moduleId: string;
    topicId: string;
    topic: { title: string };
  }[];
}) {
  if (!hits.length) return null;
  return (
    <section>
      <h2 className="mb-2 font-display text-xl text-ink">Related</h2>
      <ul className="flex flex-wrap gap-2">
        {hits.map((hit) => (
          <li key={`${hit.moduleId}/${hit.topicId}`}>
            <Link
              href={`/learn/${hit.moduleId}/${hit.topicId}`}
              className="inline-flex min-h-10 items-center rounded-lg border border-line bg-white px-3 text-sm font-medium text-teal-700 hover:border-teal-300 hover:bg-teal-50"
            >
              {hit.topic.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FooterActions({
  moduleId,
  topicId,
  prev,
  next,
}: {
  moduleId: string;
  topicId: string;
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
}) {
  return (
    <>
      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <MarkLearned moduleId={moduleId} topicId={topicId} />
        <Link
          href={`/quiz/${moduleId}`}
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink hover:border-teal-300 hover:bg-teal-50"
        >
          Module quiz
        </Link>
      </div>

      <nav className="grid grid-cols-2 gap-3">
        {prev ? (
          <Link
            href={`/learn/${moduleId}/${prev.id}`}
            className="min-h-12 rounded-xl border border-line bg-white px-3 py-3 text-sm font-semibold text-ink hover:bg-mist"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/learn/${moduleId}/${next.id}`}
            className="min-h-12 rounded-xl bg-teal-600 px-3 py-3 text-right text-sm font-semibold text-white hover:bg-teal-700"
          >
            {next.title} →
          </Link>
        ) : (
          <Link
            href={`/quiz/${moduleId}`}
            className="min-h-12 rounded-xl bg-teal-600 px-3 py-3 text-right text-sm font-semibold text-white hover:bg-teal-700"
          >
            Take quiz →
          </Link>
        )}
      </nav>
    </>
  );
}
