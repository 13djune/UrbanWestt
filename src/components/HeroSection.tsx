import { useLanguage } from '../context/LanguageContext';
import { BRAND_ASSETS } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';

export function HeroSection() {
  const { t } = useLanguage();

  const marqueeItems = [
    'URBAN_WESTT',
    '1 of 1',
    'URBAN_WESTT',
    'ALBUS WESTT',
    '1 of 1',
    t('INTERVENCIÓN TEXTIL', 'TEXTILE INTERVENTION'),
    'URBAN_WESTT',
    '1 of 1',
  ];

  return (
    <section
      id="inicio"
      data-surface="light"
      className="pt-16 bg-[#F4F1EA] text-[#111111] border-b border-[#111111]/25"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[620px] lg:max-h-[780px] items-stretch">
        {/* Left editorial typography grid — airy raw cream canvas + expressive brutalist display */}
        <div className="lg:col-span-7 relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#111111]/25">
          <div className="px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-20">
            {/* Quiet unboxed atelier kicker + subtle handwritten accent */}
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-600">
                {t('Atelier Madrid / 1 of 1', 'Madrid Atelier / 1 of 1')}
              </span>
              <span className="font-hand text-2xl sm:text-[1.65rem] text-[#E60000] -rotate-1 select-none">
                {t('Intervenido a mano en taller', 'Hand-intervened in our atelier')}
              </span>
            </div>

            <BrutalistReveal immediate>
              <h1 className="uppercase leading-[0.88] tracking-[-0.03em] text-[clamp(3.2rem,7.6vw,6.8rem)]">
                <span className="font-display font-extrabold text-[#111111]">URBAN </span>
                <span className="font-condensed font-black tracking-[0.01em] uw-text-stroke-black">
                  WEST
                </span>
              </h1>
            </BrutalistReveal>

            <p className="mt-7 sm:mt-9 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed text-stone-700 font-normal">
              {t(
                <>
                  <strong className="text-[#111111] font-semibold">Moda urbana</strong> e{' '}
                  <strong className="text-[#111111] font-semibold">
                    intervención textil a mano
                  </strong>{' '}
                  por <strong className="text-[#111111] font-semibold">Albus Westt</strong>.{' '}
                  <strong className="text-[#111111] font-semibold">Felpa pesada</strong>,{' '}
                  <strong className="text-[#111111] font-semibold">denim crudo</strong> y{' '}
                  <strong className="text-[#111111] font-semibold">tiradas cortas</strong>.
                </>,
                <>
                  <strong className="text-[#111111] font-semibold">Streetwear</strong> &amp;{' '}
                  <strong className="text-[#111111] font-semibold">
                    hand-intervened pieces
                  </strong>{' '}
                  by <strong className="text-[#111111] font-semibold">Albus Westt</strong>.{' '}
                  <strong className="text-[#111111] font-semibold">Heavy fleece</strong>,{' '}
                  <strong className="text-[#111111] font-semibold">raw denim</strong>, and{' '}
                  <strong className="text-[#111111] font-semibold">small batches</strong>.
                </>
              )}
            </p>

            {/* CTAs: PEDIR CUSTOM in solid crimson + VER CATÁLOGO minimalist underlined text link */}
            <div className="mt-9 sm:mt-12 flex flex-wrap items-center gap-5 sm:gap-8">
              <a
                href="#custom"
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-12 px-7 sm:px-8 bg-[#E60000] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider border border-[#E60000] hover:border-[#111111] cursor-pointer select-none transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol
                  name="content_cut"
                  className="w-4 h-4 shrink-0 pointer-events-none"
                />
                <span className="pointer-events-none">
                  {t('Pedir custom', 'Request custom')}
                </span>
              </a>

              <a
                href="#catalogo"
                className="group inline-flex items-center justify-center h-12 px-4 text-[#111111] hover:text-[#E60000] font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer select-none transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="pb-1 border-b border-[#111111] group-hover:border-[#E60000] transition-colors duration-150 pointer-events-none">
                  {t('Ver catálogo', 'Explore catalog')}
                </span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 border-t border-[#111111]/20 bg-[#FAF8F4]/70 font-mono text-[11px] sm:text-xs">
            <div className="px-6 sm:px-12 lg:px-16 py-4 sm:py-5 border-r border-[#111111]/20">
              <p className="text-stone-500 uppercase tracking-wider">
                {t('Dirección y taller', 'Direction & Atelier')}
              </p>
              <p className="mt-1 text-[#111111]">
                <strong className="font-semibold text-[#111111]">Alba Romero Moral</strong> /
                Albus Westt
              </p>
            </div>
            <div className="px-6 sm:px-12 lg:px-16 py-4 sm:py-5">
              <p className="text-stone-500 uppercase tracking-wider">
                {t('Producción', 'Production')}
              </p>
              <p className="mt-1 text-[#111111]">
                {t(
                  <>
                    <strong className="font-semibold text-[#111111]">Ediciones cortas</strong> y{' '}
                    <strong className="font-semibold text-[#111111]">piezas 1 of 1</strong>
                  </>,
                  <>
                    <strong className="font-semibold text-[#111111]">Small batches</strong> &amp;{' '}
                    <strong className="font-semibold text-[#111111]">1 of 1 pieces</strong>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Right editorial layered plate: warm sand paper + subtle wire fence + B&W model cutout */}
        <div
          data-surface="light"
          className="lg:col-span-5 relative overflow-hidden bg-[#EAE5DA] text-[#111111] min-h-[340px] sm:min-h-[420px] lg:min-h-0 flex items-end justify-center"
        >
          {/* Quiet corner registration label */}
          <span className="pointer-events-none select-none absolute top-3 left-3 z-20 bg-[#FAF8F4]/90 border border-[#111111]/25 text-[#111111] font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5">
            FIG. 01 / AW-26
          </span>

          {/* Layer 1: Subtle chain-link texture blended softly into raw sand paper */}
          <img
            src={BRAND_ASSETS.vallas}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.06] opacity-25 mix-blend-multiply pointer-events-none select-none"
          />

          {/* Layer 2: High-contrast B&W streetwear model cutout */}
          <img
            src={BRAND_ASSETS.heroModelBw}
            alt={t(
              'Modelo con chaqueta urbana estructurada en blanco y negro frente a valla metálica',
              'Model wearing structured black and white streetwear jacket in front of wire fence'
            )}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="relative z-10 h-[96%] max-h-[620px] w-auto max-w-[92%] object-contain object-bottom mix-blend-multiply grayscale contrast-125 pointer-events-none select-none"
          />

          {/* Layer 3: White URBAN WEST typographic mark overlaid across the dark jacket */}
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="URBAN WEST"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute z-20 left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[54%] sm:w-[48%] lg:w-[58%] max-w-[260px] h-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] pointer-events-none select-none"
          />
        </div>
      </div>

      {/* Sleek charcoal ink marquee ticker (anchors the urban brutalist rhythm without loud visual load) */}
      <div
        aria-hidden="true"
        data-surface="dark"
        className="uw-marquee-wrap overflow-hidden border-t border-[#111111] bg-[#161616] text-[#F4F1EA] py-2.5 select-none"
      >
        <div className="uw-marquee-track font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {marqueeItems.map((item, idx) => (
                <span key={`${dup}-${idx}-${item}`} className="inline-flex items-center">
                  <span className="px-5">{item}</span>
                  <span className="text-[#E60000] font-bold">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
