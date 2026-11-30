import { useLanguage } from '../context/LanguageContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 border border-[#E60000] bg-black text-white px-4 py-2.5 font-mono text-xs uppercase tracking-wider flex items-center gap-2.5"
    >
      <span className="inline-block bg-[#E60000] text-white px-1.5 py-0.5 text-[10px] font-bold">
        OFFLINE
      </span>
      <span>
        {t(
          'Modo sin conexión — Usando datos en caché',
          'Offline mode — Using cached data'
        )}
      </span>
    </div>
  );
}
