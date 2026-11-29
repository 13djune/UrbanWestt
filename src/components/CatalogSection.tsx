import { useMemo, useState } from 'react';
import { BRAND_ASSETS, CATALOG_CATEGORIES, formatEur } from '../data/catalog';
import { Product, ProductCategory } from '../types';
import { BrutalistReveal } from './BrutalistReveal';
import { EditorialImage } from './EditorialImage';
import { MaterialSymbol } from './MaterialSymbol';

interface CatalogSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function CatalogSection({ products, onSelectProduct }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'Todo' | ProductCategory>('Todo');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todo') return products;
    if (activeCategory === 'Piezas únicas 1 of 1') {
      return products.filter(
        (item) => item.isOneOfOne || item.category === 'Piezas únicas 1 of 1'
      );
    }
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <section
      id="catalogo"
      data-surface="dark"
      className="bg-black text-white border-b border-white"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top catalog header & filter strip */}
        <div className="px-5 sm:px-10 lg:px-14 pt-14 sm:pt-20 pb-8 border-b border-white/25">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <BrutalistReveal>
                <h2 className="font-display uppercase text-white leading-[0.95] tracking-[-0.02em] text-3xl sm:text-5xl">
                  Catálogo
                </h2>
              </BrutalistReveal>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-xl">
                <strong className="text-white font-semibold">Tiradas cortas</strong> y{' '}
                <strong className="text-white font-semibold">piezas únicas 1 of 1</strong>.
                Pulsa cualquier prenda para ver vistas de detalle, patrón y elegir talla.
              </p>
            </div>

            <div className="flex items-end gap-5 shrink-0">
              <img
                src={BRAND_ASSETS.caballoPixel}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="hidden md:block w-24 h-auto object-contain select-none"
              />
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-400 tabular-nums">
                <MaterialSymbol name="grid_view" className="w-3.5 h-3.5 text-[#E60000]" />
                <span>
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'pieza' : 'piezas'}
                </span>
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar catálogo por categoría"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-10 px-4 font-mono text-xs uppercase tracking-wider border transition-all duration-150 active:scale-[0.96] active:translate-y-[1px] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#E60000] text-white border-[#E60000]'
                      : 'bg-black text-white border-white/30 hover:border-white hover:bg-white hover:text-black'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous brutalist 1px hairline grid with balanced 4:5 studio plates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-white/25 gap-[1px]">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              data-interactive="true"
              onClick={() => onSelectProduct(product)}
              className="group relative bg-black flex flex-col justify-between cursor-pointer transition-colors duration-200 hover:bg-neutral-950 active:scale-[0.985]"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProduct(product);
                }}
                aria-label={`Ver ficha técnica de ${product.name}`}
                className="w-full text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-[#E60000]"
              >
                {/* Calibrated 4:5 pure white gallery plate for full-presence cutout display */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-white border-b border-white/20">
                  {/* Subtle drafting crosshair lines */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-black/[0.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/[0.05]"
                  />

                  {/* Primary garment photo */}
                  <div
                    className={`w-full h-full transition-all duration-300 ease-out ${
                      product.secondaryImage
                        ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                        : 'group-hover:scale-[1.05]'
                    }`}
                  >
                    <EditorialImage
                      src={product.image}
                      alt={`${product.name} de URBAN_WESTT`}
                      fallbackTitle={product.name}
                      fallbackMeta={product.sku}
                      surface="light"
                      className={`w-full h-full ${
                        product.imageClassName ?? 'object-contain p-4'
                      }`}
                    />
                  </div>

                  {/* Secondary angle hover reveal when available */}
                  {product.secondaryImage && (
                    <div className="absolute inset-0 w-full h-full opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-[1.03]">
                      <EditorialImage
                        src={product.secondaryImage}
                        alt={`Segunda vista de ${product.name}`}
                        fallbackTitle={product.name}
                        fallbackMeta={product.sku}
                        surface="light"
                        className={`w-full h-full ${
                          product.secondaryImageClassName ?? 'object-contain p-4'
                        }`}
                      />
                    </div>
                  )}

                  {product.isOneOfOne && (
                    <span className="absolute top-0 left-0 z-10 bg-[#E60000] text-white font-mono text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 border-r border-b border-black">
                      1 OF 1
                    </span>
                  )}

                  {product.isOneOfOne && (
                    <img
                      src={BRAND_ASSETS.specialTag}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none select-none absolute top-2.5 right-2.5 z-10 w-12 h-auto rotate-[8deg] mix-blend-multiply transition-transform duration-200 group-hover:rotate-[2deg] group-hover:scale-105"
                    />
                  )}

                  {product.gallery.length > 1 && (
                    <span className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 bg-black/85 text-white font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 tabular-nums group-hover:opacity-0 transition-opacity duration-150">
                      <MaterialSymbol name="photo_library" className="w-3 h-3" />
                      <span>{product.gallery.length}</span>
                    </span>
                  )}

                  {/* Quick hover action strip sliding up cleanly along bottom of image */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 z-20 bg-[#E60000] text-white font-mono text-[11px] font-bold uppercase tracking-widest px-4 py-2.5 flex items-center justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-out"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MaterialSymbol name="visibility" className="w-3.5 h-3.5" />
                      <span>Abrir ficha</span>
                    </span>
                    <span className="tabular-nums">{product.sku}</span>
                  </div>
                </div>

                <div className="relative p-5 flex flex-col justify-between flex-1 gap-5 w-full transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-600 transition-colors duration-200">
                      <span className="truncate">{product.category}</span>
                      <span className="tabular-nums shrink-0">{product.gsm}</span>
                    </div>

                    <h3 className="mt-2 font-sans text-base sm:text-lg font-semibold text-white group-hover:text-black leading-snug transition-all duration-200 group-hover:translate-x-1">
                      {product.name}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-white/15 group-hover:border-black/25 flex items-center justify-between gap-3 font-mono text-xs transition-colors duration-200">
                    <span className="text-sm font-semibold text-white group-hover:text-black tabular-nums transition-colors duration-200">
                      {formatEur(product.priceEur)}
                    </span>
                    <span className="inline-flex items-center gap-1 uppercase tracking-wider text-neutral-400 group-hover:text-[#E60000] font-semibold transition-all duration-200 group-hover:-translate-x-0.5">
                      <MaterialSymbol name="visibility" className="w-3.5 h-3.5" />
                      <span>Ver ficha</span>
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="uw-seam-bar absolute bottom-0 left-0 right-0 h-[3px] bg-[#E60000]"
                  />
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
