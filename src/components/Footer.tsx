import { BRAND_ASSETS } from '../data/catalog';
import { AppView } from '../types';
import { MaterialSymbol } from './MaterialSymbol';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="light" className="bg-white text-black border-t border-black">
      <div className="w-full">
        {/* Clean 3-column white brutalist footer divided by 1px black lines */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-black border-b border-black">
          {/* Column 1: Logo & brand description */}
          <div className="px-6 sm:px-10 lg:px-14 py-12 border-b md:border-b-0 border-black flex flex-col justify-between gap-5">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('tienda')}
                aria-label="Volver a la tienda URBAN_WESTT"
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
              <p className="mt-4 text-sm text-neutral-700 max-w-sm leading-relaxed">
                <strong className="font-semibold text-black">
                  Moda urbana e intervención textil
                </strong>{' '}
                por{' '}
                <strong className="font-semibold text-black">
                  Alba Romero Moral (Albus Westt)
                </strong>
                .
              </p>
            </div>
            <div>
              <PWAInstallButton variant="footer" />
            </div>
          </div>

          {/* Column 2: Monospace contact & social links */}
          <div className="px-6 sm:px-10 py-12 border-b md:border-b-0 border-black font-mono text-xs space-y-3">
            <p className="uppercase tracking-wider text-neutral-500 font-semibold">
              Contacto y redes
            </p>
            <div>
              <a
                href="mailto:urbanwesttcomunity@gmail.com"
                className="inline-flex items-center gap-2 text-black hover:text-[#E60000] transition-colors duration-150 break-all"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>urbanwesttcomunity@gmail.com</span>
              </a>
            </div>
            <div>
              <a
                href="https://www.instagram.com/urban_westt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-black hover:text-[#E60000] transition-colors duration-150"
              >
                <MaterialSymbol name="link" className="w-4 h-4 shrink-0" />
                <span>instagram.com/urban_westt</span>
              </a>
            </div>
            <div>
              <a
                href="https://www.tiktok.com/@urban_westt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-black hover:text-[#E60000] transition-colors duration-150"
              >
                <MaterialSymbol name="link" className="w-4 h-4 shrink-0" />
                <span>tiktok.com/@urban_westt</span>
              </a>
            </div>
            <div>
              <a
                href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-black hover:text-[#E60000] transition-colors duration-150"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>linkedin.com/in/alba-romero-moral</span>
              </a>
            </div>
          </div>

          {/* Column 3: Monospace navigation & legal */}
          <div className="px-6 sm:px-10 py-12 font-mono text-xs flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="uppercase tracking-wider text-neutral-500 font-semibold">
                Vistas y acceso directo
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <button
                  type="button"
                  onClick={() => onNavigate('tienda')}
                  className="text-black hover:text-[#E60000] transition-colors duration-150"
                >
                  Tienda
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('proyecto')}
                  className="text-black hover:text-[#E60000] transition-colors duration-150"
                >
                  El Proyecto
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('sobre-mi')}
                  className="text-black hover:text-[#E60000] transition-colors duration-150"
                >
                  Sobre mí
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda', 'catalogo')}
                  className="text-neutral-600 hover:text-[#E60000] transition-colors duration-150"
                >
                  Catálogo
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda', 'custom')}
                  className="text-neutral-600 hover:text-[#E60000] transition-colors duration-150"
                >
                  Pedidos Custom
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda', 'faqs')}
                  className="text-neutral-600 hover:text-[#E60000] transition-colors duration-150"
                >
                  FAQs
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-black/15 text-[11px] uppercase tracking-wider text-neutral-600 space-y-1.5 tabular-nums">
              <p>URBAN_WESTT — Madrid</p>
              <p>{year} Todos los derechos reservados</p>
              <p>
                Web creada por{' '}
                <a
                  href="https://belencastillo.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black font-semibold underline underline-offset-4 hover:text-[#E60000] transition-colors duration-150"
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
