/**
 * Thirty dots, one per engineer, rearranged to explain each part of the story.
 * Shapes are plain coordinates in a viewBox, so the same data draws the static
 * SVG (no JS, reduced motion) and the scroll-driven canvas.
 */
export const DOT_COUNT = 30;
export const BLUE = [108, 157, 245] as const;
export const ORANGE = [255, 98, 41] as const;

/** x, y, radius, and colour from 0 (blue) to 1 (orange). Radius 0 hides a dot. */
export type Dot = { x: number; y: number; r: number; hot: number };

export interface Shape {
  w: number;
  h: number;
  before: Dot[];
  after: Dot[];
  /** Outlines that stay put, so "after" can still be compared with "before". */
  rings: Dot[];
}

const indexes = Array.from({ length: DOT_COUNT }, (_, i) => i);
// Rounded so the server and the browser print identical attributes
const round = (n: number) => Math.round(n * 100) / 100;
const dot = (x: number, y: number, r: number, hot = 0): Dot => ({
  x: round(x),
  y: round(y),
  r: round(r),
  hot,
});

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Seed-head packing: dot 0 in the middle, the rest spiralling out around it. */
const cluster = (i: number, cx: number, cy: number, step: number) => {
  const d = i && step * Math.sqrt(i + 1.4);
  return {
    x: cx + d * Math.cos(i * GOLDEN),
    y: cy + d * Math.sin(i * GOLDEN),
  };
};

const still = (w: number, h: number, dots: Dot[]): Shape => ({
  w,
  h,
  before: dots,
  after: dots,
  rings: [],
});

const PITCH = 20;
const DOT_R = 8;

const grid = (cols: number, n: number) => ({
  x: (n % cols) * PITCH + PITCH / 2,
  y: Math.floor(n / cols) * PITCH + PITCH / 2,
});

/** A grid of `total` dots that closes up into its first `left` dots. */
function merge(cols: number, total: number, left: number): Shape {
  const make = (count: number, hot: number) =>
    indexes.map((i) => {
      const p = grid(cols, i % count);
      return dot(p.x, p.y, DOT_R, hot);
    });
  return {
    w: cols * PITCH,
    h: Math.ceil(total / cols) * PITCH,
    before: make(total, 0),
    after: make(left, 1),
    rings: make(total, 0).slice(0, total),
  };
}

/** Illustrate the pilot’s 80% decrease with 30 dots, six remaining. */
function tickets(): Shape {
  const make = (first: number, hot: number) =>
    indexes.map((i) => {
      const p = grid(6, i);
      return dot(p.x, p.y, i < first ? 0 : DOT_R, hot);
    });
  const all = make(0, 0);
  return { w: 120, h: 100, before: all, after: make(24, 1), rings: all };
}

/** One dot that splits into ten, in rows of 1, 2, 3 and 4. */
function traffic(): Shape {
  const spots: { x: number; y: number }[] = [];
  for (let row = 0; row < 4; row++)
    for (let n = 0; n <= row; n++)
      spots.push({ x: 50 + (n - row / 2) * 25, y: 12.5 + row * 21.65 });
  const make = (count: number, hot: number) =>
    indexes.map((i) => dot(spots[i % count].x, spots[i % count].y, 11, hot));
  return {
    w: 100,
    h: 90,
    before: make(1, 0),
    after: make(10, 1),
    rings: make(10, 0).slice(0, 10),
  };
}

function sameStart(): Shape {
  const messy = indexes.map((i) => {
    const a = i * 2.17 + Math.sin(i * 7.3);
    const d = 12 + 33 * Math.abs(Math.sin(i * 4.1 + 1));
    return dot(50 + d * Math.cos(a), 50 + d * Math.sin(a), 3.9, i ? 0 : 1);
  });
  const ring = indexes.map((i) => {
    const a = (i / DOT_COUNT) * Math.PI * 2 - Math.PI / 2;
    return dot(50 + 45 * Math.cos(a), 50 + 45 * Math.sin(a), 3.9, i ? 0 : 1);
  });
  return { w: 100, h: 100, before: messy, after: ring, rings: [] };
}

export const shapes = {
  /** One engineer. The others wait underneath. */
  one: still(
    100,
    100,
    indexes.map((i) => {
      const p = cluster(i, 50, 50, 5.5);
      return i ? dot(p.x, p.y, 7) : dot(50, 50, 50, 1);
    })
  ),
  /** The team, with the first engineer in the middle. */
  team: still(
    100,
    100,
    indexes.map((i) => {
      const p = cluster(i, 50, 50, 8);
      return dot(p.x, p.y, 6, i ? 0 : 1);
    })
  ),
  traffic: traffic(),
  /** Five minutes in ten-second dots: one row on wide screens, three on phones. */
  syncWide: merge(30, 30, 1),
  syncNarrow: merge(10, 30, 1),
  tickets: tickets(),
  sameStart: sameStart(),
  /** Four seconds in half-second dots. */
  load: merge(4, 8, 4),
  /** Twenty parts of the code: seventeen shared, three on their own. */
  shared: still(
    100,
    100,
    indexes.map((i) => {
      if (i < 17) {
        const p = cluster(i, 42, 56, 8.4);
        return dot(p.x, p.y, 6.6, 1);
      }
      const loose = [
        [84, 14],
        [90, 40],
        [62, 8],
      ][i - 17];
      return loose ? dot(loose[0], loose[1], 6.6) : dot(42, 56, 0);
    })
  ),
  /** Five schools whose records never mix. */
  schools: still(
    100,
    100,
    indexes.map((i) => {
      const a = (Math.floor(i / 6) / 5) * Math.PI * 2 - Math.PI / 2;
      const b = ((i % 6) / 5) * Math.PI * 2 - Math.PI / 2;
      const d = i % 6 ? 9.5 : 0;
      return dot(
        50 + 36 * Math.cos(a) + d * Math.cos(b),
        53 + 36 * Math.sin(a) + d * Math.sin(b),
        4,
        i < 6 ? 1 : 0
      );
    })
  ),
} satisfies Record<string, Shape>;

export type ShapeName = keyof typeof shapes;

interface ProjectDiagram {
  shape: ShapeName;
  /** Used instead of `shape` on narrow screens. */
  narrow?: ShapeName;
  /** What the switch says for each state. Left out when there is only one state. */
  labels?: [before: string, after: string];
  caption?: string;
  comparison?: string;
}

/** One diagram per glyph in the case studies. */
export const projectDiagrams: Record<string, ProjectDiagram> = {
  ledger: { shape: "traffic", labels: ["1,000 a minute", "10,000 a minute"] },
  terminal: {
    shape: "syncWide",
    narrow: "syncNarrow",
    labels: [">5 min", "<10 sec"],
    comparison: "Compare checkout sync times",
  },
  brain: {
    shape: "tickets",
    labels: ["Before", "After"],
    comparison: "Compare pilot support ticket volume",
    caption:
      "Support tickets fell by 80% for pilot customers. The filled dots illustrate the change from 30 to 6 on a relative scale. They don’t represent actual ticket counts.",
  },
  joystick: { shape: "load", labels: ["4 seconds", "Under 2"] },
  cube: { shape: "shared" },
  book: { shape: "schools" },
};

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const colour = (hot: number) =>
  `rgb(${BLUE.map((c, i) => Math.round(mix(c, ORANGE[i], hot))).join(" ")})`;
