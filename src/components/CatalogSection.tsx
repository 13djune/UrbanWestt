import { useMemo, useState } from 'react';
import { CATALOG_CATEGORIES, formatEur } from '../data/catalog';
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
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <BrutalistReveal>
                <h2 className="font-display uppercase text-white leading-[0.95] tracking-[-0.02em] text-3xl sm:text-5xl">
                  Catálogo
                </h2>
              </BrutalistReveal>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-xl">
                <strong className="text-white font-semibold">Tiradas cortas</strong> y{' '}
                <strong className="text-white font-semibold">piezas únicas 1 of 1</strong>.
                Pulsa cualquier prenda para ver sus{' '}
                <strong className="text-white font-semibold">
                  detalles, medidas y elegir talla
                </strong>
                .
              </p>
            </div>

            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-400 tabular-nums shrink-0">
              <MaterialSymbol name="grid_view" className="w-3.5 h-3.5 text-[#E60000]" />
              <span>
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'pieza' : 'piezas'}
              </span>
            </p>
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
                  className={`h-10 px-4 font-mono text-xs uppercase tracking-wider border transition-colors duration-150 active:scale-[0.96] active:translate-y-[1px] whitespace-nowrap shrink-0 ${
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

        {/* Continuous brutalist 1px hairline grid with clean studio plates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-white/25 gap-[1px]">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              data-interactive="true"
              onClick={() => onSelectProduct(product)}
              className="group relative bg-black flex flex-col justify-between cursor-pointer transition-colors duration-200 hover:bg-neutral-950"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProduct(product);
                }}
                aria-label={`Ver detalles de ${product.name}`}
                className="w-full text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-[#E60000]"
              >
                {/* Clean pure white 1:1 studio stage */}
                <div className="relative aspect-square w-full overflow-hidden bg-white border-b border-white/20">
                  {/* Primary garment photo */}
                  <div
                    className={`w-full h-full transition-[transform,opacity] duration-300 ease-out ${
                      product.secondaryImage
                        ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                        : 'group-hover:scale-[1.04]'
                    }`}
                  >
                    <EditorialImage
                      src={product.image}
                      alt={`${product.name} de URBAN_WESTT`}
                      fallbackTitle={product.name}
                      fallbackMeta={product.sku}
                      surface="light"
                      className={`w-full h-full ${
                        product.imageClassName ?? 'object-cover object-center'
                      }`}
                    />
                  </div>

                  {/* Secondary angle hover reveal when available */}
                  {product.secondaryImage && (
                    <div className="absolute inset-0 w-full h-full opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:opacity-100 group-hover:scale-[1.03]">
                      <EditorialImage
                        src={product.secondaryImage}
                        alt={`Segunda vista de ${product.name}`}
                        fallbackTitle={product.name}
                        fallbackMeta={product.sku}
                        surface="light"
                        className={`w-full h-full ${
                          product.secondaryImageClassName ?? 'object-cover object-center'
                        }`}
                      />
                    </div>
                  )}

                  {product.isOneOfOne && (
                    <span className="absolute top-0 left-0 z-10 bg-[#E60000] text-white font-mono text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 border-r border-b border-black">
                      1 OF 1
                    </span>
                  )}

                  {product.gallery.length > 1 && (
                    <span className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 bg-black/85 text-white font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 tabular-nums">
                      <MaterialSymbol name="photo_library" className="w-3 h-3" />
                      <span>{product.gallery.length}</span>
                    </span>
                  )}
                </div>

                <div className="relative p-5 flex flex-col justify-between flex-1 gap-5 w-full transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-600 transition-colors duration-200">
                      <span className="truncate">{product.category}</span>
                      <span className="tabular-nums shrink-0">{product.gsm}</span>
                    </div>

                    <h3 className="mt-2 font-sans text-base sm:text-lg font-semibold text-white group-hover:text-black leading-snug transition-transform duration-200 group-hover:translate-x-1">
                      {product.name}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-white/15 group-hover:border-black/25 flex items-center justify-between gap-3 font-mono text-xs transition-colors duration-200">
                    <span className="text-sm font-semibold text-white group-hover:text-black tabular-nums transition-colors duration-200">
                      {formatEur(product.priceEur)}
                    </span>
                    <span className="uppercase tracking-wider text-neutral-400 group-hover:text-[#E60000] tabular-nums transition-colors duration-200">
                      {product.sizes.length === 1
                        ? product.sizes[0]
                        : product.sizes.join(' / ')}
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
