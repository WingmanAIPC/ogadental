export type BrandAsset = {
  id: string;
  kind: "image" | "video";
  src: string | null;
  poster?: string | null;
  alt: string;
  prompt: string;
  aspect: string;
};

const A = <T extends Record<string, BrandAsset>>(a: T) => a;

export const images = A({
  hero: {
    id: "hero",
    kind: "image",
    src: "/images/brand/hero.jpg",
    alt: "Modern dental operatory with cool clinical light",
    aspect: "16/9",
    prompt:
      "Cinematic wide photograph of a modern bright dental operatory, soft cool daylight, teal and soft white clinical palette, dental chair and overhead light softly blurred, no text no logos no faces, premium editorial photography",
  },
  anatomy: {
    id: "anatomy",
    kind: "image",
    src: "/images/anatomy/cover.jpg",
    alt: "Cross-section illustration of a molar tooth",
    aspect: "4/3",
    prompt:
      "Clean medical illustration cross-section of human molar tooth showing enamel dentin pulp root canal cementum, soft cool white background, educational textbook quality, no text",
  },
  instruments: {
    id: "instruments",
    kind: "image",
    src: "/images/instruments/cover.jpg",
    alt: "Dental hand instruments on a clinical tray",
    aspect: "4/3",
    prompt:
      "Product photography flatlay of stainless steel dental hand instruments on cool white tray, soft clinical lighting, teal accent edge, no text",
  },
  machines: {
    id: "machines",
    kind: "image",
    src: "/images/machines/cover.jpg",
    alt: "Dental unit equipment and handpieces",
    aspect: "4/3",
    prompt:
      "Modern dental unit equipment still life with handpiece tray ultrasonic scaler curing light suction tips, cool clinical lighting, no people no text",
  },
  materials: {
    id: "materials",
    kind: "image",
    src: "/images/materials/cover.jpg",
    alt: "Dental restorative materials arranged neatly",
    aspect: "4/3",
    prompt:
      "Clean product photo of dental composite syringes cement capsules impression trays ceramic crown on cool white surface, soft teal accents, educational catalog style, no text",
  },
  procedures: {
    id: "procedures",
    kind: "image",
    src: "/images/procedures/cover.jpg",
    alt: "Dentist tools prepared for a procedure",
    aspect: "4/3",
    prompt:
      "Overhead photo of prepared dental procedure tray with mirror explorer suction tip gauze in bright operatory, cool clinical tones, no faces no text",
  },
  clinic: {
    id: "clinic",
    kind: "image",
    src: "/images/clinic/cover.jpg",
    alt: "Sterilization and PPE setup in a dental clinic",
    aspect: "4/3",
    prompt:
      "Clinical photo of dental sterilization area with autoclave pouches gloves masks organized on clean counters, cool white and teal palette, no faces no text",
  },
});

export const videos = A({
  heroLoop: {
    id: "hero-loop",
    kind: "video",
    src: null,
    poster: "/images/brand/hero.jpg",
    alt: "Soft motion inside a modern dental operatory",
    aspect: "16/9",
    prompt:
      "Slow gentle cinematic pan across a bright modern dental operatory, soft daylight, teal and white clinical palette, empty chair, calm educational mood, no people no text",
  },
});

export const moduleCover: Record<string, string> = {
  anatomy: "/images/anatomy/cover.jpg",
  instruments: "/images/instruments/cover.jpg",
  machines: "/images/machines/cover.jpg",
  materials: "/images/materials/cover.jpg",
  procedures: "/images/procedures/cover.jpg",
  clinic: "/images/clinic/cover.jpg",
};

/** Topic image keys → local public paths (module covers used as rich fallbacks). */
export const topicImage: Record<string, string> = {
  "anatomy-layers": "/images/anatomy/layers.jpg",
  "anatomy-types": "/images/anatomy/cover.jpg",
  "anatomy-surfaces": "/images/anatomy/cover.jpg",
  "anatomy-numbering": "/images/anatomy/cover.jpg",
  "anatomy-primary": "/images/anatomy/cover.jpg",
  "anatomy-occlusion": "/images/anatomy/cover.jpg",
  "anatomy-periodontium": "/images/anatomy/layers.jpg",
  "inst-mirror": "/images/instruments/mirror.jpg",
  "inst-explorer": "/images/instruments/explorer.jpg",
  "inst-probe": "/images/instruments/cover.jpg",
  "inst-scalers": "/images/instruments/cover.jpg",
  "inst-excavators": "/images/instruments/cover.jpg",
  "inst-forceps": "/images/instruments/cover.jpg",
  "inst-elevators": "/images/instruments/cover.jpg",
  "inst-burs": "/images/instruments/cover.jpg",
  "inst-matrix": "/images/instruments/cover.jpg",
  "mach-chair": "/images/machines/chair.jpg",
  "mach-handpiece": "/images/machines/handpiece.jpg",
  "mach-ultrasonic": "/images/machines/cover.jpg",
  "mach-suction": "/images/machines/cover.jpg",
  "mach-curing": "/images/machines/cover.jpg",
  "mach-xray": "/images/machines/cover.jpg",
  "mach-autoclave": "/images/machines/autoclave.jpg",
  "mach-compressor": "/images/machines/cover.jpg",
  "mach-cadcam": "/images/machines/cover.jpg",
  "mat-composite": "/images/materials/composite.jpg",
  "mat-amalgam": "/images/materials/cover.jpg",
  "mat-cement": "/images/materials/cover.jpg",
  "mat-impression": "/images/materials/cover.jpg",
  "mat-ceramic": "/images/materials/cover.jpg",
  "mat-temp": "/images/materials/cover.jpg",
  "mat-bonding": "/images/materials/cover.jpg",
  "proc-exam": "/images/procedures/cover.jpg",
  "proc-prophy": "/images/procedures/cover.jpg",
  "proc-filling": "/images/procedures/filling.jpg",
  "proc-crown": "/images/procedures/cover.jpg",
  "proc-rct": "/images/procedures/cover.jpg",
  "proc-extraction": "/images/procedures/cover.jpg",
  "proc-whitening": "/images/procedures/cover.jpg",
  "proc-ortho": "/images/procedures/cover.jpg",
  "clinic-ppe": "/images/clinic/ppe.jpg",
  "clinic-sterile": "/images/clinic/cover.jpg",
  "clinic-zones": "/images/clinic/cover.jpg",
  "clinic-flow": "/images/clinic/cover.jpg",
  "clinic-safety": "/images/clinic/cover.jpg",
  "clinic-fourhanded": "/images/clinic/cover.jpg",
};

export function assetSrc(key: string | undefined | null): string | null {
  if (!key) return null;
  if (topicImage[key]) return topicImage[key];
  if (moduleCover[key]) return moduleCover[key];
  const all = { ...images, ...videos } as Record<string, BrandAsset>;
  if (all[key]?.src) return all[key].src;
  const byId = Object.values(all).find((a) => a.id === key);
  return byId?.src ?? null;
}
