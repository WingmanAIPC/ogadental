export type BrandAsset = {
  id: string;
  kind: "image" | "video";
  src: string | null;
  poster?: string | null;
  alt: string;
  prompt: string;
  aspect: string;
  captions?: { start: number; end: number; text: string }[];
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
      "Cinematic wide photograph of a modern bright dental operatory, soft cool daylight, teal and soft white clinical palette",
  },
  anatomyCover: {
    id: "anatomy-cover",
    kind: "image",
    src: "/images/anatomy/cover.jpg",
    alt: "Cross-section illustration of a molar tooth",
    aspect: "4/3",
    prompt: "Clean medical illustration cross-section of human molar tooth",
  },
  anatomyLayers: {
    id: "anatomy-layers",
    kind: "image",
    src: "/images/anatomy/layers.jpg",
    alt: "Labeled tooth layer diagram",
    aspect: "4/3",
    prompt: "Educational molar cross section enamel dentin pulp cementum",
  },
  anatomyTypes: {
    id: "anatomy-types",
    kind: "image",
    src: "/images/anatomy/types.jpg",
    alt: "Four tooth types side by side",
    aspect: "4/3",
    prompt: "Educational illustration of incisor canine premolar molar",
  },
  anatomySurfaces: {
    id: "anatomy-surfaces",
    kind: "image",
    src: "/images/anatomy/surfaces.jpg",
    alt: "Tooth surface orientation diagram",
    aspect: "4/3",
    prompt: "Medical diagram showing mesial distal buccal lingual occlusal",
  },
  anatomyNumbering: {
    id: "anatomy-numbering",
    kind: "image",
    src: "/images/anatomy/numbering.jpg",
    alt: "Dental arch numbering chart",
    aspect: "4/3",
    prompt: "Clean dental arch chart for tooth numbering education",
  },
  anatomyPrimary: {
    id: "anatomy-primary",
    kind: "image",
    src: "/images/anatomy/primary.jpg",
    alt: "Primary and permanent dentition comparison",
    aspect: "4/3",
    prompt: "Educational comparison of primary and permanent teeth",
  },
  anatomyOcclusion: {
    id: "anatomy-occlusion",
    kind: "image",
    src: "/images/anatomy/occlusion.jpg",
    alt: "Bite occlusion diagram",
    aspect: "4/3",
    prompt: "Side view of upper and lower teeth in occlusion",
  },
  anatomyPeriodontium: {
    id: "anatomy-periodontium",
    kind: "image",
    src: "/images/anatomy/periodontium.jpg",
    alt: "Gums and periodontal supporting tissues",
    aspect: "4/3",
    prompt: "Medical illustration of gingiva PDL alveolar bone around tooth",
  },
  instrumentsCover: {
    id: "instruments-cover",
    kind: "image",
    src: "/images/instruments/cover.jpg",
    alt: "Dental hand instruments on a clinical tray",
    aspect: "4/3",
    prompt: "Product photography flatlay of stainless steel dental instruments",
  },
  instMirror: {
    id: "inst-mirror",
    kind: "image",
    src: "/images/instruments/mirror.jpg",
    alt: "Dental mouth mirror close-up",
    aspect: "1/1",
    prompt: "Macro product photo of dental mouth mirror",
  },
  instExplorer: {
    id: "inst-explorer",
    kind: "image",
    src: "/images/instruments/explorer.jpg",
    alt: "Dental explorer instrument",
    aspect: "1/1",
    prompt: "Macro product photo of shepherd hook dental explorer",
  },
  instProbe: {
    id: "inst-probe",
    kind: "image",
    src: "/images/instruments/probe.jpg",
    alt: "Periodontal probe with millimeter marks",
    aspect: "1/1",
    prompt: "Macro product photo of periodontal probe with markings",
  },
  instScalers: {
    id: "inst-scalers",
    kind: "image",
    src: "/images/instruments/scalers.jpg",
    alt: "Sickle scaler and curette",
    aspect: "1/1",
    prompt: "Product photo of sickle scaler and Gracey curette",
  },
  instExcavators: {
    id: "inst-excavators",
    kind: "image",
    src: "/images/instruments/excavators.jpg",
    alt: "Spoon excavator",
    aspect: "1/1",
    prompt: "Macro product photo of dental spoon excavator",
  },
  instForceps: {
    id: "inst-forceps",
    kind: "image",
    src: "/images/instruments/forceps.jpg",
    alt: "Extraction forceps",
    aspect: "1/1",
    prompt: "Product photo of dental extraction forceps",
  },
  instElevators: {
    id: "inst-elevators",
    kind: "image",
    src: "/images/instruments/elevators.jpg",
    alt: "Dental elevator",
    aspect: "1/1",
    prompt: "Product photo of straight dental elevator",
  },
  instBurs: {
    id: "inst-burs",
    kind: "image",
    src: "/images/instruments/burs.jpg",
    alt: "Dental burs assortment",
    aspect: "1/1",
    prompt: "Close-up product photo of carbide and diamond dental burs",
  },
  instMatrix: {
    id: "inst-matrix",
    kind: "image",
    src: "/images/instruments/matrix.jpg",
    alt: "Matrix band and retainer",
    aspect: "1/1",
    prompt: "Product photo of Tofflemire matrix retainer and band",
  },
  machinesCover: {
    id: "machines-cover",
    kind: "image",
    src: "/images/machines/cover.jpg",
    alt: "Dental unit equipment",
    aspect: "4/3",
    prompt: "Modern dental unit equipment still life",
  },
  machChair: {
    id: "mach-chair",
    kind: "image",
    src: "/images/machines/chair.jpg",
    alt: "Dental chair and delivery unit",
    aspect: "4/3",
    prompt: "Modern dental chair and delivery unit in bright operatory",
  },
  machHandpiece: {
    id: "mach-handpiece",
    kind: "image",
    src: "/images/machines/handpiece.jpg",
    alt: "High-speed dental handpiece",
    aspect: "1/1",
    prompt: "Product photo of high-speed dental handpiece",
  },
  machHandpieceDetail: {
    id: "mach-handpiece-detail",
    kind: "image",
    src: "/images/machines/handpiece-detail.jpg",
    alt: "Handpiece tip with water spray ports",
    aspect: "1/1",
    prompt: "Macro of dental handpiece head showing water ports",
  },
  machUltrasonic: {
    id: "mach-ultrasonic",
    kind: "image",
    src: "/images/machines/ultrasonic.jpg",
    alt: "Ultrasonic scaler tip",
    aspect: "1/1",
    prompt: "Product photo of ultrasonic scaler handpiece and tip",
  },
  machSuction: {
    id: "mach-suction",
    kind: "image",
    src: "/images/machines/suction.jpg",
    alt: "HVE and saliva ejector tips",
    aspect: "1/1",
    prompt: "Product photo of HVE suction tip and saliva ejector",
  },
  machCuring: {
    id: "mach-curing",
    kind: "image",
    src: "/images/machines/curing.jpg",
    alt: "LED curing light",
    aspect: "1/1",
    prompt: "Product photo of blue LED dental curing light",
  },
  machXray: {
    id: "mach-xray",
    kind: "image",
    src: "/images/machines/xray.jpg",
    alt: "Intraoral X-ray sensor and tubehead",
    aspect: "4/3",
    prompt: "Dental X-ray tubehead and digital sensor on tray",
  },
  machAutoclave: {
    id: "mach-autoclave",
    kind: "image",
    src: "/images/machines/autoclave.jpg",
    alt: "Dental autoclave sterilizer",
    aspect: "4/3",
    prompt: "Modern dental autoclave with instrument pouches",
  },
  machCompressor: {
    id: "mach-compressor",
    kind: "image",
    src: "/images/machines/compressor.jpg",
    alt: "Dental air compressor equipment",
    aspect: "4/3",
    prompt: "Clean dental utility room air compressor and vacuum",
  },
  machCadcam: {
    id: "mach-cadcam",
    kind: "image",
    src: "/images/machines/cadcam.jpg",
    alt: "Intraoral scanner for CAD/CAM",
    aspect: "4/3",
    prompt: "Intraoral dental scanner wand and CAD screen",
  },
  materialsCover: {
    id: "materials-cover",
    kind: "image",
    src: "/images/materials/cover.jpg",
    alt: "Dental restorative materials",
    aspect: "4/3",
    prompt: "Dental composite syringes cement capsules ceramic crown",
  },
  matComposite: {
    id: "mat-composite",
    kind: "image",
    src: "/images/materials/composite.jpg",
    alt: "Composite resin syringes",
    aspect: "1/1",
    prompt: "Product photo of dental composite syringes and shade guide",
  },
  matAmalgam: {
    id: "mat-amalgam",
    kind: "image",
    src: "/images/materials/amalgam.jpg",
    alt: "Amalgam capsules",
    aspect: "1/1",
    prompt: "Product photo of dental amalgam capsules",
  },
  matCement: {
    id: "mat-cement",
    kind: "image",
    src: "/images/materials/cement.jpg",
    alt: "Dental cement capsules",
    aspect: "1/1",
    prompt: "Product photo of dental luting cement capsules",
  },
  matImpression: {
    id: "mat-impression",
    kind: "image",
    src: "/images/materials/impression.jpg",
    alt: "Impression trays and material",
    aspect: "1/1",
    prompt: "Dental impression trays with alginate and PVS cartridges",
  },
  matCeramic: {
    id: "mat-ceramic",
    kind: "image",
    src: "/images/materials/ceramic.jpg",
    alt: "Zirconia and ceramic crowns",
    aspect: "1/1",
    prompt: "Product photo of zirconia and glass ceramic crowns",
  },
  matTemp: {
    id: "mat-temp",
    kind: "image",
    src: "/images/materials/temp.jpg",
    alt: "Temporary crown material",
    aspect: "1/1",
    prompt: "Product photo of bis-acryl temporary crown material",
  },
  matBonding: {
    id: "mat-bonding",
    kind: "image",
    src: "/images/materials/bonding.jpg",
    alt: "Bonding agent bottles",
    aspect: "1/1",
    prompt: "Product photo of dental etch and bonding agent bottles",
  },
  proceduresCover: {
    id: "procedures-cover",
    kind: "image",
    src: "/images/procedures/cover.jpg",
    alt: "Prepared dental procedure tray",
    aspect: "4/3",
    prompt: "Overhead photo of prepared dental procedure tray",
  },
  procExam: {
    id: "proc-exam",
    kind: "image",
    src: "/images/procedures/exam.jpg",
    alt: "Dental exam and charting setup",
    aspect: "4/3",
    prompt: "Dental exam tray with mirror explorer probe chart tablet",
  },
  procProphy: {
    id: "proc-prophy",
    kind: "image",
    src: "/images/procedures/prophy.jpg",
    alt: "Prophylaxis cleaning setup",
    aspect: "4/3",
    prompt: "Dental hygiene tray with prophy angle paste ultrasonic tip",
  },
  procFilling: {
    id: "proc-filling",
    kind: "image",
    src: "/images/procedures/filling.jpg",
    alt: "Composite filling setup",
    aspect: "4/3",
    prompt: "Composite placement instruments curing light shade guide",
  },
  procCrown: {
    id: "proc-crown",
    kind: "image",
    src: "/images/procedures/crown.jpg",
    alt: "Crown preparation and try-in",
    aspect: "4/3",
    prompt: "Dental crown on model with scanner and temporary crown",
  },
  procRct: {
    id: "proc-rct",
    kind: "image",
    src: "/images/procedures/rct.jpg",
    alt: "Root canal instrument setup",
    aspect: "4/3",
    prompt: "Endodontic files irrigant and gutta percha on tray",
  },
  procExtraction: {
    id: "proc-extraction",
    kind: "image",
    src: "/images/procedures/extraction.jpg",
    alt: "Extraction instrument setup",
    aspect: "4/3",
    prompt: "Elevators forceps gauze on sterile extraction tray",
  },
  procWhitening: {
    id: "proc-whitening",
    kind: "image",
    src: "/images/procedures/whitening.jpg",
    alt: "Whitening gel and trays",
    aspect: "4/3",
    prompt: "Dental whitening gel syringes and trays clinical setup",
  },
  procOrtho: {
    id: "proc-ortho",
    kind: "image",
    src: "/images/procedures/ortho.jpg",
    alt: "Braces and clear aligners",
    aspect: "4/3",
    prompt: "Orthodontic brackets wires and clear aligners product photo",
  },
  clinicCover: {
    id: "clinic-cover",
    kind: "image",
    src: "/images/clinic/cover.jpg",
    alt: "Sterilization and PPE setup",
    aspect: "4/3",
    prompt: "Dental sterilization area with autoclave pouches gloves",
  },
  clinicPpe: {
    id: "clinic-ppe",
    kind: "image",
    src: "/images/clinic/ppe.jpg",
    alt: "Dental PPE kit",
    aspect: "4/3",
    prompt: "Nitrile gloves mask eyewear gown arranged clinically",
  },
  clinicSterile: {
    id: "clinic-sterile",
    kind: "image",
    src: "/images/clinic/sterile.jpg",
    alt: "Instrument sterilization workflow",
    aspect: "4/3",
    prompt: "Dirty to clean sterilization workflow pouches autoclave",
  },
  clinicZones: {
    id: "clinic-zones",
    kind: "image",
    src: "/images/clinic/zones.jpg",
    alt: "Operatory zones diagram style photo",
    aspect: "4/3",
    prompt: "Clean bright dental operatory showing organized instrument zones",
  },
  clinicFlow: {
    id: "clinic-flow",
    kind: "image",
    src: "/images/clinic/flow.jpg",
    alt: "Patient reception to operatory flow",
    aspect: "4/3",
    prompt: "Welcoming dental reception desk leading to operatory hallway",
  },
  clinicSafety: {
    id: "clinic-safety",
    kind: "image",
    src: "/images/clinic/safety.jpg",
    alt: "Sharps container and safety setup",
    aspect: "4/3",
    prompt: "Dental operatory safety setup sharps container eyewear",
  },
  clinicFourhanded: {
    id: "clinic-fourhanded",
    kind: "image",
    src: "/images/clinic/fourhanded.jpg",
    alt: "Four-handed dentistry transfer zone",
    aspect: "4/3",
    prompt: "Dental assistant and operator tray transfer zone no faces",
  },
});

export const videos = A({
  clipHandpiece: {
    id: "clip-handpiece",
    kind: "video",
    src: "/videos/clip-handpiece.mp4",
    poster: "/images/machines/handpiece.jpg",
    alt: "High-speed handpiece with water coolant spray",
    aspect: "16/9",
    prompt:
      "Silent close-up of high-speed dental handpiece spraying coolant water on tooth model",
    captions: [
      { start: 0, end: 2, text: "High-speed handpiece engages the tooth" },
      { start: 2, end: 5, text: "Water spray cools enamel and clears debris" },
      { start: 5, end: 8, text: "HVE suction keeps the field clear" },
    ],
  },
  clipUltrasonic: {
    id: "clip-ultrasonic",
    kind: "video",
    src: "/videos/clip-ultrasonic.mp4",
    poster: "/images/machines/ultrasonic.jpg",
    alt: "Ultrasonic scaler removing deposits",
    aspect: "16/9",
    prompt:
      "Silent demonstration of ultrasonic scaler tip vibrating along tooth model with water lavage",
    captions: [
      { start: 0, end: 2.5, text: "Ultrasonic tip vibrates against deposits" },
      { start: 2.5, end: 5, text: "Water lavage flushes debris away" },
      { start: 5, end: 8, text: "Light contact — never dig into the root" },
    ],
  },
  clipFilling: {
    id: "clip-filling",
    kind: "video",
    src: "/videos/clip-filling.mp4",
    poster: "/images/procedures/filling.jpg",
    alt: "Composite placement and curing",
    aspect: "16/9",
    prompt:
      "Silent demo of composite placed in layers then cured with blue LED light",
    captions: [
      { start: 0, end: 2.5, text: "Composite is placed in thin layers" },
      { start: 2.5, end: 5.5, text: "Blue curing light hardens each layer" },
      { start: 5.5, end: 8, text: "Finish and polish the restoration" },
    ],
  },
  clipCrown: {
    id: "clip-crown",
    kind: "video",
    src: "/videos/clip-crown.mp4",
    poster: "/images/procedures/crown.jpg",
    alt: "Scan-to-seat crown workflow",
    aspect: "16/9",
    prompt:
      "Silent CAD/CAM workflow: intraoral scan, design on screen, milled crown try-in",
    captions: [
      { start: 0, end: 2.5, text: "Intraoral scanner captures the prep" },
      { start: 2.5, end: 5.5, text: "Software designs the crown" },
      { start: 5.5, end: 8, text: "Milled crown is tried in and seated" },
    ],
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

const byId = new Map<string, BrandAsset>();
for (const asset of [...Object.values(images), ...Object.values(videos)]) {
  byId.set(asset.id, asset);
}

export function getAsset(id: string | undefined | null): BrandAsset | null {
  if (!id) return null;
  return byId.get(id) ?? null;
}

export function assetSrc(key: string | undefined | null): string | null {
  const asset = getAsset(key);
  if (asset?.src) return asset.src;
  if (key && moduleCover[key]) return moduleCover[key];
  return null;
}

/** Backward-compatible topic image map used by older pages. */
export const topicImage: Record<string, string> = Object.fromEntries(
  Object.values(images)
    .filter((a) => a.src)
    .map((a) => [a.id, a.src as string]),
);
