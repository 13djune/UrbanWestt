export function StitchRuleDivider({
  surface = 'light',
  className = '',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  const stroke = surface === 'dark' ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.35)';
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 10"
        preserveAspectRatio="none"
        className="block w-full h-[10px]"
      >
        <line
          x1="0"
          y1="5"
          x2="1200"
          y2="5"
          stroke={stroke}
          strokeWidth="1"
          strokeDasharray="7 5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function BrushMarkX({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M9 12 C21 23, 39 40, 55 53 M12 10 C25 22, 41 37, 53 55"
        stroke="#E60000"
        strokeWidth="4.2"
        strokeLinecap="square"
      />
      <path
        d="M54 9 C41 24, 24 39, 10 54 M52 12 C39 26, 22 41, 8 52"
        stroke="#E60000"
        strokeWidth="3.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CircularAtelierStamp({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <path
          id="uw-atelier-stamp-ring"
          d="M 64,64 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
        />
      </defs>
      <circle
        cx="64"
        cy="64"
        r="59"
        fill="none"
        stroke="#E60000"
        strokeWidth="1.4"
      />
      <circle
        cx="64"
        cy="64"
        r="34"
        fill="none"
        stroke="#E60000"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        fill="#E60000"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="2.4"
      >
        <textPath href="#uw-atelier-stamp-ring" startOffset="0%">
          URBAN_WESTT CUSTOM STUDIO /
        </textPath>
      </text>
      <text
        x="64"
        y="61"
        textAnchor="middle"
        fill="#E60000"
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.5"
      >
        1 OF 1
      </text>
      <text
        x="64"
        y="74"
        textAnchor="middle"
        fill="#E60000"
        fontSize="8"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.2"
      >
        MADRID
      </text>
    </svg>
  );
}

export function PatternDraftSketch({
  surface = 'dark',
  className = '',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  const ink = surface === 'dark' ? '#FFFFFF' : '#000000';
  const muted = surface === 'dark' ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.42)';

  return (
    <svg
      viewBox="0 0 280 210"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Front bodice pattern outline */}
      <path
        d="M30 28 L88 22 C96 42, 118 42, 128 24 L150 34 C144 62, 148 84, 162 96 L156 184 L30 184 Z"
        stroke={ink}
        strokeWidth="1.2"
      />
      {/* Seam allowance dashed inner line */}
      <path
        d="M38 35 L84 30 C94 50, 120 50, 130 33 L141 39 C136 66, 140 86, 152 98 L148 176 L38 176 Z"
        stroke={muted}
        strokeWidth="0.9"
        strokeDasharray="4 3"
      />
      {/* Sleeve block pattern */}
      <path
        d="M188 38 C206 16, 238 16, 254 42 L248 176 L194 176 Z"
        stroke={ink}
        strokeWidth="1.2"
      />
      <path
        d="M196 44 C210 26, 234 26, 246 46 L241 168 L201 168 Z"
        stroke={muted}
        strokeWidth="0.9"
        strokeDasharray="4 3"
      />
      {/* Grainline & dart calibration marks in crimson */}
      <line x1="88" y1="62" x2="88" y2="154" stroke="#E60000" strokeWidth="1" />
      <path d="M84 68 L88 60 L92 68 M84 148 L88 156 L92 148" stroke="#E60000" strokeWidth="1" />
      <path d="M30 112 L72 112" stroke="#E60000" strokeWidth="0.9" strokeDasharray="3 2" />
      <circle cx="72" cy="112" r="2.2" stroke="#E60000" strokeWidth="1" />
      {/* Technical pattern annotations */}
      <text
        x="38"
        y="198"
        fill={muted}
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.2"
      >
        PATRON BASE / DELANTERO + MANGA 1:10
      </text>
      <text
        x="196"
        y="108"
        fill={muted}
        fontSize="7.5"
        fontFamily="JetBrains Mono, monospace"
      >
        +1.5CM
      </text>
    </svg>
  );
}

export function TailorShearsSketch({
  surface = 'light',
  className = '',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  const ink = surface === 'dark' ? '#FFFFFF' : '#000000';
  return (
    <svg
      viewBox="0 0 220 92"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Dashed cut trajectory */}
      <path
        d="M128 46 L216 46"
        stroke="#E60000"
        strokeWidth="1.1"
        strokeDasharray="5 4"
      />
      {/* Upper blade */}
      <path
        d="M54 58 L142 30 L138 38 L66 64 Z"
        stroke={ink}
        strokeWidth="1.2"
      />
      {/* Lower blade */}
      <path
        d="M54 34 L142 62 L138 54 L66 28 Z"
        stroke={ink}
        strokeWidth="1.2"
      />
      {/* Pivot screw */}
      <circle cx="88" cy="46" r="2.6" fill="#E60000" />
      {/* Handles */}
      <ellipse cx="36" cy="28" rx="18" ry="11" stroke={ink} strokeWidth="1.3" />
      <ellipse cx="36" cy="64" rx="22" ry="13" stroke={ink} strokeWidth="1.3" />
    </svg>
  );
}

export function GarmentSilhouetteSketch({
  surface = 'light',
  className = '',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  const ink = surface === 'dark' ? '#FFFFFF' : '#000000';
  const muted = surface === 'dark' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.38)';
  return (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Oversized structured streetwear puffer jacket flat croquis */}
      <path
        d="M72 28 L128 28 L134 44 L172 62 L182 152 L156 156 L146 98 L144 186 L56 186 L54 98 L44 156 L18 152 L28 62 L66 44 Z"
        stroke={ink}
        strokeWidth="1.3"
      />
      {/* Center zip & quilted ribs */}
      <line x1="100" y1="42" x2="100" y2="186" stroke={ink} strokeWidth="1" />
      <line x1="56" y1="84" x2="144" y2="84" stroke={muted} strokeWidth="0.9" strokeDasharray="4 3" />
      <line x1="56" y1="122" x2="144" y2="122" stroke={muted} strokeWidth="0.9" strokeDasharray="4 3" />
      <line x1="56" y1="158" x2="144" y2="158" stroke={muted} strokeWidth="0.9" strokeDasharray="4 3" />
      {/* Asymmetric sculptural red patch stitch callout */}
      <rect
        x="108"
        y="92"
        width="26"
        height="24"
        stroke="#E60000"
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <path d="M134 104 L168 104" stroke="#E60000" strokeWidth="0.9" />
      <text
        x="24"
        y="208"
        fill={muted}
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.2"
      >
        SILUETA OVERSIZE / 500 GSM
      </text>
    </svg>
  );
}

export function PaperclipSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 68"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 22 L12 52 C12 58.5, 24 58.5, 24 52 L24 14 C24 6, 8 6, 8 14 L8 46"
        stroke="#171717"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M12 22 L12 52 C12 58.5, 24 58.5, 24 52 L24 14 C24 6, 8 6, 8 14 L8 46"
        stroke="#A3A3A3"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnCheckSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M3.5 13.5 C6.5 16.5, 8.2 18.8, 9.6 20 C12.4 13.8, 16.2 8.2, 21.5 3.5"
        stroke="#E60000"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function AlbusSignatureSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 230 68"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 52 C18 32, 27 12, 34 11 C38 11, 37 36, 40 48 M19 36 C28 34, 42 32, 52 33 C56 33, 55 18, 60 15 C64 13, 59 42, 66 44 C72 46, 77 31, 82 32 C85 33, 81 44, 88 44 C94 44, 99 30, 104 33 C109 36, 104 45, 113 43 C124 41, 134 15, 138 14 C140 24, 136 46, 141 47 C146 47, 152 25, 156 26 C158 34, 158 46, 164 45 C171 44, 178 28, 184 31 C188 33, 184 43, 192 43 C200 43, 210 35, 222 36"
        stroke="#000000"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M132 56 C158 51, 192 49, 218 52"
        stroke="#E60000"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
