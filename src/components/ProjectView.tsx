import atelierStitchingImg from '../assets/images/atelier_stitching_bw_1795990379049.jpg';
import atelierWorkshopImg from '../assets/images/atelier_workshop_wide_1795990378464.jpg';
import { useLanguage } from '../context/LanguageContext';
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

export function ProjectView({ onNavigate }: ProjectViewProps) {
  const { t } = useLanguage();

  const contactSheetFrames = [
    {
      code: '01A',
      stage: t('Patronaje y mesa de corte', 'Patternmaking & cutting table'),
      caption: t(
        <>
          <strong className="text-white font-semibold">Papel kraft</strong> y corte manual
          sin moldes estándar.
        </>,
        <>
          <strong className="text-white font-semibold">Kraft paper</strong> drafting and
          hand cutting without standard blocks.
        </>
      ),
      src: atelierWorkshopImg,
      alt: t(
        'Mesa de patronaje y corte en el taller de URBAN_WESTT en Madrid',
        'Patternmaking and cutting table at the URBAN_WESTT atelier in Madrid'
      ),
      objectClass: 'object-cover object-center grayscale contrast-125',
    },
    {
      code: '02A',
      stage: t('Intervención y pespunte', 'Intervention & topstitching'),
      caption: t(
        <>
          <strong className="text-white font-semibold">Denim crudo</strong>, costura
          industrial Juki y tiza de sastre.
        </>,
        <>
          <strong className="text-white font-semibold">Raw denim</strong> patches, Juki
          industrial stitching, and tailor chalk.
        </>
      ),
      src: atelierStitchingImg,
      alt: t(
        'Manos fijando patchwork de denim crudo bajo máquina de coser industrial',
        'Hands pinning raw denim patchwork under an industrial sewing machine'
      ),
      objectClass: 'object-cover object-center grayscale contrast-125',
    },
    {
      code: '03A',
      stage: t('Acolchado escultórico', 'Sculptural quilting'),
      caption: t(
        <>
          Relieves en <strong className="text-white font-semibold">telaraña 3D</strong> y
          volúmenes propios en espalda.
        </>,
        <>
          <strong className="text-white font-semibold">3D spiderweb</strong> relief
          quilting and custom back volumes.
        </>
      ),
      src: PRODUCT_IMAGES.pufferBack,
      alt: t(
        'Detalle de espalda acolchada en telaraña de la chaqueta Puffer de URBAN_WESTT',
        'Spiderweb quilted back detail of the URBAN_WESTT Puffer Jacket'
      ),
      objectClass: 'object-cover object-[52%_20%] grayscale contrast-125',
    },
    {
      code: '04A',
      stage: t('Acabado final 1 of 1', 'Final 1 of 1 finish'),
      caption: t(
        <>
          Revisión de <strong className="text-white font-semibold">costuras vistas</strong>{' '}
          y etiqueta numerada de taller.
        </>,
        <>
          Inspection of <strong className="text-white font-semibold">exposed seams</strong>{' '}
          and numbered atelier tag.
        </>
      ),
      src: PRODUCT_IMAGES.chandalArkTop,
      alt: t(
        'Acabado final de prenda urbana intervenida a mano por Albus Westt',
        'Final finish of hand-intervened streetwear garment by Albus Westt'
      ),
      objectClass: 'object-cover object-center grayscale contrast-125',
    },
  ];

  const materialPillars = [
    {
      title: t('Felpa pesada 460 - 500 GSM', 'Heavyweight fleece 460 - 500 GSM'),
      detail: t(
        <>
          <strong className="text-[#111111] font-semibold">Algodón de alto gramaje</strong>{' '}
          con caída arquitectónica para soportar bordados densos y desgaste sin deformarse.
        </>,
        <>
          <strong className="text-[#111111] font-semibold">High-density cotton</strong> with
          architectural drape built to hold dense embroidery and distressing.
        </>
      ),
    },
    {
      title: t('Denim crudo y lonas técnicas', 'Raw denim & technical canvas'),
      detail: t(
        <>
          <strong className="text-[#111111] font-semibold">Tejidos rígidos</strong> que
          evolucionan con el uso, con costuras vistas y paneles deshilachados a mano.
        </>,
        <>
          <strong className="text-[#111111] font-semibold">Rigid fabrics</strong> that age with
          wear, finished with exposed seams and hand-frayed panels.
        </>
      ),
    },
    {
      title: t('Acolchados y volúmenes propios', 'Custom quilting & volumes'),
      detail: t(
        <>
          Guata y pespunte trazados directo sobre el patrón para crear{' '}
          <strong className="text-[#111111] font-semibold">siluetas escultóricas</strong> fuera
          de serie.
        </>,
        <>
          Batting and stitching drafted directly on the pattern for{' '}
          <strong className="text-[#111111] font-semibold">sculptural silhouettes</strong>{' '}
          never mass-produced.
        </>
      ),
    },
  ];

  return (
    <div className="pt-16">
      {/* 1. Spacious Editorial Intro on Raw Cream */}
      <section
        id="proyecto"
        data-surface="light"
        className="relative bg-[#F4F1EA] text-[#111111] border-b border-[#111111]/25"
      >
        <SectionDivider
          title={t('El Proyecto', 'The Project')}
          meta={t('Manifiesto de taller', 'Atelier manifesto')}
          surface="light"
        />

        <div className="w-full px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <div className="lg:col-span-7 relative">
              <BrushMarkX className="hidden sm:block absolute -top-6 right-0 w-10 h-10 opacity-85" />

              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E60000] font-bold">
                  URBAN_WESTT / Madrid
                </p>
                <span className="font-hand text-2xl text-stone-600">
                  {t('Patronaje propio y costura vista', 'In-house patternmaking & exposed seams')}
                </span>
              </div>

              <BrutalistReveal immediate>
                <h1 className="mt-3 uppercase leading-[0.9] tracking-[-0.03em] text-[clamp(2.85rem,6.4vw,5.6rem)]">
                  <span className="font-display font-extrabold text-[#111111]">
                    {t('El', 'The')}{' '}
                  </span>
                  <span className="font-condensed font-black uw-text-stroke-black tracking-wide">
                    {t('Proyecto', 'Project')}
                  </span>
                </h1>
              </BrutalistReveal>

              <div className="mt-10 space-y-4 max-w-xl text-base sm:text-lg leading-relaxed text-stone-700">
                <p>
                  {t(
                    <>
                      <strong className="font-bold text-[#111111]">URBAN_WESTT</strong> es un
                      laboratorio madrileño de{' '}
                      <strong className="font-bold text-[#111111]">
                        moda urbana e intervención textil
                      </strong>{' '}
                      dirigido por{' '}
                      <strong className="font-bold text-[#111111]">Albus Westt</strong>. Cada
                      pieza nace de un{' '}
                      <strong className="font-bold text-[#111111]">patrón a mano</strong>, sin
                      producción en cadena.
                    </>,
                    <>
                      <strong className="font-bold text-[#111111]">URBAN_WESTT</strong> is a
                      Madrid laboratory for{' '}
                      <strong className="font-bold text-[#111111]">
                        streetwear and textile intervention
                      </strong>{' '}
                      led by <strong className="font-bold text-[#111111]">Albus Westt</strong>
                      . Every piece starts from a{' '}
                      <strong className="font-bold text-[#111111]">hand-drafted pattern</strong>
                      , never assembly lines.
                    </>
                  )}
                </p>
                <p>
                  {t(
                    <>
                      Llevamos el rigor del{' '}
                      <strong className="font-bold text-[#111111]">
                        patronaje industrial y la alta costura
                      </strong>{' '}
                      al streetwear: acolchados gráficos,{' '}
                      <strong className="font-bold text-[#111111]">apliques crudos</strong> y
                      pespuntes vistos hechos para durar.
                    </>,
                    <>
                      We bring{' '}
                      <strong className="font-bold text-[#111111]">
                        industrial patternmaking and haute couture
                      </strong>{' '}
                      rigor into streetwear: graphic quilting,{' '}
                      <strong className="font-bold text-[#111111]">raw appliqués</strong>, and
                      exposed topstitching built to last.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-10">
              <GarmentSilhouetteSketch
                surface="light"
                className="w-56 sm:w-64 h-auto opacity-85"
              />

              <div className="w-full max-w-sm border border-[#111111]/30 p-6 space-y-4 font-mono text-xs bg-[#FAF8F4] shadow-[4px_4px_0px_rgba(17,17,17,0.1)]">
                <div className="flex items-center justify-between border-b border-[#111111]/25 pb-2.5">
                  <span className="uppercase tracking-wider text-stone-500">
                    {t('Producción', 'Production')}
                  </span>
                  <strong className="text-[#E60000] uppercase">
                    {t('1 of 1 / Tirada corta', '1 of 1 / Small batch')}
                  </strong>
                </div>
                <div className="flex items-center justify-between border-b border-[#111111]/15 pb-2.5">
                  <span className="uppercase tracking-wider text-stone-500">
                    {t('Ubicación', 'Location')}
                  </span>
                  <strong className="text-[#111111] uppercase">
                    {t('Taller Madrid', 'Madrid Atelier')}
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="uppercase tracking-wider text-stone-500">
                    {t('Técnica', 'Technique')}
                  </span>
                  <strong className="text-[#111111] uppercase">
                    {t('Patrón e intervención', 'Pattern & intervention')}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <StitchRuleDivider surface="light" />

        {/* Large Documentary Workshop Photograph */}
        <div className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 bg-[#F4F1EA]">
          <figure className="relative border border-[#111111]/30 bg-[#181818] overflow-visible">
            <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-900">
              <EditorialImage
                src={atelierWorkshopImg}
                alt={t(
                  'Mesa de corte y confección en el taller de moda urbana URBAN_WESTT en Madrid',
                  'Cutting and sewing table at the URBAN_WESTT streetwear atelier in Madrid'
                )}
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

            <figcaption className="px-5 sm:px-8 py-4 bg-[#FAF8F4] text-[#111111] border-t border-[#111111]/25 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider">
              <span>
                {t(
                  'Mesa de patronaje y confección manual — Taller Madrid',
                  'Patternmaking and hand-construction table — Madrid Atelier'
                )}
              </span>
              <span className="text-[#E60000] font-bold">
                {t('ARCHIVO DOCUMENTAL', 'DOCUMENTARY ARCHIVE')}
              </span>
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

      {/* 2. Philosophy, Materials & Technical Pattern Sketches on Warm Sand */}
      <section
        data-surface="light"
        className="bg-[#EAE5DA] text-[#111111] border-b border-[#111111]/25"
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32 space-y-20 lg:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E60000] font-bold">
                {t(
                  'Por qué 1 of 1 y tiradas cortas',
                  'Why 1 of 1 and small batches'
                )}
              </p>
              <BrutalistReveal>
                <h2 className="uppercase leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  <span className="font-display font-extrabold text-[#111111]">
                    {t('Sin stock infinito ', 'No endless stock ')}
                  </span>
                  <span className="font-condensed font-black uw-text-stroke-black">
                    {t('ni copias en cadena', 'or mass copies')}
                  </span>
                </h2>
              </BrutalistReveal>
              <div className="space-y-4 max-w-xl text-sm sm:text-base leading-relaxed text-stone-700">
                <p>
                  {t(
                    <>
                      Cada pieza <strong className="text-[#111111] font-semibold">1 of 1</strong>{' '}
                      se interviene una sola vez: desgastes, parches y acolchados nacen del{' '}
                      <strong className="text-[#111111] font-semibold">gesto en mesa</strong> y
                      los retales del día.
                    </>,
                    <>
                      Each <strong className="text-[#111111] font-semibold">1 of 1</strong>{' '}
                      piece is intervened once: distressing, patches, and quilting follow
                      the <strong className="text-[#111111] font-semibold">table gesture</strong>{' '}
                      and day&apos;s offcuts.
                    </>
                  )}
                </p>
                <p>
                  {t(
                    <>
                      El catálogo se produce en{' '}
                      <strong className="text-[#111111] font-semibold">
                        micro-series controladas
                      </strong>{' '}
                      con patronaje propio y{' '}
                      <strong className="text-[#111111] font-semibold">
                        cero sobreproducción
                      </strong>
                      .
                    </>,
                    <>
                      Catalog pieces run in{' '}
                      <strong className="text-[#111111] font-semibold">
                        controlled micro-batches
                      </strong>{' '}
                      using in-house patterns and{' '}
                      <strong className="text-[#111111] font-semibold">
                        zero overproduction
                      </strong>
                      .
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-start lg:justify-end">
              <div className="w-full max-w-md border border-[#111111]/25 p-6 sm:p-8 bg-[#FAF8F4]">
                <PatternDraftSketch surface="light" className="w-full h-auto" />
              </div>
            </div>
          </div>

          <StitchRuleDivider surface="light" />

          {/* Materials & Construction Pillars */}
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone-600">
                  {t('Materia prima y construcción', 'Raw materials & construction')}
                </p>
                <h3 className="mt-2 font-display uppercase text-2xl sm:text-3xl text-[#111111] tracking-tight">
                  {t('Materiales de taller', 'Atelier Materials')}
                </h3>
              </div>
              <TailorShearsSketch
                surface="light"
                className="hidden sm:block w-28 h-auto opacity-85"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {materialPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border border-[#111111]/20 p-7 sm:p-8 bg-[#FAF8F4] flex flex-col justify-between gap-5 hover:border-[#111111] transition-colors duration-200"
                >
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E60000]">
                    {pillar.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-stone-700">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Black & White Contact Sheet (Tira de Proceso) on Raw Cream */}
      <section
        data-surface="light"
        className="relative bg-[#F4F1EA] text-[#111111] border-b border-[#111111]/25"
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E60000] font-bold">
                {t('Hoja de contactos / 35MM B&W', 'Contact sheet / 35MM B&W')}
              </p>
              <BrutalistReveal>
                <h2 className="mt-3 uppercase leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  <span className="font-display font-extrabold text-[#111111]">
                    {t('Proceso ', 'Workshop ')}
                  </span>
                  <span className="font-condensed font-black uw-text-stroke-black">
                    {t('de trabajo', 'Process')}
                  </span>
                </h2>
              </BrutalistReveal>
              <p className="mt-4 text-sm sm:text-base text-stone-700 leading-relaxed">
                {t(
                  <>
                    Del <strong className="font-semibold text-[#111111]">papel kraft</strong> a
                    la <strong className="font-semibold text-[#111111]">prenda numerada</strong>
                    : cuatro fases clave en taller.
                  </>,
                  <>
                    From <strong className="font-semibold text-[#111111]">kraft paper</strong> to{' '}
                    <strong className="font-semibold text-[#111111]">numbered garment</strong>:
                    four core workshop stages.
                  </>
                )}
              </p>
            </div>

            <CircularAtelierStamp className="hidden sm:block w-24 h-24 lg:w-28 lg:h-28 -rotate-12 shrink-0" />
          </div>

          {/* Analog 35mm Film Contact Sheet Container */}
          <div
            data-surface="dark"
            className="border border-[#111111] bg-[#161616] text-[#FAF8F4]"
          >
            {/* Top film strip metadata bar */}
            <div className="px-5 py-2.5 border-b border-white/20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span>UW-400 B&amp;W / CONTACT SHEET</span>
              <span className="text-[#E60000] font-bold">ATELIER MADRID</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white/15 gap-[1px]">
              {contactSheetFrames.map((frame) => (
                <figure key={frame.code} className="bg-[#161616] p-4 sm:p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-neutral-400 tabular-nums">
                    <span className="text-[#E60000] font-bold">{frame.code}</span>
                    <span>35MM</span>
                  </div>

                  <div className="aspect-[4/3] w-full overflow-hidden border border-white/20 bg-neutral-900">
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
          <div className="mt-16 pt-12 border-t border-[#111111]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="max-w-xl text-sm sm:text-base text-stone-700 leading-relaxed">
              {t(
                <>
                  ¿Quieres ver las piezas disponibles o encargar una{' '}
                  <strong className="font-semibold text-[#111111]">
                    intervención a medida
                  </strong>
                  ?
                </>,
                <>
                  Want to explore available garments or commission a{' '}
                  <strong className="font-semibold text-[#111111]">
                    bespoke textile intervention
                  </strong>
                  ?
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('tienda', 'catalogo')}
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E60000] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:border-[#111111] transition-colors duration-150 whitespace-nowrap"
              >
                <MaterialSymbol name="checkroom" className="w-4 h-4 shrink-0" />
                <span>{t('Explorar tienda', 'Explore store')}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre-mi')}
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#FAF8F4] text-[#111111] hover:text-white font-mono text-xs uppercase tracking-wider border border-[#111111] transition-colors duration-150 whitespace-nowrap"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>{t('Ver expediente', 'View dossier')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
