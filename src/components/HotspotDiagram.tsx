"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type HotspotId = "enamel" | "dentin" | "pulp" | "cementum";

const HOTSPOTS: {
  id: HotspotId;
  name: string;
  description: string;
  cx: number;
  cy: number;
}[] = [
  {
    id: "enamel",
    name: "Enamel",
    description:
      "The hardest tissue in the body. It forms the outer crown shell, is ~96% mineral, and does not regenerate once lost.",
    cx: 100,
    cy: 48,
  },
  {
    id: "dentin",
    name: "Dentin",
    description:
      "Living supportive tissue under enamel and cementum. Microscopic tubules transmit sensation toward the pulp.",
    cx: 100,
    cy: 95,
  },
  {
    id: "pulp",
    name: "Pulp",
    description:
      "The living core with nerves and blood vessels. Inflammation here is a common source of toothache.",
    cx: 100,
    cy: 130,
  },
  {
    id: "cementum",
    name: "Cementum",
    description:
      "A thin mineralized covering on the root surface that anchors the tooth via the periodontal ligament.",
    cx: 72,
    cy: 175,
  },
];

export function HotspotDiagram() {
  const [selected, setSelected] = useState<HotspotId | null>("enamel");
  const active = HOTSPOTS.find((h) => h.id === selected) ?? null;

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-line bg-paper/80 p-3">
        <svg
          viewBox="0 0 200 240"
          className="mx-auto h-auto w-full max-w-xs touch-manipulation"
          role="img"
          aria-label="Tooth cross-section with tappable layers"
        >
          {/* Crown enamel outline */}
          <path
            d="M70 30c0-14 12-24 30-24s30 10 30 24v55c0 8-8 14-14 18l-16 10-16-10c-6-4-14-10-14-18V30Z"
            className={cn(
              "stroke-teal-700/40",
              selected === "enamel" ? "fill-teal-200" : "fill-teal-50",
            )}
            strokeWidth="1.5"
          />
          {/* Dentin */}
          <path
            d="M82 42c0-8 8-14 18-14s18 6 18 14v48c0 6-6 10-10 13l-8 5-8-5c-4-3-10-7-10-13V42Z"
            className={cn(
              "stroke-teal-600/30",
              selected === "dentin" ? "fill-teal-300/80" : "fill-teal-100/90",
            )}
            strokeWidth="1.2"
          />
          {/* Pulp chamber + canal */}
          <path
            d="M94 70c0-4 2-7 6-7s6 3 6 7v40c0 3-1 6-2 10l-2 28-2-28c-1-4-2-7-2-10V70Z"
            className={cn(
              selected === "pulp" ? "fill-coral/80" : "fill-coral/40",
            )}
          />
          {/* Root cementum zones */}
          <path
            d="M78 145c-2 18 2 40 10 55 4 8 8 12 12 14v-55c-8-4-16-8-22-14Z"
            className={cn(
              selected === "cementum" ? "fill-teal-500/50" : "fill-teal-200/70",
            )}
          />
          <path
            d="M122 145c2 18-2 40-10 55-4 8-8 12-12 14v-55c8-4 16-8 22-14Z"
            className={cn(
              selected === "cementum" ? "fill-teal-500/50" : "fill-teal-200/70",
            )}
          />
          {/* Root dentin body */}
          <path
            d="M88 140v70c4 6 8 8 12 8s8-2 12-8v-70c-4 3-8 5-12 5s-8-2-12-5Z"
            className={cn(
              selected === "dentin" ? "fill-teal-300/70" : "fill-teal-100/80",
            )}
          />

          {HOTSPOTS.map((h) => {
            const isActive = selected === h.id;
            return (
              <g key={h.id}>
                {!isActive && (
                  <circle
                    cx={h.cx}
                    cy={h.cy}
                    r={14}
                    className="fill-teal-500/20 pulse-soft"
                  />
                )}
                <circle
                  cx={h.cx}
                  cy={h.cy}
                  r={11}
                  role="button"
                  tabIndex={0}
                  aria-label={h.name}
                  aria-pressed={isActive}
                  onClick={() => setSelected(h.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(h.id);
                    }
                  }}
                  className={cn(
                    "cursor-pointer outline-none transition-colors",
                    isActive
                      ? "fill-teal-600 stroke-white"
                      : "fill-white stroke-teal-600",
                  )}
                  strokeWidth={2}
                />
                <text
                  x={h.cx}
                  y={h.cy + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={cn(
                    "pointer-events-none select-none font-bold",
                    isActive ? "fill-white" : "fill-teal-700",
                  )}
                  style={{ fontSize: 9 }}
                >
                  {h.name[0]}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-1 text-center text-[11px] text-slate">
          Tap a hotspot to explore each layer
        </p>
      </div>

      {active && (
        <div
          className="rounded-2xl border border-teal-200 bg-teal-50/80 px-4 py-4"
          aria-live="polite"
        >
          <h3 className="font-display text-lg text-ink">{active.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">
            {active.description}
          </p>
        </div>
      )}
    </div>
  );
}
