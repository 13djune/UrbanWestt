import { useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';
import { AppView } from '../types';
import { MaterialSymbol } from './MaterialSymbol';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_VIEWS: { id: AppView; label: string }[] = [
  { id: 'tienda', label: 'Tienda' },
  { id: 'proyecto', label: 'El Proyecto' },
  { id: 'sobre-mi', label: 'Sobre mí' },
];

export function Header({
  activeView,
  onNavigate,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeView]);

  const handleSelectView = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header
      data-surface="dark"
      className="fixed top-0 inset-x-0 z-40 bg-black text-white border-b border-white/25"
    >
      <div className="w-full h-16 px-5 sm:px-10 lg:px-14 flex items-center justify-between gap-8">
        {/* Zone 1: Authentic white liquid URBAN WEST brand mark */}
        <button
          type="button"
          onClick={() => handleSelectView('tienda')}
          aria-label="URBAN_WESTT Tienda Inicio"
          className="inline-flex items-center shrink-0 py-1 transition-opacity duration-150 hover:opacity-80"
        >
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="URBAN WEST"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-11 w-auto object-contain shrink-0"
          />
        </button>

        {/* Zone 2: Clean 3-view single-line editorial navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-10 text-sm font-medium text-white"
        >
          {NAV_VIEWS.map((view) => {
            const isActive = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelectView(view.id)}
                className={`group relative whitespace-nowrap shrink-0 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-150 ${
                  isActive ? 'text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
              >
                <span>{view.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E60000] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Bolsa + install prompt + mobile menu */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:flex">
            <PWAInstallButton variant="header" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            className="md:hidden inline-flex items-center justify-center gap-1.5 h-9 px-3 border border-white/40 font-mono text-xs uppercase text-white hover:bg-white hover:text-black transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MaterialSymbol
              name={mobileMenuOpen ? 'close' : 'menu'}
              className="w-4 h-4 shrink-0"
            />
            <span>{mobileMenuOpen ? 'Cerrar' : 'Menú'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-9 px-4 border border-white bg-black text-white hover:text-black font-mono text-xs uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            <MaterialSymbol name="shopping_bag" className="w-4 h-4 shrink-0" />
            <span>Bolsa ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Ultra-fine crimson scroll thread line (GPU scaleX only) */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full bg-[#E60000] origin-left will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden bg-black border-t border-white/25 px-5 py-5 flex flex-col gap-3 font-mono text-sm uppercase"
        >
          {NAV_VIEWS.map((view) => {
            const isActive = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelectView(view.id)}
                className={`py-2.5 text-left border-b border-white/15 flex items-center justify-between transition-colors duration-150 ${
                  isActive ? 'text-[#E60000] font-bold' : 'text-white hover:text-[#E60000]'
                }`}
              >
                <span>{view.label}</span>
                {isActive && <span className="text-[10px] tracking-widest">ACTIVA</span>}
              </button>
            );
          })}
          <div className="pt-2">
            <PWAInstallButton variant="header" />
          </div>
        </nav>
      )}
    </header>
  );
}
