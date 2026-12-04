import { Box } from "@mui/material";
import { useEffect, useId, useState } from "react";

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
  { x: 330, y: 181, angle: 13 },
  { x: 435, y: 191, angle: -15 },
  { x: 540, y: 210, angle: 19 },
  { x: 650, y: 177, angle: -11 },
  { x: 755, y: 152, angle: 16 },
];
const LIGHT_PALETTE = [
  { glow: "#ffcf65", glass: "#efae32", core: "#fff5c0", dark: "#95651d" },
  { glow: "#ff6555", glass: "#ed4337", core: "#ffe1bc", dark: "#8e2622" },
  { glow: "#ffedc0", glass: "#f5dbaa", core: "#fffef3", dark: "#a58a51" },
  { glow: "#80df83", glass: "#4fbf64", core: "#e3ffd0", dark: "#285f36" },
];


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
  return { sections, topInset, reserve };
}

export function ChristmasGarland({
  sections,
  topInset,
}: {
  sections: number;
  topInset: number;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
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
        "& .hope-christmas-lit": {
          animation: "hopeChristmasTwinkle 5.6s ease-in-out infinite",
        },
        "@keyframes hopeChristmasTwinkle": {
          "0%, 100%": { opacity: 0.96 },
          "22%": { opacity: 1 },
          "43%": { opacity: 0.15 },
          "59%": { opacity: 0.15 },
          "82%": { opacity: 0.96 },
        },
        "@media (prefers-reduced-motion: reduce)": {
          "& .hope-christmas-lit": { animation: "none", opacity: 0.9 },
        },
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
                <stop offset="0" stopColor={color.glow} stopOpacity=".62" />
                <stop offset=".32" stopColor={color.glow} stopOpacity=".32" />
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
            Separate circuits fade independently; only the luminous layer animates. */}
        <g>
          <path d={wire} fill="none" stroke="#18321d" strokeWidth="3.6"
            strokeLinecap="round" opacity=".7" />
          {bulbs.map((p, i) => {
            const colorIndex = i % LIGHT_PALETTE.length;
            const color = LIGHT_PALETTE[colorIndex];
            const delay = -((i % 4) * 1.4 + (Math.floor(i / 4) % 3) * .11);
            const bulb = "M -8 1 C -12 9 -10 21 0 30 C 10 21 12 9 8 1 Z";
            return (
              <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`}>
                <g className="hope-christmas-lit" style={{ animationDelay: `${delay}s` }}>
                  <circle cy="12" r="39" fill={`url(#${id}-bulb-halo-${colorIndex})`} />
                </g>
                <path d={bulb} fill={color.dark} stroke="#16321d" strokeWidth="1.3" />
                <g className="hope-christmas-lit" style={{ animationDelay: `${delay}s` }}>
                  <path d={bulb} fill={`url(#${id}-bulb-glass-${colorIndex})`} />
                  <path d="M -4 5 Q -8 11 -3 19" fill="none"
                    stroke={color.core} strokeWidth="2.8" strokeLinecap="round" opacity=".88" />
                  <ellipse cx="1" cy="10" rx="3.5" ry="5" fill={color.core} opacity=".82" />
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
