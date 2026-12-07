import { useEffect, useId, useState } from "react";
import { Dialog } from "@mui/material";
import { Mail, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./ChristmasLetter.css";

const SESSION_KEY = "hope-christmas-letter-intro-v1";
const messages = {
  es: {
    invitation: "Un mensaje navideño de HOPE",
    open: "Abrir carta navideña",
    close: "Cerrar carta",
    opening: "Abriendo tu carta...",
    eyebrow: "De nuestra familia a la tuya",
    title: "Una Navidad de esperanza",
    paragraphs: [
      "En esta temporada queremos agradecer a cada persona, familia, amigo y aliado que ha sido parte de la misión de New Hope Opportunities Honduras.",
      "Gracias a su apoyo, seguimos sembrando esperanza, fortaleciendo vidas y acompañando a niños, jóvenes y familias de nuestra comunidad.",
      "Que esta Navidad traiga paz a sus hogares, amor a sus corazones y renovación para el nuevo año.",
    ],
    signature: "Con gratitud,",
    greeting: "¡Feliz Navidad!",
    dismiss: "Cerrar mensaje",
  },
  en: {
    invitation: "A Christmas message from HOPE",
    open: "Open Christmas letter",
    close: "Close letter",
    opening: "Opening your letter...",
    eyebrow: "From our family to yours",
    title: "A Christmas of Hope",
    paragraphs: [
      "During this season, we want to thank every person, family, friend, and partner who has become part of the mission of New Hope Opportunities Honduras.",
      "Because of your support, we continue planting hope, strengthening lives, and walking alongside children, youth, and families in our community.",
      "May this Christmas bring peace to your home, love to your heart, and renewal for the year ahead.",
    ],
    signature: "With gratitude,",
    greeting: "Merry Christmas!",
    dismiss: "Close message",
  },
};

function hasSeenInvitation() {
  try { return sessionStorage.getItem(SESSION_KEY) === "1"; } catch { return false; }
}
function markInvitation() {
  try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* Storage is optional. */ }
}

function Envelope({ large = false }: { large?: boolean }) {
  return (
    <span className={`hope-letter-envelope ${large ? "hope-letter-envelope--large" : ""}`} aria-hidden="true">
      <span className="hope-letter-envelope-back" />
      <span className="hope-letter-insert">
        <span className="hope-letter-mini-star">✦</span>
        <span /><span /><span />
      </span>
      <span className="hope-letter-pocket" />
      <span className="hope-letter-flap">
        <span className="hope-letter-wax">H</span>
      </span>
    </span>
  );
}

export function ChristmasLetter() {
  const { language } = useLanguage();
  const copy = messages[language];
  const titleId = useId();
  const [available, setAvailable] = useState(hasSeenInvitation);
  const [hint, setHint] = useState(false);
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    new URLSearchParams(window.location.search).get("christmasMotion") !== "on");

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches &&
      new URLSearchParams(window.location.search).get("christmasMotion") !== "on");
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (hasSeenInvitation()) { setAvailable(true); return; }
    const appear = window.setTimeout(() => {
      setAvailable(true);
      setHint(true);
      markInvitation();
    }, 4800);
    const hide = window.setTimeout(() => setHint(false), 13500);
    return () => { window.clearTimeout(appear); window.clearTimeout(hide); };
  }, []);

  useEffect(() => {
    if (!open || revealed) return;
    if (reduced) { setRevealed(true); return; }
    const timer = window.setTimeout(() => setRevealed(true), 1450);
    return () => window.clearTimeout(timer);
  }, [open, revealed, reduced]);

  const showLetter = () => {
    setHint(false);
    markInvitation();
    setRevealed(reduced);
    setOpen(true);
  };
  const closeLetter = () => setOpen(false);

  return (
    <>
      {available && (
        <div className="hope-letter-launcher" data-reduced={reduced}>
          {hint && !open && (
            <div className="hope-letter-hint">
              <span className="hope-letter-hint-star" aria-hidden="true">✦</span>
              {copy.invitation}
            </div>
          )}
          <button type="button" className="hope-letter-trigger" onClick={showLetter}
            aria-label={copy.open} title={copy.open} aria-haspopup="dialog">
            <Envelope />
          </button>
        </div>
      )}
      <Dialog open={open} onClose={closeLetter} aria-labelledby={titleId}
        maxWidth={false} fullWidth
        slotProps={{
          backdrop: { sx: { backgroundColor: "rgba(20, 35, 28, .68)", backdropFilter: "blur(5px)" } },
          paper: { sx: {
            m: { xs: 1.5, sm: 3 }, width: { xs: "calc(100% - 24px)", sm: 580 },
            maxWidth: "580px", maxHeight: "calc(100dvh - 24px)", overflowY: "auto",
            borderRadius: 2, background: "transparent", boxShadow: "none",
          } },
        }}
        transitionDuration={reduced ? 0 : 220}>
        <div className="hope-letter-dialog" data-reduced={reduced} data-revealed={revealed}>
          <button type="button" autoFocus className="hope-letter-close" onClick={closeLetter}
            aria-label={copy.close}><X size={21} /></button>
          {!revealed ? (
            <div className="hope-letter-opening">
              <h2 id={titleId} className="hope-letter-sr-only">{copy.title}</h2>
              <div className="hope-letter-stage">
                {Array.from({ length: 9 }, (_, i) => (
                  <span className="hope-letter-spark" key={i} style={{
                    left: `${12 + (i * 29) % 80}%`, top: `${8 + (i * 31) % 74}%`,
                    animationDelay: `${.22 + i * .075}s`,
                  }} aria-hidden="true">✦</span>
                ))}
                <Envelope large />
              </div>
              <p role="status">{copy.opening}</p>
            </div>
          ) : (
            <article className="hope-letter-paper" lang={language}>
              <img className="hope-letter-pine" src="/christmas/rama.png" alt="" aria-hidden="true" />
              <img className="hope-letter-holly" src="/christmas/acebo.png" alt="" aria-hidden="true" />
              <div className="hope-letter-frame">
                <img className="hope-letter-logo" src="/new-hope-logo.png" alt="New Hope Opportunities Honduras" />
                <div className="hope-letter-eyebrow">{copy.eyebrow}</div>
                <h2 id={titleId}>{copy.title}</h2>
                <div className="hope-letter-divider" aria-hidden="true"><span />✦<span /></div>
                <div className="hope-letter-body">
                  {copy.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                </div>
                <div className="hope-letter-signature">
                  <span>{copy.signature}</span>
                  <strong>New Hope Opportunities Honduras</strong>
                </div>
                <p className="hope-letter-greeting">{copy.greeting}</p>
                <button className="hope-letter-dismiss" type="button" onClick={closeLetter}>
                  <Mail size={15} aria-hidden="true" /> {copy.dismiss}
                </button>
              </div>
            </article>
          )}
        </div>
      </Dialog>
    </>
  );
}
