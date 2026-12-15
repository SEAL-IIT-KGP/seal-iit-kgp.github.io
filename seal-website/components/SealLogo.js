// SEAL mark: a true isometric IC package - flat-shaded, opaque cube pins on all
// four edges, a pin-1 index dot, and "SEAL" stamped on the die. A blurred duplicate
// sits behind the crisp icon for a neon halo without making the chip itself look
// translucent/glassy.

const cx = 50, cy = 50;

// The two horizontal isometric axes (classic 30-degree / 2:1 iso) plus the vertical
// (depth) axis. Every cube in the icon - the body and every pin - uses these same
// three directions; only its position changes, never its orientation.
const A = { x: 0.866, y: 0.5 };
const B = { x: -0.866, y: 0.5 };
const DOWN = { x: 0, y: 1 };

const add = (p, v, k = 1) => ({ x: p.x + v.x * k, y: p.y + v.y * k });

// A rhombus (top face of a block) starting at its top point, spanning L along A then B.
function rhombus(top, L) {
  const r = add(top, A, L);
  const b = add(add(top, A, L), B, L);
  const l = add(top, B, L);
  return { top, r, b, l };
}

function poly(...pts) {
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

// One flat-shaded iso block (top / right-wall / left-wall) - three opacity levels
// of the same solid color give the top/side shading, like the reference icon.
function Block({ top, edge, depth, color, stroke, strokeWidth, topOpacity, rightOpacity, leftOpacity }) {
  const face = rhombus(top, edge);
  const rDeep = add(face.r, DOWN, depth);
  const bDeep = add(face.b, DOWN, depth);
  const lDeep = add(face.l, DOWN, depth);
  return (
    <>
      <polygon points={poly(face.b, face.r, rDeep, bDeep)} fill={color} fillOpacity={rightOpacity}
        stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={poly(face.b, face.l, lDeep, bDeep)} fill={color} fillOpacity={leftOpacity}
        stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={poly(face.top, face.r, face.b, face.l)} fill={color} fillOpacity={topOpacity}
        stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </>
  );
}

const BODY_EDGE = 32;
const BODY_DEPTH = 9;
const BODY_TOP = { x: cx, y: cy - BODY_EDGE / 2 };
const BODY = rhombus(BODY_TOP, BODY_EDGE);

// Outward direction for each of the body's four edges (fixed per edge, never rotated).
// The top-left/top-right edges are the far side of the package in this view, so their
// pins render behind the body; the bottom-left/bottom-right edges are the near side.
const BACK_EDGES = [
  { from: BODY.top, to: BODY.r, normal: { x: 0.5, y: -0.866 } },  // top-right
  { from: BODY.l, to: BODY.top, normal: { x: -0.5, y: -0.866 } }, // top-left
];
const FRONT_EDGES = [
  { from: BODY.r, to: BODY.b, normal: { x: 0.5, y: 0.866 } },     // bottom-right
  { from: BODY.b, to: BODY.l, normal: { x: -0.5, y: 0.866 } },    // bottom-left
];

const PIN_EDGE = 4.2;
const PIN_DEPTH = 4;
const PIN_STICKOUT = 1.2;
const PINS_PER_EDGE = 4;
const PIN_MARGIN = 0.16;   // fraction of the edge kept clear at each end
const PIN_SPAN = 1 - PIN_MARGIN * 2;

function edgePins({ from, to, normal }) {
  const pins = [];
  for (let i = 0; i < PINS_PER_EDGE; i++) {
    const t = PIN_MARGIN + (PIN_SPAN * i) / (PINS_PER_EDGE - 1);
    const onEdge = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
    pins.push(add(onEdge, normal, PIN_STICKOUT));
  }
  return pins;
}

const BACK_PIN_TOPS = BACK_EDGES.flatMap(edgePins);
const FRONT_PIN_TOPS = FRONT_EDGES.flatMap(edgePins);
const DOT = add(add(BODY_TOP, A, 8), B, 4);

function Pins({ tops, stroke, strokeWidth }) {
  return tops.map((top, i) => (
    <Block
      key={i}
      top={top} edge={PIN_EDGE} depth={PIN_DEPTH}
      color="var(--amber)" stroke={stroke} strokeWidth={strokeWidth}
      topOpacity="1" rightOpacity="0.8" leftOpacity="0.6"
    />
  ));
}

// strokeWidth/opacity differ between the crisp foreground pass and the blurred halo pass.
// Draw order matters: back-edge pins first (so the body occludes them like true
// isometric perspective would), then the body, then the front-edge pins on top.
function ChipIcon({ stroke, strokeWidth, showText }) {
  return (
    <>
      <Pins tops={BACK_PIN_TOPS} stroke={stroke} strokeWidth={strokeWidth} />
      <Block
        top={BODY_TOP} edge={BODY_EDGE} depth={BODY_DEPTH}
        color="var(--electric)" stroke={stroke} strokeWidth={strokeWidth}
        topOpacity="0.95" rightOpacity="0.75" leftOpacity="0.55"
      />
      <Pins tops={FRONT_PIN_TOPS} stroke={stroke} strokeWidth={strokeWidth} />
      <ellipse cx={DOT.x} cy={DOT.y} rx="1.7" ry="1" fill="var(--bg)"
        stroke={stroke} strokeWidth={strokeWidth} />
      {showText && (
        <text
          transform={`translate(${cx - 9},${cy + 5}) matrix(0.866,0.5,-0.866,0.5,0,0)`}
          fontSize="5.4" fontWeight="800" fontFamily="'JetBrains Mono', 'Courier New', monospace"
          fill="var(--bg)"
        >
          SEAL
        </text>
      )}
    </>
  );
}

export default function SealLogo({ size = 40, animated = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <filter id={`seal-halo-${size}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Soft blurred halo behind - gives the neon glow without making the chip itself look glassy */}
      <g filter={`url(#seal-halo-${size})`} opacity="0.6" className={animated ? 'animate-pulse-glow' : undefined}>
        <ChipIcon stroke="none" strokeWidth="0" showText={false} />
      </g>

      {/* Crisp, fully opaque chip on top with a dark outline for definition */}
      <ChipIcon stroke="var(--bg)" strokeWidth="0.8" showText />
    </svg>
  );
}
