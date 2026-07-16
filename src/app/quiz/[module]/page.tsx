import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule, modules } from "@/lib/curriculum";
import { ModuleQuiz } from "@/components/ModuleQuiz";

export function generateStaticParams() {
  return modules.map((m) => ({ module: m.id }));
}

export default async function ModuleQuizPage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleId } = await params;
  const mod = getModule(moduleId);
  if (!mod) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-5 pb-4">
      <div>
        <Link
          href={`/learn/${mod.id}`}
          className="text-sm font-semibold text-teal-700 hover:text-teal-600"
        >
          ← {mod.title}
        </Link>
        <h1 className="mt-2 font-display text-3xl text-ink">
          {mod.title} quiz
        </h1>
        <p className="mt-1 text-sm text-slate">
          {mod.quiz.length} questions · instant feedback after each answer
        </p>
      </div>
      <ModuleQuiz moduleId={mod.id} questions={mod.quiz} />
    </div>
  );
}
