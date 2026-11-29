import { BRAND_ASSETS } from '../data/catalog';
import { MaterialSymbol } from './MaterialSymbol';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-surface="light" className="bg-white text-black">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-black">
          <div className="md:col-span-5 px-5 sm:px-10 lg:px-14 py-10 border-b md:border-b-0 md:border-r border-black flex items-start justify-between gap-6">
            <div>
              <a
                href="#inicio"
                aria-label="Volver al inicio de URBAN_WESTT"
                className="inline-block group"
              >
                <img
                  src={BRAND_ASSETS.logoBlack}
                  alt="URBAN WEST"
                  referrerPolicy="no-referrer"
                  className="h-24 sm:h-28 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </a>
              <p className="mt-4 text-sm text-neutral-700 max-w-sm leading-relaxed">
                <strong className="font-semibold text-black">
                  Moda urbana e intervención textil
                </strong>{' '}
                por Alba Romero Moral (Albus Westt).
              </p>
            </div>

            <img
              src={BRAND_ASSETS.herradura}
              alt="Sello herradura Good Luck"
              referrerPolicy="no-referrer"
              className="w-16 h-auto object-contain mix-blend-multiply shrink-0 select-none"
            />
          </div>

          <div className="md:col-span-4 px-5 sm:px-10 py-10 border-b md:border-b-0 md:border-r border-black font-mono text-xs space-y-3">
            <p className="uppercase tracking-wider text-neutral-500">Contacto y redes</p>
            <div>
              <a
                href="mailto:pedidos@urbanwestt.com"
                className="inline-flex items-center gap-2 text-black hover:text-[#E60000] transition-colors duration-150"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>pedidos@urbanwestt.com</span>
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

          <div className="md:col-span-3 px-5 sm:px-10 py-10 font-mono text-xs flex items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="uppercase tracking-wider text-neutral-500">Secciones</p>
              <div className="flex flex-col gap-2">
                <a
                  href="#proyecto"
                  className="text-black hover:text-[#E60000] transition-colors duration-150 w-fit"
                >
                  Sobre mí
                </a>
                <a
                  href="#catalogo"
                  className="text-black hover:text-[#E60000] transition-colors duration-150 w-fit"
                >
                  Catálogo
                </a>
                <a
                  href="#custom"
                  className="text-black hover:text-[#E60000] transition-colors duration-150 w-fit"
                >
                  Custom
                </a>
                <a
                  href="#cv"
                  className="text-black hover:text-[#E60000] transition-colors duration-150 w-fit"
                >
                  CV
                </a>
              </div>
            </div>

            <img
              src={BRAND_ASSETS.caballoBlack}
              alt="Emblema caballo de URBAN_WESTT"
              referrerPolicy="no-referrer"
              className="w-16 h-auto object-contain mix-blend-multiply shrink-0 self-end select-none"
            />
          </div>
        </div>

        <div className="px-5 sm:px-10 lg:px-14 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-600">
          <span>URBAN_WESTT — Albus Westt</span>
          <span className="tabular-nums">{year} Todos los derechos reservados</span>
        </div>
      </div>
    </footer>
  );
}
