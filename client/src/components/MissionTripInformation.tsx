import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Typography } from "@mui/material";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { designTokens as tokens } from "@/theme/designTokens";

const faqs = [
  {
    "en": {
      "question": "Why are short-term missions important to New Hope?",
      "answer": "Short-term mission teams have been an important part of New Hope since we started our ministry in San Pedro Sula. Mission teams help us share the gospel while making a practical impact through educational training, construction, medical care, leadership development, and neighborhood outreach. Their work encourages our students, staff, and broader community, and helps New Hope achieve its mission. We also believe these trips can be life-changing for the missionaries themselves as they see the work God is doing in Rivera Hernández."
    },
    "es": {
      "question": "¿Por qué son importantes las misiones de corto plazo para New Hope?",
      "answer": "Los equipos misioneros de corto plazo han sido una parte importante de New Hope desde que iniciamos nuestro ministerio en San Pedro Sula. Los equipos misioneros nos ayudan a compartir el evangelio mientras generan un impacto práctico mediante la capacitación educativa, la construcción, la atención médica, el desarrollo de liderazgo y el servicio comunitario. Su labor anima a nuestros estudiantes, personal y a la comunidad en general, y ayuda a New Hope a cumplir su misión. También creemos que estos viajes pueden transformar la vida de los propios misioneros al ver la obra que Dios está realizando en Rivera Hernández."
    }
  },
  {
    "en": {
      "question": "What is New Hope?",
      "answer": "New Hope is a free K-12 school for the children of Rivera Hernández in San Pedro Sula, Honduras. Our mission is to transform the lives of people in Rivera Hernández through Christ-centered love and education. We do this through project-based Christian education, youth retreat camps, small-group Bible studies, and extracurricular programs. We also offer vocational programs in electricity and finish carpentry."
    },
    "es": {
      "question": "¿Qué es New Hope?",
      "answer": "New Hope es una escuela gratuita que ofrece educación desde preescolar hasta duodécimo grado a los niños de Rivera Hernández, en San Pedro Sula, Honduras. Nuestra misión es transformar las vidas de las personas de Rivera Hernández a través del amor y la educación centrados en Cristo. Lo hacemos mediante la educación cristiana basada en proyectos, campamentos de retiro juvenil, estudios bíblicos en grupos pequeños y programas extracurriculares. También ofrecemos programas vocacionales de electricidad y carpintería de acabados."
    }
  },
  {
    "en": {
      "question": "What is Rivera Hernández?",
      "answer": "Rivera Hernández is an informal settlement on the edge of San Pedro Sula’s industrial district. Population estimates range from 150,000 to 200,000 people, many living in extreme poverty. Most residents work as day laborers in local factories or run small businesses out of their homes. Education is hard to access, with only five public schools serving the entire neighborhood, and literacy rates are very low as a result. The community is controlled mainly by the MS-13 and Calle 18 gangs, and drug abuse and violence are common."
    },
    "es": {
      "question": "¿Qué es Rivera Hernández?",
      "answer": "Rivera Hernández es un asentamiento informal situado en las afueras del distrito industrial de San Pedro Sula. Se estima que su población oscila entre 150,000 y 200,000 personas, muchas de las cuales viven en pobreza extrema. La mayoría de sus habitantes trabajan como jornaleros en fábricas locales o administran pequeños negocios desde sus hogares. El acceso a la educación es difícil, pues solo cinco escuelas públicas atienden a toda la comunidad y, como resultado, las tasas de alfabetización son muy bajas. La comunidad está controlada principalmente por las pandillas MS-13 y Calle 18, y el abuso de drogas y la violencia son comunes."
    }
  },
  {
    "en": {
      "question": "Is New Hope safe?",
      "answer": "New Hope is located on the edge of a rough neighborhood, and we are very aware of this. However, in the past 20 years, we have never had a safety incident with a mission team. New Hope focuses on caring for the Rivera Hernández community, and because of this, we are highly respected in the area. We have strong relationships with our students, their families, and surrounding churches. We do not take teams into dangerous parts of the community, and we always travel with trusted community members. Every site our teams visit, including homes, is thoroughly vetted before we arrive. Our missionary quarters are attached to the school, and security guards are always present. Safety is a priority for us. If you have any questions, please reach out to our Mission Teams Director."
    },
    "es": {
      "question": "¿Es seguro visitar New Hope?",
      "answer": "New Hope está ubicado en las afueras de un vecindario difícil y somos muy conscientes de ello. Sin embargo, en los últimos 20 años nunca hemos tenido un incidente de seguridad con un equipo misionero. New Hope se enfoca en cuidar a la comunidad de Rivera Hernández y, por ello, somos muy respetados en la zona. Tenemos relaciones sólidas con nuestros estudiantes, sus familias y las iglesias de los alrededores. No llevamos a los equipos a zonas peligrosas de la comunidad y siempre nos desplazamos con miembros de confianza de la comunidad. Cada lugar que visitan nuestros equipos, incluidos los hogares, se evalúa minuciosamente antes de nuestra llegada. Nuestras instalaciones de alojamiento para misioneros están junto a la escuela y siempre hay guardias de seguridad presentes. La seguridad es una prioridad para nosotros. Si tienes alguna pregunta, comunícate con nuestro Director de Equipos Misioneros."
    }
  },
  {
    "en": {
      "question": "How do I get my trip planned?",
      "answer": "If you’d like to plan a trip for your church or group, reach out to our Mission Teams Director. We have several regular trips every year that we need to fill. If none of those dates work, our Mission Teams Director will meet with you and our team in Honduras to pick dates and find a project that fits your group’s skills and our school’s needs. Once you’ve confirmed your dates and number of participants, our Mission Teams Director will book flights and coordinate all logistics."
    },
    "es": {
      "question": "¿Cómo planifico mi viaje?",
      "answer": "Si deseas planificar un viaje para tu iglesia o grupo, comunícate con nuestro Director de Equipos Misioneros. Tenemos varios viajes programados cada año para los que necesitamos participantes. Si ninguna de esas fechas te conviene, nuestro Director de Equipos Misioneros se reunirá contigo y con nuestro equipo en Honduras para elegir fechas y encontrar un proyecto que se adapte a las habilidades de tu grupo y a las necesidades de nuestra escuela. Una vez confirmadas las fechas y el número de participantes, nuestro Director de Equipos Misioneros reservará los vuelos y coordinará toda la logística."
    }
  },
  {
    "en": {
      "question": "Are there any age restrictions?",
      "answer": "We welcome people in many different stages of life at New Hope. As a general rule, anyone younger than high school age should travel with a parent or guardian. Families have brought young children before, and we ask that kids be mature enough to behave well and contribute to the team. For older participants, as long as you have the energy for long days of service and travel, we would love to have you!"
    },
    "es": {
      "question": "¿Hay restricciones de edad?",
      "answer": "En New Hope damos la bienvenida a personas en distintas etapas de la vida. Como regla general, quienes aún no tengan edad para cursar la secundaria deben viajar con uno de sus padres o un tutor. Algunas familias ya han traído niños pequeños, y pedimos que los niños tengan la madurez suficiente para comportarse bien y contribuir al equipo. En el caso de los participantes mayores, ¡nos encantará contar contigo siempre que tengas la energía para largas jornadas de servicio y viaje!"
    }
  },
  {
    "en": {
      "question": "How much does a mission trip cost?",
      "answer": "New Hope aims to make mission trips accessible to a wide variety of participants. We charge a nightly fee that covers lodging, food, basic project supplies, and staff support. Trip insurance, flights, and optional fun-day excursions are some other costs to have in mind."
    },
    "es": {
      "question": "¿Cuánto cuesta un viaje misionero?",
      "answer": "New Hope busca que los viajes misioneros sean accesibles para una amplia variedad de participantes. Cobramos una tarifa por noche que cubre el alojamiento, la alimentación, los materiales básicos del proyecto y el apoyo del personal. El seguro de viaje, los vuelos y las excursiones recreativas opcionales son otros gastos que debes tener en cuenta."
    }
  },
  {
    "en": {
      "question": "Are there any language requirements?",
      "answer": "No! We welcome team members at every level of Spanish, including none. Some Spanish can be very helpful, but it is not required. Our Mission Teams Director is bilingual, as are some of our staff in Honduras, and we can bring in translators if needed."
    },
    "es": {
      "question": "¿Hay requisitos de idioma?",
      "answer": "¡No! Damos la bienvenida a integrantes de los equipos con cualquier nivel de español, incluso si no hablan el idioma. Saber algo de español puede ser muy útil, pero no es obligatorio. Nuestro Director de Equipos Misioneros es bilingüe, al igual que parte de nuestro personal en Honduras, y podemos contar con traductores si es necesario."
    }
  },
  {
    "en": {
      "question": "What kinds of mission trips does New Hope offer?",
      "answer": "We offer a wide range of trips depending on the school’s needs and the team’s gifts. We’ve hosted construction, medical, VBS, leadership development, and community care trips. Get in touch with our Mission Teams Director to find the right trip for you!"
    },
    "es": {
      "question": "¿Qué tipos de viajes misioneros ofrece New Hope?",
      "answer": "Ofrecemos una amplia variedad de viajes según las necesidades de la escuela y los dones del equipo. Hemos recibido equipos de construcción, atención médica, escuelas bíblicas de vacaciones, desarrollo de liderazgo y atención comunitaria. ¡Comunícate con nuestro Director de Equipos Misioneros para encontrar el viaje adecuado para ti!"
    }
  }
] as const;

const copy = {
  en: {
    contactTitle: "Have questions about mission trips?",
    contactIntro: "Reach out to our Mission Teams Director",
    faqTitle: "Frequently asked questions",
    faqSubtitle: "Mission trips",
  },
  es: {
    contactTitle: "¿Tienes preguntas sobre los viajes misioneros?",
    contactIntro: "Comunícate con nuestro Director de Equipos Misioneros",
    faqTitle: "Preguntas frecuentes",
    faqSubtitle: "Viajes misioneros",
  },
} as const;

const contactLinkStyles = {
  display: "flex",
  alignItems: "center",
  gap: 1.25,
  width: "fit-content",
  maxWidth: "100%",
  color: tokens.color.graphite,
  fontSize: "1rem",
  fontWeight: 700,
  textDecoration: "none",
  overflowWrap: "anywhere",
  "&:hover": { textDecoration: "underline" },
  "&:focus-visible": { outline: `2px solid ${tokens.color.hopeGoldDark}`, outlineOffset: 4 },
};

export function MissionTripInformation() {
  const { language } = useLanguage();
  const content = copy[language];
  const [expanded, setExpanded] = useState<number | false>(false);

  return (
    <Box component="section" aria-labelledby="mission-trip-contact-title" sx={{ backgroundColor: tokens.color.ivory, pb: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Box
          id="mission-team-contact"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.2fr) minmax(0, 0.8fr)" },
            alignItems: "center",
            gap: { xs: 3, md: 5 },
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: tokens.radius.xl,
            backgroundColor: tokens.color.warmSand,
            border: `1px solid ${tokens.color.line}`,
          }}
        >
          <Box>
            <Box aria-hidden="true" sx={{ width: 48, height: 4, borderRadius: 2, bgcolor: tokens.color.hopeGold, mb: 2.5 }} />
            <Typography component="h2" id="mission-trip-contact-title" variant="h3" sx={{ mb: 1.5, fontSize: { xs: "1.65rem", md: "2.3rem" }, lineHeight: 1.15, letterSpacing: "-0.045em" }}>
              {content.contactTitle}
            </Typography>
            <Typography sx={{ color: tokens.color.graphiteSoft, lineHeight: 1.7 }}>{content.contactIntro}</Typography>
          </Box>
          <Box sx={{ minWidth: 0, borderLeft: { md: `1px solid ${tokens.color.line}` }, pl: { md: 4 } }}>
            <Typography component="h3" variant="h5" sx={{ mb: 2, color: tokens.color.graphite, fontWeight: 800 }}>Caleb Foster</Typography>
            <Box sx={{ display: "grid", gap: 1.5 }}>
              <Box component="a" href="tel:+13039903287" sx={contactLinkStyles}>
                <Phone size={19} color={tokens.color.hopeGoldDark} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>(303) 990-3287</span>
              </Box>
              <Box component="a" href="mailto:calebf@nhohonduras.org" sx={contactLinkStyles}>
                <Mail size={19} color={tokens.color.hopeGoldDark} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>calebf@nhohonduras.org</span>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box component="section" aria-labelledby="mission-faq-title" sx={{ maxWidth: 900, mx: "auto", mt: { xs: 7, md: 10 } }}>
          <Box sx={{ mb: { xs: 3, md: 5 }, textAlign: "center" }}>
            <Typography sx={{ color: tokens.color.hopeGoldDark, fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", mb: 1.5 }}>
              {content.faqSubtitle}
            </Typography>
            <Typography component="h2" id="mission-faq-title" variant="h2" sx={{ fontSize: { xs: "2rem", md: "3rem" }, lineHeight: 1.08 }}>
              {content.faqTitle}
            </Typography>
          </Box>
          <Box sx={{ display: "grid", gap: 1.5 }}>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                expanded={expanded === index}
                onChange={(_, isExpanded) => setExpanded(isExpanded ? index : false)}
                disableGutters
                elevation={0}
                sx={{
                  border: `1px solid ${expanded === index ? tokens.color.hopeGold : tokens.color.line}`,
                  borderRadius: "16px !important",
                  backgroundColor: tokens.color.warmWhite,
                  overflow: "hidden",
                  "&::before": { display: "none" },
                }}
              >
                <AccordionSummary
                  id={`mission-faq-question-${index}`}
                  aria-controls={`mission-faq-answer-${index}`}
                  expandIcon={<ChevronDown size={22} color={tokens.color.graphite} />}
                  sx={{ px: { xs: 2.5, sm: 3 }, minHeight: 64, gap: 2, "& .MuiAccordionSummary-content": { my: 2, minWidth: 0 }, "&:focus-visible": { outline: `2px solid ${tokens.color.hopeGoldDark}`, outlineOffset: -2 } }}
                >
                  <Typography sx={{ fontWeight: 750, color: tokens.color.graphite, fontSize: { xs: "1rem", sm: "1.08rem" }, lineHeight: 1.45, overflowWrap: "break-word" }}>{faq[language].question}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: { xs: 2.5, sm: 3 }, pb: 3, pt: 0 }}>
                  <Typography sx={{ color: tokens.color.graphiteSoft, lineHeight: 1.85, whiteSpace: "normal", overflowWrap: "break-word" }}>{faq[language].answer}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
