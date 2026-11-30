import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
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

export function Header({
  activeView,
  onNavigate,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const navViews: { id: AppView; label: string }[] = [
    { id: 'tienda', label: t('Tienda', 'Store') },
    { id: 'proyecto', label: t('El Proyecto', 'The Project') },
    { id: 'sobre-mi', label: t('Sobre mí', 'About Me') },
  ];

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
      <div className="w-full h-16 px-4 sm:px-10 lg:px-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Authentic white liquid URBAN WEST brand mark */}
        <button
          type="button"
          onClick={() => handleSelectView('tienda')}
          aria-label={t('URBAN_WESTT Tienda Inicio', 'URBAN_WESTT Store Home')}
          className="h-full px-2 -ml-2 inline-flex items-center justify-center shrink-0 cursor-pointer select-none transition-opacity duration-150 hover:opacity-80"
        >
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="URBAN WEST"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-11 w-auto object-contain shrink-0 pointer-events-none"
          />
        </button>

        {/* Zone 2: Clean 3-view single-line editorial navigation with full-height clickable area */}
        <nav
          aria-label={t('Navegación principal', 'Main navigation')}
          className="hidden md:flex items-stretch h-full gap-1 lg:gap-2 text-sm font-medium text-white"
        >
          {navViews.map((view) => {
            const isActive = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelectView(view.id)}
                className={`group relative h-full px-4 lg:px-6 inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer select-none font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-150 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="relative py-1.5 pointer-events-none">
                  <span>{view.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E60000] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (ES | EN) + Bolsa + Install prompt + Mobile menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Brutalist ES / EN Language Switcher — full-area clickable toggle & segment buttons */}
          <div
            role="group"
            aria-label={t('Selector de idioma', 'Language selector')}
            className="inline-flex items-stretch h-10 border border-white/60 bg-black font-mono text-xs uppercase tracking-wider shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              aria-pressed={lang === 'es'}
              aria-label={t('Español (cambiar idioma)', 'Spanish (switch language)')}
              className={`h-full min-w-[44px] px-3.5 inline-flex items-center justify-center font-bold cursor-pointer select-none transition-colors duration-150 ${
                lang === 'es'
                  ? 'bg-[#E60000] text-white'
                  : 'bg-black text-neutral-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <span className="pointer-events-none">ES</span>
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              aria-pressed={lang === 'en'}
              aria-label={t('Inglés (cambiar idioma)', 'English (switch language)')}
              className={`h-full min-w-[44px] px-3.5 inline-flex items-center justify-center font-bold border-l border-white/40 cursor-pointer select-none transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-[#E60000] text-white'
                  : 'bg-black text-neutral-300 hover:bg-white/15 hover:text-white'
              }`}
            >
              <span className="pointer-events-none">EN</span>
            </button>
          </div>

          <div className="hidden sm:flex">
            <PWAInstallButton variant="header" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? t('Cerrar menú', 'Close menu')
                : t('Abrir menú de navegación', 'Open navigation menu')
            }
            className="md:hidden inline-flex items-center justify-center gap-1.5 h-10 px-3.5 border border-white/50 font-mono text-xs uppercase text-white hover:bg-white hover:text-black cursor-pointer select-none transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MaterialSymbol
              name={mobileMenuOpen ? 'close' : 'menu'}
              className="w-4 h-4 shrink-0 pointer-events-none"
            />
            <span className="pointer-events-none">
              {mobileMenuOpen ? t('Cerrar', 'Close') : t('Menú', 'Menu')}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-10 px-4 sm:px-5 border border-white bg-black text-white hover:text-black font-mono text-xs uppercase tracking-wider cursor-pointer select-none transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            <MaterialSymbol
              name="shopping_bag"
              className="w-4 h-4 shrink-0 pointer-events-none"
            />
            <span className="pointer-events-none">
              {t('Bolsa', 'Bag')} ({cartCount})
            </span>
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
          aria-label={t('Navegación móvil', 'Mobile navigation')}
          className="md:hidden bg-black border-t border-white/25 px-5 py-4 flex flex-col gap-1 font-mono text-sm uppercase"
        >
          {navViews.map((view) => {
            const isActive = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelectView(view.id)}
                className={`w-full min-h-[48px] px-3 py-3 text-left border-b border-white/15 flex items-center justify-between cursor-pointer select-none transition-colors duration-150 ${
                  isActive
                    ? 'text-[#E60000] font-bold bg-white/5'
                    : 'text-white hover:text-[#E60000] hover:bg-white/5'
                }`}
              >
                <span className="pointer-events-none">{view.label}</span>
                {isActive && (
                  <span className="text-[10px] tracking-widest pointer-events-none">
                    {t('ACTIVA', 'ACTIVE')}
                  </span>
                )}
              </button>
            );
          })}
          <div className="pt-3">
            <PWAInstallButton variant="header" />
          </div>
        </nav>
      )}
    </header>
  );
}
