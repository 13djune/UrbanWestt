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
  const ink = surface === 'dark' ? '#FAF8F4' : '#111111';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="365 381 521 492"
      fill={ink}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M744.8 393.7c-2.5 2.9-149.1 204.2-153.3 210.6l-3.8 5.7.6 12.7.5 12.7-6.9 13.9-7 13.8-30.3 31.2c-34.1 35.1-41.8 43.4-52.7 56.2-24.4 28.9-31.2 46.2-23.9 60.5 4.7 9.2 13.1 15.6 25.8 19.7 6.3 2.1 9.7 2.6 18.7 2.6 13.2.1 20.5-1.6 32.5-7.4 7-3.4 10.1-5.8 17.5-13.3 7.6-7.6 9.9-10.7 13.8-18.6 5.1-10.2 9.1-24.3 10.2-35.5.9-9.4 7.9-33.3 17.1-58.4 3.8-10.1 4.5-13.1 4-16.5-.6-3.9 0-5.1 14.5-29.1 11.6-19 28.4-50.5 70.1-131 30.3-58.3 57-109.7 59.4-114.2 4.7-8.7 5.3-11.6 2.8-15.1-1.9-2.7-7.4-3-9.6-.5M623 610c4.2 4.2 1.3 11-4.7 11-4.5 0-7.3-2.4-7.3-6.2 0-3.7 3.2-6.8 7-6.8 1.7 0 3.9.9 5 2m-35.3 66.4c1.5 1.3 3.6 4 4.6 5.8l1.9 3.5-4.7 13.4c-2.6 7.4-5.2 14.7-5.7 16.2l-1 2.8-2.8-4.8c-4-6.8-9-11.3-15.1-13.3l-5.4-1.7 11.9-12.1c6.6-6.7 12.3-12.2 12.7-12.2s2 1.1 3.6 2.4m-34.4 63.4c7.3 6.6 7.4 26 .3 40.9-6.5 13.5-16.3 20.3-30.2 21.1-7.2.4-8.9.1-13.8-2.1-6-2.8-9.6-7.2-9.6-11.8 0-6.2 10.3-21.3 24.8-36.2 13.5-13.9 22.3-17.6 28.5-11.9m209.4-258.6L713 513.4l-10.7 20.5c-5.8 11.3-15.7 30.2-22 41.9-6.3 11.8-11.3 21.6-11.1 21.8.4.3 123.4-112.8 145.1-133.2 3.7-3.5 6.7-7.1 6.7-8 0-1.9-5.3-7.4-7.2-7.4-.8 0-23.8 14.5-51.1 32.2" />
      <path d="M559.9 615.9c-10.3 3.7-10.6 3.7-14.8 2.2-4-1.5-4.7-1.4-12.4.7-31.9 8.8-43.9 11.2-56.6 11.2-11 0-13.9-.9-23.6-7-12.7-8.1-24.8-10.5-38.1-7.7-9.4 2-14.6 4.7-21.6 11.5-15.1 14.4-17.8 36.9-7.2 59 5.2 10.8 17.8 23.4 28.7 28.6 11.1 5.4 21.1 7.2 31.1 5.8 11.4-1.7 17.3-4.8 27.5-14.6 4.8-4.6 11.8-10.4 15.7-12.9 10.1-6.5 30.8-16.6 51.7-25.3 10-4.1 19.9-8.2 21.9-9.1 3.9-1.7 5.2-4 6.2-11.1.4-2.4 1.8-6.6 3.1-9.2 2.6-5.2 3-9.1 1.9-19.9-.4-3.4-1.2-6.1-1.8-6-.6 0-5.8 1.7-11.7 3.8M546.6 634c2.3 1.2 4.9 3.1 5.7 4.3 2.2 3.4 2.9 7.3 1.4 8.4-.6.6-7.3 3.4-14.7 6.3-18.2 7.1-37.2 15.8-46.9 21.4-4.4 2.5-8.3 4.6-8.6 4.6s-.5-2.4-.5-5.3c0-6.7-2.3-15.6-5.8-22.9l-2.8-5.6 7.1-.7c10.1-.9 24.9-4 41-8.5 16.3-4.5 18.4-4.7 24.1-2m-107.8 9.9c9.2 4.7 16.2 17.2 14.7 26.2-.9 5.5-6.2 12.8-11 15.3-6 3.1-14.7 2.9-20.7-.6-8.5-5.1-14.1-14.2-14.1-23.3 0-5.9 1.8-9.7 6.6-14.3 6.6-6.4 16-7.6 24.5-3.3m327.5 10.2c-31.5 3.7-54.3 19.2-54.3 37 0 15 11.6 26.2 33.5 32 10.7 2.9 32.8 3.2 42.5.6 16.8-4.6 25.6-11.6 28.1-22.7 3.5-15.1-16.4-27.9-41.5-26.8-10.8.5-16.5 2.1-22.5 6.2-9.2 6.4-10.7 18.3-3.1 24.3 4.7 3.8 12.3-.9 11.8-7.2-.3-5.5 4.4-7.5 17.8-7.5 12.7 0 23.4 4.3 23.4 9.5 0 7.3-24.6 13.2-44.5 10.7-12.5-1.6-20-4.5-25.2-9.7-3.3-3.2-4.3-5-4.3-7.4 0-9.1 10.1-16.4 28.5-20.7 12-2.8 43.4-2.6 56.2.3 25.3 5.9 38.9 16.6 38.7 30.4-.2 16.9-20.3 29.8-56.9 36.5-15.4 2.8-54.6 2.6-71-.4-16.7-3-28.3-6.5-40-12.1-12.8-6.1-20.8-12.3-26.9-20.5-5.1-6.9-6.9-8.1-11-7-5.7 1.4-5.6 0-5.6 60.4v55.6l2.9 4.5c4.7 7.4 22.7 23 24.5 21.2.3-.4.6-7.7.6-16.4 0-13.8.2-16 1.9-18 2.3-2.9 8.1-3.1 11.1-.4 1.9 1.7 2 2.9 2 22.5v20.8l7.1 2.6c3.8 1.4 7.7 2.6 8.5 2.6 1.2 0 1.4-6.1 1.4-42.3 0-41.5 0-42.4 2-44.2 2.7-2.4 8.5-2.5 10.8-.2 1.5 1.6 1.7 5.8 2.2 46.4l.5 44.7 3.5.7c1.9.4 5.6 1 8.3 1.4l4.7.6v-26.4c0-25.2.1-26.6 2.1-29.1 1.6-2 2.9-2.6 5.9-2.6s4.3.6 5.9 2.6c2 2.6 2.1 3.9 2.1 29.5V863h17v-45.9c0-43.3.1-46 1.9-48.2 2.3-2.9 8.1-3.1 11.1-.4 2 1.8 2 2.7 2 47.7V862l4.3-.1c2.3 0 6-.3 8.2-.7l4-.7.5-26.2c.5-23.9.7-26.3 2.4-28.2 2.9-3.2 8.8-2.9 11.5.5 2 2.5 2.1 3.9 2.1 26.6V857l2.8-.6c1.5-.4 5.2-1.4 8.2-2.3l5.5-1.7.5-41.2c.5-37.3.7-41.3 2.2-42.9 2.3-2.3 8.1-2.2 10.8.2 1.9 1.8 2 2.8 2 39.7 0 31 .2 37.8 1.3 37.8 2.3 0 12.9-7.4 18-12.5 2.6-2.6 6.2-7.5 8-10.9l3.2-6.1v-40c-.1-42.6-.9-53.8-5-70-3.4-13.4-8.5-23.5-15.5-30.5-16.6-16.6-54.3-25.9-88.7-21.9" />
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
