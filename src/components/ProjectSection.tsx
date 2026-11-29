import { PRODUCT_IMAGES } from '../data/catalog';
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
        {/* Asymmetric top About split — clean typography, zero overlapping graphics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-black">
          <div className="lg:col-span-5 px-5 sm:px-10 lg:px-14 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between gap-8">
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

        {/* Lower asymmetric Archivo de confección plate + interactive Aptitudes grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-black flex flex-col group bg-white">
            <div className="px-5 sm:px-10 py-4 border-b border-black bg-neutral-100 flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-black">
                Archivo de confección
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#E60000] font-semibold">
                Telaraña / 1 of 1
              </span>
            </div>

            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] overflow-hidden bg-white">
              <EditorialImage
                src={PRODUCT_IMAGES.pufferBack}
                alt="Detalle de acolchado en telaraña en la espalda de la chaqueta Puffer de URBAN_WESTT"
                fallbackTitle="PUFFER TELARAÑA"
                fallbackMeta="DETALLE ESPALDA"
                surface="light"
                className="w-full h-full object-cover object-[52%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="px-5 sm:px-10 py-3 border-t border-black flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-neutral-700 bg-white">
              <span>Acolchado escultórico en taller</span>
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
