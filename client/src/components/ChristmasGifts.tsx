import { createContext, useContext, useEffect, useId, useState, type ReactNode } from "react";
import { Dialog } from "@mui/material";
import { Check, Gift, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./ChristmasGifts.css";

const IDS = ["faith", "learning", "hope", "love", "gratitude"] as const;
type GiftId = typeof IDS[number];
const STORAGE = "hope-christmas-gifts-v1";
const gifts = {
  hope: {
    box: "#a52e39", ribbon: "#e9c77a",
    es: { title: "El regalo de la esperanza", text: "La esperanza comienza cuando alguien cree en el futuro de un niño. Esta Navidad, recuerda que un pequeño gesto puede abrir una puerta a nuevas oportunidades.", verse: "Inspirado en Romanos 15:13", clue: "Busca donde te invitamos a hacer la diferencia." },
    en: { title: "The gift of hope", text: "Hope begins when someone believes in a child's future. This Christmas, remember that a small gesture can open the door to new opportunities.", verse: "Inspired by Romans 15:13", clue: "Look where we invite you to make a difference." },
  },
  faith: {
    box: "#305c46", ribbon: "#e6c780",
    es: { title: "El regalo de la fe", text: "La Navidad nos recuerda que Dios se acerca a nosotros con amor. Que la fe ilumine nuestros pasos y nos inspire a servir con alegría.", verse: "Inspirado en Lucas 2:10–11", clue: "Explora los valores que nos guían." },
    en: { title: "The gift of faith", text: "Christmas reminds us that God draws near to us in love. May faith light our steps and inspire us to serve with joy.", verse: "Inspired by Luke 2:10–11", clue: "Explore the values that guide us." },
  },
  learning: {
    box: "#ead7a8", ribbon: "#a8323c",
    es: { title: "El regalo de aprender", text: "Cada oportunidad de aprender es una semilla de futuro. Que esta Navidad nos inspire a acompañar a quienes descubren sus talentos, sus sueños y su propósito.", verse: "Inspirado en Proverbios 22:6", clue: "La educación guarda una sorpresa." },
    en: { title: "The gift of learning", text: "Every opportunity to learn is a seed for the future. May this Christmas inspire us to walk alongside those discovering their talents, dreams and purpose.", verse: "Inspired by Proverbs 22:6", clue: "Education holds a surprise." },
  },
  love: {
    box: "#7c3840", ribbon: "#efdfb9",
    es: { title: "El regalo del amor", text: "El amor se hace visible cuando compartimos tiempo, cuidado y oportunidades. Que la generosidad de esta temporada nos acompañe durante todo el año.", verse: "Inspirado en 1 Corintios 13:13", clue: "Descubre nuestras iniciativas de impacto." },
    en: { title: "The gift of love", text: "Love becomes visible when we share time, care and opportunities. May the generosity of this season stay with us throughout the year.", verse: "Inspired by 1 Corinthians 13:13", clue: "Discover our impact initiatives." },
  },
  gratitude: {
    box: "#3c6251", ribbon: "#e5bb65",
    es: { title: "El regalo de la gratitud", text: "A cada persona que ha elegido caminar junto a HOPE: gracias. Cada gesto de apoyo nos ayuda a construir un futuro con más esperanza para nuestra comunidad.", verse: "Inspirado en Filipenses 1:3", clue: "Al final de la página queda un último detalle." },
    en: { title: "The gift of gratitude", text: "To everyone who has chosen to walk alongside HOPE: thank you. Every act of support helps us build a more hopeful future for our community.", verse: "Inspired by Philippians 1:3", clue: "One final surprise awaits near the end of the page." },
  },
};
const ui = {
  es: { title: "Cinco regalos, una esperanza", intro: "Encuentra los cinco regalos escondidos en esta página y descubre lo que hay dentro.", found: "regalos encontrados", hint: "¿Una pista?", hide: "Ocultar pista", open: "Abrir regalo escondido", reopen: "Volver a leer regalo", opening: "Abriendo tu regalo…", close: "Cerrar regalo", next: "Seguir explorando", completed: "¡Encontraste los cinco regalos!", finish: "Has recorrido pequeños recordatorios de lo que significa la Navidad. Gracias por compartir este camino con nosotros. Que la fe, el amor y la esperanza acompañen tu hogar.", all: "Los cinco regalos son tuyos. Puedes volver a abrirlos cuando quieras.", label: "Búsqueda navideña de HOPE" },
  en: { title: "Five gifts, one hope", intro: "Find the five gifts hidden on this page and discover what's inside.", found: "gifts found", hint: "Need a clue?", hide: "Hide clue", open: "Open hidden gift", reopen: "Read gift again", opening: "Opening your gift…", close: "Close gift", next: "Keep exploring", completed: "You found all five gifts!", finish: "You've discovered little reminders of what Christmas means. Thank you for sharing this journey with us. May faith, love and hope accompany your home.", all: "All five gifts are yours. You can reopen them whenever you like.", label: "HOPE Christmas gift hunt" },
};
function readFound(): GiftId[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(STORAGE) ?? "[]");
    return Array.isArray(stored) ? IDS.filter(id => stored.includes(id)) : [];
  } catch { return []; }
}
function saveFound(found: GiftId[]) {
  try { sessionStorage.setItem(STORAGE, JSON.stringify(found)); } catch { /* optional storage */ }
}
type Hunt = { found: GiftId[]; openGift: (id: GiftId) => void; reduced: boolean };
const HuntContext = createContext<Hunt | null>(null);

function GiftArt({ id, opening = false, opened = false }: { id: GiftId; opening?: boolean; opened?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { box, ribbon } = gifts[id];
  return (
    <svg viewBox="0 0 112 110" className="hope-gift-art" data-opening={opening} data-opened={opened} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={uid + "-ribbon"} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor={ribbon} /><stop offset=".45" stopColor="#fff5d9" /><stop offset=".7" stopColor={ribbon} /><stop offset="1" stopColor={ribbon} />
        </linearGradient>
        <pattern id={uid + "-stars"} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M8 4v8M4 8h8" stroke="#fff5d9" strokeWidth=".6" opacity=".38" />
        </pattern>
      </defs>
      <ellipse cx="56" cy="100" rx="41" ry="5" fill="#332a20" opacity=".13" />
      <g className="hope-gift-box">
        <path d="M20 45H92V91Q92 95 87 96H25Q20 95 20 91Z" fill={box} />
        <path d="M69 45H92V91Q92 95 87 96H69Z" fill="#1b1918" opacity=".14" />
        <path d="M20 45H92V93H20Z" fill={"url(#" + uid + "-stars)"} opacity=".72" />
        <path d="M48 46H63V96H48Z" fill={"url(#" + uid + "-ribbon)"} />
        <path d="M20 53H92" stroke="#241e18" opacity=".24" strokeWidth="2" />
      </g>
      <g className="hope-gift-lid">
        <path d="M16 34Q16 31 20 31H92Q96 31 96 35V48Q96 51 92 51H20Q16 51 16 47Z" fill={box} />
        <path d="M16 34Q16 31 20 31H92Q96 31 96 35V39H16Z" fill="#fff8e6" opacity=".14" />
        <path d="M48 31H63V51H48Z" fill={"url(#" + uid + "-ribbon)"} />
        <path d="M55 30C38 29 26 18 34 12C42 6 54 18 56 28C58 17 71 6 79 12C86 19 72 29 58 30" fill="none" stroke={ribbon} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M55 28L39 39M58 28L74 39" stroke={ribbon} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="56.5" cy="29" r="5" fill={ribbon} stroke="#fff1c9" strokeWidth=".7" />
      </g>
    </svg>
  );
}
export function ChristmasGiftProvider({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const copy = ui[language];
  const titleId = useId();
  const [found, setFound] = useState<GiftId[]>(readFound);
  const [active, setActive] = useState<GiftId | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    new URLSearchParams(window.location.search).get("christmasMotion") !== "on");
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches && new URLSearchParams(window.location.search).get("christmasMotion") !== "on");
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => { saveFound(found); }, [found]);
  useEffect(() => {
    if (!active || revealed) return;
    const reveal = () => {
      setFound(previous => previous.includes(active) ? previous : [...previous, active]);
      setRevealed(true);
    };
    if (reduced) { reveal(); return; }
    const timer = window.setTimeout(reveal, 1150);
    return () => window.clearTimeout(timer);
  }, [active, revealed, reduced]);
  const openGift = (id: GiftId) => { setRevealed(found.includes(id)); setActive(id); };
  const closeGift = () => setActive(null);
  const gift = active ? gifts[active][language] : null;
  return (
    <HuntContext.Provider value={{ found, openGift, reduced }}>
      {children}
      <Dialog open={active !== null} onClose={closeGift} aria-labelledby={titleId} maxWidth="xs" fullWidth
        transitionDuration={reduced ? 0 : 200}
        slotProps={{
          backdrop: { sx: { backgroundColor: "rgba(21,37,28,.64)", backdropFilter: "blur(4px)" } },
          paper: { sx: { m: 1.5, width: "calc(100% - 24px)", maxHeight: "calc(100dvh - 24px)", borderRadius: "20px", background: "#fffaf0", overflowY: "auto" } },
        }}>
        {active && gift && (
          <article className="hope-gift-modal" data-reduced={reduced}>
            <button type="button" autoFocus className="hope-gift-close" aria-label={copy.close} onClick={closeGift}><X size={21} /></button>
            <div className="hope-gift-stage">
              <img src="/christmas/rama.png" className="hope-gift-pine" alt="" />
              <img src="/christmas/acebo.png" className="hope-gift-holly" alt="" />
              {!revealed && Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="hope-gift-spark" style={{ left: (13 + (i * 31) % 74) + "%", top: (9 + (i * 23) % 72) + "%", animationDelay: (.24 + i * .045) + "s" }} aria-hidden="true">✦</span>
              ))}
              <GiftArt id={active} opening={!revealed} opened={revealed} />
            </div>
            {!revealed ? <h2 id={titleId} className="hope-gift-opening" role="status">{copy.opening}</h2> : (
              <div className="hope-gift-reveal">
                <div className="hope-gift-eyebrow">HOPE · {language === "es" ? "Navidad" : "Christmas"}</div>
                <h2 id={titleId}>{gift.title}</h2>
                <div className="hope-gift-divider" aria-hidden="true">✦</div>
                <p className="hope-gift-message">{gift.text}</p>
                <p className="hope-gift-verse">{gift.verse}</p>
                <div className="hope-gift-modal-progress" role="status"><Gift size={16} aria-hidden="true" /> {found.length}/{IDS.length} {copy.found}</div>
                {found.length === IDS.length && <div className="hope-gift-complete"><Sparkles size={24} aria-hidden="true" /><strong>{copy.completed}</strong><p>{copy.finish}</p></div>}
                <button type="button" className="hope-gift-continue" onClick={closeGift}>{copy.next}</button>
              </div>
            )}
          </article>
        )}
      </Dialog>
    </HuntContext.Provider>
  );
}
export function ChristmasGiftTracker() {
  const hunt = useContext(HuntContext);
  const { language } = useLanguage();
  const copy = ui[language];
  const [showHint, setShowHint] = useState(false);
  if (!hunt) return null;
  const next = IDS.find(id => !hunt.found.includes(id));
  return (
    <aside className="hope-gift-tracker" aria-label={copy.label} data-reduced={hunt.reduced}>
      <div className="hope-gift-tracker-inner">
        <div className="hope-gift-tracker-copy">
          <span className="hope-gift-tracker-icon"><Gift size={23} aria-hidden="true" /></span>
          <div><h2>{copy.title}</h2><p>{next ? copy.intro : copy.all}</p></div>
        </div>
        <div className="hope-gift-tracker-right">
          <div className="hope-gift-progress" aria-live="polite">
            <div className="hope-gift-progress-dots" aria-hidden="true">{IDS.map(id => <span key={id} data-found={hunt.found.includes(id)}>{hunt.found.includes(id) ? <Check size={12} /> : <Gift size={12} />}</span>)}</div>
            <span>{hunt.found.length}/{IDS.length} {copy.found}</span>
          </div>
          {next && <button type="button" className="hope-gift-clue" aria-expanded={showHint} onClick={() => setShowHint(v => !v)}>{showHint ? copy.hide : copy.hint}</button>}
        </div>
      </div>
      {showHint && next && <p className="hope-gift-hint" role="status">{gifts[next][language].clue}</p>}
    </aside>
  );
}
export function ChristmasGiftSpot({ id, align = "right" }: { id: GiftId; align?: "left" | "right" | "center" }) {
  const hunt = useContext(HuntContext);
  const { language } = useLanguage();
  if (!hunt) return null;
  const copy = ui[language];
  const found = hunt.found.includes(id);
  return (
    <div className="hope-gift-spot" data-align={align} data-reduced={hunt.reduced}>
      <button type="button" className="hope-gift-button" data-found={found} onClick={() => hunt.openGift(id)}
        aria-label={found ? copy.reopen + ": " + gifts[id][language].title : copy.open} title={found ? copy.reopen : copy.open} aria-haspopup="dialog">
        <GiftArt id={id} opened={found} />
        {found ? <span className="hope-gift-found-mark"><Check size={13} /></span> : <span className="hope-gift-glint" aria-hidden="true">✦</span>}
      </button>
    </div>
  );
}
