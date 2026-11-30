import { ReactNode, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { StitchRuleDivider } from './AtelierSketches';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

interface FaqItem {
  id: string;
  questionEs: string;
  questionEn: string;
  answerEs: ReactNode;
  answerEn: ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'catalogo-vs-1of1',
    questionEs: '¿Qué diferencia hay entre el catálogo y las piezas 1 of 1?',
    questionEn: 'What is the difference between catalog items and 1 of 1 pieces?',
    answerEs: (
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
    answerEn: (
      <>
        Catalog garments are crafted in{' '}
        <strong className="font-semibold text-black">small batches</strong> using our{' '}
        <strong className="font-semibold text-black">in-house patterns</strong> with
        selectable sizes. <strong className="font-semibold text-black">1 of 1</strong>{' '}
        pieces are{' '}
        <strong className="font-semibold text-black">unrepeatable editions</strong>{' '}
        handcrafted entirely in our Madrid atelier, with{' '}
        <strong className="font-semibold text-black">only one unit ever made</strong>.
      </>
    ),
  },
  {
    id: 'como-pedir-custom',
    questionEs: '¿Cómo funciona un encargo custom o intervenir mi propia prenda?',
    questionEn: 'How does a custom commission or intervening my own garment work?',
    answerEs: (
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
    answerEn: (
      <>
        Fill out the form in the{' '}
        <strong className="font-semibold text-black">Custom Orders section</strong>{' '}
        specifying the base garment, desired techniques, and attach your{' '}
        <strong className="font-semibold text-black">reference photos</strong> directly
        on the site. We will reply by email with a{' '}
        <strong className="font-semibold text-black">fixed quote and timeline</strong>{' '}
        before starting work in the atelier.
      </>
    ),
  },
  {
    id: 'plazos-envio',
    questionEs: '¿Cuánto tarda la confección y el envío?',
    questionEn: 'How long do construction and shipping take?',
    answerEs: (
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
    answerEn: (
      <>
        In-stock garments are prepared and shipped within{' '}
        <strong className="font-semibold text-black">3 to 5 business days</strong>.{' '}
        <strong className="font-semibold text-black">
          Custom commissions and made-to-order pieces
        </strong>{' '}
        require <strong className="font-semibold text-black">2 to 4 weeks</strong>{' '}
        depending on quilting, patternmaking, or embroidery complexity.
      </>
    ),
  },
  {
    id: 'tallas-medidas',
    questionEs: '¿Cómo sé qué talla elegir o si puedo pedir ajustes a medida?',
    questionEn: 'How do I choose my size or request custom fit adjustments?',
    answerEs: (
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
    answerEn: (
      <>
        Every catalog garment includes its{' '}
        <strong className="font-semibold text-black">flat-lay measurements</strong> and
        silhouette cut. If you need sleeve, inseam, or waist adjustments, select{' '}
        <strong className="font-semibold text-black">Custom fit</strong> in the Custom
        section or add a note at checkout.
      </>
    ),
  },
  {
    id: 'lavado-cuidado',
    questionEs: '¿Cómo debo lavar y cuidar las prendas intervenidas?',
    questionEn: 'How should I wash and care for intervened garments?',
    answerEs: (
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
    answerEn: (
      <>
        We recommend washing{' '}
        <strong className="font-semibold text-black">inside out in cold water</strong> on
        a gentle cycle or by hand,{' '}
        <strong className="font-semibold text-black">avoiding tumble drying</strong>, and{' '}
        <strong className="font-semibold text-black">never ironing directly</strong> over
        quilted panels, raw appliqués, or embroidery.
      </>
    ),
  },
  {
    id: 'cambios-devoluciones',
    questionEs: '¿Se aceptan cambios o devoluciones?',
    questionEn: 'Do you accept exchanges or returns?',
    answerEs: (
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
    answerEn: (
      <>
        For standard catalog garments we accept{' '}
        <strong className="font-semibold text-black">
          size exchanges within 14 days
        </strong>{' '}
        of delivery provided the item is unworn.{' '}
        <strong className="font-semibold text-black">
          1 of 1 pieces and bespoke custom orders
        </strong>{' '}
        <strong className="font-semibold text-black">are final sale</strong> unless there
        is a construction defect.
      </>
    ),
  },
];

export function FaqSection() {
  const { t } = useLanguage();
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
        meta={t('Dudas frecuentes', 'Frequently asked')}
        surface="light"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left header column */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between">
          <div className="px-6 sm:px-10 lg:px-16 py-14 sm:py-20 lg:py-24">
            <span className="font-hand text-2xl text-[#E60000] block mb-1">
              {t('Guía rápida de taller', 'Quick atelier guide')}
            </span>
            <BrutalistReveal>
              <h2 className="uppercase leading-[0.92] tracking-[-0.02em] text-3xl sm:text-5xl">
                <span className="font-display font-extrabold text-black">FAQs </span>
                <span className="font-condensed font-black uw-text-stroke-black">
                  INFO
                </span>
              </h2>
            </BrutalistReveal>
            <p className="mt-4 text-sm sm:text-base text-neutral-800 leading-relaxed max-w-sm">
              {t(
                <>
                  Resolvemos las dudas habituales sobre{' '}
                  <strong className="font-semibold text-black">tallas</strong>,{' '}
                  <strong className="font-semibold text-black">encargos custom</strong>,{' '}
                  <strong className="font-semibold text-black">plazos de envío</strong> y{' '}
                  <strong className="font-semibold text-black">
                    cuidado de cada prenda
                  </strong>{' '}
                  de taller.
                </>,
                <>
                  Answers to common questions about{' '}
                  <strong className="font-semibold text-black">sizing</strong>,{' '}
                  <strong className="font-semibold text-black">
                    custom commissions
                  </strong>
                  , <strong className="font-semibold text-black">shipping times</strong>,
                  and <strong className="font-semibold text-black">garment care</strong>.
                </>
              )}
            </p>
          </div>

          <div>
            <StitchRuleDivider surface="light" />
            <div className="px-6 sm:px-10 lg:px-16 py-8 sm:py-10 flex items-center justify-between lg:flex-col lg:items-start gap-4">
              <p className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                {t('¿Tienes otra consulta?', 'Have another question?')}
              </p>
              <a
                href="mailto:urbanwesttcomunity@gmail.com"
                className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 h-11 px-5 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:border-[#E60000] transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>{t('Escribir al taller', 'Email the atelier')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right accordion list — flush top-to-bottom brutalist grid with zero vertical gaps */}
        <div className="lg:col-span-8 divide-y divide-black flex flex-col">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white flex-1 flex flex-col justify-center"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex-1 px-6 sm:px-10 lg:px-14 py-6 sm:py-7 flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer select-none transition-colors duration-150 hover:bg-neutral-100"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-black leading-snug pointer-events-none">
                    {t(item.questionEs, item.questionEn)}
                  </span>
                  <span
                    className={`w-8 h-8 border border-black inline-flex items-center justify-center shrink-0 pointer-events-none transition-colors duration-150 ${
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
                      <div className="px-6 sm:px-10 lg:px-14 pb-6 pt-0.5 text-sm sm:text-base text-neutral-800 leading-relaxed max-w-3xl">
                        {t(item.answerEs, item.answerEn)}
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
