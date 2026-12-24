/**
 * The picture at the top of an Eğitim package card: the package's own name drawn, from a seedling to a forest, on one
 * lilac hillside. Decorative, so it is hidden from screen readers.
 */
const TRUNK = "#8a5a3c";
const DARK = "#1f7a5c";
const MID = "#2f9a73";
const LIGHT = "#63bf95";

/** A leaf from the origin, pointing up-right; `flip` mirrors it. */
const Leaf = ({
  at,
  r,
  s = 1,
  flip,
  fill = MID,
}: {
  at: [number, number];
  r: number;
  s?: number;
  flip?: boolean;
  fill?: string;
}) => (
  <g
    transform={`translate(${at[0]} ${at[1]}) scale(${flip ? -s : s} ${s}) rotate(${r})`}
  >
    <path d="M0 0C4 -13 17 -20 32 -17C30 -3 16 6 0 0Z" fill={fill} />
    <path
      d="M0 0C9 -6 18 -11 27 -14"
      stroke="#ffffff"
      strokeOpacity=".45"
      strokeWidth="1.3"
      fill="none"
      strokeLinecap="round"
    />
  </g>
);

/** A grown tree standing on its foot at the origin: trunk with two boughs and a crown lit from the left. */
const Tree = ({
  x,
  y,
  s,
  far,
}: {
  x: number;
  y: number;
  s: number;
  far?: boolean;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={far ? 0.55 : 1}>
    <path d="M-7 0C-5 -16 -5 -30 -5 -46L5 -46C5 -30 5 -16 8 0Z" fill={TRUNK} />
    <path
      d="M-2 -34C-10 -42 -16 -48 -22 -52M2 -38C10 -46 15 -50 21 -54"
      stroke={TRUNK}
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
    <g fill={DARK}>
      <circle cx="-28" cy="-62" r="20" />
      <circle cx="28" cy="-62" r="21" />
      <circle cx="0" cy="-58" r="20" />
      <circle cx="2" cy="-92" r="24" />
    </g>
    <g fill={MID}>
      <circle cx="-26" cy="-69" r="18" />
      <circle cx="22" cy="-72" r="18" />
      <circle cx="-3" cy="-92" r="22" />
      <circle cx="0" cy="-70" r="18" />
    </g>
    <g fill={LIGHT}>
      <circle cx="-30" cy="-75" r="10" />
      <circle cx="-9" cy="-100" r="12" />
      <circle cx="17" cy="-80" r="8" />
    </g>
  </g>
);

const Pine = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-4" y="-14" width="8" height="14" fill={TRUNK} />
    <path
      d="M0 -100L20 -66H-20Z M0 -78L26 -40H-26Z M0 -54L32 -12H-32Z"
      fill={DARK}
    />
    <path
      d="M0 -100L-20 -66H0Z M0 -78L-26 -40H0Z M0 -54L-32 -12H0Z"
      fill={MID}
    />
  </g>
);

const scenes = {
  Fidan: (
    <>
      <ellipse cx="140" cy="128" rx="30" ry="8" fill="#7a5138" />
      <path
        d="M140 126C139 112 141 100 140 86"
        stroke={DARK}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <Leaf at={[140, 92]} r={-6} s={1.15} />
      <Leaf at={[140, 96]} r={-4} s={1.05} flip fill={LIGHT} />
    </>
  ),
  Filiz: (
    <>
      <ellipse cx="140" cy="128" rx="32" ry="8" fill="#7a5138" />
      <path
        d="M154 128V48"
        stroke="#b98a63"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M140 127C139 100 142 70 139 40"
        stroke={TRUNK}
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M139 78H155"
        stroke="#5b43c9"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Leaf at={[140, 98]} r={0} s={0.95} flip fill={LIGHT} />
      <Leaf at={[141, 86]} r={-4} s={1.05} />
      <Leaf at={[140, 72]} r={-8} s={1.1} flip />
      <Leaf at={[140, 58]} r={-12} s={1.05} fill={LIGHT} />
      <Leaf at={[139, 48]} r={-22} s={0.95} flip fill={LIGHT} />
      <Leaf at={[139, 42]} r={-44} s={0.95} />
    </>
  ),
  Çınar: <Tree x={140} y={131} s={1.02} />,
  Orman: (
    <>
      <Tree x={36} y={116} s={0.62} far />
      <Tree x={246} y={114} s={0.6} far />
      <Pine x={92} y={122} s={0.92} />
      <Pine x={206} y={124} s={0.98} />
      <Tree x={146} y={131} s={0.92} />
      <Pine x={42} y={134} s={0.78} />
      <Tree x={241} y={136} s={0.62} />
    </>
  ),
} as const;

export type PlanSceneName = keyof typeof scenes;

export function PlanScene({ name }: { name: PlanSceneName }) {
  const sky = `sky-${Object.keys(scenes).indexOf(name)}`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 280 156"
      preserveAspectRatio="xMidYMax slice"
      className="block h-40 w-full"
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d1fa" />
          <stop offset="1" stopColor="#f6f3ff" />
        </linearGradient>
      </defs>
      <rect width="280" height="156" fill={`url(#${sky})`} />
      <circle cx="228" cy="38" r="15" fill="#ffd98a" />
      <path
        d="M0 100C40 82 78 88 122 98C170 109 216 84 280 96V156H0Z"
        fill="#c3b8f1"
      />
      <path
        d="M0 122C52 106 98 112 140 118C190 125 232 112 280 120V156H0Z"
        fill="#a8d8bf"
      />
      {scenes[name]}
      <path
        d="M0 142C60 130 110 140 156 138C206 136 240 130 280 138V156H0Z"
        fill="#7fc3a1"
      />
    </svg>
  );
}
