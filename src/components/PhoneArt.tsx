import { useId } from "react";
import type { Palette, PatternId, PhoneModel } from "../types";

/** Naqshning bitta takrorlanadigan bo'lagi. SVG uni butun telefon bo'ylab yoyadi. */
function Tile({ pattern, first, second }: { pattern: PatternId; first: string; second: string }) {
  switch (pattern) {
    case "ikat":
      return (
        <>
          <path d="M40 0 50 14 58 18 64 34 76 40 64 46 58 62 50 66 40 80 30 66 22 62 16 46 4 40 16 34 22 18 30 14Z" fill={first} />
          <path d="M40 20 48 32 56 40 48 48 40 60 32 48 24 40 32 32Z" fill={second} />
          <path d="M0 0H9L0 13ZM80 0V13L71 0ZM0 80V67L9 80ZM80 80H71L80 67Z" fill={second} />
        </>
      );
    case "waves":
      return (
        <>
          <path d="M0 20Q20 0 40 20T80 20V38Q60 58 40 38T0 38Z" fill={first} />
          <path d="M0 60Q20 40 40 60T80 60V69Q60 89 40 69T0 69Z" fill={second} />
        </>
      );
    case "terrazzo":
      return (
        <>
          <path d="M8 10 26 6 30 20 16 28ZM52 44 70 40 74 56 58 60Z" fill={first} />
          <path d="M46 8 60 12 54 26 42 20ZM12 48 26 44 32 58 18 66Z" fill={second} />
          <path d="M66 18 74 22 70 32 62 28ZM36 66 46 64 48 74 38 76ZM34 34 42 34 40 42 33 41Z" fill={first} />
        </>
      );
    case "grid":
      return (
        <>
          <path d="M0 0H80M0 40H80M0 0V80M40 0V80" stroke={first} strokeWidth="3" />
          <path d="M14 14H26V26H14ZM54 54H66V66H54Z" fill={second} />
        </>
      );
    case "plain":
      return null;
  }
}

interface Props {
  model: PhoneModel;
  pattern: PatternId;
  palette: Palette;
}

export default function PhoneArt({ model, pattern, palette }: Props) {
  const id = useId().replace(/:/g, "");
  const { width: w, height: h } = model;
  const x = (260 - w) / 2;
  const y = (470 - h) / 2;
  const lenses = model.cameras === 3 ? [28, 64, 100] : [28, 64];

  return (
    <svg className="phone" viewBox="0 0 300 500" role="img" aria-label={`${model.name} phone with a ${palette.name} ${pattern} wrap`}>
      <defs>
        <pattern id={`p${id}`} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="translate(10 6)">
          <Tile pattern={pattern} first={palette.first} second={palette.second} />
        </pattern>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".42" />
          <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <rect x={x} y={y} width={w} height={h} rx="34" />
        </clipPath>
      </defs>

      <rect x={x + 26} y={y + 24} width={w} height={h} rx="36" fill="#17130f" opacity=".2" />
      <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="39" fill="#17130f" />
      <rect x={x + w + 4} y={y + 96} width="5" height="58" rx="2" fill="#17130f" />

      <g clipPath={`url(#c${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={palette.base} />
        <rect x={x} y={y} width={w} height={h} fill={`url(#p${id})`} />
        <rect x={x} y={y} width={w} height={h} fill={`url(#g${id})`} />
      </g>

      <rect x={x + 16} y={y + 16} width="56" height={model.cameras === 3 ? 128 : 92} rx="28" fill="#17130f" />
      {lenses.map((offset) => (
        <g key={offset}>
          <circle cx={x + 44} cy={y + 16 + offset} r="16" fill="#3a3a42" />
          <circle cx={x + 44} cy={y + 16 + offset} r="10" fill="#0c0d14" />
          <circle cx={x + 40} cy={y + 12 + offset} r="3.5" fill="#9fb4ff" />
        </g>
      ))}
      <circle cx={x + 88} cy={y + 34} r="7" fill="#fff3c4" stroke="#17130f" strokeWidth="3" />
    </svg>
  );
}
