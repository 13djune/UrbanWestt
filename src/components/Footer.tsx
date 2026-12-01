import { useLanguage } from '../context/LanguageContext';
import { BRAND_ASSETS } from '../data/catalog';
import { AppView } from '../types';
import { MaterialSymbol } from './MaterialSymbol';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="light"
      className="bg-[#EAE5DA] text-[#111111] border-t border-[#111111]/25"
    >
      <div className="w-full">
        {/* Clean 3-column warm cream brutalist footer divided by subtle 1px ink lines */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-[#111111]/20">
          {/* Column 1: Logo & brand description */}
          <div className="px-6 sm:px-10 lg:px-14 py-12 border-b md:border-b-0 border-[#111111]/20 flex flex-col justify-between gap-5">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('tienda')}
                aria-label={t(
                  'Volver a la tienda URBAN_WESTT',
                  'Back to URBAN_WESTT store'
                )}
                className="inline-block group text-left"
              >
                <img
                  src={BRAND_ASSETS.logoBlack}
                  alt="URBAN WEST"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-16 sm:h-20 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </button>
              <p className="mt-4 text-sm text-stone-700 max-w-sm leading-relaxed">
                {t(
                  <>
                    <strong className="font-semibold text-[#111111]">
                      Moda urbana e intervención textil
                    </strong>{' '}
                    por{' '}
                    <strong className="font-semibold text-[#111111]">
                      Alba Romero Moral (Albus Westt)
                    </strong>
                    .
                  </>,
                  <>
                    <strong className="font-semibold text-[#111111]">
                      Streetwear and textile intervention
                    </strong>{' '}
                    by{' '}
                    <strong className="font-semibold text-[#111111]">
                      Alba Romero Moral (Albus Westt)
                    </strong>
                    .
                  </>
                )}
              </p>
            </div>
            <div>
              <PWAInstallButton variant="footer" />
            </div>
          </div>

          {/* Column 2: Monospace contact & social links */}
          <div className="px-6 sm:px-10 py-12 border-b md:border-b-0 border-[#111111]/20 font-mono text-xs space-y-2">
            <p className="uppercase tracking-wider text-stone-600 font-semibold pb-1">
              {t('Contacto y redes', 'Contact & Social')}
            </p>
            <div>
              <a
                href="mailto:urbanwesttcomunity@gmail.com"
                className="w-full min-h-[40px] px-2.5 -mx-2.5 py-2 inline-flex items-center gap-2.5 text-[#111111] hover:text-[#E60000] hover:bg-[#FAF8F4]/70 cursor-pointer transition-colors duration-150 break-all"
              >
                <MaterialSymbol
                  name="mail"
                  className="w-4 h-4 shrink-0 pointer-events-none"
                />
                <span className="pointer-events-none">urbanwesttcomunity@gmail.com</span>
              </a>
            </div>
            <div>
              <a
                href="https://www.instagram.com/urban_westt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[40px] px-2.5 -mx-2.5 py-2 inline-flex items-center gap-2.5 text-[#111111] hover:text-[#E60000] hover:bg-[#FAF8F4]/70 cursor-pointer transition-colors duration-150"
              >
                <MaterialSymbol
                  name="link"
                  className="w-4 h-4 shrink-0 pointer-events-none"
                />
                <span className="pointer-events-none">instagram.com/urban_westt</span>
              </a>
            </div>
            <div>
              <a
                href="https://www.tiktok.com/@urban_westt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[40px] px-2.5 -mx-2.5 py-2 inline-flex items-center gap-2.5 text-[#111111] hover:text-[#E60000] hover:bg-[#FAF8F4]/70 cursor-pointer transition-colors duration-150"
              >
                <MaterialSymbol
                  name="link"
                  className="w-4 h-4 shrink-0 pointer-events-none"
                />
                <span className="pointer-events-none">tiktok.com/@urban_westt</span>
              </a>
            </div>
            <div>
              <a
                href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[40px] px-2.5 -mx-2.5 py-2 inline-flex items-center gap-2.5 text-[#111111] hover:text-[#E60000] hover:bg-[#FAF8F4]/70 cursor-pointer transition-colors duration-150"
              >
                <MaterialSymbol
                  name="person"
                  className="w-4 h-4 shrink-0 pointer-events-none"
                />
                <span className="pointer-events-none">
                  linkedin.com/in/alba-romero-moral
                </span>
              </a>
            </div>
          </div>

          {/* Column 3: Monospace navigation & legal */}
          <div className="px-6 sm:px-10 py-12 font-mono text-xs flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="uppercase tracking-wider text-stone-600 font-semibold">
                {t('Vistas y acceso directo', 'Views & Quick Links')}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('tienda')}
                  className="min-h-[38px] px-3.5 py-1.5 border border-[#111111]/30 bg-[#FAF8F4] text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">{t('Tienda', 'Store')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('proyecto')}
                  className="min-h-[38px] px-3.5 py-1.5 border border-[#111111]/30 bg-[#FAF8F4] text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">
                    {t('El Proyecto', 'The Project')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('sobre-mi')}
                  className="min-h-[38px] px-3.5 py-1.5 border border-[#111111]/30 bg-[#FAF8F4] text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">
                    {t('Sobre mí', 'About Me')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda', 'catalogo')}
                  className="min-h-[38px] px-3.5 py-1.5 border border-[#111111]/20 bg-[#F4F1EA] text-stone-800 hover:bg-[#E60000] hover:text-white hover:border-[#E60000] inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">
                    {t('Catálogo', 'Catalog')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda', 'custom')}
                  className="min-h-[38px] px-3.5 py-1.5 border border-[#111111]/20 bg-[#F4F1EA] text-stone-800 hover:bg-[#E60000] hover:text-white hover:border-[#E60000] inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">
                    {t('Pedidos Custom', 'Custom Orders')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda', 'faqs')}
                  className="min-h-[38px] px-3.5 py-1.5 border border-[#111111]/20 bg-[#F4F1EA] text-stone-800 hover:bg-[#E60000] hover:text-white hover:border-[#E60000] inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">FAQs</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#111111]/15 text-[11px] uppercase tracking-wider text-stone-600 space-y-1.5 tabular-nums">
              <p>URBAN_WESTT — Madrid</p>
              <p>
                {year}{' '}
                {t('Todos los derechos reservados', 'All rights reserved')}
              </p>
              <p>
                {t('Web creada por', 'Website by')}{' '}
                <a
                  href="https://belencastillo.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111111] font-semibold underline underline-offset-4 hover:text-[#E60000] transition-colors duration-150"
                >
                  June Castillo
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
