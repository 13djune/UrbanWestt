import { useState } from 'react';
import { motion } from 'motion/react';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

const FASHION_SKILLS = [
  'Alta Costura',
  'Patronaje Industrial',
  'Textil y Piel',
  'Escalado de Tallas',
  'Confección a Mano',
  'Conocimiento de Tejidos',
  'Intervención Textil',
  'Patchwork',
  'Atención en Tienda',
  'Artes Plásticas',
];

const TECHNICAL_PROFICIENCY = [
  {
    name: 'Patronaje industrial y escalado',
    category: 'Taller',
    level: 95,
  },
  {
    name: 'Alta costura y confección manual',
    category: 'Taller',
    level: 92,
  },
  {
    name: 'Intervención textil y patchwork',
    category: 'Taller',
    level: 94,
  },
  {
    name: 'Adobe Illustrator / Fichas técnicas',
    category: 'Software',
    level: 88,
  },
  {
    name: 'Adobe Photoshop / Dirección visual',
    category: 'Software',
    level: 85,
  },
  {
    name: 'Patronaje digital (CAD / Lectra)',
    category: 'Software',
    level: 80,
  },
];

const SOFT_SKILLS = [
  {
    title: 'Atención y asesoramiento',
    detail:
      'Trato directo en tienda, escucha activa y acompañamiento personalizado en cada encargo.',
  },
  {
    title: 'Precisión y rigor técnico',
    detail:
      'Control meticuloso de costuras vistas, medidas, volúmenes y acabados de cada prenda.',
  },
  {
    title: 'Dirección creativa y autonomía',
    detail:
      'Gestión completa desde el concepto y patronaje base hasta la entrega de piezas 1 of 1.',
  },
  {
    title: 'Resolución y adaptabilidad',
    detail:
      'Capacidad para traducir referencias complejas en patrones viables y soluciones de taller.',
  },
];

const EDUCATION_ITEMS = [
  {
    id: 'velez-per',
    period: 'ene. 2023 - nov. 2026',
    level: 'Especialización',
    institution: 'Vélez Per',
    degree: 'Título privado en Alta Costura',
  },
  {
    id: 'campusfp',
    period: 'sept. 2021 - jun. 2023',
    level: 'Grado Superior',
    institution: 'CampusFP',
    degree: 'Ciclo Formativo de Grado Superior en Patronaje y Moda',
  },
  {
    id: 'ortega-gasset',
    period: 'sept. 2019 - jun. 2021',
    level: 'Bachillerato',
    institution: 'Colegio Ortega y Gasset',
    degree: 'Bachillerato de Artes (Fine / Studio Arts)',
  },
];

const EXPERIENCE_ITEMS = [
  {
    id: 'pertinez',
    period: 'Actualidad',
    location: 'Centro de Madrid',
    company: 'Pertiñez',
    role: 'Asesoramiento textil y atención en tienda',
  },
  {
    id: 'urban-westt',
    period: '2022 - Actualidad',
    location: 'Proyecto propio',
    company: 'URBAN_WESTT',
    role: 'Fundadora, patronista y diseñadora (Albus Westt)',
  },
];

function downloadWorkshopDossier() {
  const dossierText = [
    'URBAN_WESTT — DOSSIER DE TALLER Y CURRÍCULUM',
    '============================================================',
    'Alba Romero Moral (Albus Westt)',
    'Patronaje y Moda / Alta Costura / Intervención Textil',
    'Madrid, España',
    '',
    'CONTACTO Y REDES',
    '------------------------------------------------------------',
    'Email:     urbanwesttcomunity@gmail.com',
    'Instagram: https://www.instagram.com/urban_westt',
    'TikTok:    https://www.tiktok.com/@urban_westt',
    'LinkedIn:  https://www.linkedin.com/in/alba-romero-moral-257045144/',
    'Horario:   Lunes a Viernes 10:00 - 19:00 / Sábados cita previa',
    '',
    'EXPERIENCIA',
    '------------------------------------------------------------',
    '- Pertiñez (Actualidad / Centro de Madrid)',
    '  Asesoramiento textil y atención en tienda.',
    '- URBAN_WESTT (2022 - Actualidad / Proyecto propio)',
    '  Fundadora, patronista y diseñadora (Albus Westt).',
    '  Patronaje propio, piezas 1 of 1, tiradas cortas y encargos custom.',
    '',
    'EDUCACIÓN',
    '------------------------------------------------------------',
    '- Vélez Per (ene. 2023 - nov. 2026)',
    '  Título privado en Alta Costura.',
    '- CampusFP (sept. 2021 - jun. 2023)',
    '  Ciclo Formativo de Grado Superior en Patronaje y Moda.',
    '- Colegio Ortega y Gasset (sept. 2019 - jun. 2021)',
    '  Bachillerato de Artes (Fine / Studio Arts).',
    '',
    'DESTREZA TÉCNICA Y SOFTWARE',
    '------------------------------------------------------------',
    ...TECHNICAL_PROFICIENCY.map(
      (item) => `- ${item.name} (${item.category}): ${item.level}%`
    ),
    '',
    'SOFT SKILLS',
    '------------------------------------------------------------',
    ...SOFT_SKILLS.map((item) => `- ${item.title}: ${item.detail}`),
    '',
    'APTITUDES',
    '------------------------------------------------------------',
    FASHION_SKILLS.join(' / '),
    '',
  ].join('\n');

  const blob = new Blob([dossierText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'URBAN_WESTT_Alba_Romero_Dossier.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CvSection() {
  const [mobileTab, setMobileTab] = useState<'experiencia' | 'educacion'>('experiencia');
  const manualSkills = TECHNICAL_PROFICIENCY.filter((s) => s.category === 'Taller');
  const softwareSkills = TECHNICAL_PROFICIENCY.filter((s) => s.category === 'Software');

  return (
    <section
      id="cv"
      data-surface="dark"
      className="scroll-mt-16 bg-black text-white border-b border-black"
    >
      <SectionDivider
        title="Currículum y Redes"
        meta="Perfil profesional"
        surface="dark"
      />

      <div className="w-full">
        {/* Top CV row: Bio + skill pills + actions on left | Strict 1px brutalist red progress bar grid on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/25">
          <div className="lg:col-span-6 px-5 sm:px-10 lg:px-14 py-7 sm:py-10 border-b lg:border-b-0 lg:border-r border-white/25 flex flex-col justify-between gap-6">
            <div>
              <BrutalistReveal>
                <h2 className="font-display uppercase text-white leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                  Currículum
                </h2>
              </BrutalistReveal>

              <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
                Perfil profesional de{' '}
                <strong className="text-white font-semibold">Alba Romero Moral</strong>{' '}
                (Albus Westt). Formación en{' '}
                <strong className="text-white font-semibold">alta costura</strong> y{' '}
                <strong className="text-white font-semibold">patronaje industrial</strong>{' '}
                combinada con experiencia en tienda en el{' '}
                <strong className="text-white font-semibold">centro de Madrid</strong> y{' '}
                <strong className="text-white font-semibold">dirección de marca propia</strong>.
              </p>

              {/* Compact bordered fashion skill pills below mini bio */}
              <div aria-label="Skills de moda" className="mt-5 flex flex-wrap gap-1.5">
                {FASHION_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center h-6 px-2.5 font-mono text-[10px] uppercase tracking-wider border border-white/25 bg-black text-neutral-300 select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={downloadWorkshopDossier}
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#E60000] text-white hover:text-black font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:border-white transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="download" className="w-4 h-4 shrink-0" />
                <span>Descargar dossier</span>
              </button>
              <a
                href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                target="_blank"
                rel="noopener noreferrer"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-10 px-4 bg-black text-white hover:text-black font-mono text-xs uppercase tracking-wider border border-white transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:urbanwesttcomunity@gmail.com"
                className="uw-btn-slide uw-btn-slide-white inline-flex items-center justify-center gap-2 h-10 px-4 bg-black text-white hover:text-black font-mono text-xs uppercase tracking-wider border border-white/40 hover:border-white transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
              >
                <MaterialSymbol name="mail" className="w-4 h-4 shrink-0" />
                <span>Contactar</span>
              </a>
            </div>
          </div>

          {/* Right column: Strict 1px-line brutalist skills matrix with minimalist #E60000 red progress bars */}
          <div className="lg:col-span-6 bg-black flex flex-col">
            <div className="px-5 sm:px-10 lg:px-10 py-3.5 border-b border-white/25 bg-neutral-950 flex items-center justify-between gap-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                Habilidades técnicas y software
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#E60000] font-semibold tabular-nums">
                Nivel 0 - 100%
              </span>
            </div>

            <div className="flex-1 flex flex-col divide-y divide-white/25">
              {/* Group 1: Manual craft / Taller */}
              <div className="px-5 sm:px-10 lg:px-10 py-2 bg-neutral-950/70 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                <span>Destreza manual / Taller</span>
                <span className="tabular-nums">{manualSkills.length} áreas</span>
              </div>

              {manualSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="px-5 sm:px-10 lg:px-10 py-3.5 flex flex-col gap-2 bg-black hover:bg-neutral-950 transition-colors duration-150"
                >
                  <div className="flex items-baseline justify-between gap-4 font-mono text-xs">
                    <span className="text-white tracking-tight">{skill.name}</span>
                    <strong className="text-[#E60000] font-bold tabular-nums shrink-0">
                      {skill.level}%
                    </strong>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="relative h-[7px] w-full border border-white/40 bg-black overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-white/15 z-10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-2/4 w-px bg-white/15 z-10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-white/15 z-10"
                    />
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full origin-left bg-[#E60000]"
                    />
                  </div>
                </div>
              ))}

              {/* Group 2: Software & Digital */}
              <div className="px-5 sm:px-10 lg:px-10 py-2 bg-neutral-950/70 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                <span>Software y patronaje digital</span>
                <span className="tabular-nums">{softwareSkills.length} herramientas</span>
              </div>

              {softwareSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="px-5 sm:px-10 lg:px-10 py-3.5 flex flex-col gap-2 bg-black hover:bg-neutral-950 transition-colors duration-150"
                >
                  <div className="flex items-baseline justify-between gap-4 font-mono text-xs">
                    <span className="text-white tracking-tight">{skill.name}</span>
                    <strong className="text-[#E60000] font-bold tabular-nums shrink-0">
                      {skill.level}%
                    </strong>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="relative h-[7px] w-full border border-white/40 bg-black overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-white/15 z-10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-2/4 w-px bg-white/15 z-10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-white/15 z-10"
                    />
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full origin-left bg-[#E60000]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile segmented tab switcher for Experience vs Education */}
        <div
          role="tablist"
          aria-label="Alternar experiencia y educación"
          className="grid grid-cols-2 lg:hidden border-b border-white/25 bg-neutral-950"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'experiencia'}
            onClick={() => setMobileTab('experiencia')}
            className={`h-11 px-4 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-r border-white/25 transition-colors duration-150 ${
              mobileTab === 'experiencia'
                ? 'bg-[#E60000] text-white'
                : 'bg-black text-neutral-300 hover:text-white'
            }`}
          >
            <MaterialSymbol name="work" className="w-4 h-4 shrink-0" />
            <span>Experiencia ({EXPERIENCE_ITEMS.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'educacion'}
            onClick={() => setMobileTab('educacion')}
            className={`h-11 px-4 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors duration-150 ${
              mobileTab === 'educacion'
                ? 'bg-white text-black'
                : 'bg-black text-neutral-300 hover:text-white'
            }`}
          >
            <MaterialSymbol name="school" className="w-4 h-4 shrink-0" />
            <span>Educación ({EDUCATION_ITEMS.length})</span>
          </button>
        </div>

        {/* Clearly separated 1px-bordered containers: Experience (dark black + crimson bar) vs Education (high-contrast inverted pure white) */}
        <div className="px-5 sm:px-10 lg:px-14 py-7 sm:py-10 border-b border-white/25 bg-black">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* EXPERIENCE CONTAINER — 1px white border, dark surface, solid crimson header */}
            <div
              className={`lg:col-span-5 border border-white/45 bg-black text-white flex-col ${
                mobileTab === 'experiencia' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              <div className="px-5 sm:px-7 py-3.5 border-b border-white/45 bg-[#E60000] text-white flex items-center justify-between gap-2.5">
                <div className="inline-flex items-center gap-2.5">
                  <MaterialSymbol name="work" className="w-4 h-4 text-white shrink-0" />
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                    Experiencia
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/90">
                  Práctica y taller
                </span>
              </div>

              <div className="divide-y divide-white/25 flex-1">
                {EXPERIENCE_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    data-interactive="true"
                    className="group relative px-5 sm:px-7 py-6 space-y-2.5 transition-colors duration-200 hover:bg-neutral-950"
                  >
                    <div className="uw-seam-bar absolute bottom-0 inset-x-0 h-[3px] bg-[#E60000]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-white/15">
                      <strong className="font-mono text-xs font-bold uppercase tracking-wider text-[#E60000] tabular-nums">
                        {item.period}
                      </strong>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                        {item.location}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-display uppercase text-xl text-white tracking-tight transition-transform duration-200 group-hover:translate-x-1.5">
                        {item.company}
                      </h4>
                      <p className="font-mono text-xs uppercase tracking-wider text-white">
                        <strong className="font-bold">{item.role}</strong>
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-neutral-300">
                      {item.company === 'Pertiñez' ? (
                        <>
                          Trabajo en{' '}
                          <strong className="text-white font-semibold">Pertiñez</strong>,
                          tienda situada en el{' '}
                          <strong className="text-white font-semibold">
                            centro de Madrid
                          </strong>
                          . Atención directa, asesoramiento de producto y gestión diaria de
                          tienda.
                        </>
                      ) : (
                        <>
                          Dirección creativa,{' '}
                          <strong className="text-white font-semibold">
                            patronaje propio
                          </strong>
                          , intervención textil y producción de{' '}
                          <strong className="text-white font-semibold">
                            piezas 1 of 1 y encargos custom
                          </strong>
                          .
                        </>
                      )}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* EDUCATION CONTAINER — 1px crisp border, high-contrast inverted pure white surface */}
            <div
              className={`lg:col-span-7 border border-white bg-white text-black flex-col ${
                mobileTab === 'educacion' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              <div className="px-5 sm:px-7 py-3.5 border-b border-black bg-black text-white flex items-center justify-between gap-2.5">
                <div className="inline-flex items-center gap-2.5">
                  <MaterialSymbol name="school" className="w-4 h-4 text-white shrink-0" />
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                    Educación
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                  Formación académica
                </span>
              </div>

              <div className="divide-y divide-black flex-1">
                {EDUCATION_ITEMS.map((edu) => (
                  <article
                    key={edu.id}
                    data-interactive="true"
                    className="group relative grid grid-cols-1 sm:grid-cols-12 transition-colors duration-200 hover:bg-neutral-50"
                  >
                    <div className="uw-seam-bar absolute bottom-0 inset-x-0 h-[3px] bg-[#E60000]" />
                    <div className="sm:col-span-4 px-5 sm:px-6 py-4 sm:py-5 border-b sm:border-b-0 sm:border-r border-black/20 bg-neutral-100/80 flex sm:flex-col justify-between items-baseline sm:items-start gap-2">
                      <strong className="font-mono text-xs font-bold uppercase tracking-wider text-black tabular-nums leading-snug">
                        {edu.period}
                      </strong>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                        {edu.level}
                      </span>
                    </div>

                    <div className="sm:col-span-8 px-5 sm:px-7 py-4 sm:py-5 space-y-1.5">
                      <h4 className="font-display uppercase text-lg sm:text-xl text-black tracking-tight transition-transform duration-200 group-hover:translate-x-1.5">
                        {edu.institution}
                      </h4>
                      <p className="font-mono text-xs uppercase tracking-wide text-[#E60000]">
                        <strong className="font-bold">{edu.degree}</strong>
                      </p>
                      <p className="pt-0.5 text-sm leading-relaxed text-neutral-800">
                        {edu.institution === 'Vélez Per' && (
                          <>
                            Ejecución de técnicas de{' '}
                            <strong className="text-black font-semibold">
                              alta costura
                            </strong>
                            ,{' '}
                            <strong className="text-black font-semibold">
                              conocimiento técnico de tejidos
                            </strong>{' '}
                            y acabados manuales.
                          </>
                        )}
                        {edu.institution === 'CampusFP' && (
                          <>
                            <strong className="text-black font-semibold">
                              Patronaje industrial en textil y piel
                            </strong>
                            : elaboración y ajuste de patrones base,{' '}
                            <strong className="text-black font-semibold">
                              industrialización y escalado
                            </strong>{' '}
                            para tallas y series de producción.
                          </>
                        )}
                        {edu.institution === 'Colegio Ortega y Gasset' && (
                          <>
                            Formación en{' '}
                            <strong className="text-black font-semibold">
                              artes plásticas
                            </strong>
                            , composición visual y fundamentos de dibujo y volumen.
                          </>
                        )}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Highlighted Soft Skills strip directly beneath Experience & Education */}
        <div className="border-b border-white/25 bg-black">
          <div className="px-5 sm:px-10 lg:px-14 py-3 border-b border-white/25 bg-neutral-950 flex items-center justify-between gap-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Soft Skills
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Metodología y trato en taller
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white/20 gap-[1px]">
            {SOFT_SKILLS.map((soft) => (
              <div
                key={soft.title}
                data-interactive="true"
                className="group bg-black p-5 sm:p-6 space-y-2 transition-colors duration-200 hover:bg-white hover:text-black"
              >
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#E60000]">
                  {soft.title}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed text-neutral-300 group-hover:text-neutral-800 transition-colors duration-200">
                  {soft.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Lower brutalist 1px-divided vertical social & atelier contact grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 divide-x divide-white/25">
          {/* Vertical rotated INSTAGRAM column */}
          <a
            href="https://www.instagram.com/urban_westt"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-3 group relative min-h-[220px] sm:min-h-[260px] p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 border-white/25 hover:bg-[#E60000] transition-colors duration-200"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 group-hover:text-white">
              @urban_westt
            </span>
            <div className="flex-1 flex items-center justify-center py-3">
              <span className="font-display uppercase text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-white [writing-mode:vertical-rl] rotate-180 leading-none select-none">
                INSTAGRAM
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-white">
              Abrir perfil
            </span>
          </a>

          {/* Vertical rotated TIKTOK column */}
          <a
            href="https://www.tiktok.com/@urban_westt"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-3 group relative min-h-[220px] sm:min-h-[260px] p-5 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 border-white/25 hover:bg-[#E60000] transition-colors duration-200"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 group-hover:text-white">
              @urban_westt
            </span>
            <div className="flex-1 flex items-center justify-center py-3">
              <span className="font-display uppercase text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-white [writing-mode:vertical-rl] rotate-180 leading-none select-none">
                TIKTOK
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-white">
              Ver proceso
            </span>
          </a>

          {/* Clean CONTACTO column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 p-5 sm:p-8 flex flex-col justify-between gap-5 border-b sm:border-b-0 border-white/25 font-mono text-xs">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E60000]">
              Contacto
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                  Email taller
                </p>
                <a
                  href="mailto:urbanwesttcomunity@gmail.com"
                  className="mt-1 inline-block text-white hover:text-[#E60000] transition-colors duration-150 break-all"
                >
                  urbanwesttcomunity@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                  LinkedIn
                </p>
                <a
                  href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-white hover:text-[#E60000] transition-colors duration-150"
                >
                  Alba Romero Moral
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                  Ubicación
                </p>
                <p className="mt-1 text-neutral-300">Madrid, España</p>
              </div>
            </div>
          </div>

          {/* Clean HORARIO column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 p-5 sm:p-8 flex flex-col justify-between gap-5 font-mono text-xs">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E60000]">
              Horario
            </h3>
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-3 border-b border-white/15 pb-2">
                <span className="text-neutral-400 uppercase">Lun - Vie</span>
                <span className="text-white tabular-nums">10:00 - 19:00</span>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-white/15 pb-2">
                <span className="text-neutral-400 uppercase">Sábados</span>
                <span className="text-white">Cita previa</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-neutral-400 uppercase">Domingos</span>
                <span className="text-neutral-500">Cerrado</span>
              </div>
              <p className="pt-1 text-[11px] text-neutral-400 leading-relaxed">
                Atención a <strong className="text-white">pedidos custom</strong> y
                pruebas de taller bajo confirmación por email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
