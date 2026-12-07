import { useEffect, useRef } from "react";
import { CHRISTMAS_MOTION_EVENT, currentChristmasMotion } from "./christmasMotion";
import { designTokens as tokens } from "@/theme/designTokens";
import { clampSnow, depositSnow, erodeSnow, resizeSnowBank, sampleSnow } from "./snowPhysics";

type Flake = {
  x: number; y: number; vx: number; vy: number; radius: number;
  layer: number; phase: number; spin: number; rotation: number;
};
type Clump = { x: number; y: number; vx: number; vy: number; radius: number; life: number };

const random = (a: number, b: number) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;
const MAX_CLUMPS = 110;

// Render the textured crystals once, then reuse those sprites in the hot loop.
function makeSprite(layer: number) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 48;
  const c = sprite.getContext("2d");
  if (!c) return sprite;
  c.translate(24, 24);
  if (layer === 2) {
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      c.moveTo(0, 0);
      c.lineTo(Math.cos(a) * 18, Math.sin(a) * 18);
      for (const branch of [-1, 1]) {
        const x = Math.cos(a) * 11;
        const y = Math.sin(a) * 11;
        c.moveTo(x, y);
        c.lineTo(x + Math.cos(a + branch * 2.2) * 6, y + Math.sin(a + branch * 2.2) * 6);
      }
    }
    c.strokeStyle = "rgba(87,113,134,.84)";
    c.lineWidth = 4.5;
    c.stroke();
    c.strokeStyle = "#ffffff";
    c.lineWidth = 2.5;
    c.stroke();
  } else {
    const g = c.createRadialGradient(-4, -5, 1, 0, 0, 21);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(.52, "rgba(255,255,255,1)");
    g.addColorStop(.76, "rgba(211,226,236,.98)");
    g.addColorStop(.91, layer === 0 ? "rgba(113,140,161,.72)" : "rgba(103,132,154,.84)");
    g.addColorStop(1, "rgba(185,212,229,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, 22, 0, TAU);
    c.fill();
  }
  return sprite;
}

function drawBank(c: CanvasRenderingContext2D, bank: Float32Array, w: number, base: number, cap: number) {
  if (bank.every(h => h < .25)) return;
  const step = w / (bank.length - 1);
  const y = (i: number) => base - bank[i];
  c.beginPath();
  c.moveTo(0, base);
  c.lineTo(0, y(0));
  for (let i = 1; i < bank.length; i++) {
    const x = i * step;
    const previous = (i - 1) * step;
    c.bezierCurveTo(previous + step * .55, y(i - 1), x - step * .55, y(i), x, y(i));
  }
  c.lineTo(w, base);
  c.closePath();
  const fill = c.createLinearGradient(0, base - cap, 0, base);
  fill.addColorStop(0, "#ffffff");
  fill.addColorStop(.60, "#f6fbff");
  fill.addColorStop(1, "#dce8f0");
  c.fillStyle = fill;
  c.fill();
  // Trace only the snow-air boundary (not the sides or the bottom).
  c.beginPath();
  c.moveTo(0, y(0));
  for (let i = 1; i < bank.length; i++) {
    const x = i * step;
    c.bezierCurveTo(x - step * .45, y(i - 1), x - step * .55, y(i), x, y(i));
  }
  c.strokeStyle = "rgba(125,155,177,.38)";
  c.lineWidth = .8;
  c.stroke();
  // Stable, sparse granules prevent the mound looking like a flat vector.
  c.fillStyle = "rgba(255,255,255,.8)";
  for (let i = 0; i < bank.length; i++) {
    if (bank[i] < 4) continue;
    const x = i * step + step * .28;
    if (x > w) continue;
    c.beginPath();
    c.arc(x, base - sampleSnow(bank, x / w) + 2.6 + (i % 3), .65 + (i % 4) * .18, 0, TAU);
    c.fill();
  }
}

export function ChristmasSnow({ route }: { route: string }) {
  const sceneRef = useRef<HTMLCanvasElement>(null);
  const groundRef = useRef<HTMLCanvasElement>(null);
  const geometryDirty = useRef(true);
  useEffect(() => { geometryDirty.current = true; }, [route]);

  useEffect(() => {
    const scene = sceneRef.current;
    const ground = groundRef.current;
    const ctx = scene?.getContext("2d", { alpha: true });
    const groundCtx = ground?.getContext("2d", { alpha: true });
    if (!scene || !ground || !ctx || !groundCtx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mode = currentChristmasMotion();
    const sprites = [makeSprite(0), makeSprite(1), makeSprite(2)];
    let width = 1, height = 1, groundWidth = 1, groundHeight = 1;
    let dpr = 1, mobile = false;
    let viewCap = 36, footerCap = 54;
    let viewportBank = new Float32Array(12);
    let footerBank = new Float32Array(12);
    let footerBottom = Infinity;
    let previousFooterBottom = Infinity;
    let flakes: Flake[] = [];
    let clumps: Clump[] = [];
    let frame = 0, last = 0, elapsed = 0, pendingScroll = 0;
    let lastScroll = -Infinity, scrollY = window.scrollY, wind = 0;
    let density = 1, avgFrame = 16.7, qualityClock = 0;
    let groundDirty = true;
    let running = false;

    const makeFlake = (initial = false): Flake => {
      const roll = Math.random();
      const layer = roll < .36 ? 0 : roll < .80 ? 1 : 2;
      return {
        x: random(0, width),
        y: initial ? random(-10, height) : random(-32, -5),
        vx: random(-9, 9),
        vy: random(22 + layer * 17, 44 + layer * 23),
        radius: layer === 0 ? random(.8, 1.65) : layer === 1 ? random(1.5, 2.7) : random(2.6, 4.8),
        layer, phase: random(0, TAU), spin: random(-.7, .7), rotation: random(0, TAU),
      };
    };
    const targetCount = () => Math.round(clampSnow(width * height / (mobile ? 6900 : 4650), mobile ? 43 : 80, mobile ? 108 : 270) * density * (mode === "gentle" ? .78 : 1));
    const syncPopulation = () => {
      const target = targetCount();
      while (flakes.length < target) flakes.push(makeFlake(true));
      if (flakes.length > target) flakes.length = target;
    };
    const measure = () => {
      footerBottom = ground.getBoundingClientRect().bottom;
      geometryDirty.current = false;
    };
    const fitCanvas = (canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, w: number, h: number) => {
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const resize = () => {
      const newW = Math.max(1, scene.clientWidth);
      const newH = Math.max(1, scene.clientHeight);
      const newGW = Math.max(1, ground.clientWidth);
      const newGH = Math.max(1, ground.clientHeight);
      const newDpr = Math.min(window.devicePixelRatio || 1, newW < 700 ? 1.35 : 1.75);
      if (newW !== width || newH !== height || newGW !== groundWidth || newGH !== groundHeight || newDpr !== dpr) {
        const oldW = width, oldH = height;
        width = newW; height = newH; groundWidth = newGW; groundHeight = newGH; dpr = newDpr;
        mobile = width < 700;
        viewCap = mobile ? 25 : 38;
        footerCap = Math.max(8, groundHeight - 6);
        viewportBank = resizeSnowBank(viewportBank, Math.max(16, Math.ceil(width / 16)), viewCap);
        footerBank = resizeSnowBank(footerBank, Math.max(16, Math.ceil(groundWidth / 16)), footerCap);
        for (const p of flakes) { p.x = p.x / oldW * width; p.y = p.y / oldH * height; }
        fitCanvas(scene, ctx, width, height);
        fitCanvas(ground, groundCtx, groundWidth, groundHeight);
        syncPopulation();
        groundDirty = true;
      }
      measure();
      previousFooterBottom = footerBottom;
    };
    const drawFooter = () => {
      if (!groundDirty) return;
      groundCtx.clearRect(0, 0, groundWidth, groundHeight);
      drawBank(groundCtx, footerBank, groundWidth, groundHeight, footerCap);
      groundDirty = false;
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - scrollY;
      scrollY = y;
      if (Math.abs(delta) > .1) {
        pendingScroll += delta;
        lastScroll = performance.now();
        geometryDirty.current = true;
      }
    };

    const release = (bank: Float32Array, base: number, delta: number, w: number) => {
      const fraction = 1 - Math.exp(-Math.abs(delta) / 78);
      const removed = erodeSnow(bank, fraction);
      for (let i = 0; i < removed.length && clumps.length < MAX_CLUMPS; i++) {
        const amount = removed[i];
        if (amount < .08) continue;
        // Convert the detached surface into small snow clumps. Small fractional
        // releases are probabilistic; large scrolls create a visible cascade.
        const count = Math.min(4, Math.floor(amount * .55) + (Math.random() < (amount * .55) % 1 ? 1 : 0));
        for (let j = 0; j < count && clumps.length < MAX_CLUMPS; j++) {
          clumps.push({
            x: (i + random(-.3, .3)) / Math.max(1, removed.length - 1) * w,
            y: base - bank[i] - amount - random(1, 8),
            vx: random(-42, 42) + Math.sign(delta) * Math.min(70, Math.abs(delta) * .55),
            vy: random(-42, 4) + Math.min(100, Math.abs(delta) * .3),
            radius: random(1.8, 5.2), life: random(.75, 1.45),
          });
        }
      }
    };

    const render = (now: number) => {
      if (!running) return;
      const raw = last ? now - last : 16.7;
      const dt = clampSnow(raw / 1000, .001, .04) * (mode === "gentle" ? .72 : 1);
      last = now; elapsed += dt;
      avgFrame = avgFrame * .97 + raw * .03;
      qualityClock += dt;
      if (qualityClock > 3) {
        const previous = density;
        if (avgFrame > 27) density = Math.max(.45, density - .13);
        else if (avgFrame < 19) density = Math.min(1, density + .05);
        if (previous !== density) syncPopulation();
        qualityClock = 0;
      }
      if (geometryDirty.current) measure();
      const delta = pendingScroll;
      pendingScroll = 0;
      const moving = now - lastScroll < 420;
      const footerInView = footerBottom <= height + footerCap && footerBottom > 0;
      const footerSurface = footerBottom <= height + 1 && footerBottom > 0;
      if (Math.abs(delta) > .1) {
        wind = clampSnow(wind + delta * .24, -110, 110);
        release(viewportBank, height, delta, width);
        if (footerInView || (previousFooterBottom <= height + footerCap && previousFooterBottom > 0)) {
          release(footerBank, previousFooterBottom, delta, groundWidth);
          groundDirty = true;
        }
      }
      previousFooterBottom = footerBottom;
      wind *= Math.exp(-dt * 3);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const p = flakes[i];
        const breeze = Math.sin(elapsed * .65 + p.phase + p.y * .006) * (8 + p.layer * 5);
        p.x += (p.vx + breeze + wind * (.5 + p.layer * .23)) * dt;
        p.y += (p.vy + Math.abs(wind) * .22) * dt;
        p.rotation += p.spin * dt;
        if (p.x < -12) p.x += width + 24;
        if (p.x > width + 12) p.x -= width + 24;
        const bank = footerSurface ? footerBank : viewportBank;
        const base = footerSurface ? footerBottom : height;
        const cap = footerSurface ? footerCap : viewCap;
        const xRatio = clampSnow(p.x / width, 0, 1);
        // Reaching the snow surface settles a falling particle only while idle.
        if (!moving && p.y + p.radius >= base - sampleSnow(bank, xRatio)) {
          if (p.y < base + 6) {
            depositSnow(bank, xRatio, .72 + p.radius * .42, cap);
            if (footerSurface) groundDirty = true;
          }
          flakes[i] = makeFlake();
          continue;
        }
        if (p.y > height + 14) { flakes[i] = makeFlake(); continue; }
        ctx.globalAlpha = [.64, .90, 1][p.layer];
        const diameter = p.radius * 2.55;
        if (p.layer === 2) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.drawImage(sprites[p.layer], -diameter / 2, -diameter / 2, diameter, diameter);
          ctx.restore();
        } else {
          ctx.drawImage(sprites[p.layer], p.x - diameter / 2, p.y - diameter / 2, diameter, diameter);
        }
      }
      ctx.globalAlpha = 1;
      if (!footerSurface) drawBank(ctx, viewportBank, width, height, viewCap);
      drawFooter();

      for (let i = clumps.length - 1; i >= 0; i--) {
        const p = clumps[i];
        p.life -= dt;
        p.vy += 210 * dt;
        p.x += (p.vx + wind * .35) * dt;
        p.y += p.vy * dt;
        if (p.life <= 0 || p.y > height + 25 || p.x < -20 || p.x > width + 20) {
          clumps[i] = clumps[clumps.length - 1]; clumps.pop(); continue;
        }
        if (!moving && footerSurface && p.y >= footerBottom - sampleSnow(footerBank, p.x / width)) {
          depositSnow(footerBank, p.x / width, p.radius * .28, footerCap);
          groundDirty = true;
          clumps[i] = clumps[clumps.length - 1]; clumps.pop(); continue;
        }
        ctx.globalAlpha = Math.min(1, p.life * 2);
        const clumpSize = p.radius * 1.12;
        ctx.drawImage(sprites[1], p.x - clumpSize, p.y - clumpSize, clumpSize * 2, clumpSize * 2);
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(render);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const syncMotion = () => {
      stop();
      if (document.hidden) return;
      mode = currentChristmasMotion();
      resize();
      syncPopulation();
      if (mode === "off") {
        ctx.clearRect(0, 0, width, height);
        drawFooter();
        return;
      }
      scrollY = window.scrollY;
      pendingScroll = 0;
      running = true;
      frame = requestAnimationFrame(render);
    };

    resize();
    // The footer begins with a light, irregular dusting; the rest builds live.
    for (let i = 0; i < footerBank.length; i++) footerBank[i] = 2 + 1.6 * Math.sin(i * .55) + (i % 4) * .4;
    drawFooter();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => {
      geometryDirty.current = true;
    });
    observer?.observe(document.body);
    observer?.observe(ground);
    motion.addEventListener("change", syncMotion);
    window.addEventListener(CHRISTMAS_MOTION_EVENT, syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    syncMotion();

    return () => {
      stop();
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", syncMotion);
      window.removeEventListener(CHRISTMAS_MOTION_EVENT, syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);

  return (
    <>
      <canvas
        ref={groundRef}
        aria-hidden="true"
        data-hope-snow-ground=""
        style={{ display: "block", width: "100%", height: "clamp(36px, 4.5vw, 62px)", backgroundColor: tokens.color.graphiteDark, pointerEvents: "none" }}
      />
      <canvas
        ref={sceneRef}
        aria-hidden="true"
        data-hope-snow-scene=""
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 25, pointerEvents: "none", display: "block" }}
      />
    </>
  );
}
