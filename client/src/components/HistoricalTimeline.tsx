import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useLanguage } from "@/contexts/LanguageContext";
import { designTokens as tokens } from "@/theme/designTokens";
import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { PointerEvent, MouseEvent, KeyboardEvent } from "react";

interface TimelineEvent {
  year: number;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  imageSrc?: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: 1998,
    titleEs: "El nacimiento de la visión",
    titleEn: "The beginning of the vision",
    descriptionEs: "La visión de New Hope comenzó en una reunión en Tegucigalpa con la pregunta: ¿Cuál es la mayor necesidad de la gente y de la iglesia en Honduras? Después se realizaron seminarios dos veces al año para docentes y líderes de iglesias, junto con los planes para una escuela vocacional.",
    descriptionEn: "The vision for New Hope began at a meeting in Tegucigalpa with the question: What is the greatest need of the people and the church in Honduras? Seminars twice a year for teachers and church leaders followed, along with plans for a vocational school.",
    imageSrc: "/assets/timeline/1998.jpg",
  },
  {
    year: 2006,
    titleEs: "Apertura de la escuela",
    titleEn: "Opening of the school",
    descriptionEs: "Dios nos proveyó nuestro edificio y abrimos la escuela. Nuestros primeros equipos de construcción de Estados Unidos llegaron para ayudar a convertir una bodega abandonada en una escuela.",
    descriptionEn: "God provided our building, and we opened the school. Our first U.S. construction teams came to help turn an abandoned warehouse into a school.",
    imageSrc: "/assets/timeline/2006.jpg",
  },
  {
    year: 2008,
    titleEs: "Instituto Técnico Vocacional Hope",
    titleEn: "Hope Vocational Technical Institute",
    descriptionEs: "Terminamos tres aulas y un taller de soldadura y abrimos el Instituto Técnico Vocacional Hope. En nuestra escuela vocacional ofrecíamos programas de carpintería de acabados, electricidad, fabricación, cocina y mucho más para capacitar a la comunidad local.",
    descriptionEn: "We finished three classrooms and a welding shop and opened the Hope Vocational Technical Institute. In our vocational school we offered programs in finish carpentry, electrical, fabrication, cooking and much more to equip the local community.",
    imageSrc: "/assets/timeline/2008.jpg",
  },
  {
    year: 2013,
    titleEs: "Infraestructura y programa Chicos",
    titleEn: "Infrastructure and Chicos program",
    descriptionEs: "Construimos una cocina y apartamentos para los equipos misioneros y purificamos el agua de todo nuestro campus. También iniciamos el programa Chicos, en el que brindábamos tutorías a estudiantes de escuelas públicas locales.",
    descriptionEn: "We built a kitchen and apartments for mission teams and purified the water for our whole campus. We also started the chicos program where we tutored students from local public schools.",
    imageSrc: "/assets/timeline/2013.jpg",
  },
  {
    year: 2015,
    titleEs: "Crecimiento del ministerio",
    titleEn: "Ministry growth",
    descriptionEs: "Vimos un gran crecimiento en nuestro ministerio. La escuela primaria y las escuelas vocacionales estaban en funcionamiento, y capacitábamos a docentes de escuelas públicas locales.",
    descriptionEn: "We saw a lot of growth in our ministry. The elementary school and vocational schools were running, and we were training teachers from local public schools.",
    imageSrc: "/assets/timeline/2015.jpg",
  },
  {
    year: 2017,
    titleEs: "Ayuda comunitaria y primeros logros",
    titleEn: "Community support and first milestones",
    descriptionEs: "Tras graves inundaciones, entregamos alimentos, ropa, artículos para el hogar y juguetes a las familias. Se graduaron nuestros primeros estudiantes de noveno grado y realizamos nuestro primer campamento juvenil.",
    descriptionEn: "After severe flooding, we gave families food, clothing, household goods and toys. Our first ninth graders graduated, and we held our first youth camp.",
    imageSrc: "/assets/timeline/2017.jpg",
  },
  {
    year: 2018,
    titleEs: "Atención médica y décimo grado",
    titleEn: "Medical care and tenth grade",
    descriptionEs: "Un equipo médico atendió a más de 1,000 personas de nuestra comunidad. Incorporamos el décimo grado y se unió a nosotros una pareja como ministros juveniles.",
    descriptionEn: "A medical team cared for over 1,000 people in our community. We added tenth grade and brought on a couple as youth ministers.",
    imageSrc: "/assets/timeline/2018.jpg",
  },
  {
    year: 2020,
    titleEs: "Educación durante la pandemia",
    titleEn: "Education during the pandemic",
    descriptionEs: "La escuela pasó a la modalidad virtual durante la COVID-19. Los docentes se mantuvieron cerca de las familias y los donantes nos ayudaron a entregarles alimentos.",
    descriptionEn: "School went online during COVID-19. Teachers stayed close to families, and donors helped us deliver groceries to them.",
    imageSrc: "/assets/timeline/2020.jpg",
  },
  {
    year: 2021,
    titleEs: "Primera promoción de secundaria",
    titleEn: "First high school graduating class",
    descriptionEs: "¡Graduamos a nuestra primera promoción de secundaria! También renovamos aulas y añadimos otras nuevas, incluido un laboratorio de ciencias.",
    descriptionEn: "We graduated our first class of high schoolers! We also renovated classrooms and added new ones, including a science lab.",
    imageSrc: "/assets/timeline/2021.jpg",
  },
  {
    year: 2022,
    titleEs: "Regreso a clases presenciales",
    titleEn: "Return to in-person classes",
    descriptionEs: "Los estudiantes regresaron a clases presenciales por primera vez después de la COVID-19. Reabrimos nuestra escuela vocacional y nos alegró mucho tener a los estudiantes de nuevo en el edificio.",
    descriptionEn: "Students returned to in-person classes for the first time after COVID. We re-opened our vocational school and were so glad to have students in the building again!",
    imageSrc: "/assets/timeline/2022.jpg",
  },
  {
    year: 2024,
    titleEs: "Nuevos espacios educativos",
    titleEn: "New educational spaces",
    descriptionEs: "Una generosa donación nos permitió adquirir un nuevo alojamiento para nuestros equipos ministeriales. Esto liberó espacio para aulas y laboratorios. También construimos un aula amplia, un centro de serigrafía y un comedor estudiantil.",
    descriptionEn: "A generous donation allowed us to purchase new housing for our ministry teams. This freed space for classrooms and labs. We also built a large classroom, a screen printing center and a student dining area.",
    imageSrc: "/assets/timeline/2024.jpg",
  },
  {
    year: 2025,
    titleEs: "Biblioteca y formación vocacional",
    titleEn: "Library and vocational training",
    descriptionEs: "Abrimos una biblioteca estudiantil e incorporamos el duodécimo grado con formación vocacional y prácticas profesionales. Un nuevo liderazgo trajo una estructura diseñada para atender a más estudiantes.",
    descriptionEn: "We opened a student library and added twelfth grade with vocational training and internships. New leadership brought a structure built for more students.",
    imageSrc: "/assets/timeline/2025.jpg",
  },
  {
    year: 2026,
    titleEs: "Crecimiento de la matrícula y graduaciones",
    titleEn: "Enrollment growth and graduations",
    descriptionEs: "¡Incorporamos a 100 nuevos estudiantes, alcanzando una matrícula total de 267! Hemos graduado a 41 estudiantes de secundaria, muchos de los cuales están cursando estudios universitarios.",
    descriptionEn: "We added 100 new students, bringing our total enrollment up to 267 students! We have graduated 41 students from high school, many of whom are pursuing university degrees.",
    imageSrc: "/assets/timeline/2026.jpg",
  },
];

const copy = {
  es: {
    title: "Nuestra Historia",
    subtitle: "Una trayectoria de educación y esperanza en Rivera Hernández, 1998–2026.",
    hint: "Desliza, arrastra o utiliza las flechas para recorrer nuestra historia a tu ritmo.",
    previous: "Anterior",
    next: "Siguiente",
    close: "Cerrar",
    swipeHint: "Desliza para ver más acontecimientos",
    photoAlt: "Fotografía del archivo histórico",
  },
  en: {
    title: "Our History",
    subtitle: "A journey of education and hope in Rivera Hernández, 1998–2026.",
    hint: "Swipe, drag or use the arrows to explore our history at your own pace.",
    previous: "Previous",
    next: "Next",
    close: "Close",
    swipeHint: "Swipe to explore more events",
    photoAlt: "Historical archive photograph",
  },
} as const;

const arrowStyles = {
  width: 44,
  height: 44,
  border: `1px solid ${tokens.color.line}`,
  backgroundColor: tokens.color.warmWhite,
  color: tokens.color.graphite,
  "&:hover": {
    backgroundColor: tokens.color.hopeGoldPale,
    borderColor: tokens.color.hopeGold,
  },
};

function EventArtwork({ event, alt }: { event: TimelineEvent; alt: string }) {
  return event.imageSrc ? (
    <Box sx={{ width: "100%", aspectRatio: "16 / 9", borderRadius: "14px", overflow: "hidden" }}>
      <CardMedia
        component="img"
        image={event.imageSrc}
        alt={alt}
        draggable={false}
        loading="lazy"
        sx={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          // Older archive files contain a baked-in hexagonal border.
          transform: [1998, 2006, 2008, 2013, 2021, 2026].includes(event.year)
            ? "scale(1.34)"
            : event.year === 2017 ? "scale(1.24)" : "none",
        }}
      />
    </Box>
  ) : (
    <Box
      aria-hidden="true"
      sx={{
        aspectRatio: "16 / 9",
        borderRadius: "14px",
        background: `linear-gradient(135deg, ${tokens.color.hopeGoldPale}, ${tokens.color.warmWhite})`,
        border: `1px solid ${tokens.color.line}`,
        display: "grid",
        placeItems: "center",
      }}
    >
      <Typography
        sx={{ fontFamily: tokens.font.display, fontSize: "2.6rem", fontWeight: 850, letterSpacing: "-0.05em", color: tokens.color.graphite }}
      >
        {event.year}
      </Typography>
    </Box>
  );
}

function HistoricalEventCarousel({ initialIndex, language, onClose }: {
  initialIndex: number;
  language: "es" | "en";
  onClose: () => void;
}) {
  const content = copy[language];
  const [index, setIndex] = useState(initialIndex);
  const [slideHeight, setSlideHeight] = useState<number>();
  const [startIndex] = useState(initialIndex);
  const contentRef = useRef<HTMLDivElement>(null);
  const [carouselRef, carouselApi] = useEmblaCarousel({
    startIndex,
    align: "start",
    loop: false,
    dragFree: false,
    skipSnaps: false,
    containScroll: "trimSnaps",
    duration: 25,
  });

  useEffect(() => {
    if (!carouselApi) return;
    const sync = () => setIndex(carouselApi.selectedScrollSnap());
    sync();
    carouselApi.on("select", sync);
    carouselApi.on("reInit", sync);
    return () => {
      carouselApi.off("select", sync);
      carouselApi.off("reInit", sync);
    };
  }, [carouselApi]);

  useEffect(() => {
    if (!carouselApi) return;
    const slide = carouselApi.slideNodes()[index];
    if (!slide) return;
    const measure = () => setSlideHeight(Math.ceil(slide.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(slide);
    if (contentRef.current) contentRef.current.scrollTop = 0;
    return () => observer.disconnect();
  }, [carouselApi, index, language]);

  const go = (direction: -1 | 1) => {
    if (!carouselApi) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (direction === -1) carouselApi.scrollPrev(instant);
    else carouselApi.scrollNext(instant);
  };

  const activeEvent = timelineEvents[index];

  return (
    <>
      <DialogTitle id="historical-event-title" sx={{ display: "flex", alignItems: "flex-start", gap: 1, pr: 1.5 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography component="span" sx={{ display: "block", color: tokens.color.graphiteSoft, fontSize: "0.95rem", fontWeight: 700 }}>{activeEvent.year}</Typography>
          <Typography component="span" variant="h5" sx={{ display: "block", overflowWrap: "break-word" }}>{language === "es" ? activeEvent.titleEs : activeEvent.titleEn}</Typography>
        </Box>
        <IconButton onClick={onClose} aria-label={content.close}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent ref={contentRef} dividers sx={{ p: 0, overflowX: "hidden", overflowY: "auto", overscrollBehaviorY: "contain" }}>
        <Box
          ref={carouselRef}
          role="region"
          aria-label={content.swipeHint}
          sx={{ overflow: "hidden", width: "100%", height: slideHeight ?? "auto" }}
        >
          <Box sx={{ display: "flex", alignItems: "flex-start", touchAction: "pan-y pinch-zoom" }}>
            {timelineEvents.map((event, slideIndex) => (
              <Box
                key={event.year}
                aria-hidden={slideIndex !== index}
                sx={{ flex: "0 0 100%", minWidth: 0, px: { xs: 2.5, sm: 3 }, py: 2.5, boxSizing: "border-box" }}
              >
                {event.imageSrc && <Box sx={{ mb: 2 }}><EventArtwork event={event} alt={`${content.photoAlt}: ${event.year}`} /></Box>}
                <Typography sx={{ lineHeight: 1.8, color: tokens.color.graphiteSoft, overflowWrap: "break-word" }}>
                  {language === "es" ? event.descriptionEs : event.descriptionEn}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions
        sx={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)", gap: 0.5, px: { xs: 1, sm: 2 }, "& > :not(style) ~ :not(style)": { ml: 0 } }}
      >
        <Button startIcon={<ChevronLeftIcon />} disabled={index === 0} onClick={() => go(-1)} sx={{ justifySelf: "start", minWidth: 0, px: { xs: 0.5, sm: 1 }, fontSize: { xs: "0.8rem", sm: "0.875rem" } }}>{content.previous}</Button>
        <Typography variant="caption" role="status" aria-live="polite" sx={{ whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{index + 1} / {timelineEvents.length}</Typography>
        <Button endIcon={<ChevronRightIcon />} disabled={index === timelineEvents.length - 1} onClick={() => go(1)} sx={{ justifySelf: "end", minWidth: 0, px: { xs: 0.5, sm: 1 }, fontSize: { xs: "0.8rem", sm: "0.875rem" } }}>{content.next}</Button>
      </DialogActions>
    </>
  );
}

export function HistoricalTimeline() {
  const { language } = useLanguage();
  const content = copy[language];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({ pointerId: -1, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);

  const syncEdges = () => {
    const node = scrollerRef.current;
    if (!node) return;
    const start = node.scrollLeft <= 2;
    const end = node.scrollLeft + node.clientWidth >= node.scrollWidth - 2;
    setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
  };

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    syncEdges();
    const observer = new ResizeObserver(syncEdges);
    observer.observe(node);
    if (node.firstElementChild) observer.observe(node.firstElementChild);
    return () => observer.disconnect();
  }, []);

  const scrollToPosition = (left: number) => {
    const node = scrollerRef.current;
    if (!node) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const scrollTimeline = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>("[data-timeline-event]");
    const step = card ? card.offsetWidth + 24 : node.clientWidth * 0.8;
    scrollToPosition(node.scrollLeft + direction * step);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollTimeline(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      scrollToPosition(event.key === "Home" ? 0 : event.currentTarget.scrollWidth);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId || event.pointerType !== "mouse") return;
    if (!(event.buttons & 1)) {
      drag.pointerId = -1;
      setIsDragging(false);
      return;
    }
    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      suppressClickRef.current = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    event.currentTarget.scrollLeft = drag.startScrollLeft - delta;
  };

  const finishPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current.pointerId = -1;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const preventDragClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const eventTitle = (event: TimelineEvent) => language === "es" ? event.titleEs : event.titleEn;
  const eventDescription = (event: TimelineEvent) => language === "es" ? event.descriptionEs : event.descriptionEn;

  return (
    <Box
      component="section"
      className="section-shell"
      sx={{ backgroundColor: tokens.color.ivory, py: { xs: 6, md: 9 }, overflow: "hidden" }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 3, md: 4 }, display: "flex", alignItems: { xs: "flex-start", sm: "flex-end" }, justifyContent: "space-between", gap: 2.5, flexWrap: "wrap" }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h2" id="historical-timeline-heading" variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 700, color: tokens.color.graphite, mb: 0.5 }}>
              {content.title}
            </Typography>
            <Typography variant="body2" sx={{ color: tokens.color.graphiteSoft, fontSize: { xs: "0.9rem", md: "1rem" } }}>
              {content.subtitle}
            </Typography>
            <Typography sx={{ mt: 1.2, color: tokens.color.graphiteSoft, fontSize: "0.85rem" }}>
              {content.hint}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton aria-label={content.previous} aria-controls="historical-timeline-scroll" disabled={edges.start} onClick={() => scrollTimeline(-1)} sx={arrowStyles}>
              <ChevronLeftIcon />
            </IconButton>
            <IconButton aria-label={content.next} aria-controls="historical-timeline-scroll" disabled={edges.end} onClick={() => scrollTimeline(1)} sx={arrowStyles}>
              <ChevronRightIcon />
            </IconButton>
          </Box>
        </Box>
      </Container>

      <Box
        id="historical-timeline-scroll"
        role="region"
        aria-labelledby="historical-timeline-heading"
        tabIndex={0}
        ref={scrollerRef}
        onScroll={syncEdges}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={finishPointer}
        onLostPointerCapture={finishPointer}
        onClickCapture={preventDragClick}
        onDragStart={event => event.preventDefault()}
        sx={{
          width: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          overscrollBehaviorX: "contain",
          touchAction: "pan-x pan-y",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "thin",
          scrollbarColor: `${tokens.color.hopeGold} transparent`,
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: isDragging ? "none" : "auto",
          "&:focus-visible": { outline: `2px solid ${tokens.color.hopeGold}`, outlineOffset: -2 },
        }}
      >
        <Box component="ol" sx={{ display: "flex", width: "max-content", alignItems: "stretch", listStyle: "none", m: 0, px: { xs: 2, md: 4 }, pt: 2, pb: 3, gap: "24px" }}>
          {timelineEvents.map((event, index) => (
            <Box
              component="li"
              data-timeline-event
              key={event.year}
              sx={{
                width: { xs: "min(84vw, 360px)", sm: 360 },
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
              }}
            >
              <Box aria-hidden="true" sx={{ position: "relative", height: 24, display: "flex", alignItems: "center" }}>
                <Box sx={{ position: "absolute", left: 0, right: index === timelineEvents.length - 1 ? 0 : "-24px", height: 2, backgroundColor: tokens.color.line }} />
                <Box sx={{ position: "relative", width: 14, height: 14, borderRadius: "50%", backgroundColor: tokens.color.hopeGold, border: `3px solid ${tokens.color.graphite}` }} />
              </Box>
              <Typography component="p" variant="h6" sx={{ fontWeight: 800, fontSize: "1.25rem", color: tokens.color.graphite, mb: 1.5 }}>
                {event.year}
              </Typography>
              <Card elevation={0} sx={{ display: "flex", flex: 1, borderRadius: "20px", border: `1px solid ${tokens.color.line}`, backgroundColor: tokens.color.warmWhite }}>
                <CardActionArea
                  onClick={() => setSelectedIndex(index)}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    justifyContent: "flex-start",
                    flex: 1,
                    textAlign: "left",
                    cursor: isDragging ? "grabbing" : "pointer",
                    "&:focus-visible": { outline: `2px solid ${tokens.color.hopeGold}`, outlineOffset: -2 },
                  }}
                >
                  <Box sx={{ p: 1.5, pb: 0 }}>
                    <EventArtwork event={event} alt={`${content.photoAlt}: ${event.year}`} />
                  </Box>
                  <CardContent sx={{ p: 2.5, pt: 2, flex: 1 }}>
                    <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 750, fontSize: "1.05rem", lineHeight: 1.35, mb: 1, color: tokens.color.graphite, overflowWrap: "break-word" }}>
                      {eventTitle(event)}
                    </Typography>
                    <Typography variant="body2" sx={{ color: tokens.color.graphiteSoft, fontSize: "0.95rem", lineHeight: 1.7, whiteSpace: "normal", overflowWrap: "break-word" }}>
                      {eventDescription(event)}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>

      <Dialog open={selectedIndex !== null} onClose={() => setSelectedIndex(null)} maxWidth="sm" fullWidth scroll="paper" aria-labelledby="historical-event-title" slotProps={{ paper: { sx: { m: { xs: 2, sm: 4 }, width: { xs: "calc(100% - 32px)", sm: "calc(100% - 64px)" }, maxHeight: { xs: "calc(100% - 32px)", sm: "calc(100% - 64px)" } } } }}>
        {selectedIndex !== null && (
          <HistoricalEventCarousel initialIndex={selectedIndex} language={language} onClose={() => setSelectedIndex(null)} />
        )}
      </Dialog>
    </Box>
  );
}
