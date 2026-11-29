import { ReactNode, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrutalistReveal } from './BrutalistReveal';
import { StitchRuleDivider } from './AtelierSketches';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

interface FaqItem {
  id: string;
  question: string;
  answer: ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'catalogo-vs-1of1',
    question: '¿Qué diferencia hay entre el catálogo y las piezas 1 of 1?',
    answer: (
      <>
        Las prendas de catálogo se confeccionan en{' '}
        <strong className="font-semibold text-black">tiradas cortas</strong> bajo{' '}
        <strong className="font-semibold text-black">patronaje propio</strong> con tallas
        seleccionables. Las piezas{' '}
        <strong className="font-semibold text-black">1 of 1</strong> son{' '}
        <strong className="font-semibold text-black">ejemplares irrepetibles</strong>{' '}
        hechos íntegramente a mano en el taller y{' '}
        <strong className="font-semibold text-black">
          solo existe una unidad disponible
        </strong>
        .
      </>
    ),
  },
  {
    id: 'como-pedir-custom',
    question: '¿Cómo funciona un encargo custom o intervenir mi propia prenda?',
    answer: (
      <>
        Completa el formulario de la{' '}
        <strong className="font-semibold text-black">sección Custom</strong> indicando la
        prenda base, las técnicas deseadas y adjunta tus{' '}
        <strong className="font-semibold text-black">fotos de referencia</strong>{' '}
        directamente desde la web. Te responderemos por correo con{' '}
        <strong className="font-semibold text-black">presupuesto cerrado y plazo</strong>{' '}
        antes de empezar el trabajo en taller.
      </>
    ),
  },
  {
    id: 'plazos-envio',
    question: '¿Cuánto tarda la confección y el envío?',
    answer: (
      <>
        Las prendas disponibles en stock se preparan y envían en un plazo de{' '}
        <strong className="font-semibold text-black">3 a 5 días laborables</strong>. Los{' '}
        <strong className="font-semibold text-black">
          encargos custom y prendas bajo pedido
        </strong>{' '}
        requieren entre{' '}
        <strong className="font-semibold text-black">2 y 4 semanas</strong> según el nivel
        de acolchado, patronaje o bordado.
      </>
    ),
  },
  {
    id: 'tallas-medidas',
    question: '¿Cómo sé qué talla elegir o si puedo pedir ajustes a medida?',
    answer: (
      <>
        Cada prenda del catálogo incluye sus{' '}
        <strong className="font-semibold text-black">medidas principales</strong> y el
        tipo de corte. Si necesitas ajustar el largo de manga, pierna o cintura, puedes
        seleccionar la opción{' '}
        <strong className="font-semibold text-black">A medida</strong> en la sección
        Custom o indicarlo en las{' '}
        <strong className="font-semibold text-black">notas del pedido</strong>.
      </>
    ),
  },
  {
    id: 'lavado-cuidado',
    question: '¿Cómo debo lavar y cuidar las prendas intervenidas?',
    answer: (
      <>
        Recomendamos lavar siempre{' '}
        <strong className="font-semibold text-black">del revés en agua fría</strong> con
        programa delicado o a mano,{' '}
        <strong className="font-semibold text-black">evitar la secadora</strong> y{' '}
        <strong className="font-semibold text-black">no planchar directamente</strong>{' '}
        sobre acolchados, apliques crudos o bordados para mantener el volumen y las
        costuras intactas.
      </>
    ),
  },
  {
    id: 'cambios-devoluciones',
    question: '¿Se aceptan cambios o devoluciones?',
    answer: (
      <>
        En prendas de catálogo estándar admitimos{' '}
        <strong className="font-semibold text-black">
          cambios de talla durante los 14 días
        </strong>{' '}
        posteriores a la entrega siempre que la prenda no haya sido usada. Las{' '}
        <strong className="font-semibold text-black">
          piezas 1 of 1 y los encargos custom a medida
        </strong>{' '}
        <strong className="font-semibold text-black">no admiten devolución</strong> salvo
        defecto de confección.
      </>
    ),
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      data-surface="light"
      className="scroll-mt-16 bg-white text-black border-b border-black"
    >
      <SectionDivider
        title="FAQs"
        meta="Dudas frecuentes"
        surface="light"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left header column */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between">
          <div className="px-6 sm:px-10 lg:px-16 py-14 sm:py-20 lg:py-24">
            <BrutalistReveal>
              <h2 className="font-display uppercase text-black leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                FAQs
              </h2>
            </BrutalistReveal>
            <p className="mt-4 text-sm sm:text-base text-neutral-800 leading-relaxed max-w-sm">
              Resolvemos las dudas habituales sobre{' '}
              <strong className="font-semibold text-black">tallas</strong>,{' '}
              <strong className="font-semibold text-black">encargos custom</strong>,{' '}
              <strong className="font-semibold text-black">plazos de envío</strong> y{' '}
              <strong className="font-semibold text-black">cuidado de cada prenda</strong>{' '}
              de taller.
            </p>
          </div>

          <div>
            <StitchRuleDivider surface="light" />
            <div className="px-6 sm:px-10 lg:px-16 py-8 sm:py-10 flex items-center justify-between lg:flex-col lg:items-start gap-4">
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                ¿Tienes otra consulta?
              </p>
              <a
                href="mailto:urbanwesttcomunity@gmail.com"
                className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 h-11 px-5 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:border-[#E60000] transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>Escribir al taller</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right accordion list */}
        <div className="lg:col-span-8 divide-y divide-black py-6 lg:py-12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 sm:px-10 lg:px-14 py-6 sm:py-7 flex items-center justify-between gap-4 sm:gap-6 text-left transition-colors duration-150 hover:bg-neutral-100"
                >
                  <span className="font-sans text-sm sm:text-base font-semibold text-black leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-7 h-7 sm:w-8 sm:h-8 border border-black flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      isOpen
                        ? 'bg-[#E60000] border-[#E60000] text-white'
                        : 'bg-white text-black'
                    }`}
                  >
                    <MaterialSymbol
                      name={isOpen ? 'remove' : 'add'}
                      className="w-4 h-4"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-10 lg:px-12 pb-5 pt-0.5 text-sm sm:text-base text-neutral-800 leading-relaxed max-w-3xl">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
