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
