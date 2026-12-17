import styles from './SunMark.module.css';

// Il sole Pillaai ridisegnato: un anello tracciato a mano e una corona di puntini
// irregolari. Ogni puntino è un raggio, cioè una persona che porta il suo contributo.
// Geometria deterministica (seme fisso), così server e browser disegnano lo stesso sole.

function rng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const C = 100;

function buildRing() {
  const r = rng(7);
  const pts = [];
  const n = 48;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - 0.4;
    const rad = 36 + (r() - 0.5) * 1.6 + Math.sin(a * 3) * 0.9;
    pts.push([C + Math.cos(a) * rad, C + Math.sin(a) * rad]);
  }
  return 'M' + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L');
}

function buildDots() {
  const r = rng(23);
  const dots = [];
  const rings = [
    { count: 15, radius: 55, offset: 0 },
    { count: 13, radius: 72, offset: 0.24 },
  ];
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + ring.offset + (r() - 0.5) * 0.18;
      const rad = ring.radius + (r() - 0.5) * 6;
      dots.push({
        cx: C + Math.cos(a) * rad,
        cy: C + Math.sin(a) * rad,
        rx: 3.6 + r() * 1.8 - ri * 0.3,
        ry: 3.1 + r() * 1.6 - ri * 0.3,
        rot: r() * 180,
        angle: a,
      });
    }
  });
  // ordine di comparsa: in senso orario, partendo dall'alto
  return dots.sort(
    (d1, d2) =>
      ((d1.angle + Math.PI / 2 + Math.PI * 4) % (Math.PI * 2)) -
      ((d2.angle + Math.PI / 2 + Math.PI * 4) % (Math.PI * 2))
  );
}

const RING = buildRing();
const DOTS = buildDots();

export function SunMark({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`${styles.sun} ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path d={RING} className={styles.ring} pathLength="1" />
      {DOTS.map((d, i) => (
        // posizione e rotazione sul gruppo; l'ellisse resta a (0,0) così può scalare sul proprio centro
        <g key={i} transform={`translate(${d.cx.toFixed(2)} ${d.cy.toFixed(2)}) rotate(${d.rot.toFixed(1)})`}>
          <ellipse className={styles.dot} rx={d.rx.toFixed(2)} ry={d.ry.toFixed(2)} style={{ '--i': i }} />
        </g>
      ))}
    </svg>
  );
}

export const SUN_DOTS = DOTS.length;
