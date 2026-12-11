// Phase I: confirmed events from the 2026 institutional activity report.
// New stories and approved photos can be added without changing the page layout.
export type StoryCategory = "partnerships" | "education" | "initiatives" | "community" | "faith" | "infrastructure";
export type Localized = { es: string; en: string };
export type Story = { slug: string; date: string; category: StoryCategory; title: Localized; body: Localized; gallery?: { src: string; alt: Localized }[] };
const baseStories: Story[] = [
  {
    "slug": "unitec-library",
    "date": "2026-08-07",
    "category": "partnerships",
    "title": {
      "es": "Una biblioteca, nuevas oportunidades",
      "en": "A library, new opportunities"
    },
    "body": {
      "es": "El 7 de agosto concluyó la organización de la biblioteca estudiantil gracias al voluntariado de UNITEC. El trabajo de remodelación comenzó el 3 de julio, precedido por la donación de estantes para libros en abril.",
      "en": "On August 7, the student library organization project was completed with help from UNITEC volunteers. Renovation began July 3, following a donation of bookshelves in April."
    }
  },
  {
    "slug": "watermill",
    "date": "2026-08-19",
    "category": "education",
    "title": {
      "es": "El talento que transforma el futuro",
      "en": "Young minds, great achievements"
    },
    "body": {
      "es": "El 19 de agosto nuestros estudiantes obtuvieron el segundo lugar en la feria de ciencias de la Universidad Pedagógica con el proyecto Molino de Agua.",
      "en": "On August 19, our students earned second place at the science fair at Universidad Pedagógica with their Water Mill project."
    }
  },
  {
    "slug": "nehemias",
    "date": "2026-08-31",
    "category": "initiatives",
    "title": {
      "es": "Proyecto Nehemías",
      "en": "Nehemiah Project"
    },
    "body": {
      "es": "El informe institucional registra una actividad del Proyecto Nehemías el 31 de agosto con el pastor Hosman Fernández.",
      "en": "The institutional report records a Nehemiah Project activity on August 31 with Pastor Hosman Fernández."
    }
  },
  {
    "slug": "proposito",
    "date": "2026-09-04",
    "category": "education",
    "title": {
      "es": "Un paso más en el aprendizaje del inglés",
      "en": "Another step in learning English"
    },
    "body": {
      "es": "Proyecto Propósito inició clases el 26 de febrero y el 4 de septiembre culminó el primer nivel del programa de inglés.",
      "en": "Proyecto Propósito began classes on February 26 and completed the first level of its English program on September 4."
    }
  },
  {
    "slug": "missions-health",
    "date": "2026-07-06",
    "category": "community",
    "title": {
      "es": "Servir juntos a nuestra comunidad",
      "en": "Serving our community together"
    },
    "body": {
      "es": "El 6 de julio se dio la bienvenida a los misioneros y se realizó una campaña de salud con padres de familia, estudiantes y personal administrativo.",
      "en": "On July 6, missionaries were welcomed and a health campaign took place with families, students and administrative staff."
    }
  },
  {
    "slug": "camp-soy-hijo",
    "date": "2026-07-09",
    "category": "faith",
    "title": {
      "es": "Campamento Soy Hijo de Dios",
      "en": "I Am a Child of God Camp"
    },
    "body": {
      "es": "El 9 de julio se documentó el campamento Soy Hijo de Dios como parte de la vida espiritual de la comunidad.",
      "en": "On July 9, the I Am a Child of God camp was documented as part of the community's spiritual life."
    }
  },
  {
    "slug": "desks-donation",
    "date": "2026-07-26",
    "category": "community",
    "title": {
      "es": "Compartiendo oportunidades",
      "en": "Sharing opportunities"
    },
    "body": {
      "es": "El 26 de julio Hope donó los pupitres que utilizaba anteriormente a Casa Hogar Vida y Libertad.",
      "en": "On July 26, Hope donated its previously used school desks to Casa Hogar Vida y Libertad."
    }
  },
  {
    "slug": "soy-luz",
    "date": "2026-08-12",
    "category": "faith",
    "title": {
      "es": "Campamento Soy Luz",
      "en": "I Am Light Camp"
    },
    "body": {
      "es": "El 12 de agosto se realizó el campamento Soy Luz con nuestros estudiantes.",
      "en": "On August 12, the I Am Light camp took place with our students."
    }
  },
  {
    "slug": "wax-museum",
    "date": "2026-09-04",
    "category": "education",
    "title": {
      "es": "Wax Museum: una exposición en inglés",
      "en": "Wax Museum: an exhibition in English"
    },
    "body": {
      "es": "El 4 de septiembre los estudiantes presentaron Wax Museum, un proyecto de exposición en inglés.",
      "en": "On September 4, students presented Wax Museum, an English-language exhibition project."
    }
  },
  {
    "slug": "childrens-day",
    "date": "2026-09-11",
    "category": "community",
    "title": {
      "es": "Celebramos el Día del Niño",
      "en": "Celebrating Children's Day"
    },
    "body": {
      "es": "El 11 de septiembre Hope celebró el Día del Niño con su comunidad estudiantil.",
      "en": "On September 11, Hope celebrated Children's Day with its student community."
    }
  },
  {
    "slug": "patriotic-parade",
    "date": "2026-09-13",
    "category": "community",
    "title": {
      "es": "Celebrando nuestra identidad hondureña",
      "en": "Celebrating our Honduran identity"
    },
    "body": {
      "es": "El informe registra la participación en los desfiles del 13 de septiembre.",
      "en": "The report records participation in the September 13 parades."
    }
  },
  {
    "slug": "first-aid",
    "date": "2026-09-18",
    "category": "community",
    "title": {
      "es": "Aprendiendo a responder ante emergencias",
      "en": "Learning to respond to emergencies"
    },
    "body": {
      "es": "El 18 de septiembre se impartió una capacitación de primeros auxilios por parte de los bomberos.",
      "en": "On September 18, firefighters delivered first-aid training."
    }
  },
  {
    "slug": "refugio-roofs",
    "date": "2026-10-01",
    "category": "infrastructure",
    "title": {
      "es": "Cuidando nuestros espacios",
      "en": "Caring for our spaces"
    },
    "body": {
      "es": "El 1 de octubre se documentó la remodelación de los techos de La Garra y Refugio.",
      "en": "On October 1, roof renovations at La Garra and Refugio were documented."
    }
  }
,
{
  "slug": "graduations-2026",
  "date": "2026",
  "category": "education",
  "title": {
    "es": "Graduaciones 2026: un nuevo comienzo",
    "en": "Graduations 2026: a new beginning"
  },
  "body": {
    "es": "Celebramos a los estudiantes que culminaron una etapa de su formación en 2026. Este logro representa un motivo de alegría para nuestra comunidad educativa.",
    "en": "We celebrate the students who completed a stage of their education in 2026. This achievement is a source of joy for our school community."
  }
},
{
  "slug": "westmont-college",
  "date": "2026",
  "category": "partnerships",
  "title": {
    "es": "Un encuentro con Westmont College",
    "en": "A visit from Westmont College"
  },
  "body": {
    "es": "Hope dio la bienvenida a Westmont College en 2026. Agradecemos la oportunidad de compartir nuestra misión y fortalecer los lazos de colaboración.",
    "en": "Hope welcomed Westmont College in 2026. We are grateful for the opportunity to share our mission and strengthen our connections."
  }
},
{
  "slug": "solar-energy",
  "date": "2026",
  "category": "infrastructure",
  "title": {
    "es": "Energía para un futuro sostenible",
    "en": "Powering a brighter future"
  },
  "body": {
    "es": "El informe de actividades 2026 registra la finalización del proyecto de energía solar, con paneles y equipamiento instalado en las instalaciones.",
    "en": "The 2026 activity report records the completion of the solar energy project, with panels and equipment installed on site."
  }
}
];
const photoPaths: Record<string, string[]> = {
  "graduations-2026": ["/hope-in-action/2026/graduations-2026/maj_5766.webp","/hope-in-action/2026/graduations-2026/maj_5753.webp","/hope-in-action/2026/graduations-2026/maj_5778.webp","/hope-in-action/2026/graduations-2026/maj_5738.webp","/hope-in-action/2026/graduations-2026/maj_5817.webp","/hope-in-action/2026/graduations-2026/maj_5803.webp","/hope-in-action/2026/graduations-2026/maj_5809.webp","/hope-in-action/2026/graduations-2026/maj_5871.webp","/hope-in-action/2026/graduations-2026/maj_5826.webp","/hope-in-action/2026/graduations-2026/maj_5839.webp","/hope-in-action/2026/graduations-2026/maj_5842.webp","/hope-in-action/2026/graduations-2026/maj_5856.webp","/hope-in-action/2026/graduations-2026/maj_5718.webp"],
  "unitec-library": [
    "/hope-in-action/2026/unitec-library/slide-52-02.webp",
    "/hope-in-action/2026/unitec-library/slide-52-01.webp",
    "/hope-in-action/2026/unitec-library/slide-41-01.webp",
    "/hope-in-action/2026/unitec-library/slide-28-01.webp",
    "/hope-in-action/2026/unitec-library/slide-28-02.webp",
    "/hope-in-action/2026/unitec-library/slide-20-01.webp",
    "/hope-in-action/2026/unitec-library/slide-20-02.webp",
    "/hope-in-action/2026/unitec-library/slide-59-01.webp"
  ],
  "watermill": [
    "/hope-in-action/2026/watermill/slide-55-02.webp",
    "/hope-in-action/2026/watermill/slide-55-01.webp"
  ],
  "nehemias": [
    "/hope-in-action/2026/nehemias/slide-65-01.webp"
  ],
  "proposito": [
    "/hope-in-action/2026/proposito/slide-71-01.webp",
    "/hope-in-action/2026/proposito/slide-13-01.webp",
    "/hope-in-action/2026/proposito/slide-71-02.webp",
    "/hope-in-action/2026/proposito/slide-71-03.webp"
  ],
  "missions-health": [
    "/hope-in-action/2026/missions-health/slide-45-02.webp",
    "/hope-in-action/2026/missions-health/slide-45-01.webp"
  ],
  "camp-soy-hijo": [
    "/hope-in-action/2026/camp-soy-hijo/slide-46-01.webp",
    "/hope-in-action/2026/camp-soy-hijo/slide-46-02.webp"
  ],
  "desks-donation": [
    "/hope-in-action/2026/desks-donation/slide-48-01.webp",
    "/hope-in-action/2026/desks-donation/slide-48-02.webp"
  ],
  "soy-luz": [
    "/hope-in-action/2026/soy-luz/slide-54-01.webp",
    "/hope-in-action/2026/soy-luz/slide-54-02.webp"
  ],
  "wax-museum": [
    "/hope-in-action/2026/wax-museum/slide-70-01.webp"
  ],
  "childrens-day": [
    "/hope-in-action/2026/childrens-day/slide-74-02.webp",
    "/hope-in-action/2026/childrens-day/slide-74-01.webp"
  ],
  "patriotic-parade": [
    "/hope-in-action/2026/patriotic-parade/slide-75-02.webp",
    "/hope-in-action/2026/patriotic-parade/slide-75-01.webp"
  ],
  "first-aid": [
    "/hope-in-action/2026/first-aid/slide-77-01.webp",
    "/hope-in-action/2026/first-aid/slide-77-02.webp",
    "/hope-in-action/2026/first-aid/slide-77-03.webp"
  ],
  "refugio-roofs": [
    "/hope-in-action/2026/refugio-roofs/slide-79-04.webp",
    "/hope-in-action/2026/refugio-roofs/slide-79-01.webp",
    "/hope-in-action/2026/refugio-roofs/slide-79-02.webp",
    "/hope-in-action/2026/refugio-roofs/slide-79-03.webp"
  ],
  "solar-energy": [
    "/hope-in-action/2026/solar-energy/slide-02-02.webp",
    "/hope-in-action/2026/solar-energy/slide-02-01.webp",
    "/hope-in-action/2026/solar-energy/slide-02-03.webp"
  ]
};
export const stories: Story[] = baseStories.map(story => ({...story, gallery: photoPaths[story.slug]?.map((src,i)=>({src,alt:{es:story.title.es+" — fotografía "+(i+1),en:story.title.en+" — photograph "+(i+1)}}))}));
export const featuredSlugs = ["graduations-2026", "unitec-library", "watermill"];
export const categories: Record<StoryCategory, Localized> = {
  partnerships: { es: "Alianzas", en: "Partnerships" },
  education: { es: "Educación y logros", en: "Education & achievements" },
  initiatives: { es: "Iniciativas", en: "Initiatives" },
  community: { es: "Comunidad", en: "Community" },
  faith: { es: "Fe y vida espiritual", en: "Faith & spiritual life" },
  infrastructure: { es: "Infraestructura", en: "Infrastructure" },
};
export const initiatives: { title: Localized; body: Localized; slug?: string }[] = [
  { title: { es: "Proyecto Nehemías", en: "Nehemiah Project" }, body: { es: "Conoce la actividad documentada en agosto.", en: "Explore the activity documented in August." }, slug: "nehemias" },
  { title: { es: "Agentes de Cambio", en: "Agents of Change" }, body: { es: "Una iniciativa institucional.", en: "An institutional initiative." } },
  { title: { es: "Proyecto Propósito", en: "Proyecto Propósito" }, body: { es: "El programa de inglés y sus avances.", en: "The English program and its progress." }, slug: "proposito" },
];
export function storyDate(date: string, language: "es" | "en") {
  if (/^\d{4}$/.test(date)) return date;
  return new Intl.DateTimeFormat(language === "es" ? "es-HN" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T12:00:00Z"));
}
