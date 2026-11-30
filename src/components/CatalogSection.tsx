import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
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
  const { t, localizeProduct, localizeCategory, localizeSize } = useLanguage();
  const [shouldLoadSecondary, setShouldLoadSecondary] = useState(false);
  const localized = localizeProduct(product);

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
        aria-label={`${t('Ver detalles de', 'View details for')} ${localized.name}`}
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
              alt={`${localized.name} — URBAN_WESTT`}
              fallbackTitle={localized.name}
              fallbackMeta={product.sku}
              className={product.imageClassName ?? 'object-cover object-center'}
            />
          </div>

          {/* Secondary hover angle mounted on demand only on pointer hover/focus */}
          {product.secondaryImage && shouldLoadSecondary && (
            <div className="absolute inset-0 w-full h-full bg-white opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:opacity-100 group-hover:scale-[1.03]">
              <LazyProductImage
                src={product.secondaryImage}
                alt={`${t('Segunda vista de', 'Second angle of')} ${localized.name}`}
                fallbackTitle={localized.name}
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

        <div className="relative p-3.5 sm:p-4 flex flex-col justify-between flex-1 gap-2.5 w-full transition-colors duration-200 group-hover:bg-white group-hover:text-black">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-600 transition-colors duration-200">
              <span className="truncate">{localizeCategory(product.category)}</span>
              <span className="tabular-nums shrink-0">{localized.gsm}</span>
            </div>

            <h3 className="mt-1 font-display text-sm sm:text-base font-bold uppercase tracking-tight text-white group-hover:text-black leading-snug transition-transform duration-200 group-hover:translate-x-1 line-clamp-1">
              {localized.name}
            </h3>
          </div>

          <div className="pt-2 border-t border-white/15 group-hover:border-black/25 flex items-center justify-between gap-2 font-mono text-xs transition-colors duration-200">
            <span className="font-condensed text-lg sm:text-xl font-black tracking-wide text-white group-hover:text-black tabular-nums transition-colors duration-200 shrink-0">
              {formatEur(product.priceEur)}
            </span>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-[#E60000] tabular-nums truncate transition-colors duration-200">
              {product.sizes.length === 1
                ? localizeSize(product.sizes[0])
                : product.sizes.map(localizeSize).join(' / ')}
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
  const { t, localizeCategory } = useLanguage();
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

  const countLabel =
    filteredProducts.length === 1
      ? t('1 pieza', '1 piece')
      : `${filteredProducts.length} ${t('piezas', 'pieces')}`;

  return (
    <section
      id="catalogo"
      data-surface="dark"
      className="relative scroll-mt-16 bg-black text-white border-b border-white/25"
    >
      <SectionDivider
        title={t('Catálogo', 'Catalog')}
        meta={countLabel}
        surface="dark"
      />

      <div className="w-full py-10 sm:py-14 lg:py-16">
        {/* Compact catalog header & pipe-separated brutalist filter line */}
        <div className="px-6 sm:px-10 lg:px-16 pb-6 sm:pb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="mb-1.5 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E60000] font-bold">
                  {t('ARCHIVO DE PRENDAS // AW-26', 'GARMENT ARCHIVE // AW-26')}
                </span>
                <span className="font-hand text-xl text-neutral-300">
                  {t('Clic en cada pieza para zoom y medidas', 'Click any garment for zoom & sizing')}
                </span>
              </div>
              <BrutalistReveal>
                <h2 className="uppercase leading-[0.92] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  <span className="font-display font-extrabold text-white">
                    {t('Catálogo', 'Catalog')}{' '}
                  </span>
                  <span className="font-condensed font-black uw-text-stroke-white tracking-wide">
                    {t('Taller', 'Atelier')}
                  </span>
                </h2>
              </BrutalistReveal>
              <p className="mt-2.5 text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
                {t(
                  <>
                    <strong className="text-white font-semibold">Tiradas cortas</strong> y{' '}
                    <strong className="text-white font-semibold">
                      piezas únicas 1 of 1
                    </strong>
                    . Pulsa cualquier prenda para ver sus{' '}
                    <strong className="text-white font-semibold">
                      detalles con zoom, medidas y elegir talla
                    </strong>
                    .
                  </>,
                  <>
                    <strong className="text-white font-semibold">Small batches</strong> and{' '}
                    <strong className="text-white font-semibold">
                      one-of-a-kind 1 of 1 pieces
                    </strong>
                    . Click any garment to inspect{' '}
                    <strong className="text-white font-semibold">
                      zoomed details, measurements, and select your size
                    </strong>
                    .
                  </>
                )}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t(
                'Filtrar catálogo por categoría',
                'Filter catalog by category'
              )}
              className="uw-no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 flex flex-nowrap sm:flex-wrap items-center overflow-x-auto gap-y-2 font-mono text-xs uppercase tracking-wider"
            >
              {CATALOG_CATEGORIES.map((category, idx) => {
                const isActive = activeCategory === category;
                const isOneOfOneTab = category === 'Piezas únicas 1 of 1';
                const label = isOneOfOneTab ? '1 of 1' : localizeCategory(category);
                const isCrimsonHighlighted = isActive || isOneOfOneTab;

                return (
                  <span
                    key={category}
                    className="inline-flex items-center whitespace-nowrap shrink-0"
                  >
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="px-1 text-white/35 select-none pointer-events-none"
                      >
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`min-h-[40px] px-3.5 sm:px-4 inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider cursor-pointer select-none transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isCrimsonHighlighted
                          ? `bg-[#E60000] text-white font-bold ${
                              isActive && isOneOfOneTab
                                ? 'underline underline-offset-4'
                                : ''
                            }`
                          : 'bg-transparent text-neutral-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="pointer-events-none">{label}</span>
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Row Compact Grid: 4 columns on desktop (2 rows x 4 = 8 products), 2 columns on mobile/tablet */}
        <div className="px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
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
