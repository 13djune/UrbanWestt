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
    questionEs: '¿Diferencia entre catálogo y 1 of 1?',
    questionEn: 'Catalog vs 1 of 1 pieces?',
    answerEs: (
      <>
        <strong className="font-semibold text-black">Catálogo</strong>: tiradas cortas con
        tallas a elegir. <strong className="font-semibold text-black">1 of 1</strong>:{' '}
        <strong className="font-semibold text-black">pieza irrepetible</strong> hecha a
        mano (solo 1 unidad).
      </>
    ),
    answerEn: (
      <>
        <strong className="font-semibold text-black">Catalog</strong>: small batches in
        selectable sizes. <strong className="font-semibold text-black">1 of 1</strong>:{' '}
        <strong className="font-semibold text-black">unrepeatable piece</strong> made by
        hand (only 1 unit).
      </>
    ),
  },
  {
    id: 'como-pedir-custom',
    questionEs: '¿Cómo encargo un custom?',
    questionEn: 'How do I commission a custom piece?',
    answerEs: (
      <>
        Rellena el <strong className="font-semibold text-black">formulario Custom</strong>{' '}
        con tu prenda, técnicas y{' '}
        <strong className="font-semibold text-black">fotos de referencia</strong>. Te
        enviamos <strong className="font-semibold text-black">presupuesto y plazo</strong>{' '}
        antes de empezar.
      </>
    ),
    answerEn: (
      <>
        Fill out the <strong className="font-semibold text-black">Custom form</strong>{' '}
        with garment, techniques, and{' '}
        <strong className="font-semibold text-black">reference photos</strong>. We email
        you a <strong className="font-semibold text-black">fixed quote &amp; timeline</strong>{' '}
        before starting.
      </>
    ),
  },
  {
    id: 'plazos-envio',
    questionEs: '¿Plazos de confección y envío?',
    questionEn: 'Production & shipping times?',
    answerEs: (
      <>
        <strong className="font-semibold text-black">En stock</strong>:{' '}
        <strong className="font-semibold text-black">3 a 5 días</strong> laborables.{' '}
        <strong className="font-semibold text-black">Custom o bajo pedido</strong>:{' '}
        <strong className="font-semibold text-black">2 a 4 semanas</strong> según técnica.
      </>
    ),
    answerEn: (
      <>
        <strong className="font-semibold text-black">In stock</strong>:{' '}
        <strong className="font-semibold text-black">3 to 5 business days</strong>.{' '}
        <strong className="font-semibold text-black">Custom / made-to-order</strong>:{' '}
        <strong className="font-semibold text-black">2 to 4 weeks</strong> depending on
        detail.
      </>
    ),
  },
  {
    id: 'tallas-medidas',
    questionEs: '¿Tallas y ajustes a medida?',
    questionEn: 'Sizing & custom fit?',
    answerEs: (
      <>
        Cada prenda muestra sus{' '}
        <strong className="font-semibold text-black">medidas exactas en cm</strong>. Para
        ajustes de largo o cintura, elige{' '}
        <strong className="font-semibold text-black">A medida</strong> o indícalo en notas.
      </>
    ),
    answerEn: (
      <>
        Every item lists{' '}
        <strong className="font-semibold text-black">exact flat measurements in cm</strong>
        . For sleeve or waist adjustments, choose{' '}
        <strong className="font-semibold text-black">Bespoke fit</strong> or add a note.
      </>
    ),
  },
  {
    id: 'lavado-cuidado',
    questionEs: '¿Cómo lavar las prendas intervenidas?',
    questionEn: 'How should I wash intervened pieces?',
    answerEs: (
      <>
        Lava <strong className="font-semibold text-black">del revés en agua fría</strong>{' '}
        (delicado o a mano).{' '}
        <strong className="font-semibold text-black">Sin secadora</strong> y sin planchar
        sobre acolchados o bordados.
      </>
    ),
    answerEn: (
      <>
        Wash <strong className="font-semibold text-black">inside out in cold water</strong>{' '}
        (gentle or hand wash).{' '}
        <strong className="font-semibold text-black">No tumble dry</strong> and avoid
        ironing directly over quilting or embroidery.
      </>
    ),
  },
  {
    id: 'cambios-devoluciones',
    questionEs: '¿Cambios y devoluciones?',
    questionEn: 'Exchanges & returns?',
    answerEs: (
      <>
        <strong className="font-semibold text-black">Catálogo</strong>: cambio de talla en{' '}
        <strong className="font-semibold text-black">14 días</strong> sin usar.{' '}
        <strong className="font-semibold text-black">1 of 1 y Custom</strong>:{' '}
        <strong className="font-semibold text-black">sin devolución</strong> salvo defecto.
      </>
    ),
    answerEn: (
      <>
        <strong className="font-semibold text-black">Catalog</strong>:{' '}
        <strong className="font-semibold text-black">14-day size exchange</strong> if
        unworn. <strong className="font-semibold text-black">1 of 1 &amp; Custom</strong>:{' '}
        <strong className="font-semibold text-black">final sale</strong> unless defective.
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
      className="scroll-mt-16 bg-[#F4F1EA] text-[#111111] border-b border-[#111111]/25"
    >
      <SectionDivider
        title="FAQs"
        meta={t('Dudas frecuentes', 'Frequently asked')}
        surface="light"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left header column */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#111111]/20 flex flex-col justify-between">
          <div className="px-6 sm:px-10 lg:px-16 py-14 sm:py-20 lg:py-24">
            <span className="font-hand text-2xl text-[#E60000] block mb-1">
              {t('Guía rápida de taller', 'Quick atelier guide')}
            </span>
            <BrutalistReveal>
              <h2 className="uppercase leading-[0.92] tracking-[-0.02em] text-3xl sm:text-5xl">
                <span className="font-display font-extrabold text-[#111111]">FAQs </span>
                <span className="font-condensed font-black uw-text-stroke-black">
                  INFO
                </span>
              </h2>
            </BrutalistReveal>
            <p className="mt-4 text-sm sm:text-base text-stone-700 leading-relaxed max-w-xs">
              {t(
                <>
                  Respuestas rápidas sobre{' '}
                  <strong className="font-semibold text-[#111111]">tallas</strong>,{' '}
                  <strong className="font-semibold text-[#111111]">custom</strong>,{' '}
                  <strong className="font-semibold text-[#111111]">envíos</strong> y{' '}
                  <strong className="font-semibold text-[#111111]">cuidado textil</strong>.
                </>,
                <>
                  Quick answers on{' '}
                  <strong className="font-semibold text-[#111111]">sizing</strong>,{' '}
                  <strong className="font-semibold text-[#111111]">custom orders</strong>,{' '}
                  <strong className="font-semibold text-[#111111]">shipping</strong>, and{' '}
                  <strong className="font-semibold text-[#111111]">care</strong>.
                </>
              )}
            </p>
          </div>

          <div>
            <StitchRuleDivider surface="light" />
            <div className="px-6 sm:px-10 lg:px-16 py-8 sm:py-10 flex items-center justify-between lg:flex-col lg:items-start gap-4">
              <p className="font-mono text-xs uppercase tracking-wider text-stone-600">
                {t('¿Tienes otra consulta?', 'Have another question?')}
              </p>
              <a
                href="mailto:urbanwesttcomunity@gmail.com"
                className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#111111] text-[#FAF8F4] font-mono text-xs uppercase tracking-wider border border-[#111111] hover:border-[#E60000] transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>{t('Escribir al taller', 'Email the atelier')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right accordion list — flush top-to-bottom brutalist grid with zero vertical gaps */}
        <div className="lg:col-span-8 divide-y divide-[#111111]/20 flex flex-col">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#FAF8F4] flex-1 flex flex-col justify-center"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex-1 px-6 sm:px-10 lg:px-14 py-6 sm:py-7 flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer select-none transition-colors duration-150 hover:bg-[#EAE5DA]/60"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#111111] leading-snug pointer-events-none">
                    {t(item.questionEs, item.questionEn)}
                  </span>
                  <span
                    className={`w-8 h-8 border inline-flex items-center justify-center shrink-0 pointer-events-none transition-colors duration-150 ${
                      isOpen
                        ? 'bg-[#E60000] border-[#E60000] text-white'
                        : 'bg-[#FAF8F4] border-[#111111]/40 text-[#111111]'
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
                      <div className="px-6 sm:px-10 lg:px-14 pb-6 pt-0.5 text-sm sm:text-base text-stone-700 leading-relaxed max-w-3xl">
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
