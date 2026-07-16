"use client";

import type { QuizQuestion } from "@/lib/curriculum";
import { saveQuizScore } from "@/lib/progress";
import { Quiz } from "@/components/Quiz";

export function ModuleQuiz({
  moduleId,
  questions,
}: {
  moduleId: string;
  questions: QuizQuestion[];
}) {
  return (
    <Quiz
      questions={questions}
      onComplete={(percent) => {
        saveQuizScore(moduleId, percent);
      }}
    />
  );
}
