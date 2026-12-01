import { MouseEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { formatEur } from '../data/catalog';
import { Product } from '../types';
import { EditorialImage } from './EditorialImage';
import { GarmentBlueprint } from './GarmentBlueprint';
import { MaterialSymbol } from './MaterialSymbol';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

const ZOOM_STEPS = [1, 1.85, 2.65] as const;

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const { t, localizeProduct, localizeCategory, localizeSize } = useLanguage();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | 'blueprint'>(0);
  const [zoomIndex, setZoomIndex] = useState<number>(0);
  const [panOrigin, setPanOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [activeInfoTab, setActiveInfoTab] = useState<'details' | 'sizing'>('details');
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] ?? 'Talla única');
    setActiveMediaIndex(0);
    setZoomIndex(0);
    setPanOrigin({ x: 50, y: 50 });
    setActiveInfoTab('details');
  }, [product]);

  useEffect(() => {
    setZoomIndex(0);
    setPanOrigin({ x: 50, y: 50 });
  }, [activeMediaIndex]);

  useEffect(() => {
    if (!product) return;
    const totalSlides = product.gallery.length + 1;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveMediaIndex((prev) => {
          const currentPos = prev === 'blueprint' ? product.gallery.length : prev;
          const nextPos = (currentPos + 1) % totalSlides;
          return nextPos === product.gallery.length ? 'blueprint' : nextPos;
        });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveMediaIndex((prev) => {
          const currentPos = prev === 'blueprint' ? product.gallery.length : prev;
          const nextPos = (currentPos - 1 + totalSlides) % totalSlides;
          return nextPos === product.gallery.length ? 'blueprint' : nextPos;
        });
      } else if (e.key === '+' || e.key === '=') {
        setZoomIndex((prev) => Math.min(ZOOM_STEPS.length - 1, prev + 1));
      } else if (e.key === '-') {
        setZoomIndex((prev) => Math.max(0, prev - 1));
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const localized = localizeProduct(product);
  const currentZoom = ZOOM_STEPS[zoomIndex] ?? 1;
  const isZoomed = currentZoom > 1;
  const isBlueprint = activeMediaIndex === 'blueprint';

  const currentPhoto =
    typeof activeMediaIndex === 'number'
      ? localized.gallery[activeMediaIndex] ?? localized.gallery[0]
      : null;

  const totalSlides = localized.gallery.length + 1;
  const currentSlidePos =
    activeMediaIndex === 'blueprint' ? localized.gallery.length : activeMediaIndex;

  const goPrevSlide = () => {
    const nextPos = (currentSlidePos - 1 + totalSlides) % totalSlides;
    setActiveMediaIndex(nextPos === localized.gallery.length ? 'blueprint' : nextPos);
  };

  const goNextSlide = () => {
    const nextPos = (currentSlidePos + 1) % totalSlides;
    setActiveMediaIndex(nextPos === localized.gallery.length ? 'blueprint' : nextPos);
  };

  const handleCycleZoom = (e: MouseEvent<HTMLDivElement>) => {
    if (isBlueprint) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      const relX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const relY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      setPanOrigin({ x: relX, y: relY });
    }
    setZoomIndex((prev) => (prev + 1) % ZOOM_STEPS.length);
  };

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed || isBlueprint) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const relY = Math.max(5, Math.min(95, ((e.clientY - rect.top) / rect.height) * 100));
    setPanOrigin({ x: relX, y: relY });
  };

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
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto"
    >
      <motion.div
        data-surface="light"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 16, scale: 0.985 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-5xl bg-[#FAF8F4] text-[#111111] border border-[#111111] max-h-[94vh] lg:h-[640px] overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[6px_6px_0px_rgba(17,17,17,0.18)]"
      >
        {/* =================================================================== */}
        {/* LEFT COLUMN: Interactive Zoom Gallery + Visual Thumbnail Strip      */}
        {/* =================================================================== */}
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#111111]/25 flex flex-col bg-white h-full min-h-0">
          {/* Gallery Top Control Bar: Slide indicator + Interactive Zoom Controls */}
          <div className="flex items-center justify-between gap-2 border-b border-[#111111]/25 bg-[#EAE5DA] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="bg-[#111111] text-[#FAF8F4] px-2 py-0.5 font-bold tabular-nums shrink-0">
                {currentSlidePos + 1}/{totalSlides}
              </span>
              <span className="truncate font-semibold text-[#111111]">
                {currentPhoto
                  ? currentPhoto.label
                  : t('Patrón técnico', 'Technical blueprint')}
              </span>
            </div>

            {/* Interactive Zoom Toolbar (disabled only on SVG blueprint) */}
            {!isBlueprint ? (
              <div
                role="group"
                aria-label={t('Controles de zoom de imagen', 'Image zoom controls')}
                className="inline-flex items-stretch h-9 border border-[#111111]/40 bg-[#FAF8F4] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setZoomIndex((prev) => Math.max(0, prev - 1))}
                  disabled={zoomIndex === 0}
                  aria-label={t('Alejar imagen', 'Zoom out')}
                  className="w-9 h-full inline-flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] disabled:opacity-35 cursor-pointer select-none transition-colors duration-150 border-r border-[#111111]/30"
                >
                  <MaterialSymbol
                    name="zoom_out"
                    className="w-4 h-4 pointer-events-none"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomIndex((prev) => (prev + 1) % ZOOM_STEPS.length)}
                  aria-label={t('Cambiar nivel de zoom', 'Cycle zoom level')}
                  className={`h-full min-w-[54px] px-3 inline-flex items-center justify-center font-mono text-[11px] font-bold tabular-nums cursor-pointer select-none transition-colors duration-150 ${
                    isZoomed ? 'bg-[#E60000] text-white' : 'bg-[#FAF8F4] text-[#111111] hover:bg-[#EAE5DA]'
                  }`}
                >
                  <span className="pointer-events-none">
                    {Math.round(currentZoom * 100)}%
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoomIndex((prev) => Math.min(ZOOM_STEPS.length - 1, prev + 1))
                  }
                  disabled={zoomIndex === ZOOM_STEPS.length - 1}
                  aria-label={t('Acercar imagen', 'Zoom in')}
                  className="w-9 h-full inline-flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] disabled:opacity-35 cursor-pointer select-none transition-colors duration-150 border-l border-[#111111]/30"
                >
                  <MaterialSymbol
                    name="zoom_in"
                    className="w-4 h-4 pointer-events-none"
                  />
                </button>
                {isZoomed && (
                  <button
                    type="button"
                    onClick={() => {
                      setZoomIndex(0);
                      setPanOrigin({ x: 50, y: 50 });
                    }}
                    aria-label={t('Restablecer zoom', 'Reset zoom')}
                    className="w-9 h-full inline-flex items-center justify-center bg-[#111111] text-[#FAF8F4] hover:bg-[#E60000] cursor-pointer select-none transition-colors duration-150 border-l border-[#111111]/30"
                  >
                    <MaterialSymbol
                      name="restart_alt"
                      className="w-4 h-4 pointer-events-none"
                    />
                  </button>
                )}
              </div>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#E60000] font-bold">
                CAD 1:1
              </span>
            )}
          </div>

          {/* Main Interactive Zoom Stage */}
          <div
            ref={stageRef}
            onClick={handleCycleZoom}
            onMouseMove={handleStageMouseMove}
            className={`relative h-[320px] sm:h-[390px] lg:h-auto lg:flex-1 w-full overflow-hidden bg-white select-none ${
              !isBlueprint
                ? isZoomed
                  ? 'cursor-zoom-out'
                  : 'cursor-zoom-in'
                : 'cursor-default'
            }`}
          >
            {currentPhoto ? (
              <div
                className="w-full h-full transition-transform duration-200 ease-out will-change-transform"
                style={{
                  transform: `scale(${currentZoom})`,
                  transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
                }}
              >
                <EditorialImage
                  src={currentPhoto.src}
                  alt={`${localized.name} — ${currentPhoto.label}`}
                  fallbackTitle={localized.name}
                  fallbackMeta={localized.sku}
                  surface="light"
                  className={`w-full h-full ${
                    currentPhoto.className ?? 'object-cover object-center'
                  }`}
                />
              </div>
            ) : (
              <GarmentBlueprint
                kind={localized.blueprintKind}
                sku={localized.sku}
                gsm={localized.gsm}
              />
            )}

            {/* 1 OF 1 Top-left Corner Badge */}
            {localized.isOneOfOne && !isBlueprint && (
              <span className="pointer-events-none absolute top-0 left-0 z-20 bg-[#E60000] text-white font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 border-r border-b border-[#111111]/30">
                1 OF 1
              </span>
            )}

            {/* Prev / Next Navigation Buttons on the Stage */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrevSlide();
              }}
              aria-label={t('Vista anterior', 'Previous view')}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#FAF8F4]/95 text-[#111111] border border-[#111111]/40 inline-flex items-center justify-center hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] cursor-pointer select-none transition-colors duration-150 active:scale-95"
            >
              <MaterialSymbol
                name="chevron_left"
                className="w-5 h-5 pointer-events-none"
              />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNextSlide();
              }}
              aria-label={t('Siguiente vista', 'Next view')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#FAF8F4]/95 text-[#111111] border border-[#111111]/40 inline-flex items-center justify-center hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] cursor-pointer select-none transition-colors duration-150 active:scale-95"
            >
              <MaterialSymbol
                name="chevron_right"
                className="w-5 h-5 pointer-events-none"
              />
            </button>

            {/* Bottom Interactive Zoom Helper Label */}
            {!isBlueprint && (
              <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2">
                <span className="bg-[#181818]/85 text-[#FAF8F4] font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-white/15">
                  {isZoomed
                    ? t('Mueve para inspeccionar / Clic para cambiar zoom', 'Move to inspect / Click to cycle zoom')
                    : t('Clic en la foto para zoom (265%)', 'Click photo to zoom (265%)')}
                </span>
              </div>
            )}
          </div>

          {/* Visual Thumbnail Strip at Bottom of Gallery */}
          <div
            role="tablist"
            aria-label={t('Vistas del producto', 'Product views')}
            className="border-t border-[#111111]/25 bg-[#EAE5DA] p-2.5 flex items-center gap-2 overflow-x-auto shrink-0"
          >
            {localized.gallery.map((photo, index) => {
              const isSelected = activeMediaIndex === index;
              return (
                <button
                  key={photo.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveMediaIndex(index)}
                  className={`group relative inline-flex items-center gap-2.5 p-1.5 pr-3 border cursor-pointer select-none transition-all duration-150 shrink-0 text-left ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-[#FAF8F4]'
                      : 'border-[#111111]/30 bg-[#FAF8F4] text-[#111111] hover:bg-[#F4F1EA]'
                  }`}
                >
                  <div className="w-11 h-11 border border-[#111111]/20 bg-white overflow-hidden shrink-0 pointer-events-none">
                    <img
                      src={photo.src}
                      alt={photo.label}
                      className={`w-full h-full ${
                        photo.className ?? 'object-cover object-center'
                      }`}
                    />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider pointer-events-none">
                    <span className="block text-[9px] opacity-70 tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-bold whitespace-nowrap">{photo.label}</span>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={isBlueprint}
              onClick={() => setActiveMediaIndex('blueprint')}
              className={`inline-flex items-center gap-2.5 p-1.5 pr-3.5 border cursor-pointer select-none transition-all duration-150 shrink-0 text-left ${
                isBlueprint
                  ? 'border-[#E60000] bg-[#E60000] text-white'
                  : 'border-[#111111]/30 bg-[#FAF8F4] text-[#111111] hover:bg-[#F4F1EA]'
              }`}
            >
              <div
                className={`w-11 h-11 border flex items-center justify-center shrink-0 pointer-events-none ${
                  isBlueprint
                    ? 'border-white/60 bg-[#181818] text-white'
                    : 'border-[#111111]/25 bg-[#F4F1EA] text-[#111111]'
                }`}
              >
                <MaterialSymbol name="architecture" className="w-5 h-5" />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider pointer-events-none">
                <span className="block text-[9px] opacity-75">CAD</span>
                <span className="font-bold whitespace-nowrap">
                  {t('Patrón', 'Pattern')}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* RIGHT COLUMN: High-Contrast, Legible, Accessible Product Sheet      */}
        {/* =================================================================== */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#FAF8F4] lg:h-full min-h-0">
          {/* 1. Top Meta & Accessible Close Bar */}
          <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3 border-b border-[#111111]/25 bg-[#F4F1EA] shrink-0">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className="bg-[#111111] text-[#FAF8F4] px-2 py-0.5 font-bold">
                {localizeCategory(product.category)}
              </span>
              <span className="text-stone-600 tabular-nums font-semibold">
                {localized.sku}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t('Cerrar ficha de producto', 'Close product details')}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 border border-[#111111]/40 font-mono text-xs font-bold uppercase tracking-wider bg-[#FAF8F4] text-[#111111] hover:bg-[#E60000] hover:text-white hover:border-[#E60000] cursor-pointer select-none transition-colors duration-150 active:scale-95"
            >
              <MaterialSymbol
                name="close"
                className="w-4 h-4 pointer-events-none"
              />
              <span className="pointer-events-none">{t('Cerrar', 'Close')}</span>
            </button>
          </div>

          {/* 2. Scrollable Clean Body with Clear Typographic Hierarchy */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5 overflow-y-auto">
            <div className="space-y-5">
              {/* Product Title + Tall Condensed Price Lockup */}
              <div className="border-b border-[#111111]/25 pb-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2
                    id="product-modal-title"
                    className="font-display uppercase text-2xl sm:text-[1.75rem] font-extrabold leading-[1.02] tracking-tight text-[#111111]"
                  >
                    {localized.name}
                  </h2>
                  <p className="font-hand text-xl text-[#E60000] leading-none pt-0.5">
                    {localized.isOneOfOne
                      ? t(
                          'Pieza única intervenida a mano en Madrid',
                          'One-of-a-kind piece handcrafted in Madrid'
                        )
                      : t(
                          'Confección de taller en tirada corta',
                          'Small-batch atelier construction'
                        )}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="block font-condensed uppercase text-3xl sm:text-4xl font-black leading-none tracking-tight text-[#111111] tabular-nums">
                    {formatEur(localized.priceEur)}
                  </span>
                  <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-widest text-stone-500">
                    {t('IVA incl.', 'VAT incl.')}
                  </span>
                </div>
              </div>

              {/* Primary Size Selector + Add-to-Bag Action Block (Immediate Accessibility) */}
              <div className="border border-[#111111]/25 bg-[#F4F1EA] p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 text-[#111111] font-bold">
                    <MaterialSymbol
                      name="straighten"
                      className="w-4 h-4 text-[#E60000]"
                    />
                    <span>{t('Seleccionar talla', 'Select size')}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveInfoTab('sizing')}
                    className="min-h-[36px] px-3 py-1 -my-1 inline-flex items-center justify-center text-[11px] font-semibold text-[#E60000] underline underline-offset-4 hover:text-[#111111] hover:bg-[#EAE5DA] cursor-pointer select-none transition-colors"
                  >
                    <span className="pointer-events-none">
                      {t('Ver medidas en cm', 'View measurements in cm')}
                    </span>
                  </button>
                </div>

                <div
                  role="radiogroup"
                  aria-label={t('Tallas disponibles', 'Available sizes')}
                  className="flex flex-wrap gap-2"
                >
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[3.5rem] h-11 px-4 inline-flex items-center justify-center font-mono text-xs font-bold uppercase tracking-wider border cursor-pointer select-none transition-all duration-150 active:scale-95 whitespace-nowrap ${
                          active
                            ? 'bg-[#111111] text-[#FAF8F4] border-[#111111]'
                            : 'bg-[#FAF8F4] text-[#111111] border-[#111111]/35 hover:bg-[#EAE5DA]'
                        }`}
                      >
                        <span className="pointer-events-none">
                          {localizeSize(size)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2.5 w-full h-12 bg-[#E60000] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider border border-[#E60000] hover:border-[#111111] cursor-pointer select-none transition-all duration-150 active:scale-[0.99]"
                >
                  <MaterialSymbol
                    name="add_shopping_cart"
                    className="w-4 h-4 shrink-0 pointer-events-none"
                  />
                  <span className="pointer-events-none">
                    {t('Añadir a la bolsa', 'Add to bag')} —{' '}
                    {formatEur(localized.priceEur)}
                  </span>
                </button>
              </div>

              {/* Segmented Accessible Information Tabs: Description & Fabric vs Measurements */}
              <div className="border border-[#111111]/25 bg-[#FAF8F4]">
                <div
                  role="tablist"
                  aria-label={t(
                    'Información técnica de la prenda',
                    'Garment technical information'
                  )}
                  className="grid grid-cols-2 border-b border-[#111111]/25 bg-[#EAE5DA] font-mono text-xs uppercase tracking-wider"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeInfoTab === 'details'}
                    onClick={() => setActiveInfoTab('details')}
                    className={`w-full h-11 px-3 inline-flex items-center justify-center font-bold border-r border-[#111111]/25 cursor-pointer select-none transition-colors duration-150 ${
                      activeInfoTab === 'details'
                        ? 'bg-[#111111] text-[#FAF8F4]'
                        : 'bg-[#EAE5DA] text-[#111111] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    <span className="pointer-events-none">
                      {t('1. Descripción y Tejido', '1. Details & Fabric')}
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeInfoTab === 'sizing'}
                    onClick={() => setActiveInfoTab('sizing')}
                    className={`w-full h-11 px-3 inline-flex items-center justify-center font-bold cursor-pointer select-none transition-colors duration-150 ${
                      activeInfoTab === 'sizing'
                        ? 'bg-[#111111] text-[#FAF8F4]'
                        : 'bg-[#EAE5DA] text-[#111111] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    <span className="pointer-events-none">
                      {t('2. Medidas y Patrón', '2. Sizing & Pattern')}
                    </span>
                  </button>
                </div>

                {activeInfoTab === 'details' ? (
                  <div className="p-4 sm:p-5 space-y-4">
                    <p className="text-sm sm:text-[15px] leading-relaxed text-stone-700">
                      {localized.description}
                    </p>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#111111]/15 font-mono text-xs">
                      <div className="border border-[#111111]/20 bg-[#F4F1EA] p-3">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                          {t('Gramaje / Base', 'Weight / Base')}
                        </dt>
                        <dd className="mt-1 text-[#111111] font-bold tabular-nums">
                          {localized.gsm}
                        </dd>
                      </div>

                      <div className="border border-[#111111]/20 bg-[#F4F1EA] p-3">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                          {t('Corte y Silueta', 'Cut & Silhouette')}
                        </dt>
                        <dd className="mt-1 text-[#111111] font-semibold">
                          {localized.cut}
                        </dd>
                      </div>

                      <div className="border border-[#111111]/20 bg-[#F4F1EA] p-3">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                          {t('Composición', 'Fabric Composition')}
                        </dt>
                        <dd className="mt-1 text-[#111111] font-semibold">
                          {localized.fabric}
                        </dd>
                      </div>

                      <div className="border border-[#111111]/20 bg-[#F4F1EA] p-3">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
                          {t('Intervención / Acabado', 'Intervention / Finish')}
                        </dt>
                        <dd className="mt-1 text-[#111111] font-semibold">
                          {localized.finish}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-xs uppercase tracking-wider text-stone-600 font-semibold">
                        {t(
                          'Medidas tomadas en plano sobre mesa de corte',
                          'Flat-lay measurements taken on cutting table'
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveMediaIndex('blueprint')}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 bg-[#111111] text-[#FAF8F4] hover:bg-[#E60000] font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer select-none transition-colors shrink-0"
                      >
                        <MaterialSymbol
                          name="architecture"
                          className="w-3.5 h-3.5 pointer-events-none"
                        />
                        <span className="pointer-events-none">
                          {t('Ver croquis CAD', 'View CAD sketch')}
                        </span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                      {localized.measurements.map((item) => (
                        <div
                          key={item.label}
                          className="border border-[#111111]/25 p-3 bg-[#F4F1EA] flex items-baseline justify-between gap-2"
                        >
                          <span className="text-stone-600 uppercase text-[11px]">
                            {item.label}
                          </span>
                          <strong className="text-sm font-bold text-[#111111] tabular-nums">
                            {item.value}
                          </strong>
                        </div>
                      ))}
                    </div>

                    <p className="font-mono text-[11px] text-stone-600 leading-relaxed border-t border-dashed border-[#111111]/25 pt-3">
                      {t(
                        <>
                          ¿Ajuste de manga o cintura? Indícalo en las{' '}
                          <strong className="text-[#111111] font-bold">notas del pedido</strong>.
                        </>,
                        <>
                          Need sleeve or waist tailoring? Add it in{' '}
                          <strong className="text-[#111111] font-bold">order notes</strong>.
                        </>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
