// Ilustraciones de línea de cada tipo de producto (viewBox 240 × 240).
// `band` es el color de la categoría; la tinta y el blanco son fijos.
const INK = "#16181D";
const W = "#FFFFFF";

const drawings = {
  phone: (b) => (
    <g transform="rotate(-8 120 120)">
      <rect x="80" y="30" width="84" height="172" rx="18" fill={W} />
      <rect x="89" y="44" width="66" height="144" rx="9" fill={b} />
      <circle cx="122" cy="37" r="2.5" fill={INK} stroke="none" />
      <rect x="99" y="60" width="46" height="46" rx="8" fill={W} opacity=".55" stroke="none" />
      <rect x="99" y="116" width="34" height="7" rx="3.5" fill={W} opacity=".55" stroke="none" />
      <rect x="99" y="130" width="46" height="7" rx="3.5" fill={W} opacity=".55" stroke="none" />
      <path d="M166 70v26" strokeWidth="5" />
    </g>
  ),
  laptop: (b) => (
    <g>
      <rect x="50" y="52" width="140" height="100" rx="9" fill={W} />
      <rect x="60" y="62" width="120" height="80" rx="4" fill={b} />
      <path d="M78 82h50M78 96h80M78 110h64" stroke={W} strokeOpacity=".6" strokeWidth="6" />
      <path d="M28 160h184l-12 22H40z" fill={W} />
      <path d="M104 160v6h32v-6" />
    </g>
  ),
  tablet: (b) => (
    <g>
      <rect x="52" y="34" width="122" height="170" rx="14" fill={W} />
      <rect x="62" y="46" width="102" height="146" rx="6" fill={b} />
      <circle cx="113" cy="40" r="2" fill={INK} stroke="none" />
      <path d="M78 150c14-30 30-44 46-20s24 10 30-6" stroke={W} strokeOpacity=".7" strokeWidth="5" fill="none" />
      <g transform="rotate(14 190 120)">
        <rect x="184" y="52" width="12" height="130" rx="6" fill={W} />
        <path d="M184 182l6 16 6-16" fill={INK} />
      </g>
    </g>
  ),
  monitor: (b) => (
    <g>
      <rect x="30" y="40" width="180" height="116" rx="9" fill={W} />
      <rect x="40" y="50" width="160" height="92" rx="4" fill={b} />
      <path d="M40 120l40-34 30 24 28-20 62 40" stroke={W} strokeOpacity=".6" strokeWidth="6" fill="none" />
      <path d="M110 156h20v26h-20z" fill={W} />
      <rect x="80" y="182" width="80" height="12" rx="6" fill={W} />
    </g>
  ),
  headphones: (b) => (
    <g>
      <path d="M62 130c0-80 116-80 116 0" fill="none" strokeWidth="20" />
      <path d="M62 130c0-80 116-80 116 0" fill="none" stroke={b} strokeWidth="10" />
      <rect x="40" y="112" width="42" height="74" rx="18" fill={W} />
      <rect x="158" y="112" width="42" height="74" rx="18" fill={W} />
      <rect x="70" y="122" width="16" height="54" rx="8" fill={b} />
      <rect x="154" y="122" width="16" height="54" rx="8" fill={b} />
    </g>
  ),
  earbuds: (b) => (
    <g>
      <rect x="62" y="112" width="116" height="78" rx="34" fill={W} />
      <path d="M64 138h112" />
      <circle cx="120" cy="164" r="4" fill={b} />
      <g transform="rotate(-18 92 76)">
        <circle cx="92" cy="66" r="20" fill={W} />
        <rect x="86" y="72" width="12" height="40" rx="6" fill={W} />
        <circle cx="92" cy="66" r="8" fill={b} />
      </g>
      <g transform="rotate(18 148 76)">
        <circle cx="148" cy="66" r="20" fill={W} />
        <rect x="142" y="72" width="12" height="40" rx="6" fill={W} />
        <circle cx="148" cy="66" r="8" fill={b} />
      </g>
    </g>
  ),
  speaker: (b) => (
    <g>
      <path d="M100 46c0-18 40-18 40 0" fill="none" strokeWidth="6" />
      <rect x="72" y="46" width="96" height="152" rx="38" fill={b} />
      {[0, 1, 2, 3, 4, 5].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={93 + col * 18}
            cy={82 + row * 16}
            r="3"
            fill={INK}
            fillOpacity=".35"
            stroke="none"
          />
        ))
      )}
      <rect x="102" y="174" width="36" height="8" rx="4" fill={W} />
    </g>
  ),
  controller: (b) => (
    <g>
      <path
        d="M70 88h100c22 0 32 26 38 60 6 34-10 52-28 44-12-6-16-22-30-22H90c-14 0-18 16-30 22-18 8-34-10-28-44 6-34 16-60 38-60z"
        fill={W}
      />
      <path d="M72 112v28M58 126h28" strokeWidth="8" />
      <circle cx="166" cy="112" r="7" fill={b} />
      <circle cx="182" cy="128" r="7" fill={b} />
      <circle cx="150" cy="128" r="7" fill={b} />
      <circle cx="166" cy="144" r="7" fill={b} />
      <circle cx="100" cy="152" r="11" fill={INK} stroke="none" />
      <circle cx="140" cy="152" r="11" fill={INK} stroke="none" />
    </g>
  ),
  keyboard: (b) => (
    <g>
      <rect x="20" y="76" width="200" height="96" rx="12" fill={W} />
      {[0, 1, 2, 3].map((row) =>
        Array.from({ length: row === 3 ? 3 : 9 }).map((_, col) => {
          const wide = row === 3 && col === 1;
          const x = row === 3 ? [34, 72, 176][col] : 34 + col * 18;
          return (
            <rect
              key={`${row}-${col}`}
              x={x}
              y={90 + row * 18}
              width={wide ? 96 : 12}
              height="12"
              rx="3"
              fill={row === 0 && col === 0 ? b : W}
              strokeWidth="2.5"
            />
          );
        })
      )}
      <circle cx="196" cy="98" r="10" fill={b} />
    </g>
  ),
  mouse: (b) => (
    <g>
      <path d="M120 44c0-16 18-22 30-30" fill="none" strokeWidth="5" />
      <rect x="82" y="44" width="76" height="150" rx="38" fill={W} />
      <path d="M120 44v52M82 96h76" />
      <rect x="113" y="58" width="14" height="26" rx="7" fill={b} />
      <path d="M96 150c8 14 40 14 48 0" stroke={b} strokeWidth="6" fill="none" />
    </g>
  ),
  watch: (b) => (
    <g>
      <rect x="96" y="20" width="48" height="200" rx="14" fill={b} />
      <rect x="74" y="66" width="92" height="108" rx="26" fill={W} />
      <rect x="85" y="77" width="70" height="86" rx="17" fill={INK} stroke="none" />
      <path d="M100 136a20 20 0 1 1 40 0" stroke={b} strokeWidth="6" fill="none" />
      <rect x="166" y="104" width="8" height="22" rx="4" fill={W} />
    </g>
  ),
  band: (b) => (
    <g>
      <rect x="100" y="20" width="40" height="200" rx="16" fill={b} />
      <rect x="88" y="72" width="64" height="96" rx="28" fill={W} />
      <rect x="99" y="86" width="42" height="68" rx="18" fill={INK} stroke="none" />
      <path d="M110 120h20" stroke={b} strokeWidth="6" />
    </g>
  ),
  charger: (b) => (
    <g>
      <rect x="96" y="38" width="12" height="34" rx="3" fill={W} />
      <rect x="132" y="38" width="12" height="34" rx="3" fill={W} />
      <rect x="66" y="68" width="108" height="124" rx="22" fill={W} />
      <path d="M126 92l-18 30h16l-10 26 26-34h-17l12-22z" fill={b} />
      <rect x="92" y="164" width="22" height="10" rx="5" fill={INK} stroke="none" />
      <rect x="126" y="164" width="22" height="10" rx="5" fill={INK} stroke="none" />
    </g>
  ),
  webcam: (b) => (
    <g>
      <path d="M96 140l-10 44h68l-10-44" fill={W} />
      <rect x="40" y="70" width="160" height="72" rx="36" fill={W} />
      <circle cx="120" cy="106" r="27" fill={INK} stroke="none" />
      <circle cx="120" cy="106" r="13" fill={b} stroke="none" />
      <circle cx="126" cy="100" r="4" fill={W} stroke="none" />
      <circle cx="68" cy="106" r="4" fill={b} />
      <circle cx="172" cy="106" r="4" fill={b} />
    </g>
  ),
};

const ProductArt = ({ kind, band, label, className = "" }) => {
  const draw = drawings[kind] ?? drawings.phone;
  return (
    <svg
      className={`product-art ${className}`}
      viewBox="0 0 240 240"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <ellipse cx="120" cy="214" rx="70" ry="8" fill={INK} opacity=".08" />
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {draw(band)}
      </g>
    </svg>
  );
};

export default ProductArt;
