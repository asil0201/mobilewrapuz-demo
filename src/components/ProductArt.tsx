import type { Picture } from "../types";

// Har bir mahsulot rasmi oddiy SVG shakllardan chizilgan.
export default function ProductArt({ picture }: { picture: Picture }) {
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true">
      <ellipse cx="104" cy="136" rx="62" ry="7" fill="#17130f" opacity=".14" />
      {picture === "case" && (
        <>
          <rect x="66" y="12" width="68" height="122" rx="14" fill="#cfe0ff" stroke="#17130f" strokeWidth="4" />
          <rect x="73" y="19" width="54" height="108" rx="9" fill="#eef4ff" />
          <rect x="78" y="24" width="20" height="38" rx="10" fill="#17130f" />
          <circle cx="88" cy="34" r="5" fill="#7d8cb8" />
          <circle cx="88" cy="51" r="5" fill="#7d8cb8" />
          <path d="M108 122 127 82V60L92 127H104Z" fill="#fff" />
        </>
      )}
      {picture === "glass" && (
        <>
          <rect x="58" y="22" width="62" height="112" rx="10" fill="#26262b" />
          <rect x="82" y="14" width="62" height="112" rx="10" fill="#bcd3ff" fillOpacity=".8" stroke="#1f3fe0" strokeWidth="3" />
          <path d="M92 104 134 38V62L100 116H92Z" fill="#fff" fillOpacity=".85" />
        </>
      )}
      {picture === "charger" && (
        <>
          <path d="M84 14V40M116 14V40" stroke="#8d8f99" strokeWidth="8" strokeLinecap="round" />
          <rect x="60" y="36" width="80" height="98" rx="16" fill="#fff" stroke="#17130f" strokeWidth="4" />
          <path d="M120 38H124Q138 38 138 52V118Q138 132 124 132H120Z" fill="#dcdce2" />
          <rect x="82" y="106" width="30" height="11" rx="5.5" fill="#17130f" />
          <path d="M100 54 84 80H96L92 98 110 72H98Z" fill="#1f3fe0" />
        </>
      )}
      {picture === "cable" && (
        <>
          <path d="M48 118C30 60 76 22 108 48S146 122 104 116 78 66 122 62 160 82 154 112" fill="none" stroke="#17130f" strokeWidth="13" />
          <path d="M48 118C30 60 76 22 108 48S146 122 104 116 78 66 122 62 160 82 154 112" fill="none" stroke="#ff6a4d" strokeWidth="7" strokeDasharray="6 3" />
          <rect x="38" y="106" width="22" height="28" rx="5" fill="#17130f" />
          <rect x="143" y="104" width="22" height="30" rx="5" fill="#17130f" />
        </>
      )}
      {picture === "powerbank" && (
        <>
          <rect x="52" y="22" width="96" height="112" rx="16" fill="#1f3fe0" stroke="#17130f" strokeWidth="4" />
          <path d="M126 24H132Q146 24 146 38V118Q146 132 132 132H126Z" fill="#1730ac" />
          <g fill="#fff">
            <circle cx="72" cy="114" r="4" /><circle cx="86" cy="114" r="4" /><circle cx="100" cy="114" r="4" />
          </g>
          <circle cx="114" cy="114" r="4" fill="#7e92f5" />
          <rect x="70" y="36" width="24" height="9" rx="4.5" fill="#17130f" />
        </>
      )}
      {picture === "earbuds" && (
        <>
          <path d="M52 78Q52 34 100 34T148 78Z" fill="#fff" stroke="#17130f" strokeWidth="4" />
          <rect x="50" y="78" width="100" height="56" rx="24" fill="#fff" stroke="#17130f" strokeWidth="4" />
          <path d="M126 80Q148 80 148 106T126 132H116Q136 120 134 80Z" fill="#dcdce2" />
          <path d="M70 80V62Q70 50 82 50T94 62V80ZM106 80V62Q106 50 118 50T130 62V80Z" fill="#26262b" />
          <circle cx="100" cy="108" r="4" fill="#ff6a4d" />
        </>
      )}
    </svg>
  );
}
