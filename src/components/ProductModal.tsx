import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, formatEur } from '../data/catalog';
import { Product } from '../types';
import { EditorialImage } from './EditorialImage';
import { GarmentBlueprint } from './GarmentBlueprint';
import { MaterialSymbol } from './MaterialSymbol';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | 'blueprint'>(0);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] ?? 'Talla única');
    setActiveMediaIndex(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const currentPhoto =
    typeof activeMediaIndex === 'number'
      ? product.gallery[activeMediaIndex] ?? product.gallery[0]
      : null;

  const handleAdd = () => {
    const sizeToUse = selectedSize || product.sizes[0] || 'Talla única';
    onAddToCart(product, sizeToUse);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      data-surface="dark"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
    >
      <motion.div
        data-surface="light"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 18, scale: 0.985 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-4xl bg-white text-black border border-black max-h-[92vh] lg:h-[580px] overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left multi-angle gallery / technical pattern switcher — compact full-height fit */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black flex flex-col bg-white h-full min-h-0">
          <div className="flex items-center justify-between gap-2 border-b border-black bg-white px-3 py-2 font-mono text-[10px] uppercase tracking-wider shrink-0">
            <div className="flex items-center flex-wrap gap-1">
              {product.gallery.map((photo, index) => {
                const isSelected = activeMediaIndex === index;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActiveMediaIndex(index)}
                    className={`px-2 py-1 border transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                      isSelected
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-black/30 hover:border-black'
                    }`}
                  >
                    {photo.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setActiveMediaIndex('blueprint')}
                className={`inline-flex items-center gap-1 px-2 py-1 border transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                  activeMediaIndex === 'blueprint'
                    ? 'bg-[#E60000] text-white border-[#E60000]'
                    : 'bg-white text-black border-black/30 hover:border-black'
                }`}
              >
                <MaterialSymbol name="architecture" className="w-3.5 h-3.5" />
                <span>Patrón</span>
              </button>
            </div>
            <span className="tabular-nums text-neutral-600 shrink-0">
              {product.sku}
            </span>
          </div>

          <div className="relative h-[280px] sm:h-[340px] lg:h-auto lg:flex-1 w-full overflow-hidden bg-white">
            {currentPhoto ? (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-black/[0.06]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/[0.06]"
                />
                <EditorialImage
                  src={currentPhoto.src}
                  alt={`${product.name} — ${currentPhoto.label}`}
                  fallbackTitle={product.name}
                  fallbackMeta={product.sku}
                  surface="light"
                  className={`relative z-10 w-full h-full ${
                    currentPhoto.className ?? 'object-contain p-4'
                  }`}
                />
              </>
            ) : (
              <GarmentBlueprint
                kind={product.blueprintKind}
                sku={product.sku}
                gsm={product.gsm}
              />
            )}

            {product.isOneOfOne && activeMediaIndex !== 'blueprint' && (
              <>
                <span className="absolute top-0 left-0 z-20 bg-[#E60000] text-white font-mono text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 border-r border-b border-black">
                  1 OF 1
                </span>
                <img
                  src={BRAND_ASSETS.specialTag}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none select-none absolute top-2.5 right-2.5 z-20 w-14 h-auto rotate-[7deg] mix-blend-multiply"
                />
              </>
            )}
          </div>
        </div>

        {/* Right compact technical panel — zero scroll on desktop */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white lg:h-full min-h-0">
          <div className="flex items-center justify-between px-5 py-3 border-b border-black shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-600">
              {product.category}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 h-8 px-3 border border-black font-mono text-[11px] uppercase tracking-wider bg-white text-black hover:bg-black hover:text-white transition-all duration-150 active:scale-[0.96]"
            >
              <MaterialSymbol name="close" className="w-3.5 h-3.5" />
              <span>Cerrar</span>
            </button>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4 overflow-y-auto">
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2
                  id="product-modal-title"
                  className="font-display uppercase text-xl sm:text-2xl leading-[1.02] tracking-tight text-black"
                >
                  {product.name}
                </h2>
                <p className="font-mono text-lg sm:text-xl font-bold text-black tabular-nums shrink-0">
                  {formatEur(product.priceEur)}
                </p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-neutral-800">
                {product.description}
              </p>

              {/* Compact 2-column technical specs grid */}
              <div className="grid grid-cols-2 border border-black bg-black gap-[1px] font-mono text-[11px]">
                <div className="bg-white p-2.5">
                  <span className="block text-[10px] uppercase text-neutral-500">
                    Gramaje / Base
                  </span>
                  <span className="text-black font-semibold tabular-nums">
                    {product.gsm}
                  </span>
                </div>
                <div className="bg-white p-2.5">
                  <span className="block text-[10px] uppercase text-neutral-500">
                    Corte
                  </span>
                  <span className="text-black">{product.cut}</span>
                </div>
                <div className="bg-white p-2.5">
                  <span className="block text-[10px] uppercase text-neutral-500">
                    Tejido
                  </span>
                  <span className="text-black">{product.fabric}</span>
                </div>
                <div className="bg-white p-2.5">
                  <span className="block text-[10px] uppercase text-neutral-500">
                    Acabado
                  </span>
                  <span className="text-black">{product.finish}</span>
                </div>
              </div>

              {/* Compact 4-up measurements strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-black bg-black gap-[1px] font-mono text-[10px]">
                {product.measurements.map((item) => (
                  <div key={item.label} className="bg-neutral-50 px-2.5 py-2">
                    <span className="block text-neutral-500 truncate">
                      {item.label}
                    </span>
                    <span className="font-semibold text-black tabular-nums">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Size selector + Add CTA anchored cleanly at bottom */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 text-black font-semibold">
                  <MaterialSymbol name="straighten" className="w-3.5 h-3.5 text-[#E60000]" />
                  <span>Talla</span>
                </span>
                {product.isOneOfOne && (
                  <span className="text-[#E60000] font-semibold">
                    Pieza única disponible
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[2.9rem] h-9 px-3.5 font-mono text-xs uppercase tracking-wider border transition-all duration-150 active:scale-[0.95] whitespace-nowrap ${
                        active
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black hover:bg-neutral-100'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 w-full h-11 bg-[#E60000] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:border-black transition-all duration-150 active:scale-[0.985] active:translate-y-[1px]"
              >
                <MaterialSymbol name="add_shopping_cart" className="w-4 h-4 shrink-0" />
                <span>Añadir a la bolsa</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
