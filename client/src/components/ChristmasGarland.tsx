import { Box } from "@mui/material";
import { useEffect, useId, useRef, useState } from "react";
import { CHRISTMAS_MOTION_EVENT, currentChristmasMotion } from "./christmasMotion";

const GARLAND = "/christmas/guirnalda.png";
const IMAGE_WIDTH = 1000;
const IMAGE_HEIGHT = 338;
const EDGE = 200;
const CENTER = IMAGE_WIDTH - EDGE * 2;
// Keep the crossfade inside the dense central foliage; a wider crop
// exposes the hanging ends of the original photo as translucent ghosts.
const FEATHER = 26;
const CENTER_FADE = FEATHER / (CENTER + FEATHER * 2);
const END_FADE = FEATHER / (EDGE + FEATHER);
const HEIGHT = 350;
// Crop along a straight horizontal line through the upper foliage.
// The lower silhouette, existing blends and end lighting stay intact.
const TOP_CROP = 128;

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

// One clock drives six patterns by updating the actual SVG light elements.
const MODE_SECONDS = 6;
const SHOW_SECONDS = MODE_SECONDS * 6;
const TAU = Math.PI * 2;
const MODE_NAMES = ["alternate", "forward", "reverse", "twinkle", "breathe", "steady"];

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
      level = 1;
      break;
  }
  const blend = Math.min(1, t / 0.35, (MODE_SECONDS - t) / 0.35);
  return 1 + (level - 1) * blend;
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

  // Mobile uses a native PNG and lightweight HTML bulbs instead of masked SVG images.
  const mobile = width < 900;
  const mobileHeight = Math.max(80, Math.min(110, width * .25));
  const targetHeight = width < 600 ? 88 : 96;
  let sections = 1;
  const heightAt = (n: number) =>
    width * IMAGE_HEIGHT / (EDGE * 2 + CENTER * n);
  while (
    Math.abs(heightAt(sections + 2) - targetHeight) <
    Math.abs(heightAt(sections) - targetHeight)
  ) {
    sections += 2;
  }
  const height = heightAt(sections);
  // Anchor the cropped silhouette to the top of the viewport and remove
  // exactly the same space from the navbar's reserved height.
  const topInset = 0;
  const removedHeight = Math.round(height * 0.13) + width * TOP_CROP / (EDGE * 2 + CENTER * sections);
  const reserve = Math.max(0, Math.round(height * 0.84 + 3 - removedHeight));
  return { sections, topInset, reserve: mobile ? Math.round(mobileHeight * .39) + 3 : reserve, mobile, mobileHeight };
}

export function MobileChristmasGarland({ imageHeight }: { imageHeight: number }) {
  const lightsRef = useRef<HTMLDivElement>(null);
  const crop = TOP_CROP / IMAGE_HEIGHT * imageHeight;

  useEffect(() => {
    const root = lightsRef.current;
    if (!root) return;
    const lamps = Array.from(root.querySelectorAll<HTMLElement>("[data-hope-mobile-lit]"));
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0;
    let lastPaint = -Infinity;
    let mode = currentChristmasMotion();
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const paint = (time: number) => {
      root.setAttribute("data-hope-pattern", MODE_NAMES[Math.floor(time / MODE_SECONDS)] ?? "steady");
      lamps.forEach((lamp, i) => {
        const level = lightLevel(time, i, lamps.length);
        lamp.style.opacity = (mode === "gentle" ? .30 + .70 * level : level).toFixed(3);
      });
    };
    const tick = (now: number) => {
      if (now - lastPaint >= 1000 / 20) {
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
  }, []);

  return (
    <div aria-hidden="true" data-hope-mobile-garland="true" style={{
      position: "absolute", top: 0, left: 0, right: 0,
      height: imageHeight - crop, overflow: "hidden", pointerEvents: "none", userSelect: "none",
    }}>
      <img src={GARLAND} alt="" draggable={false} style={{
        position: "absolute", display: "block", width: "100%", height: imageHeight,
        left: 0, top: -crop, objectFit: "fill", maxWidth: "none",
      }} />
      <div ref={lightsRef} data-hope-christmas-lights="true" style={{ position: "absolute", inset: 0 }}>
        {LIGHT_POINTS.map((p, i) => {
          const color = LIGHT_PALETTE[i % LIGHT_PALETTE.length];
          return (
            <span key={i} style={{
              position: "absolute", left: (p.x / IMAGE_WIDTH * 100) + "%",
              top: p.y / IMAGE_HEIGHT * imageHeight - crop, width: 7, height: 10,
              transform: "translateX(-50%) rotate(" + p.angle + "deg)",
              borderRadius: "35% 35% 55% 55%", background: color.dark,
            }}>
              <span style={{ position: "absolute", left: 1, right: 1, top: -3, height: 4, borderRadius: 1, background: "#18321e" }} />
              <span data-hope-mobile-lit="true" style={{
                position: "absolute", inset: 0, borderRadius: "inherit",
                background: "radial-gradient(ellipse at 42% 26%, " + color.core + " 0%, " + color.glass + " 50%, " + color.glow + " 100%)",
                boxShadow: "0 0 6px 2px " + color.glow,
              }} />
            </span>
          );
        })}
        {[5.4, 10.2, 89.8, 94.6].map((x, i) => (
          <span key={x} style={{
            position: "absolute", left: x + "%", top: (i % 2 === 0 ? 178 : 261) / IMAGE_HEIGHT * imageHeight - crop,
            width: 2, height: 2, borderRadius: "50%", background: "#fffdf5", boxShadow: "0 0 6px 3px #fff8d8",
          }} />
        ))}
      </div>
    </div>
  );
}

export function ChristmasGarland({
  sections,
  topInset,
}: {
  sections: number;
  topInset: number;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const lightRef = useRef<SVGGElement>(null);
  const fullWidth = EDGE * 2 + CENTER * sections;
  const scale = sections === 1 ? 1 : Math.min(1.1, fullWidth / 1000);
  const weights = Array.from({ length: sections }, (_, i) =>
    [1.08, 0.96, 1.02, 0.92, 1.04, 0.98, 1.06][i % 7]
  );
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let cursor = EDGE;
  const swags = weights.map((weight, i) => {
    const w = CENTER * sections * weight / totalWeight;
    const x = cursor;
    cursor += w;
    return { x, w, mirrored: i % 2 !== 0 };
  });


  const bulbs = (sections === 1
    ? LIGHT_POINTS
    : swags.flatMap(({ x, w, mirrored }) =>
        LIGHT_POINTS.map((p) => ({
          x: x + w * ((mirrored ? IMAGE_WIDTH - p.x : p.x) - EDGE) / CENTER,
          y: p.y,
          angle: mirrored ? -p.angle : p.angle,
        }))
      )
  ).sort((a, b) => a.x - b.x);
  useEffect(() => {
    const root = lightRef.current;
    if (!root) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mode = currentChristmasMotion();
    const groups = Array.from(root.querySelectorAll<SVGGElement>("[data-hope-bulb]"));
    const layers = groups.map(group =>
      Array.from(group.querySelectorAll<SVGGElement>("[data-hope-lit]"))
    );

    let frame = 0;
    let startedAt = 0;
    let lastPaint = -Infinity;
    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const paint = (time: number) => {
      root.setAttribute("data-hope-pattern", MODE_NAMES[Math.floor(time / MODE_SECONDS)] ?? "steady");
      layers.forEach((parts, i) => {
        const level = lightLevel(time, i, layers.length);
        const opacity = (mode === "gentle" ? .30 + .70 * level : level).toFixed(3);
        parts.forEach(part => part.setAttribute("opacity", opacity));
      });
    };
    const tick = (now: number) => {
      if (now - lastPaint >= 1000 / 30) {
        paint(((now - startedAt) / 1000 * (mode === "gentle" ? .65 : 1)) % SHOW_SECONDS);
        lastPaint = now;
      }
      frame = window.requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      mode = currentChristmasMotion();
      if (mode === "off") {
        root.setAttribute("data-hope-pattern", "paused");
        layers.forEach(parts => parts.forEach(part => part.setAttribute("opacity", "1")));
        return;
      }
      if (document.hidden) return;
      startedAt = performance.now();
      lastPaint = -Infinity;
      paint(0);
      frame = window.requestAnimationFrame(tick);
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

  // Connect the sockets with a fine wire that follows the dips in the foliage.
  const wire = bulbs.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y - 8}`;
    const previous = bulbs[i - 1];
    return d + ` Q ${(previous.x + p.x) / 2} ${Math.max(previous.y, p.y) - 4} ${p.x} ${p.y - 8}`;
  }, "");

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        insetInline: 0,
        top: -topInset,
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 0,
        filter: "drop-shadow(0px 3px 3px rgba(24, 39, 25, 0.16))",
      }}
    >
      <svg
        viewBox={`0 ${TOP_CROP} ${fullWidth} ${HEIGHT - TOP_CROP}`}
        focusable="false"
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "auto", overflow: "hidden" }}
      >
        <defs>
          {/* Each photo fades to transparent before its crop boundary.
              The central overlap stays opaque, so no white seams show. */}
          <linearGradient id={`${id}-center`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset={CENTER_FADE} stopColor="white" stopOpacity="1" />
            <stop offset={1 - CENTER_FADE} stopColor="white" stopOpacity="1" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-left`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="white" />
            <stop offset={1 - END_FADE} stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-right`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset={END_FADE} stopColor="white" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={`${id}-center-mask`} maskUnits="userSpaceOnUse" x={EDGE - FEATHER} y={0} width={CENTER + FEATHER * 2} height={IMAGE_HEIGHT}>
            <rect x={EDGE - FEATHER} width={CENTER + FEATHER * 2} height={IMAGE_HEIGHT} fill={`url(#${id}-center)`} />
          </mask>
          <mask id={`${id}-left-mask`} maskUnits="userSpaceOnUse" x={0} y={0} width={EDGE + FEATHER} height={IMAGE_HEIGHT}>
            <rect width={EDGE + FEATHER} height={IMAGE_HEIGHT} fill={`url(#${id}-left)`} />
          </mask>
          <mask id={`${id}-right-mask`} maskUnits="userSpaceOnUse" x={IMAGE_WIDTH - EDGE - FEATHER} y={0} width={EDGE + FEATHER} height={IMAGE_HEIGHT}>
            <rect x={IMAGE_WIDTH - EDGE - FEATHER} width={EDGE + FEATHER} height={IMAGE_HEIGHT} fill={`url(#${id}-right)`} />
          </mask>
          <radialGradient id={`${id}-halo`}>
            <stop offset="0" stopColor="#fff" stopOpacity=".85" />
            <stop offset=".18" stopColor="#fffef3" stopOpacity=".52" />
            <stop offset=".48" stopColor="#fffef5" stopOpacity=".19" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-soft`}>
            <stop offset="0" stopColor="#fff" stopOpacity=".28" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>

          {LIGHT_PALETTE.map((color, i) => (
            <g key={i}>
              <radialGradient id={`${id}-bulb-halo-${i}`}>
                <stop offset="0" stopColor={color.glow} stopOpacity=".90" />
                <stop offset=".32" stopColor={color.glow} stopOpacity=".48" />
                <stop offset="1" stopColor={color.glow} stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${id}-bulb-glass-${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={color.core} />
                <stop offset=".43" stopColor={color.glass} />
                <stop offset="1" stopColor={color.glow} />
              </linearGradient>
            </g>
          ))}
        </defs>
        {sections === 1 ? (
          <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
        ) : (
          <>
            {swags.map(({ x, w, mirrored }, i) => {
              const fade = FEATHER * w / CENTER;
              return (
                <svg
                  key={i}
                  x={x - fade}
                  y={0}
                  width={w + fade * 2}
                  height={IMAGE_HEIGHT}
                  viewBox={`${EDGE - FEATHER} 0 ${CENTER + FEATHER * 2} ${IMAGE_HEIGHT}`}
                  preserveAspectRatio="none"
                  overflow="hidden"
                >
                  <g mask={`url(#${id}-center-mask)`}>
                    <image
                      href={GARLAND}
                      width={IMAGE_WIDTH}
                      height={IMAGE_HEIGHT}
                      transform={mirrored ? `translate(${IMAGE_WIDTH} 0) scale(-1 1)` : undefined}
                    />
                  </g>
                </svg>
              );
            })}
            <svg x={0} y={0} width={(EDGE + FEATHER) * scale} height={IMAGE_HEIGHT * scale}
              viewBox={`0 0 ${EDGE + FEATHER} ${IMAGE_HEIGHT}`} overflow="hidden">
              <g mask={`url(#${id}-left-mask)`}>
                <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
              </g>
            </svg>
            <svg x={fullWidth - (EDGE + FEATHER) * scale} y={0}
              width={(EDGE + FEATHER) * scale} height={IMAGE_HEIGHT * scale}
              viewBox={`${IMAGE_WIDTH - EDGE - FEATHER} 0 ${EDGE + FEATHER} ${IMAGE_HEIGHT}`}
              overflow="hidden">
              <g mask={`url(#${id}-right-mask)`}>
                <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
              </g>
            </svg>
          </>
        )}

        {/* Miniature glass bulbs, sockets and wire sit above the photograph.
            The shared clock changes only the two luminous layers per bulb. */}
        <g ref={lightRef} data-hope-christmas-lights="true">
          <path d={wire} fill="none" stroke="#18321d" strokeWidth="3.6"
            strokeLinecap="round" opacity=".7" />
          {bulbs.map((p, i) => {
            const colorIndex = i % LIGHT_PALETTE.length;
            const color = LIGHT_PALETTE[colorIndex];
            const bulb = "M -8 1 C -12 9 -10 21 0 30 C 10 21 12 9 8 1 Z";
            return (
              <g key={i} data-hope-bulb={i} transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`}>
                <g data-hope-lit="true" opacity="1">
                  <circle cy="12" r="49" fill={`url(#${id}-bulb-halo-${colorIndex})`} />
                </g>
                <path d={bulb} fill={color.dark} fillOpacity=".68" stroke="#16321d" strokeWidth="1.3" />
                <g data-hope-lit="true" opacity="1">
                  <path d={bulb} fill={`url(#${id}-bulb-glass-${colorIndex})`} />
                  <path d="M -4 5 Q -8 11 -3 19" fill="none"
                    stroke={color.core} strokeWidth="2.8" strokeLinecap="round" opacity=".97" />
                  <ellipse cx="1" cy="10" rx="4" ry="5.5" fill={color.core} opacity=".98" />
                </g>
                <rect x="-8.5" y="-10" width="17" height="13" rx="2.5" fill="#18321e" />
                <path d="M -5 -8 V 0 M 0 -8 V 0 M 5 -8 V 0"
                  stroke="#50694b" strokeWidth="1.6" opacity=".8" />
              </g>
            );
          })}
        </g>

        {/* White, localized lighting on the original hanging ends. */}
        {[false, true].map((right) => {
          const x = (value: number) => right ? fullWidth - value * scale : value * scale;
          return (
            <g key={String(right)}>
              <ellipse cx={x(86)} cy={146 * scale} rx={102 * scale} ry={145 * scale} fill={`url(#${id}-soft)`} />
              {[{ x: 54, y: 95 }, { x: 102, y: 178 }, { x: 64, y: 261 }].map((p, index) => (
                <g key={index}>
                  <circle cx={x(p.x)} cy={p.y * scale} r={28 * scale} fill={`url(#${id}-halo)`} />
                  <circle cx={x(p.x)} cy={p.y * scale} r={3.3 * scale} fill="#fffdf5" opacity=".94" />
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </Box>
  );
}
