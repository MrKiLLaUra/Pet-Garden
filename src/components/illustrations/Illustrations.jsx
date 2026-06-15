// Hand-drawn flat illustrations for Pet Garden.
// All art is original inline SVG in the brand palette — no icon library,
// no stock images. Every scene is decorative (aria-hidden) unless labelled.

const C = {
  honey: '#D99A4E',
  honeyDeep: '#C07B3F',
  chestnut: '#9C5E2E',
  cream: '#F6EFDD',
  creamDeep: '#EDE0C4',
  pine: '#1E3B2C',
  pineSoft: '#2C5240',
  leaf: '#5B8A68',
  paleleaf: '#BFD3B6',
  marigold: '#E9A13B',
  marigoldPale: '#F4CD86',
  clay: '#C75B39',
  clayDark: '#A8492B',
  clayPale: '#E8B29B',
  ink: '#26261F',
}

function Svg({ viewBox, className, label, children }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {children}
    </svg>
  )
}

/* ── Sitting dog, front view, marigold collar ── */
export function Dog({ className, label }) {
  return (
    <Svg viewBox="0 0 200 200" className={className} label={label}>
      <ellipse cx="100" cy="189" rx="56" ry="7" fill={C.ink} opacity="0.08" />
      {/* tail */}
      <path d="M148 152 Q176 144 172 114" fill="none" stroke={C.honeyDeep} strokeWidth="13" strokeLinecap="round" />
      {/* body */}
      <path d="M100 90 C62 90 50 130 50 158 Q50 182 74 186 L126 186 Q150 182 150 158 C150 130 138 90 100 90 Z" fill={C.honey} />
      {/* chest */}
      <ellipse cx="100" cy="152" rx="25" ry="33" fill={C.cream} />
      {/* legs */}
      <rect x="76" y="140" width="15" height="46" rx="7.5" fill={C.honeyDeep} />
      <rect x="109" y="140" width="15" height="46" rx="7.5" fill={C.honeyDeep} />
      {/* head */}
      <circle cx="100" cy="62" r="44" fill={C.honey} />
      {/* ears */}
      <path d="M64 34 Q44 48 49 82 Q52 98 66 91 Q74 66 80 44 Z" fill={C.chestnut} />
      <path d="M136 34 Q156 48 151 82 Q148 98 134 91 Q126 66 120 44 Z" fill={C.chestnut} />
      {/* cheeks */}
      <ellipse cx="69" cy="70" rx="7" ry="4.5" fill={C.clayPale} opacity="0.7" />
      <ellipse cx="131" cy="70" rx="7" ry="4.5" fill={C.clayPale} opacity="0.7" />
      {/* muzzle */}
      <ellipse cx="100" cy="77" rx="21" ry="15" fill={C.cream} />
      <ellipse cx="100" cy="70" rx="8.5" ry="6.5" fill={C.ink} />
      <path d="M100 78 Q100 85 92 86 M100 78 Q100 85 108 86" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
      {/* eyes */}
      <circle cx="82" cy="54" r="4.6" fill={C.ink} />
      <circle cx="118" cy="54" r="4.6" fill={C.ink} />
      <circle cx="83.6" cy="52.4" r="1.4" fill={C.cream} />
      <circle cx="119.6" cy="52.4" r="1.4" fill={C.cream} />
      {/* collar + tag */}
      <path d="M64 95 Q100 110 136 95 L136 106 Q100 121 64 106 Z" fill={C.clay} />
      <circle cx="100" cy="117" r="7" fill={C.marigold} />
      <circle cx="100" cy="117" r="2.4" fill={C.clayDark} />
    </Svg>
  )
}

/* ── Sitting pine-green cat, marigold collar ── */
export function Cat({ className, label }) {
  return (
    <Svg viewBox="0 0 200 200" className={className} label={label}>
      <ellipse cx="100" cy="189" rx="52" ry="6.5" fill={C.ink} opacity="0.08" />
      {/* body */}
      <path d="M100 72 C62 80 52 130 56 160 Q59 186 100 186 Q141 186 144 160 C148 130 138 80 100 72 Z" fill={C.pine} />
      {/* tail wrapped round the front */}
      <path d="M146 146 Q158 186 116 188 Q88 189 62 184" fill="none" stroke={C.pineSoft} strokeWidth="13" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="56" r="38" fill={C.pine} />
      {/* ears */}
      <path d="M72 32 L60 4 L94 18 Z" fill={C.pine} />
      <path d="M128 32 L140 4 L106 18 Z" fill={C.pine} />
      <path d="M73 26 L67 12 L84 19 Z" fill={C.clayPale} />
      <path d="M127 26 L133 12 L116 19 Z" fill={C.clayPale} />
      {/* tabby marks */}
      <path d="M92 22 L96 32 M100 20 L100 31 M108 22 L104 32" stroke={C.pineSoft} strokeWidth="4" strokeLinecap="round" />
      {/* happy closed eyes */}
      <path d="M76 54 Q83 61 90 54 M110 54 Q117 61 124 54" fill="none" stroke={C.cream} strokeWidth="3.2" strokeLinecap="round" />
      {/* nose + whiskers */}
      <path d="M95 64 L105 64 L100 71 Z" fill={C.clayPale} />
      <path d="M68 62 L48 58 M68 70 L50 72 M132 62 L152 58 M132 70 L150 72" stroke={C.cream} strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      {/* collar + bell */}
      <path d="M72 86 Q100 99 128 86 L128 96 Q100 109 72 96 Z" fill={C.marigold} />
      <circle cx="100" cy="105" r="5.5" fill={C.cream} />
      <circle cx="100" cy="106.5" r="1.6" fill={C.ink} />
    </Svg>
  )
}

/* ── Potted plant ── */
export function Plant({ className, label }) {
  return (
    <Svg viewBox="0 0 160 200" className={className} label={label}>
      <ellipse cx="80" cy="192" rx="44" ry="6" fill={C.ink} opacity="0.08" />
      {/* stems */}
      <path d="M80 130 V64 M80 104 Q58 86 46 58 M80 104 Q104 84 114 54" fill="none" stroke={C.pineSoft} strokeWidth="4.5" strokeLinecap="round" />
      {/* leaves */}
      <path d="M80 64 Q92 44 80 20 Q68 44 80 64 Z" fill={C.leaf} />
      <path d="M46 58 Q44 34 58 16 Q66 40 46 58 Z" fill={C.pine} />
      <path d="M114 54 Q120 30 108 10 Q98 36 114 54 Z" fill={C.leaf} />
      <path d="M62 88 Q42 80 32 60 Q56 62 62 88 Z" fill={C.paleleaf} />
      <path d="M98 86 Q120 78 130 58 Q104 60 98 86 Z" fill={C.pine} />
      {/* pot */}
      <path d="M42 132 L118 132 L108 186 Q80 193 52 186 Z" fill={C.clay} />
      <rect x="36" y="120" width="88" height="17" rx="8.5" fill={C.clayDark} />
    </Svg>
  )
}

/* ── Dog in a wash tub, foamy head ── */
export function GroomScene({ className, label }) {
  return (
    <Svg viewBox="0 0 220 200" className={className} label={label}>
      <ellipse cx="104" cy="190" rx="76" ry="7" fill={C.ink} opacity="0.08" />
      {/* head */}
      <circle cx="104" cy="74" r="38" fill={C.honey} />
      <path d="M73 50 Q56 62 60 90 Q63 103 75 97 Q81 76 86 58 Z" fill={C.chestnut} />
      <path d="M135 50 Q152 62 148 90 Q145 103 133 97 Q127 76 122 58 Z" fill={C.chestnut} />
      <ellipse cx="104" cy="87" rx="18" ry="13" fill={C.cream} />
      <ellipse cx="104" cy="81" rx="7.5" ry="5.5" fill={C.ink} />
      <path d="M104 88 Q104 94 97 95 M104 88 Q104 94 111 95" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="89" cy="68" r="4" fill={C.ink} />
      <circle cx="119" cy="68" r="4" fill={C.ink} />
      <circle cx="90.4" cy="66.6" r="1.2" fill={C.cream} />
      <circle cx="120.4" cy="66.6" r="1.2" fill={C.cream} />
      {/* foam crown */}
      <g fill="#FDFBF4">
        <circle cx="84" cy="42" r="13" />
        <circle cx="102" cy="34" r="15" />
        <circle cx="122" cy="42" r="12" />
        <circle cx="92" cy="32" r="10" />
        <circle cx="113" cy="31" r="9" />
      </g>
      {/* drifting bubbles */}
      <g fill="none" stroke={C.pineSoft} strokeWidth="2" opacity="0.55">
        <circle cx="160" cy="40" r="7" />
        <circle cx="174" cy="62" r="4.5" />
        <circle cx="46" cy="48" r="5.5" />
        <circle cx="36" cy="72" r="3.5" />
      </g>
      {/* tub */}
      <path d="M30 108 Q30 100 40 100 L168 100 Q178 100 178 108 L172 152 Q168 178 132 180 L76 180 Q40 178 36 152 Z" fill={C.clay} />
      <path d="M40 108 L168 108 L166 122 L42 122 Z" fill={C.clayDark} opacity="0.5" />
      {/* paws over the rim */}
      <rect x="72" y="92" width="14" height="22" rx="7" fill={C.honeyDeep} />
      <rect x="122" y="92" width="14" height="22" rx="7" fill={C.honeyDeep} />
    </Svg>
  )
}

/* ── Food sack, bowl, bone and ball ── */
export function ShopScene({ className, label }) {
  return (
    <Svg viewBox="0 0 220 200" className={className} label={label}>
      <ellipse cx="110" cy="190" rx="84" ry="7" fill={C.ink} opacity="0.08" />
      {/* kibble sack */}
      <path d="M46 70 Q46 58 58 58 L108 58 Q120 58 120 70 L120 172 Q120 184 108 184 L58 184 Q46 184 46 172 Z" fill={C.creamDeep} />
      <path d="M46 70 Q46 58 58 58 L108 58 Q120 58 120 70 L120 84 L46 84 Z" fill={C.leaf} />
      <path d="M52 58 Q50 44 62 42 L104 42 Q116 44 114 58 Z" fill={C.pine} />
      {/* paw label */}
      <circle cx="83" cy="128" r="24" fill={C.clay} opacity="0.14" />
      <g fill={C.clay}>
        <ellipse cx="83" cy="134" rx="9" ry="7.5" />
        <ellipse cx="70" cy="123" rx="4.2" ry="5.4" />
        <ellipse cx="79" cy="117" rx="4.2" ry="5.4" />
        <ellipse cx="88" cy="117.5" rx="4.2" ry="5.4" />
        <ellipse cx="96" cy="124" rx="4.2" ry="5.4" />
      </g>
      {/* bowl with kibble */}
      <path d="M138 142 L206 142 L198 174 Q196 182 186 182 L158 182 Q148 182 146 174 Z" fill={C.clay} />
      <rect x="133" y="134" width="78" height="13" rx="6.5" fill={C.clayDark} />
      <g fill={C.honeyDeep}>
        <circle cx="152" cy="129" r="5" />
        <circle cx="166" cy="125" r="5" />
        <circle cx="181" cy="128" r="5" />
        <circle cx="193" cy="130" r="4.4" />
        <circle cx="173" cy="132" r="4.6" />
      </g>
      {/* bone */}
      <g transform="rotate(-18 168 70)">
        <rect x="146" y="64" width="44" height="11" rx="5.5" fill={C.cream} />
        <circle cx="146" cy="64.5" r="7" fill={C.cream} />
        <circle cx="146" cy="75" r="7" fill={C.cream} />
        <circle cx="190" cy="64.5" r="7" fill={C.cream} />
        <circle cx="190" cy="75" r="7" fill={C.cream} />
      </g>
      {/* ball */}
      <circle cx="32" cy="170" r="14" fill={C.marigold} />
      <path d="M20 163 Q32 172 44 163" fill="none" stroke={C.clayDark} strokeWidth="3" strokeLinecap="round" />
    </Svg>
  )
}

/* ── Leafy sprig for decorative corners ── */
export function Sprig({ className, flip }) {
  return (
    <Svg viewBox="0 0 120 160" className={className}>
      <g transform={flip ? 'scale(-1,1) translate(-120,0)' : undefined}>
        <path d="M24 156 Q56 110 60 24" fill="none" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" />
        <path d="M60 24 Q72 10 64 -8 Q48 6 60 24 Z" fill={C.leaf} transform="translate(0,10)" />
        <path d="M58 52 Q38 44 32 22 Q56 28 58 52 Z" fill={C.pine} />
        <path d="M56 80 Q76 74 84 52 Q60 56 56 80 Z" fill={C.leaf} />
        <path d="M48 110 Q28 104 20 82 Q44 86 48 110 Z" fill={C.paleleaf} />
        <path d="M38 138 Q58 134 68 114 Q42 116 38 138 Z" fill={C.pine} />
      </g>
    </Svg>
  )
}

/* ── Single paw print ── */
export function Paw({ className }) {
  return (
    <Svg viewBox="0 0 40 40" className={className}>
      <g fill="currentColor">
        <ellipse cx="20" cy="26" rx="9" ry="7.5" />
        <ellipse cx="7.5" cy="15.5" rx="4" ry="5.2" transform="rotate(-18 7.5 15.5)" />
        <ellipse cx="16" cy="9.5" rx="4" ry="5.4" transform="rotate(-6 16 9.5)" />
        <ellipse cx="24.5" cy="9.5" rx="4" ry="5.4" transform="rotate(6 24.5 9.5)" />
        <ellipse cx="32.5" cy="15.5" rx="4" ry="5.2" transform="rotate(18 32.5 15.5)" />
      </g>
    </Svg>
  )
}

/* ── Rotating round stamp: PET GARDEN · GERMASOGEIA · EST. 2016 ── */
export function Stamp({ className }) {
  return (
    <Svg viewBox="0 0 120 120" className={className}>
      <defs>
        <path id="stamp-arc" d="M60 12 a48 48 0 1 1 -0.01 0" fill="none" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 4" />
      <text fontSize="11.5" letterSpacing="2.6" fill="currentColor" fontWeight="700" fontFamily="'Karla Variable', sans-serif">
        <textPath href="#stamp-arc" startOffset="0">
          PET GARDEN · GERMASOGEIA · EST. 2016 ·
        </textPath>
      </text>
      <g fill="currentColor" transform="translate(60 62) scale(0.9)">
        <ellipse cx="0" cy="6" rx="8" ry="6.6" />
        <ellipse cx="-11" cy="-3.5" rx="3.6" ry="4.6" transform="rotate(-18 -11 -3.5)" />
        <ellipse cx="-3.8" cy="-9" rx="3.6" ry="4.8" />
        <ellipse cx="3.8" cy="-9" rx="3.6" ry="4.8" />
        <ellipse cx="11" cy="-3.5" rx="3.6" ry="4.6" transform="rotate(18 11 -3.5)" />
      </g>
    </Svg>
  )
}

/* ── Tilted-head dog for the 404 page ── */
export function LostDog({ className, label }) {
  return (
    <Svg viewBox="0 0 220 200" className={className} label={label}>
      <ellipse cx="104" cy="190" rx="58" ry="7" fill={C.ink} opacity="0.08" />
      <g transform="rotate(-10 104 120)">
        <path d="M150 152 Q178 140 172 112" fill="none" stroke={C.honeyDeep} strokeWidth="13" strokeLinecap="round" />
        <path d="M104 94 C68 94 56 132 56 158 Q56 182 78 186 L130 186 Q152 182 152 158 C152 132 140 94 104 94 Z" fill={C.honey} />
        <ellipse cx="104" cy="154" rx="24" ry="31" fill={C.cream} />
        <rect x="80" y="142" width="15" height="44" rx="7.5" fill={C.honeyDeep} />
        <rect x="113" y="142" width="15" height="44" rx="7.5" fill={C.honeyDeep} />
      </g>
      <g transform="rotate(14 104 64)">
        <circle cx="104" cy="62" r="42" fill={C.honey} />
        {/* one ear up, one down */}
        <path d="M70 36 Q50 50 55 82 Q58 97 71 90 Q78 66 84 46 Z" fill={C.chestnut} />
        <path d="M134 38 Q150 8 162 2 Q166 30 148 52 Q138 58 134 38 Z" fill={C.chestnut} />
        <ellipse cx="74" cy="70" rx="6.5" ry="4.2" fill={C.clayPale} opacity="0.7" />
        <ellipse cx="134" cy="70" rx="6.5" ry="4.2" fill={C.clayPale} opacity="0.7" />
        <ellipse cx="104" cy="76" rx="20" ry="14" fill={C.cream} />
        <ellipse cx="104" cy="69" rx="8" ry="6" fill={C.ink} />
        <path d="M104 77 Q104 83 97 84 M104 77 Q104 83 111 84" fill="none" stroke={C.ink} strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="87" cy="54" r="4.4" fill={C.ink} />
        <circle cx="121" cy="54" r="4.4" fill={C.ink} />
        <circle cx="88.5" cy="52.6" r="1.3" fill={C.cream} />
        <circle cx="122.5" cy="52.6" r="1.3" fill={C.cream} />
        <path d="M70 95 Q104 110 138 95 L138 106 Q104 121 70 106 Z" fill={C.clay} />
      </g>
      <text x="178" y="60" fontSize="34" fontWeight="600" fill={C.clay} fontFamily="'Fraunces Variable', serif" transform="rotate(12 178 60)">?</text>
      <text x="36" y="44" fontSize="24" fontWeight="600" fill={C.leaf} fontFamily="'Fraunces Variable', serif" transform="rotate(-14 36 44)">?</text>
    </Svg>
  )
}

/* ── Tiny inline glyphs used in text/UI (drawn, not from a library) ── */
export function GlyphScissors({ className }) {
  return (
    <Svg viewBox="0 0 24 24" className={className}>
      <g stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <circle cx="6" cy="6" r="2.6" />
        <circle cx="6" cy="18" r="2.6" />
        <path d="M8.3 7.4 L20 16 M8.3 16.6 L20 8" />
      </g>
    </Svg>
  )
}

export function GlyphPhone({ className }) {
  return (
    <Svg viewBox="0 0 24 24" className={className}>
      <path
        d="M5 4 Q4 4 4 5 Q4 15 9 19.5 Q13 23 19 20 Q20 19.5 19.5 18.5 L17.5 15.5 Q17 14.7 16 15 L13.5 16 Q11 14.5 9.5 11 L11.5 9 Q12.2 8.3 11.8 7.4 L10 4.5 Q9.5 3.6 8.5 4 Z"
        fill="currentColor"
      />
    </Svg>
  )
}

export function GlyphPin({ className }) {
  return (
    <Svg viewBox="0 0 24 24" className={className}>
      <path d="M12 2.5 Q18 2.5 18 9 Q18 14 12 21.5 Q6 14 6 9 Q6 2.5 12 2.5 Z" fill="currentColor" />
      <circle cx="12" cy="9" r="2.8" fill="var(--paper, #F6F0E4)" />
    </Svg>
  )
}

export function GlyphClock({ className }) {
  return (
    <Svg viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7 V12 L15.5 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

export function GlyphStar({ className }) {
  return (
    <Svg viewBox="0 0 24 24" className={className}>
      <path
        d="M12 2.6 L14.8 8.6 L21.2 9.4 L16.5 13.9 L17.7 20.3 L12 17.2 L6.3 20.3 L7.5 13.9 L2.8 9.4 L9.2 8.6 Z"
        fill="currentColor"
      />
    </Svg>
  )
}

export function GlyphWhatsApp({ className }) {
  return (
    <Svg viewBox="0 0 32 32" className={className}>
      <path
        d="M16 3 C9 3 3.4 8.6 3.4 15.5 c0 2.4.7 4.7 1.9 6.7 L3.3 28.7 l6.7-1.9 c1.9 1.1 4 1.6 6 1.6 7 0 12.6-5.6 12.6-12.5 C28.6 8.6 23 3 16 3 Z m0 22.9 c-1.9 0-3.7-.5-5.3-1.5 l-.4-.2 -3.9 1.1 1.1-3.8 -.3-.4 c-1.1-1.7-1.7-3.7-1.7-5.7 0-5.8 4.7-10.5 10.5-10.5 5.8 0 10.5 4.7 10.5 10.4 0 5.8-4.7 10.6-10.5 10.6 Z m5.8-7.9 c-.3-.2-1.9-.9-2.2-1 -.3-.1-.5-.2-.7.2 -.2.3-.8 1-1 1.2 -.2.2-.4.2-.7.1 -.3-.2-1.3-.5-2.5-1.6 -.9-.8-1.6-1.9-1.8-2.2 -.2-.3 0-.5.1-.6 .1-.1.3-.4.5-.5 .2-.2.2-.3.3-.5 .1-.2 0-.4 0-.6 -.1-.2-.7-1.7-1-2.3 -.2-.6-.5-.5-.7-.5 l-.6 0 c-.2 0-.6.1-.9.4 -.3.3-1.1 1.1-1.1 2.7 0 1.6 1.1 3.1 1.3 3.3 .2.2 2.2 3.4 5.4 4.8 .8.3 1.4.5 1.8.7 .8.2 1.5.2 2 .1 .6-.1 1.9-.8 2.2-1.5 .3-.7.3-1.4.2-1.5 -.1-.2-.3-.2-.6-.4 Z"
        fill="currentColor"
      />
    </Svg>
  )
}

export function GlyphArrow({ className }) {
  return (
    <Svg viewBox="0 0 24 24" className={className}>
      <path d="M4 12 H19 M13.5 5.5 L20 12 L13.5 18.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}
