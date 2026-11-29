import { Product, ProductCategory } from '../types';

export const BRAND_ASSETS = {
  logoWhite: '/assets/aistudio/logo_B_00375194.png',
  logoBlack: '/assets/aistudio/logo_N_58d81f8d.png',
  logoPoster: '/assets/aistudio/logo-dina4-_2__6344f0c8.png',
  caballoRed: '/assets/aistudio/caballo_ROJO_fc279d01.png',
  caballoPixel: '/assets/aistudio/Pi_xel_fb5dfbb3.png',
  caballoBlack: '/assets/aistudio/caballo_6325c585.jpg',
  herradura: '/assets/aistudio/herradura_2e721bbf.jpg',
  vallas: '/assets/aistudio/vallas_68419faa.png',
  rejas: '/assets/aistudio/rejas_bacf43c8.jpg',
  chincheta: '/assets/aistudio/Chincheta_67015c79.png',
  specialTag: '/assets/aistudio/SPECIAL__47e26953.jpeg',
} as const;

export const PRODUCT_IMAGES = {
  pufferFront: '/assets/aistudio/puffer2_0f4eea39.png',
  pufferBack: '/assets/aistudio/puffer_271da4b8.png',
  bomberPrensa: '/assets/aistudio/chaqueta_Periodico_c025d487.png',
  pantalonPrensa: '/assets/aistudio/pantalones_periodico_ce851c48.png',
  arkHoodieFront: '/assets/aistudio/ark2_203554e3.png',
  arkHoodieSide: '/assets/aistudio/ark3_e20f0652.png',
  arkPantsFront: '/assets/aistudio/ark1_ca462932.png',
  chandalArkTop: '/assets/aistudio/chandal-Ark_0601b604.png',
  chandalArkPants: '/assets/aistudio/chandal-Ark2_b7bcf37c.png',
  mochilaCruzFront: '/assets/aistudio/mochila1_72fedf49.png',
  mochilaCruzBase: '/assets/aistudio/mochila2_a8646c52.png',
  mochilaCruzBack: '/assets/aistudio/mochila3_456f031d.png',
  mochilaDenim: '/assets/aistudio/mochila4_4be04b0d.png',
} as const;

export interface HeroLook {
  id: string;
  label: string;
  title: string;
  sku: string;
  note: string;
  image: string;
  imageClassName: string;
}

export const HERO_LOOKS: HeroLook[] = [
  {
    id: 'puffer',
    label: 'Puffer Telaraña',
    title: 'Puffer Telaraña 1 of 1',
    sku: 'UW-CHQ-01',
    note: 'Acolchado escultórico con cuello pasamontañas',
    image: PRODUCT_IMAGES.pufferFront,
    imageClassName: 'object-cover object-[50%_10%]',
  },
  {
    id: 'ark',
    label: 'Ark Cresta',
    title: 'Sudadera Ark Cresta',
    sku: 'UW-ARK-01',
    note: 'Felpa gris pesada con capucha de crestas',
    image: PRODUCT_IMAGES.arkHoodieFront,
    imageClassName: 'object-contain object-bottom scale-[1.24] origin-bottom',
  },
  {
    id: 'prensa',
    label: 'Bomber Prensa',
    title: 'Bomber Prensa Edición Taller',
    sku: 'UW-PRN-01',
    note: 'Estampado tipográfico con canalé negro ancho',
    image: PRODUCT_IMAGES.bomberPrensa,
    imageClassName: 'object-contain object-center p-5 scale-[1.06]',
  },
  {
    id: 'mochila',
    label: 'Mochila Cruz',
    title: 'Mochila Cruz & Telaraña',
    sku: 'UW-MCH-01',
    note: 'Lona negra pesada con bordado inferior',
    image: PRODUCT_IMAGES.mochilaCruzFront,
    imageClassName: 'object-contain object-center scale-[1.35]',
  },
];

export const CATALOG_CATEGORIES: ('Todo' | ProductCategory)[] = [
  'Todo',
  'Chaquetas',
  'Sudaderas',
  'Pantalones',
  'Mochilas',
  'Piezas únicas 1 of 1',
];

export const PRODUCTS: Product[] = [
  {
    id: 'chaqueta-puffer-telarana',
    sku: 'UW-CHQ-01',
    name: 'Chaqueta Puffer Telaraña',
    category: 'Chaquetas',
    priceEur: 320,
    isOneOfOne: true,
    sizes: ['Talla única'],
    gsm: 'Nylon acolchado',
    fabric: 'Nylon técnico negro mate con relleno térmico de alto volumen',
    cut: 'Cropped volumétrico con cuello alto tipo pasamontañas',
    finish: 'Acolchado radial en telaraña en espalda y lazo escultórico frontal',
    description:
      'Pieza única patronada y acolchada íntegramente en el taller de Albus Westt. La espalda dibuja una telaraña tridimensional mediante pespunte continuo, mientras el frente incorpora un volumen moldeado y capucha envolvente con cierre hasta el rostro.',
    image: PRODUCT_IMAGES.pufferFront,
    imageClassName: 'object-cover object-[50%_12%]',
    secondaryImage: PRODUCT_IMAGES.pufferBack,
    secondaryImageClassName: 'object-cover object-[52%_20%]',
    gallery: [
      {
        src: PRODUCT_IMAGES.pufferFront,
        label: 'Frente',
        className: 'object-cover object-[50%_12%]',
      },
      {
        src: PRODUCT_IMAGES.pufferBack,
        label: 'Espalda',
        className: 'object-cover object-[52%_20%]',
      },
    ],
    blueprintKind: 'jacket',
    measurements: [
      { label: 'Ancho pecho', value: '62 cm' },
      { label: 'Largo cuerpo', value: '56 cm' },
      { label: 'Cierre frontal', value: 'Cremallera metal' },
      { label: 'Edición', value: '1 de 1' },
    ],
  },
  {
    id: 'mochila-cruz-telarana',
    sku: 'UW-MCH-01',
    name: 'Mochila Cruz & Telaraña',
    category: 'Mochilas',
    priceEur: 165,
    isOneOfOne: true,
    sizes: ['Talla única'],
    gsm: '520 g/m² canvas',
    fabric: 'Lona negra de algodón pesado y aplique textil gris desgastado',
    cut: 'Estructura ergonómica con acceso por cremallera vertical trasera',
    finish: 'Cruz frontal deshilachada, telaraña bordada en base y colgante metálico',
    description:
      'Mochila construida desde cero sobre lona negra de alta resistencia con pespuntes en hilo blanco visto. Integra aplique de cruz en el panel delantero, bordado integral de telaraña en la base y cremallera antirrobo en la espalda.',
    image: PRODUCT_IMAGES.mochilaCruzFront,
    imageClassName: 'object-contain object-center scale-[1.46]',
    secondaryImage: PRODUCT_IMAGES.mochilaCruzBase,
    secondaryImageClassName: 'object-contain object-center p-3 scale-[1.08]',
    gallery: [
      {
        src: PRODUCT_IMAGES.mochilaCruzFront,
        label: 'Frontal',
        className: 'object-contain object-center scale-[1.42]',
      },
      {
        src: PRODUCT_IMAGES.mochilaCruzBase,
        label: 'Base',
        className: 'object-contain object-center p-3 scale-[1.06]',
      },
      {
        src: PRODUCT_IMAGES.mochilaCruzBack,
        label: 'Espalda',
        className: 'object-contain object-center p-3 scale-[1.12]',
      },
    ],
    blueprintKind: 'backpack',
    measurements: [
      { label: 'Alto', value: '42 cm' },
      { label: 'Ancho', value: '31 cm' },
      { label: 'Fondo base', value: '15 cm' },
      { label: 'Edición', value: '1 de 1' },
    ],
  },
  {
    id: 'sudadera-ark-cresta',
    sku: 'UW-ARK-01',
    name: 'Sudadera Ark Cresta',
    category: 'Sudaderas',
    priceEur: 145,
    isOneOfOne: false,
    sizes: ['S', 'M', 'L', 'XL'],
    gsm: '480 g/m²',
    fabric: '100% algodón felpa pesada gris marengo',
    cut: 'Cropped boxy con hombro caído y canalé ancho',
    finish: 'Capucha estructurada con cinco crestas tridimensionales cosidas',
    description:
      'Sudadera de patrón arquitectónico perteneciente a la serie Ark. Destaca por su capucha profunda rematada con crestas escultóricas rígidas en el mismo tejido y puños de canalé denso que equilibran la caída amplia de la manga.',
    image: PRODUCT_IMAGES.arkHoodieFront,
    imageClassName: 'object-contain object-bottom scale-[1.32] origin-bottom',
    secondaryImage: PRODUCT_IMAGES.arkHoodieSide,
    secondaryImageClassName: 'object-cover object-[49%_24%]',
    gallery: [
      {
        src: PRODUCT_IMAGES.arkHoodieFront,
        label: 'Frente',
        className: 'object-contain object-bottom scale-[1.28] origin-bottom',
      },
      {
        src: PRODUCT_IMAGES.arkHoodieSide,
        label: 'Perfil',
        className: 'object-cover object-[49%_24%]',
      },
    ],
    blueprintKind: 'hoodie',
    measurements: [
      { label: 'Ancho pecho (L)', value: '64 cm' },
      { label: 'Largo cuerpo (L)', value: '59 cm' },
      { label: 'Puño canalé', value: '9 cm' },
      { label: 'Crestas capucha', value: '5 piezas' },
    ],
  },
  {
    id: 'pantalon-ark-espinas',
    sku: 'UW-ARK-02',
    name: 'Pantalón Ark Espinas',
    category: 'Pantalones',
    priceEur: 138,
    isOneOfOne: false,
    sizes: ['S', 'M', 'L', 'XL'],
    gsm: '480 g/m²',
    fabric: '100% algodón felpa gris marengo de alto gramaje',
    cut: 'Pierna recta ancha con cintura anatómica en V',
    finish: 'Púas laterales integradas en costura y pinzas frontales en relieve',
    description:
      'Pantalón de felpa pesada desarrollado para acompañar la sudadera Ark. Las costuras exteriores alojan una secuencia de púas textiles moldeadas y pliegues verticales frontales que dan volumen constante a toda la pernera.',
    image: PRODUCT_IMAGES.arkPantsFront,
    imageClassName: 'object-cover object-center',
    secondaryImage: PRODUCT_IMAGES.chandalArkPants,
    secondaryImageClassName: 'object-cover object-[50%_20%]',
    gallery: [
      {
        src: PRODUCT_IMAGES.arkPantsFront,
        label: 'Frontal',
        className: 'object-cover object-center',
      },
      {
        src: PRODUCT_IMAGES.chandalArkPants,
        label: 'Detalle',
        className: 'object-cover object-[50%_20%]',
      },
    ],
    blueprintKind: 'pants',
    measurements: [
      { label: 'Cintura (L)', value: '41 cm' },
      { label: 'Largo total', value: '106 cm' },
      { label: 'Ancho bajo', value: '25 cm' },
      { label: 'Detalle lateral', value: 'Espinas en costura' },
    ],
  },
  {
    id: 'chaqueta-bomber-prensa',
    sku: 'UW-PRN-01',
    name: 'Chaqueta Bomber Prensa',
    category: 'Chaquetas',
    priceEur: 185,
    isOneOfOne: false,
    sizes: ['S', 'M', 'L', 'XL'],
    gsm: '340 g/m²',
    fabric: 'Sarga de algodón estampada en prensa blanco y negro con forro interior',
    cut: 'Bomber corta de manga amplia murciélago y cintura entallada en canalé',
    finish: 'Cremallera metálica central y canalé negro extragrueso en puños y bajo',
    description:
      'Chaqueta bomber de silueta marcada confeccionada en sarga estampada con tipografía de archivo de prensa en alto contraste. Combina mangas generosas con puños largos y cintura de canalé negro que fijan el volumen superior.',
    image: PRODUCT_IMAGES.bomberPrensa,
    imageClassName: 'object-contain object-center p-2.5 scale-[1.08]',
    gallery: [
      {
        src: PRODUCT_IMAGES.bomberPrensa,
        label: 'Plana',
        className: 'object-contain object-center p-3 scale-[1.05]',
      },
    ],
    blueprintKind: 'jacket',
    measurements: [
      { label: 'Ancho pecho (L)', value: '63 cm' },
      { label: 'Largo espalda (L)', value: '58 cm' },
      { label: 'Puño canalé', value: '14 cm' },
      { label: 'Cierre', value: 'Cremallera acero' },
    ],
  },
  {
    id: 'pantalon-prensa-recto',
    sku: 'UW-PRN-02',
    name: 'Pantalón Prensa Recto',
    category: 'Pantalones',
    priceEur: 155,
    isOneOfOne: false,
    sizes: ['S', 'M', 'L', 'XL'],
    gsm: '320 g/m²',
    fabric: 'Sarga de algodón compacta con estampado de prensa monocromo',
    cut: 'Pierna ancha caída larga con tiro medio y cinco bolsillos',
    finish: 'Corte en bloques tipográficos con trabillas reforzadas',
    description:
      'Pantalón de corte recto holgado patronado en sarga resistente con collage tipográfico en blanco y negro. Cada unidad varía ligeramente en la disposición de titulares y columnas según el corte directo sobre el rollo de tejido.',
    image: PRODUCT_IMAGES.pantalonPrensa,
    imageClassName: 'object-contain object-center py-2.5 px-2',
    gallery: [
      {
        src: PRODUCT_IMAGES.pantalonPrensa,
        label: 'Frontal',
        className: 'object-contain object-center py-2.5 px-2',
      },
    ],
    blueprintKind: 'pants',
    measurements: [
      { label: 'Cintura (L)', value: '43 cm' },
      { label: 'Tiro delantero', value: '32 cm' },
      { label: 'Largo total', value: '108 cm' },
      { label: 'Ancho bajo', value: '26 cm' },
    ],
  },
  {
    id: 'mochila-denim-dual',
    sku: 'UW-MCH-02',
    name: 'Mochila Denim Dual',
    category: 'Mochilas',
    priceEur: 175,
    isOneOfOne: true,
    sizes: ['Talla única'],
    gsm: '14 oz denim crudo',
    fabric: 'Denim índigo oscuro sin lavar con recortes de envés en contraste',
    cut: 'Caja estructurada de perfil profundo con tirantes en denim doble',
    finish: 'Dos siluetas aplicadas con canto vivo deshilachado y dije plateado',
    description:
      'Mochila de edición irrepetible cosida en denim crudo de 14 onzas. Incorpora dos parches cortados del revés del mismo tejido y fijados con pespunte perimetral denso para resaltar el deshilachado natural con el uso.',
    image: PRODUCT_IMAGES.mochilaDenim,
    imageClassName: 'object-contain object-center scale-[1.42]',
    gallery: [
      {
        src: PRODUCT_IMAGES.mochilaDenim,
        label: 'Vista 3/4',
        className: 'object-contain object-center scale-[1.36]',
      },
    ],
    blueprintKind: 'backpack',
    measurements: [
      { label: 'Alto', value: '43 cm' },
      { label: 'Ancho', value: '30 cm' },
      { label: 'Fondo base', value: '16 cm' },
      { label: 'Edición', value: '1 de 1' },
    ],
  },
  {
    id: 'conjunto-chandal-ark-completo',
    sku: 'UW-1O1-ARK',
    name: 'Conjunto Chándal Ark',
    category: 'Piezas únicas 1 of 1',
    priceEur: 265,
    isOneOfOne: true,
    sizes: ['S', 'M', 'L'],
    gsm: '480 g/m² felpa',
    fabric: 'Felpa de algodón gris marengo de mismo baño para top y pantalón',
    cut: 'Set completo de sudadera cropped con crestas y pantalón recto con espinas',
    finish: 'Confección conjunta sobre el mismo corte de taller y etiqueta numerada',
    description:
      'Conjunto completo de la línea Ark cortado y cosido sobre una misma pieza de felpa pesada para garantizar continuidad exacta de tono y textura entre la capucha con crestas y el pantalón con espinas laterales.',
    image: PRODUCT_IMAGES.chandalArkTop,
    imageClassName: 'object-contain object-bottom scale-[1.32] origin-bottom',
    secondaryImage: PRODUCT_IMAGES.chandalArkPants,
    secondaryImageClassName: 'object-cover object-center',
    gallery: [
      {
        src: PRODUCT_IMAGES.chandalArkTop,
        label: 'Sudadera',
        className: 'object-contain object-bottom scale-[1.28] origin-bottom',
      },
      {
        src: PRODUCT_IMAGES.arkHoodieSide,
        label: 'Capucha',
        className: 'object-cover object-[49%_24%]',
      },
      {
        src: PRODUCT_IMAGES.chandalArkPants,
        label: 'Pantalón',
        className: 'object-cover object-center',
      },
    ],
    blueprintKind: 'hoodie',
    measurements: [
      { label: 'Sudadera pecho', value: '64 cm' },
      { label: 'Pantalón largo', value: '106 cm' },
      { label: 'Piezas incluidas', value: '2 prendas' },
      { label: 'Edición', value: 'Serie limitada' },
    ],
  },
];

export function formatEur(amount: number): string {
  return `${amount.toLocaleString('es-ES')} €`;
}
