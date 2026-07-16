import type { Flashcard, Source, TopicMedia } from "@/lib/types";
import { allTopics, topicKey } from "@/lib/curriculum";

const sharedSources = {
  ada: {
    title: "Oral health topics",
    org: "American Dental Association",
    url: "https://www.ada.org/resources/research/science-and-research-institute/oral-health-topics",
  },
  cdc: {
    title: "Dental infection prevention",
    org: "CDC",
    url: "https://www.cdc.gov/dental-infection-control/hcp/practice-basics/index.html",
  },
  nidcr: {
    title: "Tooth anatomy & oral health",
    org: "NIDCR / NIH",
    url: "https://www.nidcr.nih.gov/health-info/tooth-decay",
  },
  aae: {
    title: "Root canal treatment guide",
    org: "American Association of Endodontists",
    url: "https://www.aae.org/patients/root-canal-treatment/",
  },
  aap: {
    title: "Periodontal health basics",
    org: "American Academy of Periodontology",
    url: "https://www.perio.org/for-patients/gum-disease-information/",
  },
  fda: {
    title: "Dental devices overview",
    org: "U.S. FDA",
    url: "https://www.fda.gov/medical-devices/dental-devices",
  },
  osha: {
    title: "Bloodborne pathogens & dental offices",
    org: "OSHA",
    url: "https://www.osha.gov/bloodborne-pathogens",
  },
} satisfies Record<string, Source>;

/** Per-topic sources (fallback applied for topics without an entry). */
export const topicSources: Record<string, Source[]> = {
  "anatomy/layers": [sharedSources.nidcr, sharedSources.ada],
  "anatomy/tooth-types": [sharedSources.nidcr, sharedSources.ada],
  "anatomy/surfaces": [sharedSources.ada, sharedSources.nidcr],
  "anatomy/numbering": [sharedSources.ada],
  "anatomy/primary-vs-permanent": [sharedSources.nidcr, sharedSources.ada],
  "anatomy/occlusion": [sharedSources.ada],
  "anatomy/periodontium": [sharedSources.aap, sharedSources.nidcr],
  "instruments/mirror": [sharedSources.ada, sharedSources.fda],
  "instruments/explorer": [sharedSources.ada, sharedSources.fda],
  "instruments/probe": [sharedSources.aap, sharedSources.ada],
  "instruments/scalers": [sharedSources.aap, sharedSources.cdc],
  "instruments/excavators": [sharedSources.ada, sharedSources.fda],
  "instruments/forceps": [sharedSources.ada, sharedSources.fda],
  "instruments/elevators": [sharedSources.ada, sharedSources.fda],
  "instruments/burs": [sharedSources.fda, sharedSources.ada],
  "instruments/matrix": [sharedSources.ada],
  "machines/chair-unit": [sharedSources.fda, sharedSources.cdc],
  "machines/handpieces": [sharedSources.fda, sharedSources.cdc],
  "machines/ultrasonic": [sharedSources.aap, sharedSources.cdc],
  "machines/suction": [sharedSources.cdc, sharedSources.fda],
  "machines/curing-light": [sharedSources.fda, sharedSources.ada],
  "machines/xray": [sharedSources.fda, sharedSources.ada],
  "machines/autoclave": [sharedSources.cdc, sharedSources.fda],
  "machines/compressor": [sharedSources.fda, sharedSources.cdc],
  "machines/cadcam": [sharedSources.fda, sharedSources.ada],
  "materials/composites": [sharedSources.ada, sharedSources.fda],
  "materials/amalgam": [sharedSources.fda, sharedSources.ada],
  "materials/cements": [sharedSources.ada, sharedSources.fda],
  "materials/impressions": [sharedSources.ada, sharedSources.fda],
  "materials/ceramics": [sharedSources.ada, sharedSources.fda],
  "materials/temporaries": [sharedSources.ada],
  "materials/bonding": [sharedSources.ada, sharedSources.fda],
  "procedures/exam": [sharedSources.ada, sharedSources.aap],
  "procedures/prophy": [sharedSources.aap, sharedSources.cdc],
  "procedures/filling": [sharedSources.ada, sharedSources.nidcr],
  "procedures/crown": [sharedSources.ada, sharedSources.fda],
  "procedures/rct": [sharedSources.aae, sharedSources.ada],
  "procedures/extraction": [sharedSources.ada],
  "procedures/whitening": [sharedSources.ada, sharedSources.fda],
  "procedures/ortho": [sharedSources.ada],
  "clinic/ppe": [sharedSources.cdc, sharedSources.osha],
  "clinic/sterilization": [sharedSources.cdc, sharedSources.fda],
  "clinic/clinic-zones": [sharedSources.cdc],
  "clinic/patient-flow": [sharedSources.ada, sharedSources.cdc],
  "clinic/clinic-safety": [sharedSources.osha, sharedSources.cdc],
  "clinic/four-handed": [sharedSources.ada, sharedSources.cdc],
};

export const topicMedia: Record<string, TopicMedia> = {
  "anatomy/layers": {
    hero: "anatomy-layers",
    details: ["anatomy-cover"],
  },
  "anatomy/tooth-types": { hero: "anatomy-types" },
  "anatomy/surfaces": { hero: "anatomy-surfaces" },
  "anatomy/numbering": { hero: "anatomy-numbering" },
  "anatomy/primary-vs-permanent": { hero: "anatomy-primary" },
  "anatomy/occlusion": { hero: "anatomy-occlusion" },
  "anatomy/periodontium": {
    hero: "anatomy-periodontium",
    details: ["anatomy-layers"],
  },
  "instruments/mirror": {
    hero: "inst-mirror",
    details: ["instruments-cover"],
  },
  "instruments/explorer": { hero: "inst-explorer" },
  "instruments/probe": { hero: "inst-probe" },
  "instruments/scalers": { hero: "inst-scalers" },
  "instruments/excavators": { hero: "inst-excavators" },
  "instruments/forceps": { hero: "inst-forceps" },
  "instruments/elevators": { hero: "inst-elevators" },
  "instruments/burs": { hero: "inst-burs" },
  "instruments/matrix": { hero: "inst-matrix" },
  "machines/chair-unit": { hero: "mach-chair" },
  "machines/handpieces": {
    hero: "mach-handpiece",
    details: ["mach-handpiece-detail"],
    videoKey: "clip-handpiece",
  },
  "machines/ultrasonic": {
    hero: "mach-ultrasonic",
    videoKey: "clip-ultrasonic",
  },
  "machines/suction": { hero: "mach-suction" },
  "machines/curing-light": { hero: "mach-curing" },
  "machines/xray": { hero: "mach-xray" },
  "machines/autoclave": { hero: "mach-autoclave" },
  "machines/compressor": { hero: "mach-compressor" },
  "machines/cadcam": {
    hero: "mach-cadcam",
    videoKey: "clip-crown",
  },
  "materials/composites": {
    hero: "mat-composite",
    details: ["mat-bonding"],
  },
  "materials/amalgam": { hero: "mat-amalgam" },
  "materials/cements": { hero: "mat-cement" },
  "materials/impressions": { hero: "mat-impression" },
  "materials/ceramics": { hero: "mat-ceramic" },
  "materials/temporaries": { hero: "mat-temp" },
  "materials/bonding": { hero: "mat-bonding" },
  "procedures/exam": { hero: "proc-exam" },
  "procedures/prophy": { hero: "proc-prophy" },
  "procedures/filling": {
    hero: "proc-filling",
    details: ["mat-composite"],
    videoKey: "clip-filling",
  },
  "procedures/crown": {
    hero: "proc-crown",
    videoKey: "clip-crown",
  },
  "procedures/rct": { hero: "proc-rct" },
  "procedures/extraction": { hero: "proc-extraction" },
  "procedures/whitening": { hero: "proc-whitening" },
  "procedures/ortho": { hero: "proc-ortho" },
  "clinic/ppe": { hero: "clinic-ppe" },
  "clinic/sterilization": { hero: "clinic-sterile" },
  "clinic/clinic-zones": { hero: "clinic-zones" },
  "clinic/patient-flow": { hero: "clinic-flow" },
  "clinic/clinic-safety": { hero: "clinic-safety" },
  "clinic/four-handed": { hero: "clinic-fourhanded" },
};

export function getMinutes(moduleId: string, topicId: string) {
  // Most lessons are short; procedures and machines get a bit more time.
  if (moduleId === "procedures" || moduleId === "machines") return 5;
  if (moduleId === "anatomy") return 4;
  return 3;
}

/** Cross-module related overrides (merged on top of topic.related). */
export const relatedOverrides: Record<string, string[]> = {
  "anatomy/layers": [
    "anatomy/tooth-types",
    "procedures/rct",
    "procedures/filling",
  ],
  "anatomy/periodontium": [
    "instruments/probe",
    "machines/ultrasonic",
    "procedures/prophy",
  ],
  "instruments/probe": [
    "anatomy/periodontium",
    "procedures/exam",
    "procedures/prophy",
  ],
  "instruments/burs": [
    "machines/handpieces",
    "procedures/filling",
    "procedures/crown",
  ],
  "machines/handpieces": [
    "instruments/burs",
    "procedures/filling",
    "machines/compressor",
  ],
  "machines/ultrasonic": [
    "instruments/scalers",
    "procedures/prophy",
    "machines/suction",
  ],
  "machines/curing-light": [
    "materials/composites",
    "materials/bonding",
    "procedures/filling",
  ],
  "machines/autoclave": [
    "clinic/sterilization",
    "clinic/ppe",
    "clinic/clinic-zones",
  ],
  "machines/cadcam": [
    "materials/ceramics",
    "procedures/crown",
    "materials/impressions",
  ],
  "materials/composites": [
    "materials/bonding",
    "machines/curing-light",
    "procedures/filling",
  ],
  "procedures/filling": [
    "materials/composites",
    "instruments/matrix",
    "machines/curing-light",
  ],
  "procedures/crown": [
    "materials/ceramics",
    "machines/cadcam",
    "materials/temporaries",
  ],
  "procedures/rct": ["anatomy/layers", "machines/xray", "procedures/crown"],
  "procedures/extraction": [
    "instruments/elevators",
    "instruments/forceps",
    "machines/xray",
  ],
  "clinic/ppe": [
    "clinic/sterilization",
    "clinic/clinic-safety",
    "machines/autoclave",
  ],
  "clinic/sterilization": [
    "machines/autoclave",
    "clinic/ppe",
    "clinic/clinic-zones",
  ],
};

function cardsForTopic(
  moduleId: string,
  topicId: string,
  title: string,
  specs: { label: string; value: string }[],
  imageKey?: string,
): Flashcard[] {
  const key = topicKey(moduleId, topicId);
  const cards: Flashcard[] = [
    {
      id: `${key}::name`,
      topicKey: key,
      front: "What is this lesson about?",
      back: title,
      imageKey,
    },
  ];
  for (const spec of specs.slice(0, 2)) {
    cards.push({
      id: `${key}::${spec.label.toLowerCase().replace(/\s+/g, "-")}`,
      topicKey: key,
      front: `${title}: what about “${spec.label}”?`,
      back: spec.value,
      imageKey,
    });
  }
  return cards;
}

export function getSources(moduleId: string, topicId: string): Source[] {
  return (
    topicSources[topicKey(moduleId, topicId)] ?? [
      sharedSources.ada,
      sharedSources.nidcr,
    ]
  );
}

export function getTopicMedia(moduleId: string, topicId: string): TopicMedia {
  return topicMedia[topicKey(moduleId, topicId)] ?? {};
}

export function getRelatedRefs(
  moduleId: string,
  topicId: string,
  fallback: string[],
): string[] {
  return relatedOverrides[topicKey(moduleId, topicId)] ?? fallback;
}

export function getAllFlashcards(): Flashcard[] {
  return allTopics().flatMap(({ moduleId, topic }) =>
    cardsForTopic(
      moduleId,
      topic.id,
      topic.title,
      topic.specs,
      getTopicMedia(moduleId, topic.id).hero ?? topic.imageKey,
    ),
  );
}

export function getFlashcardsForTopic(
  moduleId: string,
  topicId: string,
): Flashcard[] {
  const hit = allTopics().find(
    (t) => t.moduleId === moduleId && t.topic.id === topicId,
  );
  if (!hit) return [];
  return cardsForTopic(
    moduleId,
    topicId,
    hit.topic.title,
    hit.topic.specs,
    getTopicMedia(moduleId, topicId).hero ?? hit.topic.imageKey,
  );
}
