import { BRAND_ASSETS } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';

const MARQUEE_ITEMS = [
  'URBAN_WESTT',
  'ALBUS WESTT',
  'PUFFER TELARAÑA',
  'SERIE ARK',
  'ALTA COSTURA',
  'PATRONAJE INDUSTRIAL',
  'PIEZAS 1 OF 1',
  'INTERVENCIÓN TEXTIL',
  'MADRID',
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      data-surface="dark"
      className="pt-16 bg-black text-white border-b border-white"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-6.5rem)] items-stretch">
        {/* Left editorial typography grid — URBAN WEST written boldly */}
        <div className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white">
          <div className="px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-14">
            <BrutalistReveal immediate>
              <h1 className="font-display uppercase text-white leading-[0.9] tracking-[-0.03em] text-[clamp(3rem,7.2vw,6.5rem)]">
                URBAN WEST
              </h1>
            </BrutalistReveal>

            <p className="mt-7 sm:mt-9 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-200 font-normal">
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

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-12 px-7 bg-[#E60000] text-white hover:text-black font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border border-[#E60000] hover:border-white transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="checkroom" className="w-4 h-4 shrink-0" />
                <span>Ver catálogo</span>
              </a>
              <a
                href="#custom"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-12 px-7 bg-black text-white hover:text-black font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border border-white transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="content_cut" className="w-4 h-4 shrink-0" />
                <span>Pedir custom</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-white/25 font-mono text-xs">
            <div className="px-5 sm:px-10 lg:px-14 py-5 border-b sm:border-b-0 sm:border-r border-white/25">
              <p className="text-neutral-400 uppercase tracking-wider">
                Dirección y taller
              </p>
              <p className="mt-1 text-white">
                <strong className="font-semibold text-white">Alba Romero Moral</strong> /
                Albus Westt
              </p>
            </div>
            <div className="px-5 sm:px-10 lg:px-14 py-5">
              <p className="text-neutral-400 uppercase tracking-wider">Producción</p>
              <p className="mt-1 text-white">
                <strong className="font-semibold text-white">Ediciones cortas</strong> y{' '}
                <strong className="font-semibold text-white">piezas 1 of 1</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Right visual plate — black URBAN WEST logo centered inside softer chain-link fence opening */}
        <div
          data-surface="light"
          className="lg:col-span-5 relative overflow-hidden bg-white text-black min-h-[380px] sm:min-h-[460px] lg:min-h-0 flex items-center justify-center"
        >
          <img
            src={BRAND_ASSETS.vallas}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center translate-x-[4%] scale-[1.12] opacity-35 pointer-events-none select-none"
          />
          <img
            src={BRAND_ASSETS.logoBlack}
            alt="Logo URBAN WEST en negro sobre fondo de valla"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="relative z-10 w-[40%] sm:w-[42%] max-w-[225px] h-auto object-contain select-none"
          />
        </div>
      </div>

      {/* Brutalist kinetic atelier marquee strip */}
      <div
        aria-hidden="true"
        className="uw-marquee-wrap overflow-hidden border-t border-white bg-[#E60000] text-white py-2.5 select-none"
      >
        <div className="uw-marquee-track font-mono text-xs font-bold uppercase tracking-[0.18em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center">
                  <span className="px-5">{item}</span>
                  <span className="text-black font-normal">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
