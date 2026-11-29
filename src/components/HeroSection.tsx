import { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, HERO_LOOKS } from '../data/catalog';
import { BrutalistReveal } from './BrutalistReveal';
import { EditorialImage } from './EditorialImage';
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
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  const currentLook = HERO_LOOKS[activeLookIndex] ?? HERO_LOOKS[0];

  return (
    <section
      id="inicio"
      data-surface="dark"
      className="pt-16 bg-black text-white border-b border-white"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-6.5rem)] items-stretch">
        {/* Left editorial brand centerpiece with official liquid white logo */}
        <div className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white">
          <div className="px-5 sm:px-10 lg:px-14 pt-10 sm:pt-12 lg:pt-14 pb-10 sm:pb-12">
            <div className="flex items-start justify-between gap-6">
              <BrutalistReveal immediate>
                <div>
                  <h1 className="sr-only">
                    URBAN_WESTT — Moda urbana e intervención textil por Albus Westt
                  </h1>
                  <img
                    src={BRAND_ASSETS.logoWhite}
                    alt="URBAN WEST"
                    referrerPolicy="no-referrer"
                    className="w-[220px] sm:w-[290px] lg:w-[340px] h-auto object-contain select-none"
                  />
                </div>
              </BrutalistReveal>

              <img
                src={BRAND_ASSETS.caballoRed}
                alt="Emblema caballo rojo de URBAN_WESTT"
                referrerPolicy="no-referrer"
                className="hidden sm:block w-24 lg:w-32 h-auto object-contain shrink-0 select-none"
              />
            </div>

            <p className="mt-7 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-neutral-200 font-normal">
              Moda urbana y{' '}
              <strong className="text-white font-semibold">
                piezas intervenidas a mano
              </strong>{' '}
              por <strong className="text-white font-semibold">Albus Westt</strong>.
              Volúmenes escultóricos,{' '}
              <strong className="text-white font-semibold">felpa pesada</strong>, denim
              crudo y confección de taller en tiradas cortas.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#catalogo"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-12 px-7 bg-[#E60000] text-white hover:text-black font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border border-[#E60000] hover:border-white transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="checkroom" className="w-4 h-4 shrink-0" />
                <span>Ver catálogo</span>
              </a>
              <a
                href="#custom"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-12 px-7 bg-black text-white hover:text-black font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border border-white transition-all duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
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
              <p className="mt-1 text-white">Alba Romero Moral / Albus Westt</p>
            </div>
            <div className="px-5 sm:px-10 lg:px-14 py-5">
              <p className="text-neutral-400 uppercase tracking-wider">Producción</p>
              <p className="mt-1 text-white">Ediciones cortas y piezas 1 of 1</p>
            </div>
          </div>
        </div>

        {/* Right stark editorial studio stage showcasing the active garment cleanly */}
        <div
          data-surface="light"
          className="lg:col-span-5 flex flex-col bg-white text-black"
        >
          <div className="relative flex-1 min-h-[420px] sm:min-h-[520px] lg:min-h-0 overflow-hidden bg-white flex items-end justify-center">
            {/* Subtle architectural halftone chain-link texture */}
            <img
              src={BRAND_ASSETS.rejas}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-[0.08] mix-blend-multiply"
            />

            {/* Broken chain-link graphic corner accent */}
            <img
              src={BRAND_ASSETS.vallas}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none select-none absolute -top-6 -right-8 w-52 sm:w-60 h-auto opacity-20 mix-blend-multiply"
            />

            {/* Top-left SKU stamp */}
            <div className="absolute top-0 left-0 z-20 bg-black text-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest border-r border-b border-black tabular-nums">
              {currentLook.sku}
            </div>

            {/* Active garment cutout presented full-height with calibrated framing */}
            <motion.div
              key={currentLook.id}
              initial={{ y: 20, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full h-[420px] sm:h-[500px] lg:h-[540px] overflow-hidden"
            >
              <EditorialImage
                src={currentLook.image}
                alt={`${currentLook.title} de URBAN_WESTT por Albus Westt`}
                fallbackTitle={currentLook.title}
                fallbackMeta={currentLook.sku}
                surface="light"
                className={`w-full h-full ${currentLook.imageClassName}`}
              />
            </motion.div>
          </div>

          {/* Interactive look switcher bar */}
          <div className="border-t border-black bg-black text-white">
            <div className="px-4 sm:px-6 py-3 border-b border-white/20 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider">
              <span className="text-white font-semibold truncate">
                {currentLook.title}
              </span>
              <span className="text-neutral-400 truncate hidden sm:inline">
                {currentLook.note}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Prendas destacadas del archivo"
              className="grid grid-cols-2 sm:grid-cols-4 bg-white/20 gap-[1px]"
            >
              {HERO_LOOKS.map((look, index) => {
                const isActive = index === activeLookIndex;
                return (
                  <button
                    key={look.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveLookIndex(index)}
                    className={`h-10 px-2 font-mono text-[10px] uppercase tracking-wider transition-colors duration-150 whitespace-nowrap truncate ${
                      isActive
                        ? 'bg-[#E60000] text-white font-bold'
                        : 'bg-black text-neutral-300 hover:bg-white hover:text-black'
                    }`}
                  >
                    {look.label}
                  </button>
                );
              })}
            </div>
          </div>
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
