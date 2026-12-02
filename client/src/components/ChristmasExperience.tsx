import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./ChristmasExperience.css";

const snow = Array.from({ length: 96 }, (_, i) => ({
  left: (i * 43 + 9) % 100,
  delay: -((i * 1.37) % 24),
  duration: 11 + ((i * 7) % 15),
  size: 5 + ((i * 13) % 10),
  drift: ((i * 29) % 150) - 75,
  opacity: 0.38 + ((i * 17) % 48) / 100,
  glyph: i % 5 === 0 ? "✳" : i % 4 === 0 ? "❄" : "•",
}));

const glints = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 61 + 17) % 100,
  delay: -((i * 2.1) % 18),
  duration: 8 + ((i * 5) % 10),
}));

const messages = {
  es: [
    "La esperanza también se construye con pequeños gestos.",
    "Que la luz de esta temporada nos inspire a compartir.",
    "Juntos podemos hacer que nuevas oportunidades florezcan."
  ],
  en: [
    "Hope is built through small acts of kindness.",
    "May the light of this season inspire us to share.",
    "Together, we can help new opportunities flourish."
  ]
};

export function ChristmasExperience() {
  const [message, setMessage] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const en = language === "en";

  useEffect(() => {
    if (reduceMotion || dismissed) return;
    const schedule = [
      window.setTimeout(() => setMessage(0), 9000),
      window.setTimeout(() => setMessage(null), 18000),
      window.setTimeout(() => setMessage(1), 31000),
      window.setTimeout(() => setMessage(null), 40000),
      window.setTimeout(() => setMessage(2), 54000),
      window.setTimeout(() => setMessage(null), 64000),
    ];
    return () => schedule.forEach(window.clearTimeout);
  }, [reduceMotion, dismissed]);

  return (
    <>
      <div className="hope-xmas-scene" aria-hidden="true">
        <div className="hope-xmas-garland">
          <span className="hope-xmas-garland-wire" />
          {Array.from({ length: 31 }, (_, i) => (
            <span className="hope-xmas-bulb" key={i} style={{ left: `${(i / 30) * 100}%`, animationDelay: `${(i % 7) * -0.43}s` } as CSSProperties} />
          ))}
        </div>

        <div className="hope-xmas-side-branch hope-xmas-side-left">
          <span className="hope-xmas-stem" />
          {Array.from({ length: 13 }, (_, i) => <i key={i} style={{ top: `${i * 23}px`, transform: `rotate(${i % 2 ? 34 : -34}deg)` } as CSSProperties} />)}
          <b /><b /><b /><b />
        </div>
        <div className="hope-xmas-side-branch hope-xmas-side-right">
          <span className="hope-xmas-stem" />
          {Array.from({ length: 13 }, (_, i) => <i key={i} style={{ top: `${i * 23}px`, transform: `rotate(${i % 2 ? 34 : -34}deg)` } as CSSProperties} />)}
          <b /><b /><b /><b />
        </div>

        <div className="hope-xmas-hanging-ornament hope-xmas-ornament-left"><span /><i /></div>
        <div className="hope-xmas-hanging-ornament hope-xmas-ornament-right"><span /><i /></div>

        {!reduceMotion && glints.map((p, i) => (
          <span key={i} className="hope-xmas-glint" style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s` } as CSSProperties} />
        ))}
        {!reduceMotion && snow.map((p, i) => (
          <span key={i} className="hope-xmas-snow" style={{
            left: `${p.left}%`, animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`, fontSize: p.size,
            opacity: p.opacity, ["--xmas-drift" as string]: `${p.drift}px`
          } as CSSProperties}>{p.glyph}</span>
        ))}
      </div>

      <AnimatePresence>
        {message !== null && !dismissed && (
          <motion.aside className="hope-xmas-message"
            initial={{ opacity: 0, y: -24, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            aria-live="polite">
            <span className="hope-xmas-message-pin" />
            <button type="button" onClick={() => { setMessage(null); setDismissed(true); }}
              aria-label={en ? "Close message" : "Cerrar mensaje"}><X size={15} /></button>
            <small><Sparkles size={13} /> {en ? "A note of hope" : "Una nota de esperanza"}</small>
            <p>{messages[language][message]}</p>
            <footer>— New Hope Opportunities</footer>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
