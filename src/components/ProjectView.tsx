import atelierStitchingImg from '../assets/images/atelier_stitching_bw_1795990379049.jpg';
import atelierWorkshopImg from '../assets/images/atelier_workshop_wide_1795990378464.jpg';
import { PRODUCT_IMAGES } from '../data/catalog';
import { AppView } from '../types';
import {
  BrushMarkX,
  CircularAtelierStamp,
  GarmentSilhouetteSketch,
  PatternDraftSketch,
  StitchRuleDivider,
  TailorShearsSketch,
} from './AtelierSketches';
import { BrutalistReveal } from './BrutalistReveal';
import { EditorialImage } from './EditorialImage';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

interface ProjectViewProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
}

const CONTACT_SHEET_FRAMES = [
  {
    code: '01A',
    stage: 'Patronaje y mesa de corte',
    caption: 'Trazado en papel kraft, ajustes de volumen y corte manual sin moldes estándar.',
    src: atelierWorkshopImg,
    alt: 'Mesa de patronaje y corte en el taller de URBAN_WESTT en Madrid',
    objectClass: 'object-cover object-center grayscale contrast-125',
  },
  {
    code: '02A',
    stage: 'Intervención y pespunte visto',
    caption: 'Fijación de parches en denim crudo, costura industrial Juki y marcado con tiza.',
    src: atelierStitchingImg,
    alt: 'Manos fijando patchwork de denim crudo bajo máquina de coser industrial',
    objectClass: 'object-cover object-center grayscale contrast-125',
  },
  {
    code: '03A',
    stage: 'Acolchado escultórico',
    caption: 'Construcción de relieves en telaraña y estructuras con volumen sobre la espalda.',
    src: PRODUCT_IMAGES.pufferBack,
    alt: 'Detalle de espalda acolchada en telaraña de la chaqueta Puffer de URBAN_WESTT',
    objectClass: 'object-cover object-[52%_20%] grayscale contrast-125',
  },
  {
    code: '04A',
    stage: 'Acabado final 1 of 1',
    caption: 'Revisión de costuras vistas, remate de hilos y etiqueta numerada antes de entrega.',
    src: PRODUCT_IMAGES.chandalArkTop,
    alt: 'Acabado final de prenda urbana intervenida a mano por Albus Westt',
    objectClass: 'object-cover object-center grayscale contrast-125',
  },
];

const MATERIAL_PILLARS = [
  {
    title: 'Felpa pesada 460 - 500 GSM',
    detail:
      'Algodón de alto gramaje con caída arquitectónica pensado para soportar apliques, bordados densos y desgaste controlado sin perder estructura.',
  },
  {
    title: 'Denim crudo y lonas técnicas',
    detail:
      'Tejidos rígidos que evolucionan con el uso diario, combinados con costuras vistas, bordes deshilachados y paneles superpuestos a mano.',
  },
  {
    title: 'Acolchados y volúmenes propios',
    detail:
      'Cada guata y dibujo de pespunte se traza directamente sobre el patrón base para construir siluetas escultóricas que no existen en serie.',
  },
];

export function ProjectView({ onNavigate }: ProjectViewProps) {
  return (
    <div className="pt-16">
      {/* 1. Spacious Editorial Intro on Pure White */}
      <section
        id="proyecto"
        data-surface="light"
        className="relative bg-white text-black border-b border-black"
      >
        <SectionDivider
          title="El Proyecto"
          meta="Manifiesto de taller"
          surface="light"
        />

        <div className="w-full px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <div className="lg:col-span-7 relative">
              <BrushMarkX className="hidden sm:block absolute -top-6 right-0 w-10 h-10 opacity-90" />

              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E60000] font-bold">
                URBAN_WESTT / Madrid
              </p>

              <BrutalistReveal immediate>
                <h1 className="mt-4 font-display uppercase text-black leading-[0.92] tracking-[-0.03em] text-[clamp(2.75rem,6vw,5.25rem)]">
                  El Proyecto
                </h1>
              </BrutalistReveal>

              <div className="mt-10 space-y-6 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-800">
                <p>
                  <strong className="font-bold text-black">URBAN_WESTT</strong> nace en
                  Madrid como un laboratorio independiente de{' '}
                  <strong className="font-bold text-black">
                    moda urbana e intervención textil
                  </strong>{' '}
                  dirigido por <strong className="font-bold text-black">Albus Westt</strong>.
                  Frente a la producción acelerada en cadena, cada prenda parte de un{' '}
                  <strong className="font-bold text-black">patrón trabajado a mano</strong>{' '}
                  donde el volumen, la textura y el error controlado construyen el carácter
                  de la pieza.
                </p>
                <p>
                  El foco no está en replicar tendencias efímeras, sino en trasladar el rigor
                  del{' '}
                  <strong className="font-semibold text-black">
                    patronaje industrial y la alta costura
                  </strong>{' '}
                  a códigos streetwear crudos: acolchados gráficos, apliques sin rematar,
                  pespuntes visibles y siluetas pensadas para durar.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-10">
              <GarmentSilhouetteSketch
                surface="light"
                className="w-56 sm:w-64 h-auto opacity-90"
              />

              <div className="w-full max-w-sm border border-black p-6 space-y-4 font-mono text-xs bg-white">
                <div className="flex items-center justify-between border-b border-black pb-2.5">
                  <span className="uppercase tracking-wider text-neutral-500">Producción</span>
                  <strong className="text-[#E60000] uppercase">1 of 1 / Tirada corta</strong>
                </div>
                <div className="flex items-center justify-between border-b border-black/20 pb-2.5">
                  <span className="uppercase tracking-wider text-neutral-500">Ubicación</span>
                  <strong className="text-black uppercase">Taller Madrid</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-wider text-neutral-500">Técnica</span>
                  <strong className="text-black uppercase">Patrón e intervención</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <StitchRuleDivider surface="light" />

        {/* Large Documentary Workshop Photograph */}
        <div className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 bg-white">
          <figure className="relative border border-black bg-black overflow-visible">
            <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-900">
              <EditorialImage
                src={atelierWorkshopImg}
                alt="Mesa de corte y confección en el taller de moda urbana URBAN_WESTT en Madrid"
                fallbackTitle="TALLER URBAN_WESTT"
                fallbackMeta="MADRID / MESA DE CORTE"
                surface="dark"
                loading="eager"
                fetchPriority="high"
                width={1600}
                height={900}
                className="w-full h-full object-cover object-center grayscale contrast-115"
              />
            </div>

            <figcaption className="px-5 sm:px-8 py-4 bg-white text-black border-t border-black flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider">
              <span>Mesa de patronaje y confección manual — Taller Madrid</span>
              <span className="text-[#E60000] font-bold">ARCHIVO DOCUMENTAL</span>
            </figcaption>

            {/* Subtle red thread emerging from bottom-left corner of the workshop plate */}
            <svg
              viewBox="0 0 180 90"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none select-none hidden sm:block absolute left-10 -bottom-14 z-20 w-40 h-20 overflow-visible"
            >
              <path
                d="M10 0 C16 26, 48 22, 62 46 C76 68, 118 52, 168 78"
                stroke="#E60000"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="10" cy="2" r="2.2" fill="#E60000" />
            </svg>
          </figure>
        </div>
      </section>

      {/* 2. Philosophy, Materials & Technical Pattern Sketches on Deep Black */}
      <section
        data-surface="dark"
        className="bg-black text-white border-b border-white/25"
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32 space-y-20 lg:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E60000] font-bold">
                Por qué 1 of 1 y tiradas cortas
              </p>
              <BrutalistReveal>
                <h2 className="font-display uppercase text-white leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  Sin stock infinito ni copias en cadena
                </h2>
              </BrutalistReveal>
              <div className="space-y-5 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-300">
                <p>
                  Cada prenda <strong className="text-white font-semibold">1 of 1</strong>{' '}
                  se interviene una sola vez: los desgastes manuales, la posición de cada
                  parche y el ritmo del acolchado dependen del gesto en mesa y de los
                  retales seleccionados ese día.
                </p>
                <p>
                  Incluso en las piezas de catálogo, trabajamos en{' '}
                  <strong className="text-white font-semibold">
                    micro-series controladas
                  </strong>{' '}
                  bajo patronaje propio para garantizar control absoluto de costuras,
                  calidad del tejido y cero sobreproducción.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-start lg:justify-end">
              <div className="w-full max-w-md border border-white/25 p-6 sm:p-8 bg-neutral-950">
                <PatternDraftSketch surface="dark" className="w-full h-auto" />
              </div>
            </div>
          </div>

          <StitchRuleDivider surface="dark" />

          {/* Materials & Construction Pillars */}
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
                  Materia prima y construcción
                </p>
                <h3 className="mt-2 font-display uppercase text-2xl sm:text-3xl text-white tracking-tight">
                  Materiales de taller
                </h3>
              </div>
              <TailorShearsSketch
                surface="dark"
                className="hidden sm:block w-44 h-auto opacity-75"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {MATERIAL_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-white/25 p-7 sm:p-8 bg-black flex flex-col justify-between gap-5 hover:border-white transition-colors duration-200"
                >
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E60000]">
                    {pillar.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-neutral-300">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Black & White Contact Sheet (Tira de Proceso) on White */}
      <section
        data-surface="light"
        className="relative bg-white text-black border-b border-black"
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E60000] font-bold">
                Hoja de contactos / 35MM B&amp;W
              </p>
              <BrutalistReveal>
                <h2 className="mt-3 font-display uppercase text-black leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  Proceso de trabajo
                </h2>
              </BrutalistReveal>
              <p className="mt-4 text-sm sm:text-base text-neutral-800 leading-relaxed">
                Del papel kraft a la prenda terminada: cuatro instantes de taller que
                resumen cómo se construye cada pieza de{' '}
                <strong className="font-semibold text-black">URBAN_WESTT</strong>.
              </p>
            </div>

            <CircularAtelierStamp className="hidden sm:block w-24 h-24 lg:w-28 lg:h-28 -rotate-12 shrink-0" />
          </div>

          {/* Analog Film Contact Sheet Container */}
          <div className="border border-black bg-black text-white">
            {/* Top film strip metadata bar */}
            <div className="px-5 py-2.5 border-b border-white/25 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span>UW-400 B&amp;W / CONTACT SHEET</span>
              <span className="text-[#E60000] font-bold">ATELIER MADRID</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white/20 gap-[1px]">
              {CONTACT_SHEET_FRAMES.map((frame) => (
                <figure key={frame.code} className="bg-black p-4 sm:p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-400 tabular-nums">
                    <span className="text-[#E60000] font-bold">{frame.code}</span>
                    <span>35MM</span>
                  </div>

                  <div className="aspect-[4/3] w-full overflow-hidden border border-white/25 bg-neutral-900">
                    <EditorialImage
                      src={frame.src}
                      alt={frame.alt}
                      fallbackTitle={frame.stage}
                      fallbackMeta={frame.code}
                      surface="dark"
                      loading="lazy"
                      fetchPriority="low"
                      width={800}
                      height={600}
                      className={`w-full h-full ${frame.objectClass} transition-transform duration-500 hover:scale-[1.03]`}
                    />
                  </div>

                  <figcaption className="space-y-1.5">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                      {frame.stage}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
                      {frame.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Spacious Editorial Footer Actions */}
          <div className="mt-16 pt-12 border-t border-black flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="max-w-xl text-sm sm:text-base text-neutral-800 leading-relaxed">
              ¿Quieres ver las piezas disponibles o encargar una{' '}
              <strong className="font-semibold text-black">intervención a medida</strong>?
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('tienda', 'catalogo')}
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E60000] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:border-black transition-colors duration-150 whitespace-nowrap"
              >
                <MaterialSymbol name="checkroom" className="w-4 h-4 shrink-0" />
                <span>Explorar tienda</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre-mi')}
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-11 px-6 bg-white text-black hover:text-white font-mono text-xs uppercase tracking-wider border border-black transition-colors duration-150 whitespace-nowrap"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>Ver expediente</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
