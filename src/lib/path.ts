/** Recommended beginner path — fully open, never locked. */
export const learningPath: string[] = [
  // Anatomy foundation
  "anatomy/layers",
  "anatomy/tooth-types",
  "anatomy/surfaces",
  "anatomy/numbering",
  "anatomy/primary-vs-permanent",
  "anatomy/occlusion",
  "anatomy/periodontium",
  // Core instruments
  "instruments/mirror",
  "instruments/explorer",
  "instruments/probe",
  "instruments/scalers",
  "instruments/excavators",
  "instruments/burs",
  "instruments/matrix",
  "instruments/elevators",
  "instruments/forceps",
  // Machines
  "machines/chair-unit",
  "machines/handpieces",
  "machines/suction",
  "machines/ultrasonic",
  "machines/curing-light",
  "machines/xray",
  "machines/autoclave",
  "machines/compressor",
  "machines/cadcam",
  // Materials
  "materials/composites",
  "materials/bonding",
  "materials/cements",
  "materials/impressions",
  "materials/ceramics",
  "materials/temporaries",
  "materials/amalgam",
  // Procedures
  "procedures/exam",
  "procedures/prophy",
  "procedures/filling",
  "procedures/crown",
  "procedures/rct",
  "procedures/extraction",
  "procedures/whitening",
  "procedures/ortho",
  // Clinic basics
  "clinic/ppe",
  "clinic/sterilization",
  "clinic/clinic-zones",
  "clinic/patient-flow",
  "clinic/clinic-safety",
  "clinic/four-handed",
];

export const pathStages = [
  {
    id: "foundation",
    title: "Foundation",
    blurb: "Tooth anatomy and the language of charting.",
    keys: learningPath.filter((k) => k.startsWith("anatomy/")),
  },
  {
    id: "tools",
    title: "Tools of the trade",
    blurb: "Hand instruments you’ll see on every tray.",
    keys: learningPath.filter((k) => k.startsWith("instruments/")),
  },
  {
    id: "equipment",
    title: "Clinic machines",
    blurb: "What each machine does and when it’s used.",
    keys: learningPath.filter((k) => k.startsWith("machines/")),
  },
  {
    id: "materials",
    title: "Materials",
    blurb: "Fillings, cements, impressions, and ceramics.",
    keys: learningPath.filter((k) => k.startsWith("materials/")),
  },
  {
    id: "procedures",
    title: "Procedures",
    blurb: "Walk through common visits step by step.",
    keys: learningPath.filter((k) => k.startsWith("procedures/")),
  },
  {
    id: "clinic",
    title: "Clinic flow",
    blurb: "PPE, sterilization, safety, and teamwork.",
    keys: learningPath.filter((k) => k.startsWith("clinic/")),
  },
] as const;
