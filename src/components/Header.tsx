import { useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/catalog';
import { MaterialSymbol } from './MaterialSymbol';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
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
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      data-surface="dark"
      className="fixed top-0 inset-x-0 z-40 bg-black text-white border-b border-white/25"
    >
      <div className="max-w-[1440px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Authentic white liquid URBAN WEST brand mark */}
        <a
          href="#inicio"
          onClick={handleNavClick}
          aria-label="URBAN_WESTT Inicio"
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
        </a>

        {/* Zone 2: Clean single-line editorial navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-white"
        >
          {[
            { href: '#proyecto', label: 'Sobre mí' },
            { href: '#catalogo', label: 'Catálogo' },
            { href: '#custom', label: 'Custom' },
            { href: '#cv', label: 'CV' },
            { href: '#faqs', label: 'FAQs' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap shrink-0 py-1 text-white transition-colors duration-150"
            >
              <span>{link.label}</span>
              <span className="uw-seam-bar absolute bottom-0 left-0 right-0 h-[2px] bg-[#E60000]" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile menu */}
        <div className="flex items-center gap-3 shrink-0">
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
          className="md:hidden bg-black border-t border-white/25 px-4 py-4 flex flex-col gap-3 font-mono text-sm uppercase"
        >
          <a
            href="#proyecto"
            onClick={handleNavClick}
            className="py-2 border-b border-white/15 text-white hover:text-[#E60000]"
          >
            Sobre mí
          </a>
          <a
            href="#catalogo"
            onClick={handleNavClick}
            className="py-2 border-b border-white/15 text-white hover:text-[#E60000]"
          >
            Catálogo
          </a>
          <a
            href="#custom"
            onClick={handleNavClick}
            className="py-2 border-b border-white/15 text-white hover:text-[#E60000]"
          >
            Custom
          </a>
          <a
            href="#cv"
            onClick={handleNavClick}
            className="py-2 border-b border-white/15 text-white hover:text-[#E60000]"
          >
            CV
          </a>
          <a
            href="#faqs"
            onClick={handleNavClick}
            className="py-2 text-white hover:text-[#E60000]"
          >
            FAQs
          </a>
        </nav>
      )}
    </header>
  );
}
