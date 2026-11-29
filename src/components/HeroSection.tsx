import { BRAND_ASSETS } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';

const MARQUEE_ITEMS = [
  'URBAN_WESTT',
  '1 of 1',
  'URBAN_WESTT',
  'ALBUS WESTT',
  '1 of 1',
  'INTERVENCIÓN TEXTIL',
  'URBAN_WESTT',
  '1 of 1',
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      data-surface="dark"
      className="pt-16 bg-black text-white border-b border-black"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[640px] lg:max-h-[820px] items-stretch">
        {/* Left editorial typography grid — generous negative space */}
        <div className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white">
          <div className="px-6 sm:px-12 lg:px-16 pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 lg:pb-20">
            <BrutalistReveal immediate>
              <h1 className="font-display uppercase text-white leading-[0.9] tracking-[-0.03em] text-[clamp(3rem,7vw,6.25rem)]">
                URBAN WEST
              </h1>
            </BrutalistReveal>

            <p className="mt-7 sm:mt-9 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-200 font-normal">
              Moda urbana y{' '}
              <strong className="text-white font-semibold">
                piezas intervenidas a mano
              </strong>{' '}
              por <strong className="text-white font-semibold">Albus Westt</strong>.
              Volúmenes escultóricos,{' '}
              <strong className="text-white font-semibold">felpa pesada</strong>,{' '}
              <strong className="text-white font-semibold">denim crudo</strong> y
              confección de taller en{' '}
              <strong className="text-white font-semibold">tiradas cortas</strong>.
            </p>

            {/* CTAs: PEDIR CUSTOM in solid crimson + VER CATÁLOGO minimalist underlined text link */}
            <div className="mt-9 sm:mt-12 flex flex-wrap items-center gap-7 sm:gap-10">
              <a
                href="#custom"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-12 px-7 sm:px-8 bg-[#E60000] text-white hover:text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider border border-[#E60000] hover:border-white transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="content_cut" className="w-4 h-4 shrink-0" />
                <span>Pedir custom</span>
              </a>

              <a
                href="#catalogo"
                className="inline-flex items-center pb-1 border-b border-white text-white hover:text-[#E60000] hover:border-[#E60000] font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Ver catálogo
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 border-t border-white/25 font-mono text-[11px] sm:text-xs">
            <div className="px-6 sm:px-12 lg:px-16 py-4 sm:py-5 border-r border-white/25">
              <p className="text-neutral-400 uppercase tracking-wider">
                Dirección y taller
              </p>
              <p className="mt-1 text-white">
                <strong className="font-semibold text-white">Alba Romero Moral</strong> /
                Albus Westt
              </p>
            </div>
            <div className="px-6 sm:px-12 lg:px-16 py-4 sm:py-5">
              <p className="text-neutral-400 uppercase tracking-wider">Producción</p>
              <p className="mt-1 text-white">
                <strong className="font-semibold text-white">Ediciones cortas</strong> y{' '}
                <strong className="font-semibold text-white">piezas 1 of 1</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Right editorial layered plate: wire fence backdrop + B&W high-contrast model cutout + white URBAN WEST logo across chest */}
        <div
          data-surface="light"
          className="lg:col-span-5 relative overflow-hidden bg-white text-black min-h-[340px] sm:min-h-[420px] lg:min-h-0 flex items-end justify-center"
        >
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

          {/* Layer 2: High-contrast B&W streetwear model cutout (white studio backdrop multiplied out over wire fence) */}
          <img
            src={BRAND_ASSETS.heroModelBw}
            alt="Modelo con chaqueta urbana estructurada en blanco y negro frente a valla metálica"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="relative z-10 h-[96%] max-h-[620px] w-auto max-w-[92%] object-contain object-bottom mix-blend-multiply grayscale contrast-125 pointer-events-none select-none"
          />

          {/* Layer 3: White URBAN WEST typographic mark overlaid across the model's chest */}
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="Logo URBAN WEST en blanco"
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
              {MARQUEE_ITEMS.map((item, idx) => (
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
