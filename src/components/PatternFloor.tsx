// The Pattern Floor — Strake's signature: one drawn room (a plan, seen from
// above, with its chimney breast, door and window) laid six ways. Choosing a
// pattern re-lays the floor from the door wall, names what the pattern suits
// and what it asks of the fitter (the owner's words, content.ts → patterns.*),
// and links to a quotation request with that service and pattern chosen.
// The geometry is computed, not drawn by hand: every block is a polygon, so
// the drawing is crisp at any size and the same at build time and in the
// browser (deterministic — no randomness).
import { useState, type CSSProperties } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { text } from '../site/model';

export const PATTERNS = [
  { id: 'straight', name: 'Straight rows', services: ['wood-flooring', 'laminate-and-vinyl'] },
  { id: 'herringbone', name: 'Herringbone', services: ['wood-flooring', 'laminate-and-vinyl', 'tile-and-stone'] },
  { id: 'chevron', name: 'Chevron', services: ['wood-flooring', 'laminate-and-vinyl'] },
  { id: 'brick', name: 'Brick bond', services: ['tile-and-stone', 'laminate-and-vinyl'] },
  { id: 'grid', name: 'Grid', services: ['tile-and-stone'] },
  { id: 'carpet', name: 'Fitted carpet', services: ['carpet-fitting'] },
] as const;
export type PatternId = (typeof PATTERNS)[number]['id'];
const DEFAULT: PatternId = 'herringbone';

// ---- Geometry ---------------------------------------------------------------

const VIEW = { w: 640, h: 440 };
const ROOM = { x: 40, y: 40, w: 560, h: 360 };
/** The room's floor: a rectangle with a chimney breast in the top wall. */
const FLOOR = 'M40 40 H262 V84 H378 V40 H600 V400 H40 Z';
type Pt = [number, number];
interface Piece {
  points: string;
  tone: number;
  delay: number;
}

const hash = (a: number, b: number) => (((a * 73856093) ^ (b * 19349663)) >>> 0) % 997;
const rect = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];
function rotate(points: Pt[], deg: number): Pt[] {
  const r = (deg * Math.PI) / 180;
  const cx = VIEW.w / 2;
  const cy = VIEW.h / 2;
  return points.map(([x, y]) => [cx + (x - cx) * Math.cos(r) - (y - cy) * Math.sin(r), cy + (x - cx) * Math.sin(r) + (y - cy) * Math.cos(r)]);
}
/** Keep pieces that touch the room; delay by distance from the door wall (bottom left), where laying starts. */
function finish(raw: Array<{ pts: Pt[]; tone: number }>): Piece[] {
  const out: Piece[] = [];
  for (const { pts, tone } of raw) {
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    if (Math.max(...xs) < ROOM.x || Math.min(...xs) > ROOM.x + ROOM.w || Math.max(...ys) < ROOM.y || Math.min(...ys) > ROOM.y + ROOM.h) continue;
    const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const cy = ys.reduce((a, b) => a + b, 0) / ys.length;
    const distance = Math.hypot(cx - ROOM.x, ROOM.y + ROOM.h - cy) / Math.hypot(ROOM.w, ROOM.h);
    out.push({ points: pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '), tone, delay: Math.round(distance * 900) });
  }
  return out;
}

function straight(): Piece[] {
  const raw: Array<{ pts: Pt[]; tone: number }> = [];
  const lengths = [150, 196, 124, 172, 214, 138];
  const W = 26;
  for (let row = 0; row * W < ROOM.h + W; row++) {
    let x = ROOM.x - ((row * 61) % 140);
    let i = 0;
    while (x < ROOM.x + ROOM.w) {
      const len = lengths[(row + i * 5) % lengths.length]!;
      raw.push({ pts: rect(x, ROOM.y + row * W, len, W), tone: hash(row, i) % 6 });
      x += len;
      i++;
    }
  }
  return finish(raw);
}

function herringbone(): Piece[] {
  const raw: Array<{ pts: Pt[]; tone: number }> = [];
  const W = 22;
  for (let n = -14; n <= 14; n++)
    for (let k = -22; k <= 22; k++) {
      const ox = VIEW.w / 2 + k * W + n * 2 * W;
      const oy = VIEW.h / 2 + k * W - n * 2 * W;
      raw.push({ pts: rotate(rect(ox, oy, 2 * W, W), 45), tone: hash(n, 2 * k) % 6 });
      raw.push({ pts: rotate(rect(ox, oy + W, W, 2 * W), 45), tone: hash(n, 2 * k + 1) % 6 });
    }
  return finish(raw);
}

function chevron(): Piece[] {
  const raw: Array<{ pts: Pt[]; tone: number }> = [];
  const C = 56;
  const h = 34;
  const P = 26;
  for (let i = 0; ROOM.x - C + i * C < ROOM.x + ROOM.w; i++) {
    const x0 = ROOM.x - C + i * C;
    for (let j = -3; j * P < ROOM.h + P; j++) {
      const y = ROOM.y + j * P;
      const pts: Pt[] =
        i % 2 === 0
          ? [[x0, y], [x0 + C, y + h], [x0 + C, y + h + P], [x0, y + P]]
          : [[x0, y + h], [x0 + C, y], [x0 + C, y + P], [x0, y + h + P]];
      raw.push({ pts, tone: hash(i, j) % 6 });
    }
  }
  return finish(raw);
}

function brick(): Piece[] {
  const raw: Array<{ pts: Pt[]; tone: number }> = [];
  const L = 76;
  const W = 38;
  for (let row = 0; row * W < ROOM.h; row++)
    for (let i = -1; i * L < ROOM.w + L; i++) raw.push({ pts: rect(ROOM.x + i * L + (row % 2 ? L / 2 : 0), ROOM.y + row * W, L, W), tone: hash(row, i) % 3 });
  return finish(raw);
}

function grid(): Piece[] {
  const raw: Array<{ pts: Pt[]; tone: number }> = [];
  const S = 60;
  // Set out from the middle, so the cut tiles at opposite walls match.
  const x0 = VIEW.w / 2 - S * 5;
  const y0 = ROOM.y + ROOM.h / 2 - S * 3.5;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) raw.push({ pts: rect(x0 + c * S, y0 + r * S, S, S), tone: hash(r, c) % 3 });
  return finish(raw);
}

const LAYOUTS: Record<PatternId, () => Piece[]> = { straight, herringbone, chevron, brick, grid, carpet: () => [] };
const cache = new Map<PatternId, Piece[]>();
const piecesOf = (id: PatternId) => {
  if (!cache.has(id)) cache.set(id, LAYOUTS[id]());
  return cache.get(id)!;
};

/** The drawn room, laid in one pattern. */
export function FloorPlan({ pattern, animate }: { pattern: PatternId; animate: boolean }) {
  const pieces = piecesOf(pattern);
  const family = pattern === 'brick' ? 'tile' : pattern === 'grid' ? 'stone' : pattern === 'carpet' ? 'carpet' : 'wood';
  return (
    <svg className={`plan plan--${family}${animate ? ' plan--laying' : ''}`} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="plan-floor">
          <path d={FLOOR} />
        </clipPath>
        <pattern id="plan-pile" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" className="pile-ground" />
          <circle cx="1.5" cy="1.5" r="0.9" className="pile-tuft" />
          <circle cx="4.5" cy="4.5" r="0.9" className="pile-tuft" />
        </pattern>
      </defs>
      <g clipPath="url(#plan-floor)" key={pattern}>
        {pattern === 'carpet' ? (
          <>
            <rect x={ROOM.x} y={ROOM.y} width={ROOM.w} height={ROOM.h} fill="url(#plan-pile)" className="piece" style={{ '--d': '0ms' } as CSSProperties} />
            <line x1={ROOM.x} y1={ROOM.y + 250} x2={ROOM.x + ROOM.w} y2={ROOM.y + 250} className="plan-seam" />
          </>
        ) : (
          pieces.map((p, i) => <polygon key={i} points={p.points} className={`piece tone-${p.tone}`} style={{ '--d': `${p.delay}ms` } as CSSProperties} />)
        )}
      </g>
      {/* Walls, door and window, drawn over the floor. */}
      <path d={FLOOR} className="plan-wall" />
      <rect x="92" y="394" width="78" height="12" className="plan-gap" />
      <path d="M92 400 A78 78 0 0 1 170 322" className="plan-swing" />
      <line x1="92" y1="400" x2="92" y2="322" className="plan-door" />
      <rect x="594" y="150" width="12" height="140" className="plan-gap" />
      <line x1="597" y1="150" x2="597" y2="290" className="plan-window" />
      <line x1="603" y1="150" x2="603" y2="290" className="plan-window" />
      <text x="131" y="428" className="plan-label" textAnchor="middle">
        DOOR
      </text>
      <text x="624" y="220" className="plan-label" textAnchor="middle" transform="rotate(90 624 220)">
        WINDOW
      </text>
      <text x="320" y="24" className="plan-label" textAnchor="middle">
        CHIMNEY BREAST
      </text>
    </svg>
  );
}

/** A tiny drawing of a pattern for its button. */
function Glyph({ id }: { id: PatternId }) {
  const paths: Record<PatternId, string> = {
    straight: 'M2 6h20M2 12h20M2 18h20M9 2v4M16 6v6M6 12v6M14 18v4',
    herringbone: 'M2 14l6-6 6 6 6-6M2 20l6-6 6 6 6-6M8 8v6M14 14v6M20 8v6',
    chevron: 'M2 10l5-5 5 5 5-5 5 5M2 16l5-5 5 5 5-5 5 5M2 22l5-5 5 5 5-5 5 5',
    brick: 'M2 8h20M2 14h20M2 20h20M8 2v6M16 2v6M4 8v6M12 8v6M20 8v6M8 14v6M16 14v6',
    grid: 'M2 8h20M2 14h20M2 20h20M8 2v20M14 2v20M20 2v20',
    carpet: 'M3 5h.01M8 5h.01M13 5h.01M18 5h.01M5 10h.01M10 10h.01M15 10h.01M20 10h.01M3 15h.01M8 15h.01M13 15h.01M18 15h.01M5 20h.01M10 20h.01M15 20h.01M20 20h.01',
  };
  return (
    <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="22" height="22" rx="1" className="glyph-frame" />
      <path d={paths[id]} />
    </svg>
  );
}

export function PatternFloor() {
  const { data } = useSite();
  const href = useHref();
  const mounted = useMounted();
  const v = data.values;
  const offered = PATTERNS.filter((p) => text(v, `patterns.${p.id}`).trim());
  const [chosen, setChosen] = useState<PatternId>(offered.some((p) => p.id === DEFAULT) ? DEFAULT : (offered[0]?.id ?? DEFAULT));
  const [laid, setLaid] = useState(false);
  if (!offered.length) return null;
  const current = offered.find((p) => p.id === chosen) ?? offered[0]!;
  const services = current.services.map((slug) => data.services.find((s) => s.slug === slug)).filter((s) => !!s);
  const first = services[0];
  const quote = first ? `/quote/?service=${encodeURIComponent(first.slug)}${current.id !== 'carpet' ? `&pattern=${current.id}` : ''}` : '/quote/';
  return (
    <section className="pattern-floor" id="pattern-floor" aria-labelledby="pattern-floor-title">
      <div className="pattern-floor-inner">
        <header className="pattern-floor-head">
          <p className="eyebrow eyebrow--light">The Pattern Floor</p>
          <h2 id="pattern-floor-title" className="display pattern-floor-title">
            {text(v, 'patterns.title') || 'Try the floor in a pattern'}
          </h2>
          {text(v, 'patterns.intro') ? <p className="pattern-floor-intro">{text(v, 'patterns.intro')}</p> : null}
        </header>
        <div className="pattern-picker js-only" role="group" aria-label="Laying patterns">
          {offered.map((p) => (
            <button
              key={p.id}
              type="button"
              className="pattern-button"
              aria-pressed={p.id === current.id}
              aria-controls="pattern-card"
              onClick={() => {
                setChosen(p.id);
                setLaid(true);
              }}
            >
              <Glyph id={p.id} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
        <figure className="pattern-figure">
          <div className="pattern-plan">
            <FloorPlan pattern={current.id} animate={mounted && laid} />
          </div>
          <figcaption className="pattern-caption">
            Plan of an example room, laid in <span className="pattern-caption-name">{current.name.toLowerCase()}</span>.
          </figcaption>
        </figure>
        <div className="pattern-card js-only" id="pattern-card" aria-live="polite">
          <p className="pattern-card-kicker">Pattern</p>
          <h3 className="display pattern-card-title">{current.name}</h3>
          <p className="pattern-card-note">{text(v, `patterns.${current.id}`)}</p>
          {services.length ? (
            <>
              <p className="pattern-card-kicker">Laid by</p>
              <ul className="pattern-card-services">
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <a className="button button--cork" href={href(quote)}>
            Ask for a quote{current.id !== 'carpet' ? ` in ${current.name.toLowerCase()}` : ' for carpet'}
          </a>
        </div>
        <dl className="pattern-list nojs-only">
          {offered.map((p) => (
            <div key={p.id}>
              <dt>{p.name}</dt>
              <dd>{text(v, `patterns.${p.id}`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
