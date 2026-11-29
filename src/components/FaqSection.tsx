import { useState } from 'react';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'catalogo-vs-1of1',
    question: '¿Qué diferencia hay entre el catálogo y las piezas 1 of 1?',
    answer:
      'Las prendas de catálogo se confeccionan en tiradas cortas bajo patronaje propio con tallas seleccionables. Las piezas 1 of 1 son ejemplares irrepetibles hechos íntegramente a mano en el taller y solo existe una unidad disponible.',
  },
  {
    id: 'como-pedir-custom',
    question: '¿Cómo funciona un encargo custom o intervenir mi propia prenda?',
    answer:
      'Rellena la hoja de pedido en la sección Custom indicando la prenda base, las técnicas deseadas y adjunta tus fotos de referencia directamente desde la web. Te responderemos por correo con presupuesto cerrado y plazo antes de empezar el trabajo en taller.',
  },
  {
    id: 'plazos-envio',
    question: '¿Cuánto tarda la confección y el envío?',
    answer:
      'Las prendas disponibles en stock se preparan y envían en un plazo de 3 a 5 días laborables. Los encargos custom y las prendas confeccionadas bajo pedido requieren entre 2 y 4 semanas según el nivel de acolchado, patronaje o bordado.',
  },
  {
    id: 'tallas-medidas',
    question: '¿Cómo sé qué talla elegir o si puedo pedir ajustes a medida?',
    answer:
      'Cada ficha del catálogo incluye las medidas principales de la prenda y el tipo de corte. Si necesitas ajustar el largo de manga, pierna o cintura, puedes seleccionar la opción A medida en la sección Custom o escribirlo en las notas del pedido.',
  },
  {
    id: 'lavado-cuidado',
    question: '¿Cómo debo lavar y cuidar las prendas intervenidas?',
    answer:
      'Recomendamos lavar siempre del revés en agua fría con programa delicado o a mano, evitar la secadora y no planchar directamente sobre acolchados, apliques crudos o bordados para conservar el volumen y las costuras intactas.',
  },
  {
    id: 'cambios-devoluciones',
    question: '¿Se aceptan cambios o devoluciones?',
    answer:
      'En prendas de catálogo estándar admitimos cambios de talla durante los 14 días posteriores a la entrega siempre que la prenda no haya sido usada. Las piezas 1 of 1 y los encargos custom a medida no admiten devolución salvo defecto de confección.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      data-surface="light"
      className="bg-white text-black border-b border-black"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left header column */}
        <div className="lg:col-span-4 px-5 sm:px-10 lg:px-14 py-12 sm:py-16 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between gap-8">
          <div>
            <BrutalistReveal>
              <h2 className="font-display uppercase text-black leading-[0.95] tracking-[-0.02em] text-3xl sm:text-5xl">
                FAQs
              </h2>
            </BrutalistReveal>
            <p className="mt-4 text-sm sm:text-base text-neutral-800 leading-relaxed max-w-sm">
              Resolvemos las dudas habituales sobre{' '}
              <strong className="font-semibold text-black">tallas</strong>,{' '}
              <strong className="font-semibold text-black">encargos custom</strong>,
              envíos y cuidado de cada prenda de taller.
            </p>
          </div>

          <div className="pt-4 border-t border-black/20 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-neutral-600">
              ¿Tienes otra consulta?
            </p>
            <a
              href="mailto:urbanwesttcomunity@gmail.com"
              className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 h-11 px-5 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:border-[#E60000] transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
            >
              <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
              <span>Escribir al taller</span>
            </a>
          </div>
        </div>

        {/* Right accordion list */}
        <div className="lg:col-span-8 divide-y divide-black">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-5 sm:px-10 lg:px-12 py-6 flex items-center justify-between gap-6 text-left transition-colors duration-150 hover:bg-neutral-100"
                >
                  <span className="font-sans text-base sm:text-lg font-semibold text-black leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 border border-black flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      isOpen ? 'bg-[#E60000] border-[#E60000] text-white' : 'bg-white text-black'
                    }`}
                  >
                    <MaterialSymbol
                      name={isOpen ? 'remove' : 'add'}
                      className="w-4 h-4"
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-10 lg:px-12 pb-6 pt-1 text-sm sm:text-base text-neutral-800 leading-relaxed max-w-3xl"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
