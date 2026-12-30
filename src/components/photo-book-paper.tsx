import shapes from "./photo-book-shapes.json";

/**
 * The empty book, drawn in the browser: cover, stacked page edges and curved ivory pages.
 * Outlines come from scripts/compose-photo-book.py; colours are the .paper-* rules in styles.css.
 */

function Grain({ id }: { id: string }) {
  return (
    <>
      <filter id={`${id}-cloth`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.55 0.9" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.05" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <filter id={`${id}-fibre`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.4 0.5" numOctaves="3" seed="9" />
        <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.14  0 0 0 0.5 -0.19" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="16" />
      </filter>
      <filter id={`${id}-contact`} x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </>
  );
}

function Stops({ stops }: { stops: [number, string, number][] }) {
  return stops.map(([offset, className, opacity]) => (
    <stop key={offset} offset={offset} className={className} stopOpacity={opacity} />
  ));
}

const COVER =
  "M66 68Q50 68 48 84L18 884Q17 902 34 902L682 902Q700 908 718 902L1366 902Q1383 902 1382 884L1352 84Q1350 68 1334 68L716 68Q700 74 684 68Z";

export function OpenSpread() {
  const tops = [shapes.left.at(-1), shapes.right.at(-1)];
  return (
    <svg className="book-paper book-paper-wide" viewBox="0 0 1400 940" aria-hidden="true">
      <defs>
        <Grain id="wide" />
        <linearGradient id="wide-cover" x1="0" y1="0" x2="1" y2="1">
          <Stops
            stops={[
              [0, "paper-cover-light", 1],
              [0.45, "paper-cover", 1],
              [1, "paper-cover-dark", 1],
            ]}
          />
        </linearGradient>
        <linearGradient
          id="wide-left"
          gradientUnits="userSpaceOnUse"
          x1="68"
          y1="0"
          x2="700"
          y2="0"
        >
          <Stops
            stops={[
              [0, "paper-shade", 0.2],
              [0.05, "paper-shade", 0.05],
              [0.3, "paper-shade", 0],
              [0.62, "paper-shade", 0.05],
              [0.8, "paper-shade", 0.02],
              [0.91, "paper-shade", 0.12],
              [0.97, "paper-shade", 0.36],
              [1, "paper-shade", 0.72],
            ]}
          />
        </linearGradient>
        <linearGradient
          id="wide-right"
          gradientUnits="userSpaceOnUse"
          x1="700"
          y1="0"
          x2="1332"
          y2="0"
        >
          <Stops
            stops={[
              [0, "paper-shade", 0.62],
              [0.025, "paper-shade", 0.26],
              [0.08, "paper-shade", 0.05],
              [0.18, "paper-shade", 0],
              [0.5, "paper-shade", 0.06],
              [0.85, "paper-shade", 0.1],
              [1, "paper-shade", 0.26],
            ]}
          />
        </linearGradient>
        <linearGradient id="wide-light" x1="0" y1="0" x2="0.8" y2="1">
          <Stops
            stops={[
              [0, "paper-glow", 0.55],
              [0.4, "paper-glow", 0.12],
              [1, "paper-shade", 0.12],
            ]}
          />
        </linearGradient>
      </defs>
      <path
        d={COVER}
        className="paper-shadow"
        transform="translate(12 22)"
        filter="url(#wide-blur)"
        opacity="0.7"
      />
      <path
        d={COVER}
        className="paper-shadow"
        transform="translate(2 7)"
        filter="url(#wide-contact)"
        opacity="0.75"
      />
      <path d={COVER} className="paper-cover-dark" transform="translate(0 6)" />
      <path d={COVER} fill="url(#wide-cover)" />
      <path d={COVER} className="paper-shadow" filter="url(#wide-cloth)" opacity="0.3" />
      <path d="M50 84L20 886M66 69.5L684 69.5M716 69.5L1334 69.5" className="paper-cover-edge" />
      <g filter="url(#wide-contact)" opacity="0.6" transform="translate(0 5)">
        <path d={shapes.left[0]} className="paper-shadow" />
        <path d={shapes.right[0]} className="paper-shadow" />
      </g>
      {[shapes.left, shapes.right].map((stack, side) =>
        stack.map((d, sheet) => (
          <path
            key={`${side}-${sheet}`}
            d={d}
            className={sheet % 3 === 1 ? "paper-sheet paper-sheet-deep" : "paper-sheet"}
          />
        )),
      )}
      {tops.map((d, side) => (
        <g key={side}>
          <path d={d} className="paper-page" />
          <path d={d} filter="url(#wide-fibre)" opacity="0.55" />
          <path d={d} fill="url(#wide-light)" />
          <path d={d} fill={side === 0 ? "url(#wide-left)" : "url(#wide-right)"} />
        </g>
      ))}
      <path d="M700 82L700 874" className="paper-fold" />
    </svg>
  );
}

const TALL_COVER =
  "M34 10Q20 10 19 24L13 780Q18 787 13 794L6 1656Q6 1674 22 1674L758 1674Q774 1674 774 1656L767 794Q762 787 767 780L761 24Q760 10 746 10Z";
const tallTop = (n: number) =>
  `M${46 - n * 2} ${26 - n * 0.3}L${734 + n * 2} ${26 - n * 0.3}L${742 + n * 2} 778Q742 787 734 787L46 787Q38 787 ${38 - n * 2} 778Z`;
const tallBottom = (n: number) =>
  `M46 787L734 787Q742 787 ${742 + n * 2} 796L${750 + n * 2} ${1650 + n * 1.5}L${30 - n * 2} ${1650 + n * 1.5}L${38 - n * 2} 796Q38 787 46 787Z`;
const SHEETS = [8, 7, 6, 5, 4, 3, 2, 1];

/** The same book turned for upright phones, with its spine running across the middle. */
export function TurnedSpread() {
  return (
    <svg className="book-paper book-paper-tall" viewBox="0 0 780 1684" aria-hidden="true">
      <defs>
        <Grain id="tall" />
        <linearGradient id="tall-cover" x1="0" y1="0" x2="1" y2="1">
          <Stops
            stops={[
              [0, "paper-cover-light", 1],
              [0.45, "paper-cover", 1],
              [1, "paper-cover-dark", 1],
            ]}
          />
        </linearGradient>
        <linearGradient id="tall-upper" x1="0" y1="0" x2="0" y2="1">
          <Stops
            stops={[
              [0, "paper-shade", 0.06],
              [0.3, "paper-shade", 0],
              [0.93, "paper-shade", 0.05],
              [0.98, "paper-shade", 0.24],
              [1, "paper-shade", 0.62],
            ]}
          />
        </linearGradient>
        <linearGradient id="tall-lower" x1="0" y1="0" x2="0" y2="1">
          <Stops
            stops={[
              [0, "paper-shade", 0.5],
              [0.015, "paper-shade", 0.18],
              [0.06, "paper-shade", 0.04],
              [0.16, "paper-shade", 0],
              [0.5, "paper-shade", 0.03],
              [1, "paper-shade", 0.14],
            ]}
          />
        </linearGradient>
      </defs>
      <path
        d={TALL_COVER}
        className="paper-shadow"
        transform="translate(4 12)"
        filter="url(#tall-blur)"
        opacity="0.7"
      />
      <path d={TALL_COVER} fill="url(#tall-cover)" />
      <path d={TALL_COVER} className="paper-shadow" filter="url(#tall-cloth)" opacity="0.3" />
      {[tallTop, tallBottom].map((shape, half) => (
        <g key={half}>
          <path d={shape(8)} className="paper-shadow" filter="url(#tall-contact)" opacity="0.6" />
          {SHEETS.map((n) => (
            <path
              key={n}
              d={shape(n)}
              className={n % 3 === 1 ? "paper-sheet paper-sheet-deep" : "paper-sheet"}
            />
          ))}
          <path d={shape(0)} className="paper-page" />
          <path d={shape(0)} filter="url(#tall-fibre)" opacity="0.55" />
          <path d={shape(0)} fill={half === 0 ? "url(#tall-upper)" : "url(#tall-lower)"} />
        </g>
      ))}
      <path d="M42 787L738 787" className="paper-fold" />
    </svg>
  );
}
