import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { MaterialSymbol } from './MaterialSymbol';

interface PWAInstallButtonProps {
  variant?: 'header' | 'footer';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const buttonClass =
    variant === 'header'
      ? 'inline-flex items-center justify-center gap-1.5 h-9 px-3 border border-white/40 bg-black text-white hover:bg-[#E60000] hover:border-[#E60000] font-mono text-xs uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0'
      : 'inline-flex items-center justify-center gap-2 h-9 px-3.5 border border-black bg-white text-black hover:bg-[#E60000] hover:border-[#E60000] hover:text-white font-mono text-xs uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={buttonClass}>
        <MaterialSymbol name="download" className="w-3.5 h-3.5 shrink-0" />
        <span>Instalar app</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={buttonClass}
        >
          <MaterialSymbol name="download" className="w-3.5 h-3.5 shrink-0" />
          <span>Instalar app</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm border border-white bg-black text-white p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/25 pb-3">
                <h3
                  id="ios-pwa-title"
                  className="font-display uppercase text-lg tracking-tight text-white"
                >
                  Instalar URBAN_WESTT
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Cerrar instrucciones"
                  className="w-8 h-8 border border-white/40 flex items-center justify-center text-white hover:bg-[#E60000] hover:border-[#E60000]"
                >
                  <MaterialSymbol name="close" className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-neutral-200 leading-relaxed list-decimal list-inside">
                <li>
                  Pulsa el botón <strong className="text-white">Compartir</strong> en la
                  barra de Safari.
                </li>
                <li>
                  Desliza y selecciona{' '}
                  <strong className="text-white">Añadir a pantalla de inicio</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full h-10 bg-[#E60000] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:bg-white hover:text-black hover:border-white transition-colors duration-150"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
