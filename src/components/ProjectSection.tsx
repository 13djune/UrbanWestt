import { PRODUCT_IMAGES } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { EditorialImage } from './EditorialImage';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

const CORE_SKILLS = [
  {
    area: 'Patronaje',
    icon: 'architecture' as const,
  },
  {
    area: 'Alta costura',
    icon: 'content_cut' as const,
  },
  {
    area: 'Intervención textil',
    icon: 'checkroom' as const,
  },
  {
    area: 'Dirección de marca',
    icon: 'person' as const,
  },
];

function BrushMarkX({ className = '' }: { className?: string }) {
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

function CircularAtelierStamp({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <path
          id="uw-studio-stamp-circle"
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
        <textPath href="#uw-studio-stamp-circle" startOffset="0%">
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

export function ProjectSection() {
  return (
    <section
      id="proyecto"
      data-surface="light"
      className="relative z-10 overflow-visible scroll-mt-16 bg-white text-black border-b border-black"
    >
      <SectionDivider
        title="Sobre mí"
        meta="Taller Madrid"
        surface="light"
      />

      <div className="w-full">
        {/* Asymmetric top About split with hand-drawn red marker X in top-right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-black">
          <div className="lg:col-span-5 px-5 sm:px-10 lg:px-14 py-7 sm:py-10 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between gap-5">
            <div>
              <BrutalistReveal>
                <h2 className="font-display uppercase text-black leading-[0.96] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  Sobre mí
                </h2>
              </BrutalistReveal>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-neutral-600">
                Alba Romero Moral / Albus Westt
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.instagram.com/urban_westt"
                target="_blank"
                rel="noopener noreferrer"
                className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 h-10 px-4 sm:px-5 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:border-[#E60000] transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="link" className="w-4 h-4 shrink-0" />
                <span>Instagram @urban_westt</span>
              </a>
              <a
                href="#cv"
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-10 px-4 sm:px-5 bg-white text-black hover:text-white font-mono text-xs uppercase tracking-wider border border-black transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>Ver CV</span>
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-7 px-5 sm:px-10 lg:px-14 py-7 sm:py-10 flex flex-col justify-center space-y-3">
            {/* Irregular brush/marker red X in top-right of text block */}
            <BrushMarkX className="absolute top-4 right-5 sm:top-5 sm:right-8 w-9 h-9 sm:w-11 sm:h-11 opacity-90" />

            <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-black max-w-2xl pr-10">
              Soy <strong className="font-bold">Alba Romero Moral</strong> (Albus Westt),
              patronista y creadora de <strong className="font-bold">URBAN_WESTT</strong>.
              Combino formación en{' '}
              <strong className="font-bold">patronaje industrial</strong> y{' '}
              <strong className="font-bold">alta costura</strong> con el trabajo diario en
              taller.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-800 max-w-2xl">
              Diseño{' '}
              <strong className="font-semibold text-black">
                siluetas urbanas escultóricas
              </strong>
              , prendas intervenidas a mano y{' '}
              <strong className="font-semibold text-black">piezas 1 of 1</strong> donde el{' '}
              <strong className="font-semibold text-black">
                acolchado, los apliques crudos y el corte
              </strong>{' '}
              definen toda la identidad.
            </p>
          </div>
        </div>

        {/* Lower asymmetric Archivo de confección plate + compact 2x2 Aptitudes grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black flex flex-col group bg-white overflow-visible">
            <div className="px-5 sm:px-10 lg:px-14 py-3 border-b border-black bg-neutral-100 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-black">
                Archivo de confección
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#E60000] font-semibold">
                Telaraña / 1 of 1
              </span>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[260px] lg:max-h-[320px] overflow-hidden bg-neutral-100">
              <EditorialImage
                src={PRODUCT_IMAGES.pufferBack}
                alt="Detalle de acolchado en telaraña en la espalda de la chaqueta Puffer de URBAN_WESTT"
                fallbackTitle="PUFFER TELARAÑA"
                fallbackMeta="DETALLE ESPALDA"
                surface="light"
                loading="lazy"
                fetchPriority="low"
                width={900}
                height={600}
                className="w-full h-full object-cover object-[52%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Irregular brush/marker red X in bottom-left of garment photo */}
              <BrushMarkX className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 w-9 h-9 sm:w-11 sm:h-11" />
            </div>

            <div className="px-5 sm:px-10 lg:px-14 py-2.5 border-t border-black flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-neutral-700 bg-white">
              <span>Acolchado escultórico en taller</span>
              <span>Madrid</span>
            </div>

            {/* Organic fine red tailor's thread emerging from bottom of garment photo and crossing into dark Catalog section */}
            <svg
              viewBox="0 0 220 120"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-[28%] sm:left-[34%] -bottom-[68px] z-30 w-[180px] sm:w-[220px] h-[100px] sm:h-[116px] overflow-visible"
            >
              <path
                d="M18 0 C22 28, 66 26, 78 52 C88 74, 52 90, 88 102 C122 114, 162 84, 206 108"
                stroke="#E60000"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="18" cy="2" r="2.2" fill="#E60000" />
            </svg>
          </div>

          <div className="relative lg:col-span-7 flex flex-col">
            <div className="px-5 sm:px-10 py-3 border-b border-black bg-neutral-100 flex items-center justify-between">
              <h3 className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-black">
                <MaterialSymbol name="content_cut" className="w-4 h-4 text-[#E60000]" />
                <span>Aptitudes y enfoque técnico</span>
              </h3>
              <span className="font-mono text-[11px] uppercase text-neutral-600">
                Taller y patrón
              </span>
            </div>

            <div className="relative grid grid-cols-2 flex-1 bg-black gap-[1px]">
              {CORE_SKILLS.map((skill) => (
                <div
                  key={skill.area}
                  data-interactive="true"
                  className="group relative bg-white text-black p-4 sm:p-6 flex flex-col justify-between gap-2.5 transition-all duration-200 hover:bg-black hover:text-white active:scale-[0.985]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#E60000] transition-transform duration-200 group-hover:translate-x-1">
                      {skill.area}
                    </h4>
                    <MaterialSymbol
                      name={skill.icon}
                      className="w-4 h-4 text-neutral-500 group-hover:text-[#E60000] transition-colors duration-200 shrink-0"
                    />
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-neutral-800 group-hover:text-neutral-200 transition-colors duration-200">
                    {skill.area === 'Patronaje' && (
                      <>
                        <strong className="font-semibold text-black group-hover:text-white transition-colors duration-200">
                          Patronaje industrial en textil y piel
                        </strong>
                        , ajuste de base y escalado de tallas.
                      </>
                    )}
                    {skill.area === 'Alta costura' && (
                      <>
                        <strong className="font-semibold text-black group-hover:text-white transition-colors duration-200">
                          Técnicas manuales
                        </strong>
                        , acolchados a medida y conocimiento de tejidos.
                      </>
                    )}
                    {skill.area === 'Intervención textil' && (
                      <>
                        <strong className="font-semibold text-black group-hover:text-white transition-colors duration-200">
                          Apliques crudos, bordado y volumen
                        </strong>
                        , costuras vistas y acabados de taller.
                      </>
                    )}
                    {skill.area === 'Dirección de marca' && (
                      <>
                        Producción de{' '}
                        <strong className="font-semibold text-black group-hover:text-white transition-colors duration-200">
                          tiradas cortas y 1 of 1
                        </strong>
                        , junto con asesoramiento directo.
                      </>
                    )}
                  </p>
                  <span
                    aria-hidden="true"
                    className="uw-seam-bar absolute bottom-0 left-0 right-0 h-[3px] bg-[#E60000]"
                  />
                </div>
              ))}

              {/* Circular red atelier typographic stamp in bottom-right corner of text blocks */}
              <CircularAtelierStamp className="hidden sm:block absolute bottom-3 right-3 z-20 w-24 h-24 lg:w-28 lg:h-28 -rotate-12 opacity-90" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
