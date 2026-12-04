import { Box } from "@mui/material";
import { useEffect, useState } from "react";

const GARLAND = "/christmas/guirnalda.png";
const IMAGE_WIDTH = 1000;
const IMAGE_HEIGHT = 338;
const EDGE = 200;
const CENTER = IMAGE_WIDTH - EDGE * 2;
// Extend each cropped section across the neighboring seam to prevent
// subpixel gaps and blend the needles at the mirrored joins.
const BLEED = 18;

function getViewportWidth() {
  return typeof window === "undefined" ? 1280 : document.documentElement.clientWidth;
}

// Keep the original PNG at its natural aspect ratio. On wide screens,
// alternate mirrored center sections, preserving the two original hanging ends.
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
  // A small positive top offset brings the foliage closer to the nav.
  const topInset = -Math.round(height * 0.04);
  const reserve = Math.round(height * 0.72);
  return { sections, topInset, reserve };
}

export function ChristmasGarland({
  sections,
  topInset,
}: {
  sections: number;
  topInset: number;
}) {
  const fullWidth = EDGE * 2 + CENTER * sections;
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
      }}
    >
      <svg
        viewBox={`0 0 ${fullWidth} ${IMAGE_HEIGHT}`}
        focusable="false"
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        {sections === 1 ? (
          <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
        ) : (
          <>
            <svg x={0} y={0} width={EDGE + BLEED} height={IMAGE_HEIGHT}
              viewBox={`0 0 ${EDGE + BLEED} ${IMAGE_HEIGHT}`} overflow="hidden">
              <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
            </svg>
            {Array.from({ length: sections }, (_, i) => (
              <svg key={i} x={EDGE + CENTER * i - BLEED} y={0}
                width={CENTER + BLEED * 2} height={IMAGE_HEIGHT}
                viewBox={`${EDGE - BLEED} 0 ${CENTER + BLEED * 2} ${IMAGE_HEIGHT}`} overflow="hidden">
                <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT}
                  transform={i % 2 ? `translate(${IMAGE_WIDTH} 0) scale(-1 1)` : undefined} />
              </svg>
            ))}
            <svg x={fullWidth - EDGE - BLEED} y={0} width={EDGE + BLEED} height={IMAGE_HEIGHT}
              viewBox={`${IMAGE_WIDTH - EDGE - BLEED} 0 ${EDGE + BLEED} ${IMAGE_HEIGHT}`} overflow="hidden">
              <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
            </svg>
          </>
        )}
      </svg>
    </Box>
  );
}
