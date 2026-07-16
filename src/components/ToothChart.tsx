"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type ToothType = "incisor" | "canine" | "premolar" | "molar";

type Tooth = {
  universal: number;
  fdi: number;
  name: string;
  type: ToothType;
  commonNotes: string;
  arch: "upper" | "lower";
};

const TYPE_NOTES: Record<ToothType, string> = {
  incisor: "Cutting edge for biting into food; typically one root.",
  canine: "Pointed cusp for tearing; longest root of the anterior teeth.",
  premolar: "Transitional grinding; usually one or two roots.",
  molar: "Broad chewing surface; often two or three roots.",
};

function buildArch(
  universals: number[],
  fdis: number[],
  arch: "upper" | "lower",
  sideOrder: "right-to-left" | "left-to-right",
): Tooth[] {
  const jaw = arch === "upper" ? "Maxillary" : "Mandibular";
  const labels =
    sideOrder === "right-to-left"
      ? ([
          ["right", "3rd molar"],
          ["right", "2nd molar"],
          ["right", "1st molar"],
          ["right", "2nd premolar"],
          ["right", "1st premolar"],
          ["right", "canine"],
          ["right", "lateral incisor"],
          ["right", "central incisor"],
        ] as const)
      : ([
          ["left", "central incisor"],
          ["left", "lateral incisor"],
          ["left", "canine"],
          ["left", "1st premolar"],
          ["left", "2nd premolar"],
          ["left", "1st molar"],
          ["left", "2nd molar"],
          ["left", "3rd molar"],
        ] as const);

  return universals.map((universal, i) => {
    const [side, label] = labels[i];
    const type: ToothType = label.includes("molar")
      ? "molar"
      : label.includes("premolar")
        ? "premolar"
        : label.includes("canine")
          ? "canine"
          : "incisor";
    return {
      universal,
      fdi: fdis[i],
      name: `${jaw} ${side} ${label}`,
      type,
      commonNotes: TYPE_NOTES[type],
      arch,
    };
  });
}

const UPPER: Tooth[] = [
  ...buildArch(
    [1, 2, 3, 4, 5, 6, 7, 8],
    [18, 17, 16, 15, 14, 13, 12, 11],
    "upper",
    "right-to-left",
  ),
  ...buildArch(
    [9, 10, 11, 12, 13, 14, 15, 16],
    [21, 22, 23, 24, 25, 26, 27, 28],
    "upper",
    "left-to-right",
  ),
];

// Facing the patient: lower left-to-right = #32→#25 (right) then #24→#17 (left)
const LOWER: Tooth[] = [
  ...buildArch(
    [32, 31, 30, 29, 28, 27, 26, 25],
    [48, 47, 46, 45, 44, 43, 42, 41],
    "lower",
    "right-to-left",
  ),
  ...buildArch(
    [24, 23, 22, 21, 20, 19, 18, 17],
    [31, 32, 33, 34, 35, 36, 37, 38],
    "lower",
    "left-to-right",
  ),
];

function toothWidth(type: ToothType) {
  if (type === "molar") return 18;
  if (type === "premolar") return 14;
  if (type === "canine") return 12;
  return 11;
}

function toothHeight(type: ToothType, arch: "upper" | "lower") {
  const base = type === "molar" ? 28 : type === "premolar" ? 26 : 30;
  return arch === "upper" ? base : base * 0.95;
}

function ToothShape({
  tooth,
  x,
  selected,
  onSelect,
}: {
  tooth: Tooth;
  x: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const w = toothWidth(tooth.type);
  const h = toothHeight(tooth.type, tooth.arch);
  const y = tooth.arch === "upper" ? 8 : 72;
  const rx = tooth.type === "incisor" ? 3 : 5;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx}
        role="button"
        tabIndex={0}
        aria-label={`Tooth ${tooth.universal}: ${tooth.name}`}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        className={cn(
          "cursor-pointer outline-none transition-colors",
          selected
            ? "fill-teal-500 stroke-teal-700"
            : "fill-teal-100 stroke-teal-600/70 hover:fill-teal-200",
        )}
        strokeWidth={selected ? 2.2 : 1.4}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        className={cn(
          "pointer-events-none select-none text-[9px] font-semibold",
          selected ? "fill-white" : "fill-teal-800",
        )}
        style={{ fontSize: 9 }}
      >
        {tooth.universal}
      </text>
    </g>
  );
}

function ArchRow({
  teeth,
  selected,
  onSelect,
}: {
  teeth: Tooth[];
  selected: number | null;
  onSelect: (n: number) => void;
}) {
  let x = 10;
  const positions = teeth.map((t) => {
    const pos = x;
    x += toothWidth(t.type) + 3;
    return pos;
  });

  return (
    <>
      {teeth.map((t, i) => (
        <ToothShape
          key={t.universal}
          tooth={t}
          x={positions[i]}
          selected={selected === t.universal}
          onSelect={() => onSelect(t.universal)}
        />
      ))}
    </>
  );
}

export function ToothChart() {
  const [selected, setSelected] = useState<number | null>(8);
  const all = [...UPPER, ...LOWER];
  const tooth = all.find((t) => t.universal === selected) ?? null;
  const totalWidth = 10 + UPPER.reduce((s, t) => s + toothWidth(t.type) + 3, 0);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-2xl border border-line bg-paper/80 p-3">
        <svg
          viewBox={`0 0 ${totalWidth} 120`}
          className="mx-auto h-auto w-full min-w-[320px] max-w-xl touch-manipulation"
          role="img"
          aria-label="Permanent dentition chart. Tap a tooth for details."
        >
          <text
            x={totalWidth / 2}
            y={6}
            textAnchor="middle"
            className="fill-slate"
            style={{ fontSize: 8 }}
          >
            Upper (maxillary)
          </text>
          <ArchRow
            teeth={UPPER}
            selected={selected}
            onSelect={setSelected}
          />
          <line
            x1={8}
            x2={totalWidth - 8}
            y1={60}
            y2={60}
            stroke="currentColor"
            className="text-line"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <text
            x={totalWidth / 2}
            y={118}
            textAnchor="middle"
            className="fill-slate"
            style={{ fontSize: 8 }}
          >
            Lower (mandibular)
          </text>
          <ArchRow
            teeth={LOWER}
            selected={selected}
            onSelect={setSelected}
          />
        </svg>
      </div>

      {tooth ? (
        <div
          className="rounded-2xl border border-teal-200 bg-teal-50/80 px-4 py-4"
          aria-live="polite"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
            Selected tooth
          </p>
          <h3 className="mt-1 font-display text-lg text-ink">{tooth.name}</h3>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-slate">Universal</dt>
              <dd className="font-semibold text-ink">#{tooth.universal}</dd>
            </div>
            <div>
              <dt className="text-slate">FDI</dt>
              <dd className="font-semibold text-ink">{tooth.fdi}</dd>
            </div>
            <div>
              <dt className="text-slate">Type</dt>
              <dd className="font-semibold capitalize text-ink">{tooth.type}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-slate">Arch</dt>
              <dd className="font-semibold capitalize text-ink">{tooth.arch}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm leading-relaxed text-slate">
            {tooth.commonNotes}
          </p>
        </div>
      ) : (
        <p className="text-sm text-slate">Tap a tooth to see numbering details.</p>
      )}
    </div>
  );
}
