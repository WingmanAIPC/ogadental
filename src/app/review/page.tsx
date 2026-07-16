import { FlashcardSession } from "@/components/FlashcardSession";

export default function ReviewPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6 pb-4">
      <div>
        <h1 className="font-display text-3xl text-ink">Daily review</h1>
        <p className="mt-1 text-sm text-slate">
          A short coach session — see it, recall it, then decide honestly.
        </p>
      </div>
      <FlashcardSession />
    </div>
  );
}
