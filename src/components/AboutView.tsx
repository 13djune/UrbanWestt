import { useState } from 'react';
import { motion } from 'motion/react';
import albusFullBodyImg from '../assets/images/albus_fullbody_bw_1795990375154.jpg';
import albusPortraitClipImg from '../assets/images/albus_portrait_clip_1795990377054.jpg';
import { Language, useLanguage } from '../context/LanguageContext';
import {
  AlbusSignatureSvg,
  BrushMarkX,
  HandDrawnCheckSvg,
  PaperclipSvg,
  StitchRuleDivider,
} from './AtelierSketches';
import { BrutalistReveal } from './BrutalistReveal';
import { EditorialImage } from './EditorialImage';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

interface SkillBarItem {
  nameEs: string;
  nameEn: string;
  level: number;
}

const MANUAL_SKILLS: SkillBarItem[] = [
  { nameEs: 'Patronaje y corte', nameEn: 'Patternmaking & cutting', level: 90 },
  { nameEs: 'Confección y máquina', nameEn: 'Industrial sewing & construction', level: 95 },
  { nameEs: 'Intervención y desgastado', nameEn: 'Textile intervention & distressing', level: 95 },
  { nameEs: 'Bordado manual', nameEn: 'Hand embroidery', level: 85 },
  { nameEs: 'Pintura textil y patchwork', nameEn: 'Fabric painting & patchwork', level: 90 },
];

const SOFTWARE_SKILLS: SkillBarItem[] = [
  { nameEs: 'Adobe Photoshop', nameEn: 'Adobe Photoshop', level: 90 },
  { nameEs: 'Adobe Illustrator', nameEn: 'Adobe Illustrator', level: 85 },
  { nameEs: 'CLO 3D / Patronaje digital', nameEn: 'CLO 3D / Digital patternmaking', level: 80 },
  { nameEs: 'After Effects / Edición', nameEn: 'After Effects / Video editing', level: 75 },
  { nameEs: 'Blender', nameEn: 'Blender', level: 70 },
];

const SOFT_SKILLS = [
  {
    titleEs: 'Atención y asesoramiento',
    titleEn: 'Client consultation',
    detailEs: 'Trato directo en tienda y acompañamiento en cada encargo.',
    detailEn: 'Direct retail service and custom commission guidance.',
    nodeEs: (
      <>
        <strong className="text-[#111111] font-semibold">
          Trato directo
        </strong>{' '}
        en tienda y guía en cada encargo.
      </>
    ),
    nodeEn: (
      <>
        <strong className="text-[#111111] font-semibold">
          Direct service
        </strong>{' '}
        and personal guidance per piece.
      </>
    ),
  },
  {
    titleEs: 'Precisión y rigor técnico',
    titleEn: 'Technical precision',
    detailEs: 'Control exacto de costuras vistas, medidas y acabados.',
    detailEn: 'Strict control of exposed seams, fit, and finishes.',
    nodeEs: (
      <>
        Control exacto de{' '}
        <strong className="text-[#111111] font-semibold">
          costuras vistas
        </strong>
        , medidas y volumen.
      </>
    ),
    nodeEn: (
      <>
        Strict control of{' '}
        <strong className="text-[#111111] font-semibold">
          exposed seams
        </strong>
        , fit, and volume.
      </>
    ),
  },
  {
    titleEs: 'Dirección y autonomía',
    titleEn: 'Creative autonomy',
    detailEs: 'Gestión integral del patrón base a la entrega 1 of 1.',
    detailEn: 'End-to-end execution from base pattern to 1 of 1 delivery.',
    nodeEs: (
      <>
        Gestión completa del{' '}
        <strong className="text-[#111111] font-semibold">
          patrón base
        </strong>{' '}
        a la entrega 1 of 1.
      </>
    ),
    nodeEn: (
      <>
        End-to-end flow from{' '}
        <strong className="text-[#111111] font-semibold">
          base pattern
        </strong>{' '}
        to 1 of 1 delivery.
      </>
    ),
  },
  {
    titleEs: 'Resolución en taller',
    titleEn: 'Atelier problem-solving',
    detailEs: 'Traducción de referencias complejas a patrones viables.',
    detailEn: 'Turning complex references into viable garment patterns.',
    nodeEs: (
      <>
        Convierto referencias complejas en{' '}
        <strong className="text-[#111111] font-semibold">
          patrones viables
        </strong>
        .
      </>
    ),
    nodeEn: (
      <>
        Turning complex ideas into{' '}
        <strong className="text-[#111111] font-semibold">
          viable patterns
        </strong>
        .
      </>
    ),
  },
];

const EDUCATION_ITEMS = [
  {
    id: 'velez-per',
    periodEs: 'ene. 2023 - nov. 2026',
    periodEn: 'Jan 2023 - Nov 2026',
    levelEs: 'Especialización',
    levelEn: 'Specialization',
    institution: 'Vélez Per',
    degreeEs: 'Título privado en Alta Costura',
    degreeEn: 'Private Degree in Haute Couture',
  },
  {
    id: 'campusfp',
    periodEs: 'sept. 2021 - jun. 2023',
    periodEn: 'Sep 2021 - Jun 2023',
    levelEs: 'Grado Superior',
    levelEn: 'Higher Vocational Degree',
    institution: 'CampusFP',
    degreeEs: 'Ciclo Formativo de Grado Superior en Patronaje y Moda',
    degreeEn: 'Higher Degree in Patternmaking & Fashion Design',
  },
  {
    id: 'ortega-gasset',
    periodEs: 'sept. 2019 - jun. 2021',
    periodEn: 'Sep 2019 - Jun 2021',
    levelEs: 'Bachillerato',
    levelEn: 'High School Diploma',
    institution: 'Colegio Ortega y Gasset',
    degreeEs: 'Bachillerato de Artes (Fine / Studio Arts)',
    degreeEn: 'Fine & Studio Arts Diploma',
  },
];

const EXPERIENCE_ITEMS = [
  {
    id: 'pertinez',
    periodEs: 'Actualidad',
    periodEn: 'Present',
    locationEs: 'Centro de Madrid',
    locationEn: 'Downtown Madrid',
    company: 'Pertiñez',
    roleEs: 'Asesoramiento textil y atención en tienda',
    roleEn: 'Textile consultation & retail client service',
  },
  {
    id: 'urban-westt',
    periodEs: '2022 - Actualidad',
    periodEn: '2022 - Present',
    locationEs: 'Proyecto propio',
    locationEn: 'Independent brand',
    company: 'URBAN_WESTT',
    roleEs: 'Fundadora, patronista y diseñadora (Albus Westt)',
    roleEn: 'Founder, patternmaker & designer (Albus Westt)',
  },
];

type PaintToolId = 'pencil' | 'scissors' | 'needle' | 'ruler' | 'bucket';

const PAINT_TOOLS: {
  id: PaintToolId;
  labelEs: string;
  labelEn: string;
  noteEs: string;
  noteEn: string;
}[] = [
  {
    id: 'pencil',
    labelEs: 'Lápiz de patrón',
    labelEn: 'Pattern pencil',
    noteEs: 'HERRAMIENTA: TRAZO DE PATRONAJE BASE',
    noteEn: 'TOOL: BASE PATTERN DRAFTING',
  },
  {
    id: 'scissors',
    labelEs: 'Tijeras de sastre',
    labelEn: 'Tailor shears',
    noteEs: 'HERRAMIENTA: CORTE EN DENIM Y FELPA 500 GSM',
    noteEn: 'TOOL: RAW DENIM & 500 GSM FLEECE CUTTING',
  },
  {
    id: 'needle',
    labelEs: 'Aguja e hilo',
    labelEn: 'Needle & thread',
    noteEs: 'HERRAMIENTA: PESPUNTE VISTO Y BORDADO MANUAL',
    noteEn: 'TOOL: EXPOSED TOPSTITCHING & HAND EMBROIDERY',
  },
  {
    id: 'ruler',
    labelEs: 'Regla escuadra',
    labelEn: 'Tailor square ruler',
    noteEs: 'HERRAMIENTA: ESCALADO DE TALLAS Y MEDIDAS',
    noteEn: 'TOOL: SIZE GRADING & MEASUREMENTS',
  },
  {
    id: 'bucket',
    labelEs: 'Bote de pintura',
    labelEn: 'Fabric dye bucket',
    noteEs: 'HERRAMIENTA: PINTURA TEXTIL Y TINTADO CRUDO',
    noteEn: 'TOOL: FABRIC PAINTING & RAW DYEING',
  },
];

const PAINT_PALETTE = [
  { hex: '#111111', labelEs: 'Negro tinta', labelEn: 'Ink Black' },
  { hex: '#F4F1EA', labelEs: 'Crema taller', labelEn: 'Raw Atelier Cream' },
  { hex: '#FAF8F4', labelEs: 'Papel patrón', labelEn: 'Pattern Paper' },
  { hex: '#E60000', labelEs: 'Rojo hilo taller', labelEn: 'Atelier Thread Red' },
  { hex: '#EAE5DA', labelEs: 'Arena kraft', labelEn: 'Kraft Sand' },
  { hex: '#57534E', labelEs: 'Gris técnico', labelEn: 'Technical Stone' },
  { hex: '#A8A29E', labelEs: 'Acero aguja', labelEn: 'Needle Steel' },
];

function PaintToolIcon({ id }: { id: PaintToolId }) {
  switch (id) {
    case 'pencil':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="w-4 h-4">
          <path
            d="M13.5 3.5L16.5 6.5L6.5 16.5L3 17L3.5 13.5L13.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'scissors':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="365 381 521 492"
          fill="currentColor"
          aria-hidden="true"
          className="w-5 h-5"
        >
          <path d="M744.8 393.7c-2.5 2.9-149.1 204.2-153.3 210.6l-3.8 5.7.6 12.7.5 12.7-6.9 13.9-7 13.8-30.3 31.2c-34.1 35.1-41.8 43.4-52.7 56.2-24.4 28.9-31.2 46.2-23.9 60.5 4.7 9.2 13.1 15.6 25.8 19.7 6.3 2.1 9.7 2.6 18.7 2.6 13.2.1 20.5-1.6 32.5-7.4 7-3.4 10.1-5.8 17.5-13.3 7.6-7.6 9.9-10.7 13.8-18.6 5.1-10.2 9.1-24.3 10.2-35.5.9-9.4 7.9-33.3 17.1-58.4 3.8-10.1 4.5-13.1 4-16.5-.6-3.9 0-5.1 14.5-29.1 11.6-19 28.4-50.5 70.1-131 30.3-58.3 57-109.7 59.4-114.2 4.7-8.7 5.3-11.6 2.8-15.1-1.9-2.7-7.4-3-9.6-.5M623 610c4.2 4.2 1.3 11-4.7 11-4.5 0-7.3-2.4-7.3-6.2 0-3.7 3.2-6.8 7-6.8 1.7 0 3.9.9 5 2m-35.3 66.4c1.5 1.3 3.6 4 4.6 5.8l1.9 3.5-4.7 13.4c-2.6 7.4-5.2 14.7-5.7 16.2l-1 2.8-2.8-4.8c-4-6.8-9-11.3-15.1-13.3l-5.4-1.7 11.9-12.1c6.6-6.7 12.3-12.2 12.7-12.2s2 1.1 3.6 2.4m-34.4 63.4c7.3 6.6 7.4 26 .3 40.9-6.5 13.5-16.3 20.3-30.2 21.1-7.2.4-8.9.1-13.8-2.1-6-2.8-9.6-7.2-9.6-11.8 0-6.2 10.3-21.3 24.8-36.2 13.5-13.9 22.3-17.6 28.5-11.9m209.4-258.6L713 513.4l-10.7 20.5c-5.8 11.3-15.7 30.2-22 41.9-6.3 11.8-11.3 21.6-11.1 21.8.4.3 123.4-112.8 145.1-133.2 3.7-3.5 6.7-7.1 6.7-8 0-1.9-5.3-7.4-7.2-7.4-.8 0-23.8 14.5-51.1 32.2" />
          <path d="M559.9 615.9c-10.3 3.7-10.6 3.7-14.8 2.2-4-1.5-4.7-1.4-12.4.7-31.9 8.8-43.9 11.2-56.6 11.2-11 0-13.9-.9-23.6-7-12.7-8.1-24.8-10.5-38.1-7.7-9.4 2-14.6 4.7-21.6 11.5-15.1 14.4-17.8 36.9-7.2 59 5.2 10.8 17.8 23.4 28.7 28.6 11.1 5.4 21.1 7.2 31.1 5.8 11.4-1.7 17.3-4.8 27.5-14.6 4.8-4.6 11.8-10.4 15.7-12.9 10.1-6.5 30.8-16.6 51.7-25.3 10-4.1 19.9-8.2 21.9-9.1 3.9-1.7 5.2-4 6.2-11.1.4-2.4 1.8-6.6 3.1-9.2 2.6-5.2 3-9.1 1.9-19.9-.4-3.4-1.2-6.1-1.8-6-.6 0-5.8 1.7-11.7 3.8M546.6 634c2.3 1.2 4.9 3.1 5.7 4.3 2.2 3.4 2.9 7.3 1.4 8.4-.6.6-7.3 3.4-14.7 6.3-18.2 7.1-37.2 15.8-46.9 21.4-4.4 2.5-8.3 4.6-8.6 4.6s-.5-2.4-.5-5.3c0-6.7-2.3-15.6-5.8-22.9l-2.8-5.6 7.1-.7c10.1-.9 24.9-4 41-8.5 16.3-4.5 18.4-4.7 24.1-2m-107.8 9.9c9.2 4.7 16.2 17.2 14.7 26.2-.9 5.5-6.2 12.8-11 15.3-6 3.1-14.7 2.9-20.7-.6-8.5-5.1-14.1-14.2-14.1-23.3 0-5.9 1.8-9.7 6.6-14.3 6.6-6.4 16-7.6 24.5-3.3m327.5 10.2c-31.5 3.7-54.3 19.2-54.3 37 0 15 11.6 26.2 33.5 32 10.7 2.9 32.8 3.2 42.5.6 16.8-4.6 25.6-11.6 28.1-22.7 3.5-15.1-16.4-27.9-41.5-26.8-10.8.5-16.5 2.1-22.5 6.2-9.2 6.4-10.7 18.3-3.1 24.3 4.7 3.8 12.3-.9 11.8-7.2-.3-5.5 4.4-7.5 17.8-7.5 12.7 0 23.4 4.3 23.4 9.5 0 7.3-24.6 13.2-44.5 10.7-12.5-1.6-20-4.5-25.2-9.7-3.3-3.2-4.3-5-4.3-7.4 0-9.1 10.1-16.4 28.5-20.7 12-2.8 43.4-2.6 56.2.3 25.3 5.9 38.9 16.6 38.7 30.4-.2 16.9-20.3 29.8-56.9 36.5-15.4 2.8-54.6 2.6-71-.4-16.7-3-28.3-6.5-40-12.1-12.8-6.1-20.8-12.3-26.9-20.5-5.1-6.9-6.9-8.1-11-7-5.7 1.4-5.6 0-5.6 60.4v55.6l2.9 4.5c4.7 7.4 22.7 23 24.5 21.2.3-.4.6-7.7.6-16.4 0-13.8.2-16 1.9-18 2.3-2.9 8.1-3.1 11.1-.4 1.9 1.7 2 2.9 2 22.5v20.8l7.1 2.6c3.8 1.4 7.7 2.6 8.5 2.6 1.2 0 1.4-6.1 1.4-42.3 0-41.5 0-42.4 2-44.2 2.7-2.4 8.5-2.5 10.8-.2 1.5 1.6 1.7 5.8 2.2 46.4l.5 44.7 3.5.7c1.9.4 5.6 1 8.3 1.4l4.7.6v-26.4c0-25.2.1-26.6 2.1-29.1 1.6-2 2.9-2.6 5.9-2.6s4.3.6 5.9 2.6c2 2.6 2.1 3.9 2.1 29.5V863h17v-45.9c0-43.3.1-46 1.9-48.2 2.3-2.9 8.1-3.1 11.1-.4 2 1.8 2 2.7 2 47.7V862l4.3-.1c2.3 0 6-.3 8.2-.7l4-.7.5-26.2c.5-23.9.7-26.3 2.4-28.2 2.9-3.2 8.8-2.9 11.5.5 2 2.5 2.1 3.9 2.1 26.6V857l2.8-.6c1.5-.4 5.2-1.4 8.2-2.3l5.5-1.7.5-41.2c.5-37.3.7-41.3 2.2-42.9 2.3-2.3 8.1-2.2 10.8.2 1.9 1.8 2 2.8 2 39.7 0 31 .2 37.8 1.3 37.8 2.3 0 12.9-7.4 18-12.5 2.6-2.6 6.2-7.5 8-10.9l3.2-6.1v-40c-.1-42.6-.9-53.8-5-70-3.4-13.4-8.5-23.5-15.5-30.5-16.6-16.6-54.3-25.9-88.7-21.9" />
        </svg>
      );
    case 'needle':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="w-4 h-4">
          <path d="M4 16L15.5 4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="5.5" r="1.2" fill="#E60000" />
          <path
            d="M14.5 5.5C17 8 15 13 18 15.5"
            stroke="#E60000"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'ruler':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="w-4 h-4">
          <rect x="3" y="6" width="14" height="8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6.5 6V9.5M10 6V10.5M13.5 6V9.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'bucket':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="w-4 h-4">
          <path
            d="M4 10.5L10.5 4L16 9.5L9.5 16L4 10.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M15.5 13C15.5 14.5 16.5 16 17 16C17.5 16 18.5 14.5 18.5 13C18.5 12 17 10.5 17 10.5C17 10.5 15.5 12 15.5 13Z"
            fill="#E60000"
          />
        </svg>
      );
  }
}

function downloadWorkshopDossier(lang: Language) {
  const isEn = lang === 'en';
  const dossierText = [
    isEn
      ? 'URBAN_WESTT — TECHNICAL DOSSIER & ATELIER FILE (FILE NO. UW-2026)'
      : 'URBAN_WESTT — EXPEDIENTE TÉCNICO Y DOSSIER DE TALLER (FILE NO. UW-2026)',
    '======================================================================',
    'Alba Romero Moral / ALBUS WESTT',
    isEn
      ? 'Patternmaking & Fashion / Haute Couture / Textile Intervention'
      : 'Patronaje y Moda / Alta Costura / Intervención Textil',
    isEn ? 'Madrid, Spain' : 'Madrid, España',
    '',
    isEn ? 'CONTACT & SOCIAL' : 'CONTACTO Y REDES',
    '----------------------------------------------------------------------',
    'Email:     urbanwesttcomunity@gmail.com',
    'Instagram: https://www.instagram.com/urban_westt',
    'TikTok:    https://www.tiktok.com/@urban_westt',
    'LinkedIn:  https://www.linkedin.com/in/alba-romero-moral-257045144/',
    isEn
      ? 'Hours:     Mon - Fri 10:00 - 19:00 / Saturdays by appointment'
      : 'Horario:   Lunes a Viernes 10:00 - 19:00 / Sábados cita previa',
    '',
    isEn ? 'MANUAL / ATELIER SKILLS' : 'HABILIDADES MANUALES / TALLER',
    '----------------------------------------------------------------------',
    ...MANUAL_SKILLS.map((s) => `- ${isEn ? s.nameEn : s.nameEs}: ${s.level}%`),
    '',
    isEn ? 'SOFTWARE / DIGITAL' : 'PROGRAMAS / SOFTWARE',
    '----------------------------------------------------------------------',
    ...SOFTWARE_SKILLS.map((s) => `- ${isEn ? s.nameEn : s.nameEs}: ${s.level}%`),
    '',
    isEn ? 'EXPERIENCE' : 'EXPERIENCIA',
    '----------------------------------------------------------------------',
    isEn
      ? '- Pertiñez (Present / Downtown Madrid): Textile consultation and retail client service.'
      : '- Pertiñez (Actualidad / Centro de Madrid): Asesoramiento textil y atención en tienda.',
    isEn
      ? '- URBAN_WESTT (2022 - Present / Independent brand): Founder, patternmaker and designer (Albus Westt).'
      : '- URBAN_WESTT (2022 - Actualidad / Proyecto propio): Fundadora, patronista y diseñadora (Albus Westt).',
    '',
    isEn ? 'EDUCATION' : 'EDUCACIÓN',
    '----------------------------------------------------------------------',
    isEn
      ? '- Vélez Per (Jan 2023 - Nov 2026): Private Degree in Haute Couture.'
      : '- Vélez Per (ene. 2023 - nov. 2026): Título privado en Alta Costura.',
    isEn
      ? '- CampusFP (Sep 2021 - Jun 2023): Higher Degree in Patternmaking & Fashion Design.'
      : '- CampusFP (sept. 2021 - jun. 2023): Grado Superior en Patronaje y Moda.',
    isEn
      ? '- Colegio Ortega y Gasset (Sep 2019 - Jun 2021): Fine & Studio Arts Diploma.'
      : '- Colegio Ortega y Gasset (sept. 2019 - jun. 2021): Bachillerato de Artes.',
    '',
    'SOFT SKILLS',
    '----------------------------------------------------------------------',
    ...SOFT_SKILLS.map(
      (item) => `- ${isEn ? item.titleEn : item.titleEs}: ${isEn ? item.detailEn : item.detailEs}`
    ),
    '',
  ].join('\n');

  const blob = new Blob([dossierText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'URBAN_WESTT_Albus_Westt_Dossier_UW-2026.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function AboutView() {
  const { lang, t } = useLanguage();
  const [activeTool, setActiveTool] = useState<PaintToolId>('needle');
  const [activeSwatch, setActiveSwatch] = useState<string>('#E60000');
  const [mobileTab, setMobileTab] = useState<'experiencia' | 'educacion'>('experiencia');

  const activeToolObj =
    PAINT_TOOLS.find((tool) => tool.id === activeTool) ?? PAINT_TOOLS[0];

  return (
    <div id="sobre-mi" className="pt-16">
      {/* ========================================================================= */}
      {/* BLOQUE A: Cabecera estilo Expediente / Dossier ("PROFILE: [AW]")          */}
      {/* ========================================================================= */}
      <section
        data-surface="light"
        className="bg-[#F4F1EA] text-[#111111] border-b border-[#111111]/25"
      >
        <SectionDivider
          title={t('Sobre mí', 'About Me')}
          meta={t('Expediente técnico', 'Technical dossier')}
          surface="light"
        />

        <div className="w-full px-5 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28">
          <div className="max-w-6xl mx-auto">
            {/* Folder top tab welded flush onto the dossier sheet */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="inline-flex items-center border-t border-x border-[#111111] bg-[#FAF8F4]">
                <span className="px-4 sm:px-5 py-2 bg-[#111111] text-[#FAF8F4] font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
                  FILE NO. UW-2026
                </span>
                <span className="px-4 sm:px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E60000]">
                  PROFILE: [AW]
                </span>
              </div>
              <span className="hidden sm:inline-block pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
                {t(
                  'EXPEDIENTE DE DISEÑADOR / ARCHIVO MADRID',
                  'DESIGNER DOSSIER / MADRID ARCHIVE'
                )}
              </span>
            </div>

            {/* Main hard 1px dossier sheet */}
            <div className="border border-[#111111] bg-[#FAF8F4] grid grid-cols-1 lg:grid-cols-12 shadow-[5px_5px_0px_rgba(17,17,17,0.12)]">
              {/* Left column: Full-body B&W cutout with red scanner HUD + paperclipped portrait */}
              <div className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-[#111111]/30 p-6 sm:p-8 flex flex-col justify-between bg-[#FAF8F4]">
                {/* HUD top telemetry header */}
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-stone-500 pb-4">
                  <span className="text-[#E60000] font-bold">SCANNER HUD / 1:1</span>
                  <span className="tabular-nums">40.4168 N / 3.7038 W</span>
                </div>

                {/* Full-body cutout + crimson targeting reticle + paperclipped portrait */}
                <div className="relative flex-1 min-h-[420px] sm:min-h-[480px] border border-[#111111]/15 bg-[#F4F1EA] flex items-end justify-center overflow-visible">
                  {/* Subtle red HUD corner brackets & fine crosshair lines */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 left-2.5 w-5 h-5 border-t-2 border-l-2 border-[#E60000] z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 right-2.5 w-5 h-5 border-t-2 border-r-2 border-[#E60000] z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 left-2.5 w-5 h-5 border-b-2 border-l-2 border-[#E60000] z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 right-2.5 w-5 h-5 border-b-2 border-r-2 border-[#E60000] z-20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-1/2 h-px border-t border-dashed border-[#E60000]/30 z-10"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-6 left-1/2 w-px border-l border-dashed border-[#E60000]/30 z-10"
                  />

                  {/* Full-body B&W studio cutout */}
                  <img
                    src={albusFullBodyImg}
                    alt={t(
                      'Retrato de cuerpo entero en blanco y negro de Albus Westt',
                      'Full-body black and white portrait of Albus Westt'
                    )}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-full max-h-[500px] object-contain object-bottom grayscale contrast-115 mix-blend-multiply select-none"
                  />

                  {/* Secondary portrait held with a metallic SVG paperclip in the top-left corner */}
                  <div className="absolute -top-3 -left-2 sm:-left-3 z-30 w-24 sm:w-28 bg-[#FAF8F4] border border-[#111111]/60 p-1 shadow-[3px_3px_0px_rgba(17,17,17,0.14)] -rotate-3">
                    <PaperclipSvg className="absolute -top-5 left-4 w-5 h-10 z-40" />
                    <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-900">
                      <EditorialImage
                        src={albusPortraitClipImg}
                        alt={t(
                          'Retrato en taller de Alba Romero Moral (Albus Westt) con tijeras de sastre',
                          'Atelier portrait of Alba Romero Moral (Albus Westt) holding tailor shears'
                        )}
                        fallbackTitle="AW"
                        fallbackMeta="ID PHOTO"
                        surface="dark"
                        loading="eager"
                        fetchPriority="high"
                        width={240}
                        height={320}
                        className="w-full h-full object-cover object-top grayscale contrast-125"
                      />
                    </div>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-widest text-center text-[#111111]">
                      REF. AW-01
                    </p>
                  </div>

                  {/* HUD bottom-left technical coordinates */}
                  <div className="pointer-events-none absolute bottom-4 left-4 z-20 font-mono text-[9px] uppercase tracking-widest text-[#E60000] bg-[#FAF8F4]/90 px-1.5 py-0.5 tabular-nums">
                    TARGET: ALBUS_WESTT
                  </div>
                </div>

                {/* Dossier left-column footer strip */}
                <div className="pt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-stone-500 tabular-nums">
                  <span>{t('ESTATURA PATRÓN / B&W', 'PATTERN SCALE / B&W')}</span>
                  <span>MADRID, ES</span>
                </div>
              </div>

              {/* Right column: Personal dossier fields (mono labels + raw handwritten entries) */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 relative">
                <BrushMarkX className="hidden sm:block absolute top-6 right-7 w-9 h-9 opacity-80" />

                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                      {t(
                        'PROFILE: [AW] / FICHA DE DIRECCIÓN CREATIVA',
                        'PROFILE: [AW] / CREATIVE DIRECTION RECORD'
                      )}
                    </p>
                    <BrutalistReveal immediate>
                      <h1 className="mt-2 uppercase text-3xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[0.92]">
                        <span className="font-display font-extrabold text-[#111111]">
                          Albus{' '}
                        </span>
                        <span className="font-condensed font-black uw-text-stroke-black">
                          Westt
                        </span>
                      </h1>
                    </BrutalistReveal>
                  </div>

                  {/* Key-Value Dossier Grid with handwritten answers & black confidential redactions */}
                  <div className="border-t border-b border-[#111111]/30 divide-y divide-[#111111]/15">
                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                        {t('Nombre / Alias', 'Name / Alias')}
                      </span>
                      <div className="sm:col-span-8 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-hand text-3xl sm:text-4xl font-bold leading-none text-[#111111]">
                          ALBUS WESTT
                        </span>
                        <span className="font-mono text-[11px] uppercase text-stone-600">
                          (Alba Romero Moral)
                        </span>
                        <span
                          aria-label={t(
                            'Dato confidencial tachado',
                            'Redacted confidential data'
                          )}
                          className="inline-block bg-[#111111] text-[#111111] px-2.5 py-0.5 font-mono text-[10px] select-none"
                        >
                          CONFIDENTIAL
                        </span>
                      </div>
                    </div>

                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                        {t('Base / Registro', 'Base / Registry')}
                      </span>
                      <div className="sm:col-span-8 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-hand text-2xl sm:text-3xl leading-none text-[#111111]">
                          {t(
                            'Madrid — Taller independiente',
                            'Madrid — Independent Atelier'
                          )}
                        </span>
                        <span
                          aria-label={t(
                            'Código interno tachado',
                            'Redacted internal code'
                          )}
                          className="inline-block bg-[#111111] text-[#111111] px-2 py-0.5 font-mono text-[10px] select-none"
                        >
                          28013-AW
                        </span>
                      </div>
                    </div>

                    <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                        {t('Especialidad', 'Specialty')}
                      </span>
                      <div className="sm:col-span-8">
                        <span className="font-hand text-2xl sm:text-3xl leading-none text-[#111111]">
                          {t(
                            'Patronaje industrial, alta costura e intervención textil',
                            'Industrial patternmaking, haute couture & textile intervention'
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Brief Manifesto */}
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">
                      {t('Enfoque / Manifiesto', 'Focus / Manifesto')}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-stone-700 max-w-xl">
                      {t(
                        <>
                          Del <strong className="font-bold text-[#111111]">patrón en plano</strong>{' '}
                          al acabado manual: uno{' '}
                          <strong className="font-bold text-[#111111]">alta costura</strong>,
                          acolchados y{' '}
                          <strong className="font-bold text-[#111111]">apliques crudos</strong>{' '}
                          en piezas <strong className="font-bold text-[#111111]">1 of 1</strong> y
                          custom.
                        </>,
                        <>
                          From{' '}
                          <strong className="font-bold text-[#111111]">flat-lay pattern</strong>{' '}
                          to hand finish: merging{' '}
                          <strong className="font-bold text-[#111111]">haute couture</strong>,
                          quilting, and{' '}
                          <strong className="font-bold text-[#111111]">raw appliqués</strong> into{' '}
                          <strong className="font-bold text-[#111111]">1 of 1</strong> &amp;
                          custom pieces.
                        </>
                      )}
                    </p>
                  </div>

                  {/* Square 1px checkboxes with hand-drawn crimson checks */}
                  <div className="pt-1 space-y-2.5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                      {t('Modo de trabajo:', 'Work mode:')}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-wider">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="relative w-5 h-5 border border-[#111111] bg-[#F4F1EA] inline-flex items-center justify-center shrink-0">
                          <HandDrawnCheckSvg className="w-5 h-5 -mt-0.5 -mr-0.5" />
                        </span>
                        <strong className="text-[#111111]">
                          {t('Taller propio', 'In-house atelier')}
                        </strong>
                      </div>

                      <div className="inline-flex items-center gap-2.5">
                        <span className="relative w-5 h-5 border border-[#111111] bg-[#F4F1EA] inline-flex items-center justify-center shrink-0">
                          <HandDrawnCheckSvg className="w-5 h-5 -mt-0.5 -mr-0.5" />
                        </span>
                        <strong className="text-[#111111]">1 of 1</strong>
                      </div>

                      <div className="inline-flex items-center gap-2.5 text-stone-400">
                        <span className="w-5 h-5 border border-[#111111]/40 bg-[#F4F1EA] inline-flex items-center justify-center shrink-0" />
                        <span className="line-through">
                          {t('Producción masiva', 'Mass production')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dossier footer: Handwritten SVG signature + vertical barcode */}
                <div className="pt-6 border-t border-dashed border-[#111111]/35 flex items-end justify-between gap-6">
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                      {t(
                        'Firma autorizada / Dirección creativa',
                        'Authorized signature / Creative direction'
                      )}
                    </p>
                    <AlbusSignatureSvg className="w-44 sm:w-52 h-auto" />
                  </div>

                  {/* Vertical barcode */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-stone-500 [writing-mode:vertical-rl] rotate-180 tabular-nums">
                      UW-AW-2026
                    </span>
                    <svg
                      viewBox="0 0 28 84"
                      aria-hidden="true"
                      className="w-7 h-20 text-[#111111]"
                    >
                      <g fill="currentColor">
                        <rect x="0" y="0" width="28" height="3" />
                        <rect x="0" y="5" width="28" height="1.5" />
                        <rect x="0" y="9" width="28" height="4" />
                        <rect x="0" y="16" width="28" height="1.5" />
                        <rect x="0" y="20" width="28" height="2.5" />
                        <rect x="0" y="25" width="28" height="5" />
                        <rect x="0" y="33" width="28" height="1.5" />
                        <rect x="0" y="37" width="28" height="3" />
                        <rect x="0" y="43" width="28" height="2" />
                        <rect x="0" y="48" width="28" height="4.5" />
                        <rect x="0" y="55" width="28" height="1.5" />
                        <rect x="0" y="59" width="28" height="3.5" />
                        <rect x="0" y="65" width="28" height="2" />
                        <rect x="0" y="70" width="28" height="5" />
                        <rect x="0" y="78" width="28" height="2" />
                        <rect x="0" y="82" width="28" height="2" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* BLOQUE B: Habilidades estilo Ventana "Paint" Brutalista + Datos HUD       */}
      {/* ========================================================================= */}
      <section
        data-surface="light"
        className="bg-[#EAE5DA] text-[#111111] border-b border-[#111111]/25"
      >
        <div className="w-full px-5 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E60000] font-bold">
                  {t('Matriz de destreza técnica', 'Technical proficiency matrix')}
                </p>
                <BrutalistReveal>
                  <h2 className="mt-2 uppercase text-3xl sm:text-5xl text-[#111111] tracking-[-0.02em] leading-[0.92]">
                    <span className="font-display font-extrabold">Skills &amp; </span>
                    <span className="font-condensed font-black uw-text-stroke-black">
                      Software
                    </span>
                  </h2>
                </BrutalistReveal>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-stone-600">
                {t(
                  'Taller manual + herramientas digitales',
                  'Manual craft + digital tools'
                )}
              </p>
            </div>

            {/* Retro Brutalist "Paint" Application Window */}
            <div
              data-surface="light"
              className="border border-[#111111] bg-[#FAF8F4] text-[#111111] shadow-[5px_5px_0px_rgba(17,17,17,0.14)]"
            >
              {/* Classic solid charcoal title bar with minimalist _, □, X controls */}
              <div className="bg-[#181818] text-[#FAF8F4] px-3.5 py-2 border-b border-[#111111] flex items-center justify-between gap-4 select-none">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider min-w-0">
                  <span className="inline-block w-3 h-3 bg-[#E60000] border border-[#FAF8F4] shrink-0" />
                  <span className="truncate font-bold">albus_skills.exe - Paint</span>
                </div>

                <div
                  aria-hidden="true"
                  className="flex items-center gap-1 shrink-0 font-mono text-[11px] leading-none"
                >
                  <span className="w-6 h-5 border border-[#FAF8F4]/50 bg-[#181818] text-[#FAF8F4] inline-flex items-center justify-center">
                    _
                  </span>
                  <span className="w-6 h-5 border border-[#FAF8F4]/50 bg-[#181818] text-[#FAF8F4] inline-flex items-center justify-center">
                    □
                  </span>
                  <span className="w-6 h-5 border border-[#E60000] bg-[#E60000] text-white inline-flex items-center justify-center font-bold">
                    X
                  </span>
                </div>
              </div>

              {/* Classic menu bar */}
              <div className="px-4 py-1.5 border-b border-[#111111]/25 bg-[#F4F1EA] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#111111]">
                <div className="flex items-center gap-4 sm:gap-6">
                  <span>{t('Archivo', 'File')}</span>
                  <span>{t('Edición', 'Edit')}</span>
                  <span>{t('Ver', 'View')}</span>
                  <span className="hidden sm:inline">{t('Imagen', 'Image')}</span>
                  <span className="hidden sm:inline">{t('Herramientas', 'Tools')}</span>
                  <span className="hidden md:inline">{t('Ayuda', 'Help')}</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-[#E60000] font-bold tabular-nums">
                  {t('HUD: 100% CALIBRADO', 'HUD: 100% CALIBRATED')}
                </span>
              </div>

              {/* Main workspace: narrow left tool sidebar + two-column skills canvas */}
              <div className="flex flex-col sm:flex-row">
                {/* Narrow Left Tool Strip */}
                <div
                  role="toolbar"
                  aria-label={t('Herramientas de taller', 'Atelier tools')}
                  className="sm:w-14 border-b sm:border-b-0 sm:border-r border-[#111111]/25 bg-[#F4F1EA] p-2 flex sm:flex-col items-center justify-center sm:justify-start gap-1.5 shrink-0"
                >
                  {PAINT_TOOLS.map((tool) => {
                    const isSelected = activeTool === tool.id;
                    const label = t(tool.labelEs, tool.labelEn);
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        title={label}
                        aria-label={label}
                        aria-pressed={isSelected}
                        onClick={() => setActiveTool(tool.id)}
                        className={`w-10 h-10 border inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150 ${
                          isSelected
                            ? 'border-[#111111] bg-[#111111] text-[#FAF8F4]'
                            : 'border-[#111111]/35 bg-[#FAF8F4] text-[#111111] hover:bg-[#EAE5DA]'
                        }`}
                      >
                        <span className="pointer-events-none inline-flex items-center justify-center">
                          <PaintToolIcon id={tool.id} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Central Paper Canvas: 2 clear columns with brutalist rectangular progress bars */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#111111]/25 bg-[#FAF8F4]">
                  {/* Column 1: Habilidades Manuales / Taller (Crimson #E60000 fill) */}
                  <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#111111]/25">
                      <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
                        {t('Habilidades manuales / Taller', 'Manual / Atelier Skills')}
                      </h3>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E60000]">
                        {t('OFICIO', 'CRAFT')}
                      </span>
                    </div>

                    <div className="space-y-5">
                      {MANUAL_SKILLS.map((skill) => {
                        const skillName = t(skill.nameEs, skill.nameEn);
                        return (
                          <div key={skill.nameEs} className="space-y-2">
                            <div className="flex items-baseline justify-between gap-4 font-mono text-xs">
                              <span className="text-[#111111] font-medium">{skillName}</span>
                              <strong className="text-[#E60000] font-bold tabular-nums shrink-0">
                                {skill.level}%
                              </strong>
                            </div>
                            <div
                              role="progressbar"
                              aria-label={skillName}
                              aria-valuenow={skill.level}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              className="relative h-3.5 w-full border border-[#111111]/60 bg-[#F4F1EA] overflow-hidden"
                            >
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-[#111111]/15 z-10"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-2/4 w-px bg-[#111111]/15 z-10"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-[#111111]/15 z-10"
                              />
                              <motion.div
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: skill.level / 100 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full w-full origin-left bg-[#E60000]"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 2: Programas / Software (Solid Ink #111111 fill) */}
                  <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#111111]/25">
                      <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
                        {t('Programas / Software', 'Software / Digital')}
                      </h3>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-stone-500">
                        DIGITAL
                      </span>
                    </div>

                    <div className="space-y-5">
                      {SOFTWARE_SKILLS.map((skill) => {
                        const skillName = t(skill.nameEs, skill.nameEn);
                        return (
                          <div key={skill.nameEs} className="space-y-2">
                            <div className="flex items-baseline justify-between gap-4 font-mono text-xs">
                              <span className="text-[#111111] font-medium">{skillName}</span>
                              <strong className="text-[#111111] font-bold tabular-nums shrink-0">
                                {skill.level}%
                              </strong>
                            </div>
                            <div
                              role="progressbar"
                              aria-label={skillName}
                              aria-valuenow={skill.level}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              className="relative h-3.5 w-full border border-[#111111]/60 bg-[#F4F1EA] overflow-hidden"
                            >
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-[#111111]/15 z-10"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-2/4 w-px bg-[#111111]/15 z-10"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-[#111111]/15 z-10"
                              />
                              <motion.div
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: skill.level / 100 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full w-full origin-left bg-[#111111]"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Color Palette Strip + Solid Crimson DESCARGAR DOSSIER CTA */}
              <div className="border-t border-[#111111]/25 bg-[#F4F1EA] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Active swatch dual-square indicator */}
                  <div
                    aria-hidden="true"
                    className="relative w-8 h-8 border border-[#111111]/50 bg-[#FAF8F4] shrink-0"
                  >
                    <span
                      className="absolute top-1 left-1 w-4 h-4 border border-[#111111]/60"
                      style={{ backgroundColor: activeSwatch }}
                    />
                    <span className="absolute bottom-1 right-1 w-3.5 h-3.5 border border-[#111111] bg-[#111111]" />
                  </div>

                  {/* Brand color palette swatches */}
                  <div
                    role="group"
                    aria-label={t('Paleta de colores de marca', 'Brand color palette')}
                    className="flex items-center gap-1.5"
                  >
                    {PAINT_PALETTE.map((swatch) => {
                      const swatchLabel = t(swatch.labelEs, swatch.labelEn);
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          title={`${swatchLabel} (${swatch.hex})`}
                          aria-label={`${swatchLabel} ${swatch.hex}`}
                          onClick={() => setActiveSwatch(swatch.hex)}
                          className={`w-8 h-8 border border-[#111111]/50 cursor-pointer select-none transition-transform duration-150 ${
                            activeSwatch === swatch.hex
                              ? 'scale-110 ring-2 ring-[#E60000]'
                              : ''
                          }`}
                          style={{ backgroundColor: swatch.hex }}
                        />
                      );
                    })}
                  </div>

                  <span className="hidden md:inline font-mono text-[10px] uppercase tracking-wider text-stone-600 pl-2">
                    {t(activeToolObj.noteEs, activeToolObj.noteEn)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => downloadWorkshopDossier(lang)}
                  className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#E60000] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:border-[#111111] cursor-pointer select-none transition-colors duration-150 active:scale-[0.97] active:translate-y-[1px] whitespace-nowrap"
                >
                  <MaterialSymbol
                    name="download"
                    className="w-4 h-4 shrink-0 pointer-events-none"
                  />
                  <span className="pointer-events-none">
                    {t('Descargar dossier', 'Download dossier')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* BLOQUE C: Trayectoria (Experiencia / Educación), Soft Skills y Redes      */}
      {/* ========================================================================= */}
      <section
        id="cv"
        data-surface="light"
        className="bg-[#F4F1EA] text-[#111111]"
      >
        <div className="w-full px-5 sm:px-10 lg:px-16 py-20 sm:py-24 lg:py-28 space-y-14">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E60000] font-bold">
                  {t('Trayectoria y formación', 'Background & training')}
                </p>
                <BrutalistReveal>
                  <h2 className="mt-2 uppercase text-3xl sm:text-5xl text-[#111111] tracking-[-0.02em] leading-[0.92]">
                    <span className="font-display font-extrabold">
                      {t('Experiencia ', 'Experience ')}{' '}
                    </span>
                    <span className="font-condensed font-black uw-text-stroke-black">
                      {t('y Educación', '& Education')}
                    </span>
                  </h2>
                </BrutalistReveal>
              </div>
              <a
                href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                target="_blank"
                rel="noopener noreferrer"
                className="uw-btn-slide uw-btn-slide-black inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#FAF8F4] text-[#111111] hover:text-white font-mono text-xs uppercase tracking-wider border border-[#111111] transition-colors duration-150 whitespace-nowrap self-start sm:self-auto"
              >
                <MaterialSymbol name="person" className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Mobile segmented tab switcher */}
            <div
              role="tablist"
              aria-label={t(
                'Alternar experiencia y educación',
                'Switch between experience and education'
              )}
              className="grid grid-cols-2 lg:hidden border border-[#111111]/30 bg-[#FAF8F4]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'experiencia'}
                onClick={() => setMobileTab('experiencia')}
                className={`h-11 px-4 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-r border-[#111111]/25 transition-colors duration-150 ${
                  mobileTab === 'experiencia'
                    ? 'bg-[#E60000] text-white'
                    : 'bg-[#FAF8F4] text-stone-600 hover:text-[#111111]'
                }`}
              >
                <MaterialSymbol name="work" className="w-4 h-4 shrink-0" />
                <span>
                  {t('Experiencia', 'Experience')} ({EXPERIENCE_ITEMS.length})
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'educacion'}
                onClick={() => setMobileTab('educacion')}
                className={`h-11 px-4 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors duration-150 ${
                  mobileTab === 'educacion'
                    ? 'bg-[#111111] text-[#FAF8F4]'
                    : 'bg-[#FAF8F4] text-stone-600 hover:text-[#111111]'
                }`}
              >
                <MaterialSymbol name="school" className="w-4 h-4 shrink-0" />
                <span>
                  {t('Educación', 'Education')} ({EDUCATION_ITEMS.length})
                </span>
              </button>
            </div>

            {/* Two crisp 1px-bordered containers */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Experience Container — Warm Sand + Crimson Header */}
              <div
                className={`lg:col-span-5 border border-[#111111]/30 bg-[#EAE5DA] text-[#111111] flex-col ${
                  mobileTab === 'experiencia' ? 'flex' : 'hidden lg:flex'
                }`}
              >
                <div className="px-6 py-4 border-b border-[#111111]/25 bg-[#E60000] text-white flex items-center justify-between gap-2.5">
                  <div className="inline-flex items-center gap-2.5">
                    <MaterialSymbol name="work" className="w-4 h-4 text-white shrink-0" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                      {t('Experiencia', 'Experience')}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/90">
                    {t('Práctica y taller', 'Practice & Atelier')}
                  </span>
                </div>

                <div className="divide-y divide-[#111111]/20 flex-1">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <article
                      key={item.id}
                      data-interactive="true"
                      className="group relative px-6 py-7 space-y-2.5 transition-colors duration-200 hover:bg-[#FAF8F4]/70"
                    >
                      <div className="uw-seam-bar absolute bottom-0 inset-x-0 h-[3px] bg-[#E60000]" />
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#111111]/15">
                        <strong className="font-mono text-xs font-bold uppercase tracking-wider text-[#E60000] tabular-nums">
                          {t(item.periodEs, item.periodEn)}
                        </strong>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600">
                          {t(item.locationEs, item.locationEn)}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-display uppercase text-xl text-[#111111] tracking-tight transition-transform duration-200 group-hover:translate-x-1.5">
                          {item.company}
                        </h4>
                        <p className="font-mono text-xs uppercase tracking-wider text-[#111111]">
                          <strong className="font-bold">
                            {t(item.roleEs, item.roleEn)}
                          </strong>
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-stone-700">
                        {item.company === 'Pertiñez' ? (
                          t(
                            <>
                              <strong className="text-[#111111] font-semibold">
                                Atención directa
                              </strong>
                              , asesoramiento textil y operativa diaria en el{' '}
                              <strong className="text-[#111111] font-semibold">
                                centro de Madrid
                              </strong>
                              .
                            </>,
                            <>
                              <strong className="text-[#111111] font-semibold">
                                Direct retail service
                              </strong>
                              , textile consultation, and daily ops in{' '}
                              <strong className="text-[#111111] font-semibold">
                                downtown Madrid
                              </strong>
                              .
                            </>
                          )
                        ) : (
                          t(
                            <>
                              <strong className="text-[#111111] font-semibold">
                                Patronaje propio
                              </strong>
                              , intervención textil y producción{' '}
                              <strong className="text-[#111111] font-semibold">
                                1 of 1 y custom
                              </strong>
                              .
                            </>,
                            <>
                              <strong className="text-[#111111] font-semibold">
                                In-house patterns
                              </strong>
                              , textile intervention, and{' '}
                              <strong className="text-[#111111] font-semibold">
                                1 of 1 &amp; custom
                              </strong>{' '}
                              runs.
                            </>
                          )
                        )}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Education Container — Warm Paper + Charcoal Header */}
              <div
                data-surface="light"
                className={`lg:col-span-7 border border-[#111111]/30 bg-[#FAF8F4] text-[#111111] flex-col ${
                  mobileTab === 'educacion' ? 'flex' : 'hidden lg:flex'
                }`}
              >
                <div className="px-6 py-4 border-b border-[#111111] bg-[#181818] text-[#FAF8F4] flex items-center justify-between gap-2.5">
                  <div className="inline-flex items-center gap-2.5">
                    <MaterialSymbol name="school" className="w-4 h-4 text-[#FAF8F4] shrink-0" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FAF8F4]">
                      {t('Educación', 'Education')}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    {t('Formación académica', 'Academic training')}
                  </span>
                </div>

                <div className="divide-y divide-[#111111]/20 flex-1">
                  {EDUCATION_ITEMS.map((edu) => (
                    <article
                      key={edu.id}
                      data-interactive="true"
                      className="group relative grid grid-cols-1 sm:grid-cols-12 transition-colors duration-200 hover:bg-[#F4F1EA]"
                    >
                      <div className="uw-seam-bar absolute bottom-0 inset-x-0 h-[3px] bg-[#E60000]" />
                      <div className="sm:col-span-4 px-5 py-5 border-b sm:border-b-0 sm:border-r border-[#111111]/15 bg-[#EAE5DA]/55 flex sm:flex-col justify-between items-baseline sm:items-start gap-2">
                        <strong className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] tabular-nums leading-snug">
                          {t(edu.periodEs, edu.periodEn)}
                        </strong>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600">
                          {t(edu.levelEs, edu.levelEn)}
                        </span>
                      </div>

                      <div className="sm:col-span-8 px-6 py-5 space-y-1.5">
                        <h4 className="font-display uppercase text-lg sm:text-xl text-[#111111] tracking-tight transition-transform duration-200 group-hover:translate-x-1.5">
                          {edu.institution}
                        </h4>
                        <p className="font-mono text-xs uppercase tracking-wide text-[#E60000]">
                          <strong className="font-bold">
                            {t(edu.degreeEs, edu.degreeEn)}
                          </strong>
                        </p>
                        <p className="pt-0.5 text-sm leading-relaxed text-stone-700">
                          {edu.institution === 'Vélez Per' &&
                            t(
                              <>
                                Técnicas de{' '}
                                <strong className="text-[#111111] font-semibold">
                                  alta costura
                                </strong>
                                ,{' '}
                                <strong className="text-[#111111] font-semibold">
                                  tejidos técnicos
                                </strong>{' '}
                                y acabados a mano.
                              </>,
                              <>
                                <strong className="text-[#111111] font-semibold">
                                  Haute couture
                                </strong>{' '}
                                methods,{' '}
                                <strong className="text-[#111111] font-semibold">
                                  textile science
                                </strong>
                                , and hand finishing.
                              </>
                            )}
                          {edu.institution === 'CampusFP' &&
                            t(
                              <>
                                <strong className="text-[#111111] font-semibold">
                                  Patronaje industrial
                                </strong>{' '}
                                en textil y piel, ajuste y{' '}
                                <strong className="text-[#111111] font-semibold">
                                  escalado de tallas
                                </strong>
                                .
                              </>,
                              <>
                                <strong className="text-[#111111] font-semibold">
                                  Industrial patternmaking
                                </strong>{' '}
                                in textile &amp; leather, fitting, and{' '}
                                <strong className="text-[#111111] font-semibold">
                                  size grading
                                </strong>
                                .
                              </>
                            )}
                          {edu.institution === 'Colegio Ortega y Gasset' &&
                            t(
                              <>
                                Base en{' '}
                                <strong className="text-[#111111] font-semibold">
                                  artes plásticas
                                </strong>
                                , dibujo y{' '}
                                <strong className="text-[#111111] font-semibold">volumen</strong>.
                              </>,
                              <>
                                Foundations in{' '}
                                <strong className="text-[#111111] font-semibold">
                                  fine arts
                                </strong>
                                , drawing, and{' '}
                                <strong className="text-[#111111] font-semibold">volume</strong>.
                              </>
                            )}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <StitchRuleDivider surface="light" />

            {/* Soft Skills 4-column hairline grid */}
            <div className="border border-[#111111]/25 bg-[#FAF8F4]">
              <div className="px-6 py-3.5 border-b border-[#111111]/20 bg-[#EAE5DA] flex items-center justify-between gap-4">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]">
                  Soft Skills
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600">
                  {t('Metodología y trato en taller', 'Atelier methodology & workflow')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[#111111]/15 gap-[1px]">
                {SOFT_SKILLS.map((soft) => (
                  <div
                    key={soft.titleEs}
                    data-interactive="true"
                    className="group bg-[#FAF8F4] p-6 space-y-2.5 transition-colors duration-200 hover:bg-[#EAE5DA]/65"
                  >
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#E60000]">
                      {t(soft.titleEs, soft.titleEn)}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-700">
                      {t(soft.nodeEs, soft.nodeEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Lower brutalist 1px-divided vertical social & atelier contact grid */}
        <div className="bg-[#EAE5DA] border-t border-[#111111]/25 grid grid-cols-2 lg:grid-cols-12 divide-x divide-[#111111]/20">
          {/* Vertical rotated INSTAGRAM column */}
          <a
            href="https://www.instagram.com/urban_westt"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-3 group relative min-h-[250px] sm:min-h-[290px] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 border-[#111111]/20 hover:bg-[#181818] transition-colors duration-200"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-stone-600 group-hover:text-[#E60000]">
              @urban_westt
            </span>
            <div className="flex-1 flex items-center justify-center py-4">
              <span className="font-display uppercase text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-[#111111] group-hover:text-[#FAF8F4] [writing-mode:vertical-rl] rotate-180 leading-none select-none transition-colors duration-200">
                INSTAGRAM
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600 group-hover:text-stone-300">
              {t('Abrir perfil', 'Open profile')}
            </span>
          </a>

          {/* Vertical rotated TIKTOK column */}
          <a
            href="https://www.tiktok.com/@urban_westt"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-3 group relative min-h-[250px] sm:min-h-[290px] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 border-[#111111]/20 hover:bg-[#181818] transition-colors duration-200"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-stone-600 group-hover:text-[#E60000]">
              @urban_westt
            </span>
            <div className="flex-1 flex items-center justify-center py-4">
              <span className="font-display uppercase text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-[#111111] group-hover:text-[#FAF8F4] [writing-mode:vertical-rl] rotate-180 leading-none select-none transition-colors duration-200">
                TIKTOK
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600 group-hover:text-stone-300">
              {t('Ver proceso', 'Watch process')}
            </span>
          </a>

          {/* Clean CONTACTO column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b sm:border-b-0 border-[#111111]/20 font-mono text-xs">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E60000]">
              {t('Contacto', 'Contact')}
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">
                  {t('Email taller', 'Atelier email')}
                </p>
                <a
                  href="mailto:urbanwesttcomunity@gmail.com"
                  className="mt-1 w-full min-h-[36px] py-1.5 px-2 -mx-2 inline-flex items-center text-[#111111] hover:text-[#E60000] hover:bg-[#FAF8F4]/70 cursor-pointer transition-colors duration-150 break-all"
                >
                  <span className="pointer-events-none">
                    urbanwesttcomunity@gmail.com
                  </span>
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">
                  LinkedIn
                </p>
                <a
                  href="https://www.linkedin.com/in/alba-romero-moral-257045144/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 w-full min-h-[36px] py-1.5 px-2 -mx-2 inline-flex items-center text-[#111111] hover:text-[#E60000] hover:bg-[#FAF8F4]/70 cursor-pointer transition-colors duration-150"
                >
                  <span className="pointer-events-none">Alba Romero Moral</span>
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500">
                  {t('Ubicación', 'Location')}
                </p>
                <p className="mt-1 text-stone-700">
                  {t('Madrid, España', 'Madrid, Spain')}
                </p>
              </div>
            </div>
          </div>

          {/* Clean HORARIO column */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between gap-6 font-mono text-xs">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E60000]">
              {t('Horario', 'Hours')}
            </h3>
            <div className="space-y-3.5">
              <div className="flex items-baseline justify-between gap-3 border-b border-[#111111]/15 pb-2">
                <span className="text-stone-600 uppercase">
                  {t('Lun - Vie', 'Mon - Fri')}
                </span>
                <span className="text-[#111111] font-semibold tabular-nums">10:00 - 19:00</span>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[#111111]/15 pb-2">
                <span className="text-stone-600 uppercase">
                  {t('Sábados', 'Saturdays')}
                </span>
                <span className="text-[#111111] font-semibold">
                  {t('Cita previa', 'By appointment')}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-stone-600 uppercase">
                  {t('Domingos', 'Sundays')}
                </span>
                <span className="text-stone-500">
                  {t('Cerrado', 'Closed')}
                </span>
              </div>
              <p className="pt-1 text-[11px] text-stone-600 leading-relaxed">
                {t(
                  <>
                    <strong className="text-[#111111]">Pedidos custom</strong> y pruebas en
                    taller con cita por email.
                  </>,
                  <>
                    <strong className="text-[#111111]">Custom orders</strong> &amp; studio
                    fittings booked via email.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
