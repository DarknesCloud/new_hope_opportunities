import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Heart, Sparkles, X } from "lucide-react";
import "./ChristmasExperience.css";

const snowflakes = Array.from({ length: 34 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  delay: (index * 0.73) % 12,
  duration: 11 + ((index * 7) % 13),
  size: 3 + (index % 4),
  drift: ((index * 19) % 70) - 35,
}));

export function ChristmasExperience() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <div className="hope-christmas-atmosphere" aria-hidden="true">
        <div className="hope-christmas-glow hope-christmas-glow-left" />
        <div className="hope-christmas-glow hope-christmas-glow-right" />
        {!reduceMotion &&
          snowflakes.map((flake, index) => (
            <span
              className="hope-christmas-snowflake"
              key={index}
              style={{
                left: `${flake.left}%`,
                animationDelay: `-${flake.delay}s`,
                animationDuration: `${flake.duration}s`,
                width: flake.size,
                height: flake.size,
                ["--snow-drift"]: `${flake.drift}px`,
              } as CSSProperties}
            />
          ))}
        <div className="hope-christmas-garland" />
      </div>

      <motion.button
        type="button"
        className="hope-christmas-gift"
        onClick={() => setIsMessageOpen(true)}
        aria-label="Abrir mensaje navideño de New Hope"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 220, damping: 18 }}
        whileHover={reduceMotion ? undefined : { y: -5, rotate: -5, scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="hope-christmas-gift-icon"><Gift size={23} strokeWidth={1.8} /></span>
        <span className="hope-christmas-gift-label">Un mensaje para ti</span>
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
              <button
                type="button"
                className="hope-christmas-close"
                onClick={() => setIsMessageOpen(false)}
                aria-label="Cerrar mensaje"
              >
                <X size={19} />
              </button>
              <div className="hope-christmas-modal-emblem"><Heart size={27} /></div>
              <p className="hope-christmas-kicker">NEW HOPE OPPORTUNITIES · NAVIDAD 2026</p>
              <h2 id="hope-christmas-title">La esperanza también se comparte.</h2>
              <p className="hope-christmas-message">
                En esta Navidad, recordamos que los regalos más valiosos no siempre vienen envueltos:
                viven en la bondad, en el tiempo que compartimos y en las oportunidades que ayudamos
                a construir para los demás.
              </p>
              <p className="hope-christmas-signature">Que la esperanza ilumine cada hogar.</p>
              <button
                type="button"
                className="hope-christmas-accept"
                onClick={() => setIsMessageOpen(false)}
              >
                Compartamos esperanza <Heart size={16} />
              </button>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
