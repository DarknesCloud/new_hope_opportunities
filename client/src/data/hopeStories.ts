// Hope in Action — 2026 editorial catalog.
// New stories and approved photos can be added without changing the page layout.
export type StoryCategory = "partnerships" | "education" | "initiatives" | "community" | "faith" | "infrastructure";
export type Localized = { es: string; en: string };
export type Story = { slug: string; date: string; category: StoryCategory; title: Localized; body: Localized; details?: Localized[]; artwork?: { src: string; alt: Localized }[]; gallery?: { src: string; alt: Localized }[] };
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
      "es": "El 7 de agosto celebramos la culminación de la organización de nuestra biblioteca estudiantil junto a los voluntarios de UNITEC. Desde la donación de estantes en abril hasta las labores de remodelación iniciadas el 3 de julio, esta colaboración nos ayuda a crear mejores espacios para la lectura y el aprendizaje.",
      "en": "On August 7, we celebrated the completion of our student library project alongside UNITEC volunteers. From the donation of bookshelves in April to renovations that began on July 3, this partnership helps us create better spaces for reading and learning."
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
      "es": "El 19 de agosto celebramos el segundo lugar obtenido por nuestros estudiantes en la feria de ciencias de la Universidad Pedagógica con su proyecto Molino de Agua. Su creatividad y dedicación nos inspiran a seguir promoviendo el aprendizaje a través de la práctica.",
      "en": "On August 19, we celebrated our students' second-place achievement at the Universidad Pedagógica science fair with their Water Mill project. Their creativity and dedication inspire us to keep encouraging hands-on learning."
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
      "es": "Proyecto Nehemías es nuestro camino de reconstrucción espiritual. Inspirados en la historia bíblica de restauración de Jerusalén, buscamos fortalecer nuestra identidad, nuestra fe y el propósito que une a quienes servimos en Hope. El 31 de agosto compartimos una jornada dedicada a este proyecto.",
      "en": "The Nehemiah Project is our journey of spiritual rebuilding. Inspired by the biblical account of Jerusalem's restoration, we seek to strengthen our identity, our faith, and the purpose that unites those who serve at Hope. On August 31, we came together for an activity dedicated to this project."
    },
    "details": [
      {
        "es": "Nuestra prioridad son las personas: junta directiva, dirección, maestros, personal y comunidad. No buscamos una reestructuración administrativa, sino una restauración espiritual que nos permita reconocer nuestra condición, volver a la Palabra de Dios y servir con un corazón renovado.",
        "en": "Our priority is people: our board, leadership, teachers, staff, and community. Our aim is not administrative restructuring, but spiritual restoration that helps us recognize our condition, return to God's Word, and serve with renewed hearts."
      },
      {
        "es": "El recorrido de Nehemías nos invita a reconocer lo que necesita restauración, orar, evaluar nuestra realidad y convertir la convicción en acción. La reconstrucción es una obra compartida: cada persona tiene una parte que asumir.",
        "en": "Nehemiah's journey invites us to recognize what needs restoration, pray, examine our circumstances, and turn conviction into action. Rebuilding is a shared work, and each of us has a part to play."
      }
    ],
    "artwork": [
      {
        "src": "/hope-in-action/2026/nehemias/portada.webp",
        "alt": {
          "es": "Proyecto Nehemías · Reconstrucción espiritual",
          "en": "Nehemiah Project · Spiritual rebuilding"
        }
      },
      {
        "src": "/hope-in-action/2026/nehemias/oracion-a-la-accion.webp",
        "alt": {
          "es": "De la oración a la acción",
          "en": "From prayer to action"
        }
      }
    ]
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
      "es": "El 4 de septiembre celebramos la culminación del primer nivel de inglés de Proyecto Propósito, cuyas clases comenzaron el 26 de febrero. Cada paso en el aprendizaje de un nuevo idioma abre posibilidades para el futuro de nuestros estudiantes.",
      "en": "On September 4, we celebrated the completion of the first English level of Proyecto Propósito, whose classes began on February 26. Each step in learning a new language opens possibilities for our students' future."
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
      "es": "El 6 de julio recibimos a nuestros misioneros y compartimos una campaña de salud con estudiantes, familias y personal administrativo. Juntos vivimos una jornada de servicio y cuidado de nuestra comunidad.",
      "en": "On July 6, we welcomed our missionary visitors and held a health campaign with students, families, and administrative staff. Together, we shared a day of service and care for our community."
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
      "es": "El 9 de julio vivimos el campamento Soy Hijo de Dios, un espacio de nuestra vida espiritual para reflexionar sobre nuestra identidad y crecer en la fe.",
      "en": "On July 9, we came together for the I Am a Child of God camp, an opportunity in our spiritual life to reflect on our identity and grow in faith."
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
      "es": "El 26 de julio compartimos con Casa Hogar Vida y Libertad los pupitres que anteriormente utilizábamos en nuestras aulas. Nos alegra que estos recursos puedan seguir sirviendo a otros y acompañando nuevas oportunidades de aprendizaje.",
      "en": "On July 26, we shared the desks previously used in our classrooms with Casa Hogar Vida y Libertad. We are glad these resources can continue serving others and supporting new learning opportunities."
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
      "es": "El 12 de agosto compartimos con nuestros estudiantes el campamento Soy Luz. Este encuentro nos invita a vivir nuestra fe y a reflejar el amor de Cristo en nuestra comunidad.",
      "en": "On August 12, we shared the I Am Light camp with our students. This gathering invites us to live out our faith and reflect Christ's love in our community."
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
      "es": "El 4 de septiembre nuestros estudiantes presentaron Wax Museum, una exposición en inglés que les permitió poner en práctica lo aprendido y compartir sus conocimientos con otros.",
      "en": "On September 4, our students presented Wax Museum, an English-language exhibition that gave them an opportunity to put their learning into practice and share their knowledge with others."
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
      "es": "El 11 de septiembre celebramos el Día del Niño junto a nuestra comunidad estudiantil. Fue una oportunidad para compartir la alegría de nuestros niños y recordar la importancia de acompañarlos en cada etapa de su crecimiento.",
      "en": "On September 11, we celebrated Children's Day with our school community. It was an opportunity to share in our children's joy and remember the importance of supporting them at every stage of their growth."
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
      "es": "El 13 de septiembre participamos en los desfiles patrios, celebrando nuestra identidad hondureña y el orgullo de formar parte de esta comunidad.",
      "en": "On September 13, we took part in the patriotic parades, celebrating our Honduran identity and the pride we share in belonging to this community."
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
      "es": "El 18 de septiembre participamos en una capacitación de primeros auxilios impartida por los bomberos. Fortalecer nuestra preparación ante emergencias es una manera de cuidar a quienes forman parte de Hope.",
      "en": "On September 18, we took part in first-aid training led by firefighters. Improving our emergency preparedness is one way we can care for everyone who is part of Hope."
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
      "es": "El 1 de octubre avanzamos en el cuidado de nuestras instalaciones con la remodelación de los techos de La Garra y Refugio. Mantener estos espacios es parte de nuestro compromiso con quienes participan en nuestros programas.",
      "en": "On October 1, we worked to care for our facilities through roof renovations at La Garra and Refugio. Maintaining these spaces is part of our commitment to those who take part in our programs."
    }
  },
  {
    "slug": "graduations-2026",
    "date": "2026",
    "category": "education",
    "title": {
      "es": "Graduaciones 2026: un nuevo comienzo",
      "en": "Graduations 2026: a new beginning"
    },
    "body": {
      "es": "Celebramos a nuestros estudiantes que culminaron una etapa de su formación en 2026. Cada graduación representa un nuevo comienzo, y nos llena de alegría compartir este logro con sus familias y nuestra comunidad educativa.",
      "en": "We celebrate our students who completed a stage of their education in 2026. Every graduation marks a new beginning, and we are delighted to share this achievement with their families and our school community."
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
      "es": "Con alegría recibimos a Westmont College, desde California, en nuestra escuela y comunidad de San Pedro Sula. Nos honra compartir nuestra misión y fortalecer los lazos que nos unen a través de la educación, la fe y la esperanza.",
      "en": "We were delighted to welcome Westmont College from California to our school and community in San Pedro Sula. We are honored to share our mission and strengthen the bonds that unite us through education, faith, and hope."
    },
    "details": [
      {
        "es": "Agradecemos su visita y la oportunidad de compartir la vida de nuestra escuela. Creemos en las relaciones que nacen del servicio y en el valor de caminar juntos hacia un futuro lleno de oportunidades.",
        "en": "We are grateful for their visit and the opportunity to share life at our school. We believe in relationships rooted in service and in the value of walking together toward a future filled with opportunities."
      }
    ],
    "artwork": [
      {
        "src": "/hope-in-action/2026/westmont-college/banner.webp",
        "alt": {
          "es": "Bienvenida a Westmont College · Juntos en educación, fe y esperanza",
          "en": "Welcome, Westmont College · Together in education, faith, and hope"
        }
      }
    ]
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
      "es": "Culminamos nuestro proyecto de energía solar con la instalación de paneles y equipamiento. Es un paso hacia el uso responsable de nuestros recursos y un futuro más sostenible para nuestra comunidad educativa.",
      "en": "We completed our solar energy project with the installation of panels and equipment. This marks a step toward responsible use of our resources and a more sustainable future for our school community."
    }
  },
  {
    "slug": "agentes-de-cambio",
    "date": "2026",
    "category": "initiatives",
    "title": {
      "es": "Hope Agentes de Cambio",
      "en": "Hope Agents of Change"
    },
    "body": {
      "es": "De la restauración espiritual a la transformación comunitaria: Agentes de Cambio es la continuidad de Proyecto Nehemías. Nos invita a comprender quiénes somos como Hope y a asumir juntos la responsabilidad de servir.",
      "en": "From spiritual restoration to community transformation: Agents of Change continues the Nehemiah Project. It invites us to understand who we are as Hope and to share responsibility for serving others."
    },
    "details": [
      {
        "es": "Como seguidores de Cristo, buscamos anunciar el Evangelio y servir a nuestra comunidad desde su propia realidad. Escuchar a las familias, conocer sus necesidades y construir relaciones de confianza nos ayuda a acompañar el cambio con empatía y responsabilidad.",
        "en": "As followers of Christ, we seek to share the Gospel and serve our community within its own context. Listening to families, understanding their needs, and building trusting relationships helps us accompany change with empathy and responsibility."
      },
      {
        "es": "Nuestro camino se organiza en siete tareas: reconocer la necesidad, construir confianza, diagnosticar el contexto, motivar la intención de cambio, convertirla en acción, estabilizar el cambio y dejar liderazgo local.",
        "en": "Our journey is organized around seven tasks: recognizing the need, building trust, understanding the context, motivating the intention to change, turning intention into action, sustaining change, and empowering local leadership."
      },
      {
        "es": "Queremos que la obra tenga continuidad más allá de cada persona. Fortalecer nuestra identidad compartida, formar a otros y asumir juntos la responsabilidad de servir son pasos hacia una comunidad que pueda sostener su propio crecimiento.",
        "en": "We want this work to continue beyond any one person. Strengthening our shared identity, equipping others, and taking collective responsibility for service are steps toward a community that can sustain its own growth."
      }
    ],
    "artwork": [
      {
        "src": "/hope-in-action/2026/agentes-de-cambio/portada.webp",
        "alt": {
          "es": "Hope Agentes de Cambio · De la restauración espiritual a la transformación comunitaria",
          "en": "Hope Agents of Change · From spiritual restoration to community transformation"
        }
      },
      {
        "src": "/hope-in-action/2026/agentes-de-cambio/siete-tareas.webp",
        "alt": {
          "es": "Siete tareas del agente de cambio",
          "en": "Seven tasks of an agent of change"
        }
      }
    ]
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
  { title: { es: "Proyecto Nehemías", en: "Nehemiah Project" }, body: { es: "Reconstrucción espiritual, identidad y propósito compartido.", en: "Spiritual rebuilding, identity, and shared purpose." }, slug: "nehemias" },
  { title: { es: "Agentes de Cambio", en: "Agents of Change" }, body: { es: "De la restauración espiritual a la transformación comunitaria.", en: "From spiritual restoration to community transformation." }, slug: "agentes-de-cambio" },
  { title: { es: "Proyecto Propósito", en: "Proyecto Propósito" }, body: { es: "El programa de inglés y sus avances.", en: "The English program and its progress." }, slug: "proposito" },
];
export function storyDate(date: string, language: "es" | "en") {
  if (/^\d{4}$/.test(date)) return date;
  return new Intl.DateTimeFormat(language === "es" ? "es-HN" : "en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T12:00:00Z"));
}
