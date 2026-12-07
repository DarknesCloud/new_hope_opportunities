import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CHRISTMAS_MOTION_EVENT, currentChristmasMotion, setChristmasMotion } from "./christmasMotion";
export function ChristmasMotionControl() {
  const { language } = useLanguage();
  const [mode, setMode] = useState(currentChristmasMotion);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMode(currentChristmasMotion());
    media.addEventListener("change", sync);
    window.addEventListener(CHRISTMAS_MOTION_EVENT, sync);
    sync();
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener(CHRISTMAS_MOTION_EVENT, sync);
    };
  }, []);
  const paused = mode === "off";
  const label = language === "es" ? (paused ? "Activar nieve y luces" : "Pausar nieve y luces") : (paused ? "Enable snow and lights" : "Pause snow and lights");
  return (
    <button type="button" onClick={() => setChristmasMotion(paused ? "on" : "off")}
      aria-label={label} title={label} style={{
        position: "fixed", left: "max(19px, env(safe-area-inset-left))",
        bottom: "calc(125px + env(safe-area-inset-bottom, 0px))", zIndex: 42,
        width: 34, height: 34, display: "grid", placeItems: "center", padding: 0,
        background: "#fffdf7", color: "#315844", border: "1px solid #d9c9a6",
        borderRadius: "50%", boxShadow: "0 3px 9px #4e3d2825", cursor: "pointer",
      }}>
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  );
}
