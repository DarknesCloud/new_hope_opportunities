import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./ChristmasExperience.css";

const snowflakes = Array.from({ length: 104 }, (_, index) => ({
  left: (index * 47 + 7) % 100,
  delay: (index * 0.61) % 18,
  duration: 13 + ((index * 11) % 17),
  size: 9 + (index % 5) * 3,
  drift: ((index * 23) % 100) - 50,
  opacity: 0.58 + ((index * 13) % 38) / 100,
  symbol: index % 3 === 0 ? "❄" : index % 3 === 1 ? "✧" : "•",
}));

const driftingGlows = Array.from({ length: 24 }, (_, index) => ({\n  left: (index * 37 + 11) % 100,\n  delay: (index * 1.7) % 16,\n  duration: 9 + ((index * 7) % 12),\n  size: 3 + (index % 3) * 2,\n}));\n\nconst lights = Array.from({ length: 28 }, (_, index) => ({
  left: (index / 27) * 100,
  delay: (index % 8) * 0.31,
  color: ["#f3d58d", "#d97862", "#e8e5c9", "#7c9a78"][index % 4],
}));

const notes = {
  es: [
    "La magia de la Navidad está en lo que compartimos.",
    "Un pequeño gesto puede encender una gran esperanza.",
    "Que esta temporada nos encuentre creando nuevas oportunidades."
  ],
  en: [
    "The magic of Christmas lives in what we share.",
    "A small act can spark a brighter hope.",
    "May this season find us creating new opportunities."
  ]
};

export function ChristmasExperience() {
  const [showNote, setShowNote] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const isEnglish = language === "en";

  useEffect(() => {
    if (reduceMotion || dismissed) return;
    const timers = [
      window.setTimeout(() => setShowNote(true), 6500),
      window.setTimeout(() => setShowNote(false), 14500),
      window.setTimeout(() => { setNoteIndex(1); setShowNote(true); }, 26000),
      window.setTimeout(() => setShowNote(false), 34500),
      window.setTimeout(() => { setNoteIndex(2); setShowNote(true); }, 49000),
      window.setTimeout(() => setShowNote(false), 57000),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [reduceMotion, dismissed]);

  return (
    <>
      <div className="hope-christmas-atmosphere" aria-hidden="true">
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
        <div className="hope-christmas-corner-sprig hope-christmas-corner-right" />\n        <div className="hope-christmas-mistletoe hope-christmas-mistletoe-left">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}<b /><b /><b /></div>\n        <div className="hope-christmas-mistletoe hope-christmas-mistletoe-right">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}<b /><b /><b /></div>\n        {!reduceMotion && driftingGlows.map((glow, index) => (\n          <span className="hope-christmas-glow" key={`glow-${index}`} style={{ left: `${glow.left}%`, animationDelay: `-${glow.delay}s`, animationDuration: `${glow.duration}s`, width: glow.size, height: glow.size } as CSSProperties} />\n        ))}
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
        {showNote && !dismissed && (
          <motion.aside
            className="hope-christmas-note"
            initial={{ opacity: 0, y: -14, rotate: 1.2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            aria-live="polite"
          >
            <span className="hope-christmas-note-pin" />
            <button type="button" className="hope-christmas-note-close" onClick={() => { setShowNote(false); setDismissed(true); }} aria-label={isEnglish ? "Dismiss message" : "Cerrar mensaje"}>
              <X size={14} />
            </button>
            <span className="hope-christmas-note-label"><Sparkles size={13} /> {isEnglish ? "A little Christmas thought" : "Un pensamiento navideño"}</span>
            <p>{notes[language][noteIndex]}</p>
            <span className="hope-christmas-note-sign">— New Hope Opportunities</span>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
