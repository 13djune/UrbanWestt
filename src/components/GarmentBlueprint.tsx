import { useLanguage } from '../context/LanguageContext';
import { BlueprintKind } from '../types';

interface GarmentBlueprintProps {
  kind: BlueprintKind;
  sku: string;
  gsm: string;
}

export function GarmentBlueprint({ kind, sku, gsm }: GarmentBlueprintProps) {
  const { t } = useLanguage();
  return (
    <div className="w-full h-full bg-white text-black flex flex-col justify-between p-5 select-none">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider border-b border-black pb-2.5">
        <span>{t('PATRÓN DE TALLER // CAD 1:1', 'WORKSHOP PATTERN // CAD 1:1')}</span>
        <span className="tabular-nums">{sku}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-4">
        {kind === 'jacket' && (
          <svg
            viewBox="0 0 280 290"
            className="w-full max-w-[230px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label={t('Patrón técnico de chaqueta', 'Jacket technical pattern')}
          >
            {/* High balaclava collar & hood */}
            <path
              d="M108 32 C108 14, 172 14, 172 32 L178 72 L102 72 Z"
              stroke="#000000"
              strokeWidth="1.5"
            />
            <line x1="104" y1="54" x2="176" y2="54" stroke="#000000" strokeWidth="1.1" />
            {/* Voluminous jacket silhouette */}
            <path
              d="M102 72 L46 84 L20 206 L58 214 L78 134 L78 242 L202 242 L202 134 L222 214 L260 206 L234 84 L178 72"
              stroke="#000000"
              strokeWidth="1.5"
            />
            {/* Center zipper */}
            <line x1="140" y1="54" x2="140" y2="242" stroke="#000000" strokeWidth="1.6" />
            {/* Spiderweb radial quilting guides */}
            <path d="M140 156 L82 94" stroke="#000000" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M140 156 L198 94" stroke="#000000" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M140 156 L78 156" stroke="#000000" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M140 156 L202 156" stroke="#000000" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M140 156 L86 226" stroke="#000000" strokeWidth="1" strokeDasharray="4 3" />
            <path d="M140 156 L194 226" stroke="#000000" strokeWidth="1" strokeDasharray="4 3" />
            {/* Curved web arcs */}
            <path d="M98 112 Q140 128 182 112" stroke="#E60000" strokeWidth="1.6" />
            <path d="M84 186 Q140 170 196 186" stroke="#E60000" strokeWidth="1.6" />
            {/* Ribbed hem & cuffs */}
            <line x1="78" y1="224" x2="202" y2="224" stroke="#000000" strokeWidth="1.2" />
            <line x1="24" y1="190" x2="60" y2="198" stroke="#000000" strokeWidth="1.2" />
            <line x1="256" y1="190" x2="220" y2="198" stroke="#000000" strokeWidth="1.2" />
            {/* Dimension line */}
            <line x1="78" y1="264" x2="202" y2="264" stroke="#737373" strokeWidth="1" />
            <line x1="78" y1="259" x2="78" y2="269" stroke="#737373" strokeWidth="1" />
            <line x1="202" y1="259" x2="202" y2="269" stroke="#737373" strokeWidth="1" />
          </svg>
        )}

        {kind === 'hoodie' && (
          <svg
            viewBox="0 0 280 290"
            className="w-full max-w-[230px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Patrón técnico de sudadera Ark"
          >
            {/* Sculptural peaked hood with spikes */}
            <path
              d="M104 72 L108 40 L124 34 L140 14 L156 34 L172 40 L176 72 Z"
              stroke="#000000"
              strokeWidth="1.5"
            />
            <path d="M114 48 C122 64, 158 64, 166 48" stroke="#000000" strokeWidth="1" />
            {/* Shoulders & Sleeves */}
            <path
              d="M104 72 L46 86 L24 214 L54 220 L76 134 L76 254 L204 254 L204 134 L226 220 L256 214 L234 86 L176 72"
              stroke="#000000"
              strokeWidth="1.5"
            />
            {/* Ribbed cuffs & hem */}
            <line x1="28" y1="198" x2="56" y2="204" stroke="#000000" strokeWidth="1.2" />
            <line x1="252" y1="198" x2="224" y2="204" stroke="#000000" strokeWidth="1.2" />
            <line x1="76" y1="232" x2="204" y2="232" stroke="#000000" strokeWidth="1.2" />
            {/* Center crest seam */}
            <line
              x1="140"
              y1="14"
              x2="140"
              y2="120"
              stroke="#E60000"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            {/* Structural crimson seam ticks */}
            <line x1="98" y1="74" x2="108" y2="74" stroke="#E60000" strokeWidth="2.4" />
            <line x1="172" y1="74" x2="182" y2="74" stroke="#E60000" strokeWidth="2.4" />
            {/* Dimension guides */}
            <line x1="76" y1="274" x2="204" y2="274" stroke="#737373" strokeWidth="1" />
            <line x1="76" y1="269" x2="76" y2="279" stroke="#737373" strokeWidth="1" />
            <line x1="204" y1="269" x2="204" y2="279" stroke="#737373" strokeWidth="1" />
          </svg>
        )}

        {kind === 'pants' && (
          <svg
            viewBox="0 0 280 290"
            className="w-full max-w-[230px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Patrón técnico de pantalón"
          >
            {/* Waistband */}
            <path d="M82 28 L140 36 L198 28 L200 46 L140 54 L80 46 Z" stroke="#000000" strokeWidth="1.5" />
            {/* Wide legs */}
            <path
              d="M80 46 L62 268 L126 268 L140 124 L154 268 L218 268 L200 46"
              stroke="#000000"
              strokeWidth="1.5"
            />
            {/* Lateral fin spikes along outer seams */}
            <path d="M76 86 L62 94 L75 104" stroke="#E60000" strokeWidth="1.6" />
            <path d="M72 136 L58 144 L70 154" stroke="#E60000" strokeWidth="1.6" />
            <path d="M68 186 L54 194 L66 204" stroke="#E60000" strokeWidth="1.6" />
            <path d="M204 86 L218 94 L205 104" stroke="#E60000" strokeWidth="1.6" />
            <path d="M208 136 L222 144 L210 154" stroke="#E60000" strokeWidth="1.6" />
            <path d="M212 186 L226 194 L214 204" stroke="#E60000" strokeWidth="1.6" />
            {/* Center pleat lines */}
            <line x1="102" y1="68" x2="94" y2="254" stroke="#000000" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="178" y1="68" x2="186" y2="254" stroke="#000000" strokeWidth="1" strokeDasharray="4 4" />
            {/* Hem guide */}
            <line x1="62" y1="260" x2="126" y2="260" stroke="#737373" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="154" y1="260" x2="218" y2="260" stroke="#737373" strokeWidth="1" strokeDasharray="2 3" />
          </svg>
        )}

        {kind === 'backpack' && (
          <svg
            viewBox="0 0 280 290"
            className="w-full max-w-[230px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Patrón técnico de mochila"
          >
            {/* Top carry loop */}
            <path d="M124 44 C124 22, 156 22, 156 44" stroke="#000000" strokeWidth="1.6" />
            {/* Main backpack body */}
            <path
              d="M72 118 C72 60, 102 44, 140 44 C178 44, 208 60, 208 118 L216 244 L64 244 Z"
              stroke="#000000"
              strokeWidth="1.6"
            />
            {/* Side strap wings */}
            <path d="M70 202 L42 222 L54 240 L66 232" stroke="#000000" strokeWidth="1.3" />
            <path d="M210 202 L238 222 L226 240 L214 232" stroke="#000000" strokeWidth="1.3" />
            {/* Vertical back zipper seam */}
            <line x1="140" y1="44" x2="140" y2="244" stroke="#000000" strokeWidth="1.2" strokeDasharray="4 3" />
            {/* Appliqué cross outline in crimson */}
            <path
              d="M140 72 L152 96 L146 122 L176 116 L176 144 L146 138 L152 216 L140 228 L128 216 L134 138 L104 144 L104 116 L134 122 L128 96 Z"
              stroke="#E60000"
              strokeWidth="1.6"
            />
            {/* Base gusset dimension */}
            <line x1="64" y1="264" x2="216" y2="264" stroke="#737373" strokeWidth="1" />
            <line x1="64" y1="259" x2="64" y2="269" stroke="#737373" strokeWidth="1" />
            <line x1="216" y1="259" x2="216" y2="269" stroke="#737373" strokeWidth="1" />
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider border-t border-black pt-2.5">
        <span>{t('COSTURA ROJA #E60000', 'RED SEAM #E60000')}</span>
        <span className="tabular-nums">{gsm}</span>
      </div>
    </div>
  );
}
