/**
 * Original cartoon SVG art, inspired by (but not copied from) the InvestiGators
 * style: flat colours, thick outlines, big eyes, very serious vests.
 */

const INK = '#1d2733';

interface GatorProps {
  skin: string;
  skinLight: string;
  vest: string;
  mood: 'goofy' | 'serious';
  size?: number;
}

export function GatorAgent({ skin, skinLight, vest, mood, size = 96 }: GatorProps) {
  return (
    <svg
      width={size}
      height={size * (160 / 120)}
      viewBox="0 0 120 160"
      role="img"
      aria-hidden="true"
    >
      {/* tail peeking out */}
      <path
        d="M88 138 q 26 4 24 -16 q -2 -14 -18 -8 z"
        fill={skin}
        stroke={INK}
        strokeWidth="3"
      />
      {/* body / vest */}
      <ellipse cx="60" cy="122" rx="33" ry="32" fill={vest} stroke={INK} strokeWidth="3" />
      {/* belly patch */}
      <ellipse cx="60" cy="130" rx="16" ry="18" fill={skinLight} stroke={INK} strokeWidth="3" />
      {/* arms */}
      <ellipse cx="24" cy="118" rx="9" ry="16" fill={skin} stroke={INK} strokeWidth="3" />
      <ellipse cx="96" cy="118" rx="9" ry="16" fill={skin} stroke={INK} strokeWidth="3" />
      {/* vest pocket + badge */}
      <rect x="38" y="112" width="13" height="11" rx="2" fill="none" stroke={INK} strokeWidth="2.5" />
      <circle cx="76" cy="116" r="5" fill="#fbbf24" stroke={INK} strokeWidth="2.5" />

      {/* eye bumps */}
      <circle cx="44" cy="28" r="12" fill={skin} stroke={INK} strokeWidth="3" />
      <circle cx="76" cy="28" r="12" fill={skin} stroke={INK} strokeWidth="3" />
      {/* head + snout */}
      <ellipse cx="60" cy="52" rx="31" ry="22" fill={skin} stroke={INK} strokeWidth="3" />
      <ellipse cx="60" cy="68" rx="25" ry="15" fill={skinLight} stroke={INK} strokeWidth="3" />
      {/* nostrils */}
      <circle cx="52" cy="64" r="2" fill={INK} />
      <circle cx="68" cy="64" r="2" fill={INK} />
      {/* mouth */}
      {mood === 'goofy' ? (
        <path d="M42 74 q 18 14 36 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M46 77 h 28" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      )}
      {/* teeth */}
      <path d="M46 75 l 4 5 l 4 -4" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d="M66 76 l 4 4 l 4 -5" fill="#fff" stroke={INK} strokeWidth="2" />

      {/* eyes */}
      {mood === 'serious' ? (
        <g>
          {/* sunglasses */}
          <rect x="34" y="22" width="21" height="13" rx="4" fill={INK} />
          <rect x="66" y="22" width="21" height="13" rx="4" fill={INK} />
          <path d="M55 28 h 11" stroke={INK} strokeWidth="3" />
        </g>
      ) : (
        <g>
          <circle cx="44" cy="28" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="76" cy="28" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="46" cy="30" r="3.2" fill={INK} />
          <circle cx="74" cy="30" r="3.2" fill={INK} />
        </g>
      )}
    </svg>
  );
}

export function MangoArt({ size }: { size?: number }) {
  return (
    <GatorAgent skin="#3fa34d" skinLight="#a8d5ae" vest="#2563eb" mood="goofy" size={size} />
  );
}

export function BrashArt({ size }: { size?: number }) {
  return (
    <GatorAgent skin="#2c7a38" skinLight="#9cc6a0" vest="#e11d48" mood="serious" size={size} />
  );
}

export function CilantroArt({ size = 96 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * (160 / 120)}
      viewBox="0 0 120 160"
      role="img"
      aria-hidden="true"
    >
      {/* curled tail */}
      <path
        d="M90 132 q 24 6 22 -14 q -2 -14 -16 -10 q -10 3 -4 10 q 4 5 8 1"
        fill="none"
        stroke="#178a6b"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* body / vest */}
      <ellipse cx="58" cy="122" rx="30" ry="30" fill="#7c3aed" stroke={INK} strokeWidth="3" />
      <ellipse cx="58" cy="130" rx="14" ry="16" fill="#b9f3e4" stroke={INK} strokeWidth="3" />
      <ellipse cx="26" cy="118" rx="8" ry="15" fill="#20b894" stroke={INK} strokeWidth="3" />
      <ellipse cx="90" cy="118" rx="8" ry="15" fill="#20b894" stroke={INK} strokeWidth="3" />
      <circle cx="74" cy="114" r="5" fill="#fbbf24" stroke={INK} strokeWidth="2.5" />

      {/* head crest */}
      <path d="M58 18 q 24 2 26 24 l -26 -6 z" fill="#178a6b" stroke={INK} strokeWidth="3" />
      {/* head */}
      <ellipse cx="56" cy="48" rx="30" ry="24" fill="#20b894" stroke={INK} strokeWidth="3" />
      {/* snout */}
      <ellipse cx="52" cy="62" rx="22" ry="13" fill="#b9f3e4" stroke={INK} strokeWidth="3" />
      {/* big chameleon eye turret */}
      <circle cx="66" cy="38" r="13" fill="#20b894" stroke={INK} strokeWidth="3" />
      <circle cx="66" cy="38" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="68" cy="38" r="3.4" fill={INK} />
      {/* second smaller eye */}
      <circle cx="38" cy="42" r="9" fill="#20b894" stroke={INK} strokeWidth="3" />
      <circle cx="38" cy="42" r="5.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="37" cy="43" r="2.6" fill={INK} />
      {/* smile */}
      <path d="M36 68 q 16 10 32 -2" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export const AGENT_ART: Record<string, (props: { size?: number }) => React.JSX.Element> = {
  mango: MangoArt,
  brash: BrashArt,
  cilantro: CilantroArt,
};
