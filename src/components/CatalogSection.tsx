import { useEffect, useMemo, useRef, useState } from 'react';
import { CATALOG_CATEGORIES, formatEur } from '../data/catalog';
import { Product, ProductCategory } from '../types';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

interface CatalogSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

interface LazyProductImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackMeta: string;
  className: string;
}

function getMobileWebpSrc(src: string): string | undefined {
  if (!src.endsWith('.webp') || src.endsWith('-sm.webp')) {
    return undefined;
  }
  return `${src.slice(0, -5)}-sm.webp`;
}

function LazyProductImage({
  src,
  alt,
  fallbackTitle,
  fallbackMeta,
  className,
}: LazyProductImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const mobileSrc = getMobileWebpSrc(src);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col justify-between p-4 bg-neutral-100 text-black"
      >
        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
          {fallbackMeta}
        </span>
        <span className="font-display text-sm sm:text-base uppercase tracking-tight leading-tight">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      srcSet={mobileSrc ? `${mobileSrc} 560w, ${src} 1000w` : undefined}
      alt={alt}
      width={800}
      height={800}
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`w-full h-full ${className} transition-opacity duration-300 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}

interface CatalogProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

function CatalogProductCard({ product, onSelect }: CatalogProductCardProps) {
  const [shouldLoadSecondary, setShouldLoadSecondary] = useState(false);

  const triggerSecondaryLoad = () => {
    if (product.secondaryImage && !shouldLoadSecondary) {
      setShouldLoadSecondary(true);
    }
  };

  return (
    <article
      data-interactive="true"
      onClick={() => onSelect(product)}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          triggerSecondaryLoad();
        }
      }}
      onFocus={triggerSecondaryLoad}
      className="uw-lazy-card group relative bg-black border border-white/25 flex flex-col justify-between cursor-pointer transition-colors duration-200 hover:border-white"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(product);
        }}
        aria-label={`Ver detalles de ${product.name}`}
        className="w-full text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-[#E60000]"
      >
        {/* Pure white 1:1 studio stage with native lazy-loaded product photography */}
        <div className="relative aspect-square w-full overflow-hidden bg-neutral-100 border-b border-white/25">
          <div
            className={`w-full h-full bg-white transition-[transform,opacity] duration-300 ease-out ${
              product.secondaryImage
                ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
                : 'group-hover:scale-[1.04]'
            }`}
          >
            <LazyProductImage
              src={product.image}
              alt={`${product.name} de URBAN_WESTT`}
              fallbackTitle={product.name}
              fallbackMeta={product.sku}
              className={product.imageClassName ?? 'object-cover object-center'}
            />
          </div>

          {/* Secondary hover angle mounted on demand only on pointer hover/focus */}
          {product.secondaryImage && shouldLoadSecondary && (
            <div className="absolute inset-0 w-full h-full bg-white opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:opacity-100 group-hover:scale-[1.03]">
              <LazyProductImage
                src={product.secondaryImage}
                alt={`Segunda vista de ${product.name}`}
                fallbackTitle={product.name}
                fallbackMeta={product.sku}
                className={
                  product.secondaryImageClassName ?? 'object-cover object-center'
                }
              />
            </div>
          )}

          {product.isOneOfOne && (
            <span className="absolute top-0 left-0 z-10 bg-[#E60000] text-white font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 border-r border-b border-black">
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

        <div className="relative p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4 w-full transition-colors duration-200 group-hover:bg-white group-hover:text-black">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-600 transition-colors duration-200">
              <span className="truncate">{product.category}</span>
              <span className="tabular-nums shrink-0">{product.gsm}</span>
            </div>

            <h3 className="mt-2 font-sans text-base sm:text-lg font-semibold text-white group-hover:text-black leading-snug transition-transform duration-200 group-hover:translate-x-1 line-clamp-2">
              {product.name}
            </h3>
          </div>

          <div className="pt-3 border-t border-white/15 group-hover:border-black/25 flex items-center justify-between gap-2 font-mono text-xs transition-colors duration-200">
            <span className="text-sm font-semibold text-white group-hover:text-black tabular-nums transition-colors duration-200 shrink-0">
              {formatEur(product.priceEur)}
            </span>
            <span className="uppercase tracking-wider text-neutral-400 group-hover:text-[#E60000] tabular-nums truncate transition-colors duration-200">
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
  );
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
      className="relative scroll-mt-16 bg-black text-white border-b border-white/25"
    >
      <SectionDivider
        title="Catálogo"
        meta={`${filteredProducts.length} ${
          filteredProducts.length === 1 ? 'pieza' : 'piezas'
        }`}
        surface="dark"
      />

      <div className="w-full py-16 sm:py-24 lg:py-32">
        {/* Spacious catalog header & pipe-separated brutalist filter line */}
        <div className="px-6 sm:px-10 lg:px-16 pb-10 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <BrutalistReveal>
                <h2 className="font-display uppercase text-white leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  Catálogo
                </h2>
              </BrutalistReveal>
              <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                <strong className="text-white font-semibold">Tiradas cortas</strong> y{' '}
                <strong className="text-white font-semibold">piezas únicas 1 of 1</strong>.
                Pulsa cualquier prenda para ver sus{' '}
                <strong className="text-white font-semibold">
                  detalles, medidas y elegir talla
                </strong>
                .
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar catálogo por categoría"
              className="uw-no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 flex flex-nowrap sm:flex-wrap items-center overflow-x-auto gap-y-2 font-mono text-xs uppercase tracking-wider"
            >
              {CATALOG_CATEGORIES.map((category, idx) => {
                const isActive = activeCategory === category;
                const isOneOfOneTab = category === 'Piezas únicas 1 of 1';
                const label = isOneOfOneTab ? '1 of 1' : category;
                const isCrimsonHighlighted = isActive || isOneOfOneTab;

                return (
                  <span
                    key={category}
                    className="inline-flex items-center whitespace-nowrap shrink-0"
                  >
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="px-2 sm:px-2.5 text-white/35 select-none"
                      >
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`h-8 px-2.5 sm:px-3 font-mono text-xs uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isCrimsonHighlighted
                          ? `bg-[#E60000] text-white font-bold ${
                              isActive && isOneOfOneTab
                                ? 'underline underline-offset-4'
                                : ''
                            }`
                          : 'bg-transparent text-neutral-300 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Spacious 1-col mobile / 2-col tablet / 3-col desktop grid with generous margins between garments */}
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {filteredProducts.map((product) => (
              <CatalogProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
