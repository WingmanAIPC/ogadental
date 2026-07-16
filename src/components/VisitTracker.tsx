"use client";

import { useEffect } from "react";
import { markVisited } from "@/lib/progress";

export function VisitTracker({
  moduleId,
  topicId,
}: {
  moduleId: string;
  topicId: string;
}) {
  useEffect(() => {
    markVisited(moduleId, topicId);
  }, [moduleId, topicId]);

  return null;
}
