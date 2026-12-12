import { useEffect, useRef, useState } from "react";
import { CHRISTMAS_MOTION_EVENT, currentChristmasMotion } from "./christmasMotion";

const GARLAND = "/christmas/guirnalda.png";
const IMAGE_WIDTH = 1000;
const IMAGE_HEIGHT = 338;
// Use only the central foliage. The hanging ends are never rendered.
// Alternate mirrored crops so adjacent tiles meet at the same source edge.
const LEFT = 210;
const RIGHT = 790;
const TOP = 128;
const BOTTOM = 284;
const CROP_WIDTH = RIGHT - LEFT;
const CROP_HEIGHT = BOTTOM - TOP;

// A miniature string of lights, mapped to the photographed foliage.
// Positions are in the original PNG's coordinates, not viewport pixels.
const LIGHT_POINTS = [
  { x: 225, y: 159, angle: -22 },
  { x: 279, y: 171, angle: 17 },
  { x: 330, y: 181, angle: 13 },
  { x: 382, y: 183, angle: -19 },
  { x: 435, y: 191, angle: -15 },
  { x: 540, y: 210, angle: 19 },
  { x: 594, y: 191, angle: -17 },
  { x: 650, y: 177, angle: -11 },
  { x: 705, y: 163, angle: 21 },
  { x: 755, y: 152, angle: 16 },
];
const LIGHT_PALETTE = [
  { glow: "#ffcf65", glass: "#efae32", core: "#fff5c0", dark: "#95651d" },
  { glow: "#ff6555", glass: "#ed4337", core: "#ffe1bc", dark: "#8e2622" },
  { glow: "#ffedc0", glass: "#f5dbaa", core: "#fffef3", dark: "#a58a51" },
  { glow: "#80df83", glass: "#4fbf64", core: "#e3ffd0", dark: "#285f36" },
];

// One clock drives six patterns across the continuous string of lights.
const MODE_SECONDS = 6;
const SHOW_SECONDS = MODE_SECONDS * 6;
const TAU = Math.PI * 2;
const MODE_NAMES = ["alternate", "forward", "reverse", "twinkle", "breathe", "shimmer"];

function lightLevel(time: number, index: number, total: number) {
  const mode = Math.floor(time / MODE_SECONDS);
  const t = time % MODE_SECONDS;
  const position = index / Math.max(1, total - 1);
  const wave = (phase: number) => (1 + Math.cos(TAU * phase)) / 2;
  let level = 1;
  switch (mode) {
    case 0:
      level = 0.025 + 0.975 * Math.pow(wave(t / 2 + (Math.floor(index / 2) % 2) * 0.5), 1.4);
      break;
    case 1:
      level = 0.04 + 0.96 * Math.pow(wave(t / 3 - position), 4);
      break;
    case 2:
      level = 0.04 + 0.96 * Math.pow(wave(t / 3 + position), 4);
      break;
    case 3: {
      const a = wave(t / (1.8 + (index % 5) * 0.27) + index * 0.381966);
      const b = wave(t / (2.7 + (index % 3) * 0.35) + index * 0.618034);
      level = 0.07 + 0.93 * Math.pow(a * 0.72 + b * 0.28, 2.5);
      break;
    }
    case 4:
      level = 0.04 + 0.96 * wave(t / 3);
      break;
    case 5:
      // Keep the warm all-lit look, but vary each bulb with a gentle staggered pulse.
      level = 0.35 + 0.65 * wave(t / (1.9 + (index % 4) * 0.28) + index * 0.173);
      break;
  }
  // At pattern boundaries, blend through a moving shimmer instead of a static full-on state.
  const blend = Math.min(1, t / 0.35, (MODE_SECONDS - t) / 0.35);
  const shimmer = 0.35 + 0.65 * wave(time / 2.4 + index * 0.173);
  return shimmer + (level - shimmer) * blend;
}

function getViewportWidth() {
  return typeof window === "undefined" ? 1280 : document.documentElement.clientWidth;
}

export function useChristmasGarland() {
  const [width, setWidth] = useState(getViewportWidth);
  useEffect(() => {
    const update = () => setWidth(getViewportWidth());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const mobile = width < 900;
  const sections = Math.max(1, Math.round(width / (mobile ? 170 : 185)));
  const height = mobile ? 32 : 36;
  // Keep the top strip flush with the logo/menu rather than reserving a gap.
  return { sections, height, reserve: height - 2, mobile };
}

export function ChristmasGarland({ sections, height }: { sections: number; height: number }) {
  const lightsRef = useRef<HTMLDivElement>(null);
  const bulbs = Array.from({ length: sections }, (_, i) => {
    const mirrored = i % 2 !== 0;
    return LIGHT_POINTS.map(p => {
      const local = (p.x - LEFT) / CROP_WIDTH;
      return {
        x: (i + (mirrored ? 1 - local : local)) / sections * 100,
        y: (p.y - TOP) / CROP_HEIGHT * height,
        angle: mirrored ? -p.angle : p.angle,
      };
    });
  }).flat().sort((a, b) => a.x - b.x);

  useEffect(() => {
    const root = lightsRef.current;
    if (!root) return;
    const lamps = Array.from(root.querySelectorAll<HTMLElement>("[data-hope-lit]"));
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, start = 0, lastPaint = -Infinity;
    let mode = currentChristmasMotion();
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const paint = (time: number) => {
      root.setAttribute("data-hope-pattern", MODE_NAMES[Math.floor(time / MODE_SECONDS)] ?? "shimmer");
      lamps.forEach((lamp, i) => {
        const level = lightLevel(time, i, lamps.length);
        lamp.style.opacity = (mode === "gentle" ? .30 + .70 * level : level).toFixed(3);
      });
    };
    const tick = (now: number) => {
      if (now - lastPaint >= 1000 / 24) {
        paint(((now - start) / 1000 * (mode === "gentle" ? .65 : 1)) % SHOW_SECONDS);
        lastPaint = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      mode = currentChristmasMotion();
      if (mode === "off") {
        root.setAttribute("data-hope-pattern", "paused");
        lamps.forEach(lamp => { lamp.style.opacity = "1"; });
        return;
      }
      if (document.hidden) return;
      start = performance.now();
      lastPaint = -Infinity;
      paint(0);
      frame = requestAnimationFrame(tick);
    };
    sync();
    media.addEventListener("change", sync);
    window.addEventListener(CHRISTMAS_MOTION_EVENT, sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      stop();
      media.removeEventListener("change", sync);
      window.removeEventListener(CHRISTMAS_MOTION_EVENT, sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [sections]);

  return (
    <div aria-hidden="true" data-hope-horizontal-garland="true" style={{
      position: "absolute", top: 0, left: 0, right: 0,
      height, overflow: "hidden", pointerEvents: "none", userSelect: "none",
    }}>
      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        {Array.from({ length: sections }, (_, i) => (
          <div key={i} style={{
            position: "relative", flex: "1 1 0", minWidth: 0, overflow: "hidden",
            transform: i % 2 ? "scaleX(-1)" : undefined,
          }}>
            <img src={GARLAND} alt="" draggable={false} style={{
              position: "absolute", display: "block",
              width: IMAGE_WIDTH / CROP_WIDTH * 100 + "%",
              height: IMAGE_HEIGHT / CROP_HEIGHT * height,
              left: -LEFT / CROP_WIDTH * 100 + "%",
              top: -TOP / CROP_HEIGHT * height,
              maxWidth: "none", objectFit: "fill",
            }} />
          </div>
        ))}
      </div>
      <div ref={lightsRef} data-hope-christmas-lights="true" style={{ position: "absolute", inset: 0 }}>
        {bulbs.map((p, i) => {
          const color = LIGHT_PALETTE[i % LIGHT_PALETTE.length];
          return (
            <span key={i} style={{
              position: "absolute", left: p.x + "%", top: p.y,
              width: height < 34 ? 5.5 : 6.5, height: height < 34 ? 8 : 9.5,
              transform: "translateX(-50%) rotate(" + p.angle + "deg)",
              borderRadius: "35% 35% 55% 55%", background: color.dark,
            }}>
              <span style={{ position: "absolute", left: 1, right: 1, top: -2, height: 3, borderRadius: 1, background: "#18321e" }} />
              <span data-hope-lit="true" style={{
                position: "absolute", inset: 0, borderRadius: "inherit",
                background: "radial-gradient(ellipse at 42% 26%, " + color.core + " 0%, " + color.glass + " 50%, " + color.glow + " 100%)",
                boxShadow: "0 0 5px 2px " + color.glow + ", 0 0 10px 2px " + color.glow + "88",
              }} />
            </span>
          );
        })}
      </div>
    </div>
  );
}
