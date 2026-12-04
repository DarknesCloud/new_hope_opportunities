import { Box } from "@mui/material";
import { useEffect, useState } from "react";

const GARLAND = "/christmas/guirnalda.png";
const IMAGE_WIDTH = 1000;
const IMAGE_HEIGHT = 338;
const EDGE = 200;
const CENTER = IMAGE_WIDTH - EDGE * 2;
const BLEED = 26;
const END_SCALE = 1.10;
const CENTER_WIDTH_PATTERN = [1.05, 0.94, 1.03, 0.98, 1.06, 0.95, 0.99];
const CENTER_OFFSET_PATTERN = [0, 8, -5, 11, -3, 4, -6];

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
  const topInset = -Math.round(height * 0.04);
  // Keep the fixed header and its existing spacer in sync through reserve.
  const reserve = Math.round(height * 0.84) + 3;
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

  // Subtle variations in the length and vertical position of each swag
  // break the repeating rhythm without replacing the original photograph.
  const weights = Array.from({ length: sections }, (_, i) =>
    CENTER_WIDTH_PATTERN[i % CENTER_WIDTH_PATTERN.length]
  );
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  let cursor = EDGE;
  const swags = weights.map((weight, i) => {
    const width = CENTER * sections * weight / totalWeight;
    const x = cursor;
    cursor += width;
    return {
      x,
      width,
      y: CENTER_OFFSET_PATTERN[i % CENTER_OFFSET_PATTERN.length],
    };
  });
  const endWidth = (EDGE + BLEED) * END_SCALE;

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
        viewBox={`0 0 ${fullWidth} ${IMAGE_HEIGHT}`}
        focusable="false"
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
      >
        {sections === 1 ? (
          <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
        ) : (
          <>
            {swags.map(({ x, width, y }, i) => (
              <svg
                key={i}
                x={x - BLEED}
                y={y}
                width={width + BLEED * 2}
                height={IMAGE_HEIGHT}
                viewBox={`${EDGE - BLEED} 0 ${CENTER + BLEED * 2} ${IMAGE_HEIGHT}`}
                preserveAspectRatio="none"
                overflow="hidden"
              >
                <image
                  href={GARLAND}
                  width={IMAGE_WIDTH}
                  height={IMAGE_HEIGHT}
                  transform={i % 2 ? `translate(${IMAGE_WIDTH} 0) scale(-1 1)` : undefined}
                />
              </svg>
            ))}
            {/* The original hanging ends are slightly enlarged and painted last
                so they cover the adjacent crop joins naturally. */}
            <svg
              x={0}
              y={0}
              width={endWidth}
              height={IMAGE_HEIGHT * END_SCALE}
              viewBox={`0 0 ${EDGE + BLEED} ${IMAGE_HEIGHT}`}
              overflow="hidden"
            >
              <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
            </svg>
            <svg
              x={fullWidth - endWidth}
              y={4}
              width={endWidth}
              height={IMAGE_HEIGHT * END_SCALE}
              viewBox={`${IMAGE_WIDTH - EDGE - BLEED} 0 ${EDGE + BLEED} ${IMAGE_HEIGHT}`}
              overflow="hidden"
            >
              <image href={GARLAND} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} />
            </svg>
          </>
        )}
      </svg>
    </Box>
  );
}
