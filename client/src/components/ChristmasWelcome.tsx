import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Sparkles, Star } from "lucide-react";
import "./ChristmasWelcome.css";

const wishes = {
  es: [
    "Que cada niño encuentre motivos para soñar y personas que crean en su futuro.",
    "Que nunca falten oportunidades para aprender, crecer y descubrir lo que podemos llegar a ser.",
    "Que la esperanza llegue a cada hogar a través de pequeños actos de amor."
  ],
  en: [
    "May every child find reasons to dream and people who believe in their future.",
    "May there always be opportunities to learn, grow, and discover what we can become.",
    "May hope reach every home through small acts of love."
  ]
};

export function ChristmasWelcome() {
  const { language } = useLanguage();
  const [wishIndex, setWishIndex] = useState(0);
  const copy = language === "en"
    ? { eyebrow: "A season to share hope", title: "Every child deserves a reason to dream.", button: "A little wish of hope", hint: "Tap to discover another wish" }
    : { eyebrow: "Una temporada para compartir esperanza", title: "Cada niño merece una razón para soñar.", button: "Un deseo de esperanza", hint: "Toca para descubrir otro deseo" };

  const nextWish = () => setWishIndex((current) => (current + 1) % wishes[language].length);

  return (
    <section className="hope-christmas-welcome" aria-labelledby="hope-christmas-welcome-title">
      <div className="hope-christmas-welcome-inner">
        <div className="hope-christmas-welcome-copy">
          <span className="hope-christmas-welcome-eyebrow"><Sparkles size={14} />{copy.eyebrow}</span>
          <h2 id="hope-christmas-welcome-title">{copy.title}</h2>
        </div>
        <div className="hope-christmas-wish">
          <p className="hope-christmas-wish-text" aria-live="polite">{wishes[language][wishIndex]}</p>
          <button type="button" className="hope-christmas-wish-button" onClick={nextWish}>
            <Star size={15} /> {copy.button}
          </button>
          <span className="hope-christmas-wish-hint">{copy.hint}</span>
        </div>
      </div>
    </section>
  );
}
