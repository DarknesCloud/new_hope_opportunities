import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Heart, Sparkles, X, Snowflake } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./ChristmasExperience.css";

const snowflakes = Array.from({ length: 72 }, (_, index) => ({
  left: (index * 47 + 7) % 100,
  delay: (index * 0.61) % 18,
  duration: 12 + ((index * 11) % 17),
  size: 5 + (index % 5) * 2,
  drift: ((index * 23) % 100) - 50,
  opacity: 0.35 + ((index * 13) % 55) / 100,
  symbol: index % 5 === 0 ? "❄" : index % 3 === 0 ? "✧" : "•",
}));

const lights = Array.from({ length: 24 }, (_, index) => ({
  left: (index / 23) * 100,
  delay: (index % 8) * 0.31,
  color: ["#f3d58d", "#d97862", "#e8e5c9", "#7c9a78"][index % 4],
}));

const notes = {
  es: [
    "La magia de la Navidad está en lo que compartimos.",
    "Un pequeño gesto puede encender una gran esperanza.",
    "Esta Navidad, regalemos tiempo, cariño y nuevas oportunidades."
  ],
  en: [
    "The magic of Christmas lives in what we share.",
    "A small act can spark a brighter hope.",
    "This Christmas, let’s give time, kindness, and new opportunities."
  ]
};

export function ChristmasExperience() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const isEnglish = language === "en";

  useEffect(() => {
    if (reduceMotion) return;
    const showTimer = window.setTimeout(() => setShowNote(true), 5200);
    const hideTimer = window.setTimeout(() => setShowNote(false), 13200);
    const nextTimer = window.setTimeout(() => setNoteIndex(1), 18000);
    const secondShowTimer = window.setTimeout(() => setShowNote(true), 18400);
    const secondHideTimer = window.setTimeout(() => setShowNote(false), 26000);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(nextTimer);
      window.clearTimeout(secondShowTimer);
      window.clearTimeout(secondHideTimer);
    };
  }, [reduceMotion]);

  return (
    <>
      <div className="hope-christmas-atmosphere" aria-hidden="true">
        <div className="hope-christmas-glow hope-christmas-glow-left" />
        <div className="hope-christmas-glow hope-christmas-glow-right" />
        <div className="hope-christmas-top-garland">
          <span className="hope-christmas-garland-line" />
          {lights.map((light, index) => (
            <span
              className="hope-christmas-bulb"
              key={index}
              style={{ left: `${light.left}%`, animationDelay: `${light.delay}s`, backgroundColor: light.color } as CSSProperties}
            />
          ))}
        </div>
        <div className="hope-christmas-hanging hope-christmas-hanging-left">
          <span className="hope-christmas-hanger" />
          <span className="hope-christmas-bauble hope-christmas-bauble-gold" />
          <span className="hope-christmas-bauble-cap" />
        </div>
        <div className="hope-christmas-hanging hope-christmas-hanging-right">
          <span className="hope-christmas-hanger" />
          <span className="hope-christmas-bauble hope-christmas-bauble-red" />
          <span className="hope-christmas-bauble-cap" />
        </div>
        <div className="hope-christmas-corner-sprig hope-christmas-corner-left" />
        <div className="hope-christmas-corner-sprig hope-christmas-corner-right" />
        {!reduceMotion && snowflakes.map((flake, index) => (
          <span
            className="hope-christmas-snowflake"
            key={index}
            style={{
              left: `${flake.left}%`,
              animationDelay: `-${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              fontSize: flake.size,
              opacity: flake.opacity,
              ["--snow-drift"]: `${flake.drift}px`,
            } as CSSProperties}
          >
            {flake.symbol}
          </span>
        ))}
      </div>

      <AnimatePresence>
        {showNote && !isMessageOpen && (
          <motion.aside
            className="hope-christmas-note"
            initial={{ opacity: 0, y: 18, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            aria-live="polite"
          >
            <span className="hope-christmas-note-pin" />
            <button type="button" className="hope-christmas-note-close" onClick={() => setShowNote(false)} aria-label={isEnglish ? "Dismiss message" : "Cerrar mensaje"}>
              <X size={14} />
            </button>
            <span className="hope-christmas-note-label"><Sparkles size={13} /> {isEnglish ? "A little Christmas thought" : "Un pensamiento navideño"}</span>
            <p>{notes[language][noteIndex]}</p>
            <span className="hope-christmas-note-sign">— New Hope Opportunities</span>
          </motion.aside>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="hope-christmas-gift"
        onClick={() => { setShowNote(false); setIsMessageOpen(true); }}
        aria-label={isEnglish ? "Open a Christmas message from New Hope" : "Abrir mensaje navideño de New Hope"}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 220, damping: 18 }}
        whileHover={reduceMotion ? undefined : { y: -5, rotate: -5, scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="hope-christmas-gift-icon"><Gift size={22} strokeWidth={1.8} /></span>
        <span className="hope-christmas-gift-label">{isEnglish ? "A little gift for you" : "Un detalle para ti"}</span>
        <span className="hope-christmas-gift-sparkle"><Sparkles size={13} /></span>
      </motion.button>

      <AnimatePresence>
        {isMessageOpen && (
          <motion.div
            className="hope-christmas-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMessageOpen(false)}
          >
            <motion.section
              className="hope-christmas-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hope-christmas-title"
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.28 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" className="hope-christmas-close" onClick={() => setIsMessageOpen(false)} aria-label={isEnglish ? "Close message" : "Cerrar mensaje"}>
                <X size={19} />
              </button>
              <div className="hope-christmas-modal-emblem"><Heart size={27} /></div>
              <p className="hope-christmas-kicker">NEW HOPE OPPORTUNITIES · CHRISTMAS 2026</p>
              <h2 id="hope-christmas-title">{isEnglish ? "Hope is a gift we share." : "La esperanza también se comparte."}</h2>
              <p className="hope-christmas-message">
                {isEnglish
                  ? "This Christmas, may we remember that the most meaningful gifts are not always wrapped. They live in kindness, in the time we give, and in the opportunities we help create for others."
                  : "En esta Navidad, recordamos que los regalos más valiosos no siempre vienen envueltos: viven en la bondad, en el tiempo que compartimos y en las oportunidades que ayudamos a construir para los demás."}
              </p>
              <p className="hope-christmas-signature">{isEnglish ? "May hope brighten every home." : "Que la esperanza ilumine cada hogar."}</p>
              <button type="button" className="hope-christmas-accept" onClick={() => setIsMessageOpen(false)}>
                {isEnglish ? "Let’s share hope" : "Compartamos esperanza"} <Heart size={16} />
              </button>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
