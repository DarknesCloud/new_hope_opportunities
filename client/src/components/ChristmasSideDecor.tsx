import { useId } from "react";
import "./ChristmasSideDecor.css";

const PINE = "/christmas/rama.png";
const SNOWY_PINE = "/christmas/rama_nevada.png";
const HOLLY = "/christmas/acebo.png";

type Ornament = { x: number; y: number; radius: number; color: "gold" | "red" | "ivory"; length: number; delay: number };

const LEFT: Ornament[] = [
  { x: 34, y: 171, radius: 16, color: "gold", length: 68, delay: -1.1 },
  { x: 81, y: 139, radius: 12, color: "red", length: 38, delay: -2.8 },
  { x: 17, y: 226, radius: 10, color: "ivory", length: 92, delay: -4.2 },
];
const RIGHT: Ornament[] = [
  { x: 38, y: 158, radius: 17, color: "red", length: 100, delay: -2.3 },
  { x: 86, y: 126, radius: 11, color: "gold", length: 65, delay: -.6 },
  { x: 18, y: 213, radius: 10, color: "gold", length: 145, delay: -4.6 },
];

function SideSprig({ side }: { side: "left" | "right" }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ornaments = side === "left" ? LEFT : RIGHT;

  return (
    <svg className={`hope-side-sprig hope-side-sprig--${side}`}
      viewBox="0 0 148 260" focusable="false" aria-hidden="true">
      <defs>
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

      {/* The left branch enters from its original cut stem, mirrored so it
          appears anchored outside the viewport. The right is naturally horizontal.
          All three source photographs already have true alpha channels. */}
      {side === "left" ? (
        <>
          <g transform="translate(151 0) scale(-1 1)">
            <image href={PINE} x="-6" y="0" width="177" height="177" />
          </g>
          <g transform="translate(66 0) scale(-1 1)">
            <image href={HOLLY} x="0" y="91" width="74" height="70" />
          </g>
        </>
      ) : (
        <>
          <svg x="-6" y="20" width="155" height="111" viewBox="0 110 460 329" overflow="hidden">
            <image href={SNOWY_PINE} width="500" height="500" />
          </svg>
          <g transform="translate(71 0) scale(-1 1)">
            <image href={HOLLY} x="0" y="36" width="76" height="72" />
          </g>
        </>
      )}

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
