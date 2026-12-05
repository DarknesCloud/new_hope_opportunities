import { useId } from "react";
import "./ChristmasSideDecor.css";

const GARLAND = "/christmas/guirnalda.png";

type Ornament = { x: number; y: number; radius: number; color: "gold" | "red" | "ivory"; length: number; delay: number };

const LEFT: Ornament[] = [
  { x: 34, y: 171, radius: 16, color: "gold", length: 68, delay: -1.1 },
  { x: 81, y: 139, radius: 12, color: "red", length: 38, delay: -2.8 },
  { x: 17, y: 226, radius: 10, color: "ivory", length: 92, delay: -4.2 },
];
const RIGHT: Ornament[] = [
  { x: 38, y: 158, radius: 17, color: "red", length: 57, delay: -2.3 },
  { x: 86, y: 126, radius: 11, color: "gold", length: 36, delay: -.6 },
  { x: 18, y: 213, radius: 10, color: "gold", length: 83, delay: -4.6 },
];

function SideSprig({ side }: { side: "left" | "right" }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ornaments = side === "left" ? LEFT : RIGHT;

  return (
    <svg className={`hope-side-sprig hope-side-sprig--${side}`}
      viewBox="0 0 148 260" focusable="false" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="white" />
          <stop offset=".63" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-foliage`} maskUnits="userSpaceOnUse" x="0" y="0" width="148" height="160">
          <rect width="148" height="160" fill={`url(#${id}-fade)`} />
        </mask>
        <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8ea46b" />
          <stop offset=".4" stopColor="#47744d" />
          <stop offset="1" stopColor="#183c29" />
        </linearGradient>
        <radialGradient id={`${id}-berry`} cx=".32" cy=".25" r=".8">
          <stop stopColor="#ffe1b4" />
          <stop offset=".19" stopColor="#de6b58" />
          <stop offset=".65" stopColor="#ae302b" />
          <stop offset="1" stopColor="#581e1d" />
        </radialGradient>
        {[
          ["gold", "#fff2b0", "#d9a43d", "#91621d", "#efce73"],
          ["red", "#ffb8a1", "#bb302f", "#631d26", "#e77e59"],
          ["ivory", "#ffffff", "#dfddd1", "#9a9e98", "#fff6dc"],
        ].map(([name, hi, mid, dark, rim]) => (
          <radialGradient key={name} id={`${id}-${name}`} cx=".31" cy=".24" r=".83">
            <stop stopColor={hi} />
            <stop offset=".25" stopColor={rim} />
            <stop offset=".58" stopColor={mid} />
            <stop offset=".89" stopColor={dark} />
            <stop offset="1" stopColor={mid} />
          </radialGradient>
        ))}
        <linearGradient id={`${id}-cap`} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#75572b" />
          <stop offset=".35" stopColor="#f2dfaa" />
          <stop offset=".62" stopColor="#b18a45" />
          <stop offset="1" stopColor="#6e522a" />
        </linearGradient>
      </defs>

      {/* Use the photograph's original hanging end; feather only the interior edge. */}
      <g mask={`url(#${id}-foliage)`}>
        <svg width="148" height="160" viewBox="0 112 218 236" overflow="hidden">
          <image href={GARLAND} width="1000" height="338" />
        </svg>
      </g>

      {/* Cords are anchored in the branches; the pendulums swing from their anchors. */}
      {ornaments.map((o, i) => {
        const anchor = o.y - o.length;
        return (
          <g key={i} transform={`translate(${o.x} ${anchor})`}>
            <g className="hope-side-pendulum" style={{ animationDelay: `${o.delay}s`, animationDuration: `${5.8 + i * .7}s` }}>
              <path d={`M0 0 Q-1 ${o.length * .55} 0 ${o.length - o.radius - 5}`}
                fill="none" stroke="#8b713e" strokeWidth=".85" opacity=".8" />
              <g transform={`translate(0 ${o.length})`}>
                <ellipse cx="1" cy="3" rx={o.radius + 2} ry={o.radius + 2} fill="#273d31" opacity=".10" />
                <circle r={o.radius} fill={`url(#${id}-${o.color})`} stroke="#f5dca2" strokeOpacity=".48" strokeWidth=".55" />
                <path d={`M${-o.radius * .89} ${o.radius * .36} Q0 ${o.radius * .81} ${o.radius * .89} ${o.radius * .36}`}
                  fill="none" stroke="#fff3ce" strokeWidth=".85" opacity=".55" />
                <ellipse cx={-o.radius * .31} cy={-o.radius * .37}
                  rx={o.radius * .19} ry={o.radius * .29}
                  transform="rotate(26)" fill="white" opacity=".63" />
                <rect x={-o.radius * .28} y={-o.radius - 4} width={o.radius * .56} height="5"
                  rx="1" fill={`url(#${id}-cap)`} />
                <path d={`M-2 ${-o.radius - 4} V${-o.radius - 7} Q0 ${-o.radius - 10} 2 ${-o.radius - 7} V${-o.radius - 4}`}
                  fill="none" stroke="#cbb47e" strokeWidth="1.1" />
              </g>
            </g>
          </g>
        );
      })}

      {/* Small hand-placed botanical accents soften the photographed edge. */}
      <g transform={side === "left" ? "translate(35 66) rotate(-12)" : "translate(28 72) rotate(16)"}>
        <path d="M0 36 Q12 18 34 1 M9 24 Q-4 11 -15 3 M14 19 Q32 19 47 13"
          fill="none" stroke="#76664a" strokeWidth="1.5" strokeLinecap="round" />
        {[[-12, 4, -45], [30, 3, 43], [37, 14, 70], [0, 20, -65], [14, 29, 18]].map(([x,y,angle],i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path d="M0 0 C-9 -5 -8 -18 0 -25 C8 -18 9 -5 0 0Z" fill={`url(#${id}-leaf)`} />
            <path d="M0 -1 V-21" stroke="#b8ca91" strokeWidth=".65" opacity=".65" />
          </g>
        ))}
        {[[5,17],[13,13],[18,21],[9,25]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r={4.3 + i % 2} fill={`url(#${id}-berry)`} />
        ))}
      </g>
    </svg>
  );
}

export function ChristmasSideDecor() {
  const forceMotion = typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("christmasMotion") === "on";
  return (
    <div className="hope-christmas-sides" data-force-motion={forceMotion ? "true" : "false"} aria-hidden="true">
      <SideSprig side="left" />
      <SideSprig side="right" />
    </div>
  );
}
