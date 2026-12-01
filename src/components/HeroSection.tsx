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
      data-surface="dark"
      className="pt-16 bg-black text-white border-b border-black"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[640px] lg:max-h-[820px] items-stretch">
        {/* Left editorial typography grid — generous negative space + expressive font pairing */}
        <div className="lg:col-span-7 relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white">
          {/* Technical registration crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute top-5 right-6 font-mono text-xs text-white/40"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute bottom-20 right-6 font-mono text-xs text-[#E60000]"
          >
            +
          </span>

          <div className="px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-20">
            {/* Technical atelier tag + handwritten crimson annotation */}
            <div className="mb-4 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 border border-white/35 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                <span className="w-1.5 h-1.5 bg-[#E60000]" />
                <span>{t('ATELIER MADRID // 1 OF 1', 'MADRID ATELIER // 1 OF 1')}</span>
              </span>
              <span className="font-hand text-2xl sm:text-[1.7rem] text-[#E60000] -rotate-2 select-none">
                {t('Intervenido a mano en taller', 'Hand-intervened in our atelier')}
              </span>
            </div>

            <BrutalistReveal immediate>
              <h1 className="uppercase leading-[0.88] tracking-[-0.03em] text-[clamp(3.2rem,7.6vw,6.8rem)]">
                <span className="font-display font-extrabold text-white">URBAN </span>
                <span className="font-condensed font-black tracking-[0.01em] uw-text-stroke-white">
                  WEST
                </span>
              </h1>
            </BrutalistReveal>

            <p className="mt-7 sm:mt-9 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-300 font-normal">
              {t(
                <>
                  <strong className="text-white font-semibold">Moda urbana</strong> e{' '}
                  <strong className="text-white font-semibold">
                    intervención textil a mano
                  </strong>{' '}
                  por <strong className="text-white font-semibold">Albus Westt</strong>.{' '}
                  <strong className="text-white font-semibold">Felpa pesada</strong>,{' '}
                  <strong className="text-white font-semibold">denim crudo</strong> y{' '}
                  <strong className="text-white font-semibold">tiradas cortas</strong>.
                </>,
                <>
                  <strong className="text-white font-semibold">Streetwear</strong> &amp;{' '}
                  <strong className="text-white font-semibold">
                    hand-intervened pieces
                  </strong>{' '}
                  by <strong className="text-white font-semibold">Albus Westt</strong>.{' '}
                  <strong className="text-white font-semibold">Heavy fleece</strong>,{' '}
                  <strong className="text-white font-semibold">raw denim</strong>, and{' '}
                  <strong className="text-white font-semibold">small batches</strong>.
                </>
              )}
            </p>

            {/* CTAs: PEDIR CUSTOM in solid crimson + VER CATÁLOGO minimalist underlined text link */}
            <div className="mt-9 sm:mt-12 flex flex-wrap items-center gap-5 sm:gap-8">
              <a
                href="#custom"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-12 px-7 sm:px-8 bg-[#E60000] text-white hover:text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider border border-[#E60000] hover:border-white cursor-pointer select-none transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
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
                className="group inline-flex items-center justify-center h-12 px-4 text-white hover:text-[#E60000] font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider cursor-pointer select-none transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="pb-1 border-b border-white group-hover:border-[#E60000] transition-colors duration-150 pointer-events-none">
                  {t('Ver catálogo', 'Explore catalog')}
                </span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 border-t border-white/25 font-mono text-[11px] sm:text-xs">
            <div className="px-6 sm:px-12 lg:px-16 py-4 sm:py-5 border-r border-white/25">
              <p className="text-neutral-400 uppercase tracking-wider">
                {t('Dirección y taller', 'Direction & Atelier')}
              </p>
              <p className="mt-1 text-white">
                <strong className="font-semibold text-white">Alba Romero Moral</strong> /
                Albus Westt
              </p>
            </div>
            <div className="px-6 sm:px-12 lg:px-16 py-4 sm:py-5">
              <p className="text-neutral-400 uppercase tracking-wider">
                {t('Producción', 'Production')}
              </p>
              <p className="mt-1 text-white">
                {t(
                  <>
                    <strong className="font-semibold text-white">Ediciones cortas</strong> y{' '}
                    <strong className="font-semibold text-white">piezas 1 of 1</strong>
                  </>,
                  <>
                    <strong className="font-semibold text-white">Small batches</strong> &amp;{' '}
                    <strong className="font-semibold text-white">1 of 1 pieces</strong>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Right editorial layered plate: wire fence backdrop + B&W high-contrast model cutout + white URBAN WEST logo across chest */}
        <div
          data-surface="light"
          className="lg:col-span-5 relative overflow-hidden bg-white text-black min-h-[340px] sm:min-h-[420px] lg:min-h-0 flex items-end justify-center"
        >
          {/* Corner technical registration label */}
          <span className="pointer-events-none select-none absolute top-3 left-3 z-20 bg-black text-white font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5">
            FIG. 01 // AW-26
          </span>

          {/* Layer 1: Chain-link & wire fence texture */}
          <img
            src={BRAND_ASSETS.vallas}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.08] opacity-45 pointer-events-none select-none"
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

          {/* Layer 3: White URBAN WEST typographic mark overlaid across the model's chest */}
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="URBAN WEST"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute z-20 left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[54%] sm:w-[48%] lg:w-[58%] max-w-[260px] h-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] pointer-events-none select-none"
          />
        </div>
      </div>

      {/* Thicker brutalist kinetic crimson marquee strip separated by double bars */}
      <div
        aria-hidden="true"
        className="uw-marquee-wrap overflow-hidden border-t border-black bg-[#E60000] text-white py-3.5 sm:py-4 select-none"
      >
        <div className="uw-marquee-track font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {marqueeItems.map((item, idx) => (
                <span key={`${dup}-${idx}-${item}`} className="inline-flex items-center">
                  <span className="px-5">{item}</span>
                  <span className="text-white/90 font-bold">//</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
