import { BRAND_ASSETS, PRODUCT_IMAGES } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { EditorialImage } from './EditorialImage';
import { MaterialSymbol } from './MaterialSymbol';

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

export function ProjectSection() {
  return (
    <section
      id="proyecto"
      data-surface="light"
      className="bg-white text-black border-b border-black"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Asymmetric top About split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-black">
          <div className="lg:col-span-5 px-5 sm:px-10 lg:px-14 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between gap-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <BrutalistReveal>
                  <h2 className="font-display uppercase text-black leading-[0.96] tracking-[-0.02em] text-3xl sm:text-5xl">
                    Sobre mí
                  </h2>
                </BrutalistReveal>
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-neutral-600">
                  Alba Romero Moral / Albus Westt
                </p>
              </div>
              <img
                src={BRAND_ASSETS.caballoBlack}
                alt="Gráfico caballo en trama de URBAN_WESTT"
                referrerPolicy="no-referrer"
                className="w-20 sm:w-24 h-auto object-contain mix-blend-multiply shrink-0 select-none"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/urban_westt"
                target="_blank"
                rel="noopener noreferrer"
                className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 h-11 px-5 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:border-[#E60000] transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="link" className="w-4 h-4 shrink-0" />
                <span>Instagram @urban_westt</span>
              </a>
              <a
                href="#cv"
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-11 px-5 bg-white text-black hover:text-white font-mono text-xs uppercase tracking-wider border border-black transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>Ver CV</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 px-5 sm:px-10 lg:px-14 py-12 sm:py-16 flex flex-col justify-center space-y-4">
            <p className="text-lg sm:text-xl leading-relaxed text-black max-w-2xl">
              Soy <strong className="font-bold">Alba Romero Moral</strong> (Albus Westt),
              patronista y creadora de <strong className="font-bold">URBAN_WESTT</strong>.
              Combino formación en <strong className="font-bold">patronaje industrial</strong> y{' '}
              <strong className="font-bold">alta costura</strong> con el trabajo diario en taller.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-800 max-w-2xl">
              Diseño <strong className="font-semibold text-black">siluetas urbanas escultóricas</strong>,
              prendas intervenidas a mano y <strong className="font-semibold text-black">piezas 1 of 1</strong>{' '}
              donde el acolchado, los apliques crudos y el corte definen toda la identidad.
            </p>
          </div>
        </div>

        {/* Lower asymmetric atelier graphic board + high-contrast interactive Aptitudes grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-black flex flex-col group bg-white">
            <div className="relative flex-1 min-h-[360px] sm:min-h-[430px] overflow-hidden bg-white p-6 sm:p-8 flex items-center justify-center">
              {/* Halftone chain-link fence workshop backdrop */}
              <img
                src={BRAND_ASSETS.rejas}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-[0.14] mix-blend-multiply"
              />

              {/* Pinned archive sheet featuring large spiderweb puffer back detail + Good Luck stamp */}
              <div className="relative z-10 w-full max-w-[440px] bg-white border border-black p-4 sm:p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <img
                  src={BRAND_ASSETS.chincheta}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none select-none absolute -top-6 left-1/2 -translate-x-1/2 w-11 h-auto z-20"
                />

                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-600 border-b border-black pb-2 mb-3">
                  <span>ARCHIVO DE CONFECCIÓN</span>
                  <span className="text-[#E60000] font-bold">TELARAÑA / 1 OF 1</span>
                </div>

                <div className="relative aspect-[4/3] w-full bg-white border border-black/20 overflow-hidden">
                  <EditorialImage
                    src={PRODUCT_IMAGES.pufferBack}
                    alt="Detalle de acolchado en telaraña en la espalda de la chaqueta Puffer de URBAN_WESTT"
                    fallbackTitle="PUFFER TELARAÑA"
                    fallbackMeta="DETALLE ESPALDA"
                    surface="light"
                    className="w-full h-full object-cover object-[52%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  <img
                    src={BRAND_ASSETS.herradura}
                    alt="Sello herradura Good Luck de URBAN_WESTT"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none select-none absolute top-2.5 right-2.5 w-14 h-auto object-contain mix-blend-multiply"
                  />
                </div>

                {/* Tilted archival SPECIAL price tag detail */}
                <img
                  src={BRAND_ASSETS.specialTag}
                  alt="Etiqueta de archivo SPECIAL"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none select-none absolute -bottom-4 -right-3 w-16 sm:w-20 h-auto rotate-[-6deg] mix-blend-multiply"
                />
              </div>
            </div>

            <div className="px-5 sm:px-10 py-3 border-t border-black flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-neutral-700 bg-white">
              <span>Mesa de corte y archivo gráfico</span>
              <span>Madrid</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="px-5 sm:px-10 py-4 border-b border-black bg-neutral-100 flex items-center justify-between">
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-black">
                <MaterialSymbol name="content_cut" className="w-4 h-4 text-[#E60000]" />
                <span>Aptitudes y enfoque técnico</span>
              </h3>
              <span className="font-mono text-[11px] uppercase text-neutral-600">
                Taller y patrón
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 flex-1 bg-black gap-[1px]">
              {CORE_SKILLS.map((skill) => (
                <div
                  key={skill.area}
                  data-interactive="true"
                  className="group relative bg-white text-black p-6 sm:p-7 flex flex-col justify-between gap-3 transition-all duration-200 hover:bg-black hover:text-white active:scale-[0.985]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#E60000] transition-transform duration-200 group-hover:translate-x-1.5">
                      {skill.area}
                    </h4>
                    <MaterialSymbol
                      name={skill.icon}
                      className="w-4 h-4 text-neutral-500 group-hover:text-[#E60000] transition-colors duration-200"
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-800 group-hover:text-neutral-200 transition-colors duration-200">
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
                        , acolchados a medida y conocimiento profundo de tejidos.
                      </>
                    )}
                    {skill.area === 'Intervención textil' && (
                      <>
                        <strong className="font-semibold text-black group-hover:text-white transition-colors duration-200">
                          Apliques crudos, bordado y volumen
                        </strong>
                        , costuras vistas, patchwork y acabados de taller.
                      </>
                    )}
                    {skill.area === 'Dirección de marca' && (
                      <>
                        Producción de{' '}
                        <strong className="font-semibold text-black group-hover:text-white transition-colors duration-200">
                          tiradas cortas y 1 of 1
                        </strong>
                        , junto con asesoramiento directo en tienda.
                      </>
                    )}
                  </p>
                  <span
                    aria-hidden="true"
                    className="uw-seam-bar absolute bottom-0 left-0 right-0 h-[3px] bg-[#E60000]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
