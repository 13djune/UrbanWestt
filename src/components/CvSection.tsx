import { BRAND_ASSETS } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';

const FASHION_SKILLS = [
  'Alta Costura',
  'Patronaje Industrial',
  'Textil y Piel',
  'Escalado de Tallas',
  'Confección a Mano',
  'Conocimiento de Tejidos',
  'Intervención Textil',
  'Patchwork',
  'Atención en Tienda',
  'Artes Plásticas',
];

const EDUCATION_ITEMS = [
  {
    id: 'velez-per',
    period: 'ene. 2023 - nov. 2026',
    institution: 'Vélez Per',
    degree: 'Título privado en Alta Costura',
  },
  {
    id: 'campusfp',
    period: 'sept. 2021 - jun. 2023',
    institution: 'CampusFP',
    degree: 'Ciclo Formativo de Grado Superior en Patronaje y Moda',
  },
  {
    id: 'ortega-gasset',
    period: 'sept. 2019 - jun. 2021',
    institution: 'Colegio Ortega y Gasset',
    degree: 'Bachillerato de Artes (Fine / Studio Arts)',
  },
];

const EXPERIENCE_ITEMS = [
  {
    id: 'pertinez',
    period: 'Actualidad / Centro de Madrid',
    company: 'Pertiñez',
    role: 'Asesoramiento textil y atención en tienda',
  },
  {
    id: 'urban-westt',
    period: 'Proyecto propio',
    company: 'URBAN_WESTT',
    role: 'Fundadora, patronista y diseñadora (Albus Westt)',
  },
];

export function CvSection() {
  return (
    <section
      id="cv"
      data-surface="dark"
      className="bg-black text-white border-b border-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top CV header row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/25">
          <div className="lg:col-span-7 px-5 sm:px-10 lg:px-14 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-white/25">
            <BrutalistReveal>
              <h2 className="font-display uppercase text-white leading-[0.95] tracking-[-0.02em] text-3xl sm:text-5xl">
                Currículum
              </h2>
            </BrutalistReveal>

            <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              Perfil profesional de{' '}
              <strong className="text-white font-semibold">Alba Romero Moral</strong>{' '}
              (Albus Westt). Formación en{' '}
              <strong className="text-white font-semibold">alta costura</strong> y{' '}
              <strong className="text-white font-semibold">patronaje industrial</strong>{' '}
              combinada con experiencia en tienda en el centro de Madrid y dirección de
              marca propia.
            </p>

            {/* Static compact fashion skill tags (non-interactive) */}
            <div
              aria-label="Skills de moda"
              className="mt-6 flex flex-wrap gap-1.5"
            >
              {FASHION_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center h-6 px-2.5 font-mono text-[10px] uppercase tracking-wider border border-white/25 bg-black text-neutral-300 select-none"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden lg:col-span-5 px-5 sm:px-10 lg:px-14 py-10 sm:py-16 flex flex-col justify-between gap-6">
            <img
              src={BRAND_ASSETS.vallas}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute -right-10 -top-8 w-56 h-auto invert opacity-[0.14]"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="font-mono text-xs space-y-1.5">
                <p className="uppercase tracking-wider text-neutral-400">
                  Alba Romero Moral
                </p>
                <p className="text-white">Patronaje y Moda / Alta Costura / Madrid</p>
              </div>
              <img
                src={BRAND_ASSETS.caballoRed}
                alt="Emblema URBAN_WESTT"
                referrerPolicy="no-referrer"
                className="w-16 h-auto object-contain shrink-0 select-none"
              />
            </div>

            <div className="relative z-10 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                target="_blank"
                rel="noopener noreferrer"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E60000] text-white hover:text-black font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:border-white transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>Ver perfil en LinkedIn</span>
              </a>
              <a
                href="mailto:pedidos@urbanwestt.com"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-11 px-6 bg-black text-white hover:text-black font-mono text-xs uppercase tracking-wider border border-white transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>Contactar por email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Two-column Experience + Education grid with tactile hover rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Experience column */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/25 flex flex-col">
            <div className="px-5 sm:px-10 lg:px-14 py-5 border-b border-white/25 bg-neutral-950 flex items-center gap-2.5">
              <MaterialSymbol name="work" className="w-4 h-4 text-[#E60000] shrink-0" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                Experiencia
              </h3>
            </div>

            <div className="divide-y divide-white/20 flex-1">
              {EXPERIENCE_ITEMS.map((item) => (
                <div
                  key={item.company}
                  data-interactive="true"
                  className="group relative px-5 sm:px-10 lg:px-14 py-8 space-y-2.5 transition-all duration-200 hover:bg-neutral-950 active:bg-neutral-900"
                >
                  <div className="uw-seam-bar absolute bottom-0 inset-x-0 h-[3px] bg-[#E60000]" />
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#E60000] tabular-nums">
                    {item.period}
                  </p>
                  <h4 className="font-display uppercase text-xl text-white tracking-tight transition-transform duration-200 group-hover:translate-x-2">
                    {item.company}
                  </h4>
                  <p className="font-mono text-xs uppercase tracking-wider text-neutral-300 group-hover:text-white transition-colors duration-200">
                    {item.role}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-neutral-300">
                    {item.company === 'Pertiñez' ? (
                      <>
                        Trabajo en{' '}
                        <strong className="text-white font-semibold">Pertiñez</strong>,
                        tienda situada en el{' '}
                        <strong className="text-white font-semibold">
                          centro de Madrid
                        </strong>
                        . Atención directa, asesoramiento de producto y gestión diaria
                        de tienda.
                      </>
                    ) : (
                      <>
                        Dirección creativa,{' '}
                        <strong className="text-white font-semibold">
                          patronaje propio
                        </strong>
                        , intervención textil y producción de{' '}
                        <strong className="text-white font-semibold">
                          piezas 1 of 1 y encargos custom
                        </strong>
                        .
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="px-5 sm:px-10 lg:px-14 py-5 border-b border-white/25 bg-neutral-950 flex items-center gap-2.5">
              <MaterialSymbol name="school" className="w-4 h-4 text-[#E60000] shrink-0" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                Educación
              </h3>
            </div>

            <div className="divide-y divide-white/20 flex-1">
              {EDUCATION_ITEMS.map((edu) => (
                <div
                  key={edu.institution}
                  data-interactive="true"
                  className="group relative px-5 sm:px-10 lg:px-14 py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start transition-all duration-200 hover:bg-neutral-950 active:bg-neutral-900"
                >
                  <div className="uw-seam-bar absolute bottom-0 inset-x-0 h-[3px] bg-[#E60000]" />
                  <div className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-[#E60000] transition-colors duration-200 tabular-nums pt-1">
                    {edu.period}
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h4 className="font-display uppercase text-lg sm:text-xl text-white tracking-tight transition-transform duration-200 group-hover:translate-x-2">
                      {edu.institution}
                    </h4>
                    <p className="font-mono text-xs text-white uppercase tracking-wide">
                      {edu.degree}
                    </p>
                    <p className="pt-1 text-sm leading-relaxed text-neutral-300">
                      {edu.institution === 'Vélez Per' && (
                        <>
                          Ejecución de técnicas de{' '}
                          <strong className="text-white font-semibold">
                            alta costura
                          </strong>
                          ,{' '}
                          <strong className="text-white font-semibold">
                            conocimiento técnico de tejidos
                          </strong>{' '}
                          y acabados manuales.
                        </>
                      )}
                      {edu.institution === 'CampusFP' && (
                        <>
                          <strong className="text-white font-semibold">
                            Patronaje industrial en textil y piel
                          </strong>
                          : elaboración y ajuste de patrones base,{' '}
                          <strong className="text-white font-semibold">
                            industrialización y escalado
                          </strong>{' '}
                          para tallas y series de producción.
                        </>
                      )}
                      {edu.institution === 'Colegio Ortega y Gasset' && (
                        <>
                          Formación en{' '}
                          <strong className="text-white font-semibold">
                            artes plásticas
                          </strong>
                          , composición visual y fundamentos de dibujo y volumen.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
