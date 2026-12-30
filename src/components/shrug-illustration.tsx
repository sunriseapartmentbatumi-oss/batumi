// Przyjazna ilustracja wektorowa: mężczyzna w berecie wzrusza ramionami; w dymku gruzińskie „არ ვიცი” („nie wiem”).
export function ShrugIllustration({ label }: { label: string }) {
  return (
    <svg className="shrug-art" style={{ direction: "ltr", unicodeBidi: "isolate" }} viewBox="0 0 320 260" role="img" aria-label={label}>
      <ellipse cx="160" cy="252" rx="110" ry="6" fill="#182b3a" opacity=".12" />
      <g stroke="#182b3a" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <polyline points="112,152 72,188 58,142" />
        <polyline points="208,152 248,188 262,142" />
      </g>
      <path d="M100 252 V166 Q100 136 132 130 H188 Q220 136 220 166 V252 Z" fill="#182b3a" />
      <path d="M142 130 L160 164 L178 130" fill="none" stroke="#c5a36a" strokeWidth="5" strokeLinejoin="round" />
      <path d="M100 232 H220" stroke="#c5a36a" strokeWidth="5" />
      <g fill="#e9bf9b">
        <circle cx="56" cy="124" r="14" />
        <circle cx="264" cy="124" r="14" />
        <circle cx="46" cy="108" r="5" /><circle cx="56" cy="104" r="5" /><circle cx="66" cy="108" r="5" />
        <circle cx="254" cy="108" r="5" /><circle cx="264" cy="104" r="5" /><circle cx="274" cy="108" r="5" />
        <rect x="148" y="118" width="24" height="18" />
        <circle cx="160" cy="92" r="38" />
        <circle cx="122" cy="94" r="7" /><circle cx="198" cy="94" r="7" />
      </g>
      <path d="M114 74 Q112 34 160 32 Q208 34 206 74 Q160 62 114 74 Z" fill="#182b3a" />
      <path d="M116 72 Q160 60 204 72" fill="none" stroke="#c5a36a" strokeWidth="4" />
      <path d="M158 32 Q160 24 164 26" fill="none" stroke="#182b3a" strokeWidth="4" strokeLinecap="round" />
      <g fill="none" stroke="#3b2a20" strokeWidth="3.5" strokeLinecap="round">
        <path d="M138 82 Q146 74 154 80" />
        <path d="M166 80 Q174 74 182 82" />
      </g>
      <circle cx="146" cy="92" r="3.6" fill="#28333d" />
      <circle cx="174" cy="92" r="3.6" fill="#28333d" />
      <circle cx="136" cy="104" r="6" fill="#e58f7a" opacity=".45" />
      <circle cx="184" cy="104" r="6" fill="#e58f7a" opacity=".45" />
      <path d="M138 110 Q150 100 160 107 Q170 100 182 110 Q171 120 160 113 Q149 120 138 110 Z" fill="#3b2a20" />
      <path d="M152 124 Q160 128 168 124" fill="none" stroke="#7a4a3a" strokeWidth="3" strokeLinecap="round" />
      <g>
        <path d="M212 24 H290 a16 16 0 0 1 16 16 v14 a16 16 0 0 1 -16 16 H246 l-18 14 l4 -14 h-20 a16 16 0 0 1 -16 -16 V40 a16 16 0 0 1 16 -16 Z" transform="translate(-6 -12)" fill="#faf7f1" stroke="#c5a36a" strokeWidth="3" />
        <text x="256" y="38" textAnchor="middle" fontSize="22" fontWeight="700" fill="#182b3a" lang="ka" style={{ direction: "ltr", unicodeBidi: "bidi-override" }}>არ ვიცი</text>
      </g>
    </svg>
  );
}
