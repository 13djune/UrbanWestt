import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BaseGarmentOption, InterventionOption, Product, ProductCategory } from '../types';

export type Language = 'es' | 'en';

const LANG_STORAGE_KEY = 'urban_westt_lang_v1';

interface ProductTranslation {
  name: string;
  gsm: string;
  fabric: string;
  cut: string;
  finish: string;
  description: string;
  galleryLabels: string[];
  measurements: { label: string; value: string }[];
}

const PRODUCT_TRANSLATIONS_EN: Record<string, ProductTranslation> = {
  'chaqueta-puffer-telarana': {
    name: 'Spiderweb Puffer Jacket',
    gsm: 'Quilted nylon',
    fabric: 'Matte black technical nylon with high-volume thermal fill',
    cut: 'Volumetric cropped fit with high balaclava collar',
    finish: 'Radial spiderweb quilting on back & sculptural front bow',
    description:
      'One-of-one garment patterned and quilted entirely in Albus Westt’s studio. The back features a three-dimensional spiderweb drawn in continuous stitching, while the front integrates molded volume and a wrap-around hood closing up to the face.',
    galleryLabels: ['Front', 'Back'],
    measurements: [
      { label: 'Chest width', value: '62 cm' },
      { label: 'Body length', value: '56 cm' },
      { label: 'Front closure', value: 'Metal zipper' },
      { label: 'Edition', value: '1 of 1' },
    ],
  },
  'mochila-cruz-telarana': {
    name: 'Cross & Spiderweb Backpack',
    gsm: '520 GSM canvas',
    fabric: 'Heavyweight black cotton canvas & distressed grey textile appliqué',
    cut: 'Ergonomic shell with vertical rear security zipper',
    finish: 'Frayed front cross, embroidered spiderweb base & metal charm',
    description:
      'Constructed from scratch in heavy-duty black canvas with exposed white contrast stitching. Combines a raw-edge cross appliqué on the front panel, full spiderweb embroidery across the base, and a concealed back zipper.',
    galleryLabels: ['Front', 'Base', 'Back'],
    measurements: [
      { label: 'Height', value: '42 cm' },
      { label: 'Width', value: '31 cm' },
      { label: 'Base depth', value: '15 cm' },
      { label: 'Edition', value: '1 of 1' },
    ],
  },
  'sudadera-ark-cresta': {
    name: 'Ark Crest Hoodie',
    gsm: '480 GSM',
    fabric: '100% heavyweight charcoal cotton fleece',
    cut: 'Cropped boxy silhouette with dropped shoulders & wide ribbing',
    finish: 'Structured hood with five three-dimensional stitched crests',
    description:
      'Architectural hoodie from the Ark line. Defined by its deep hood crowned with rigid sculptural crests cut from the same heavy fleece, balanced by dense ribbed cuffs and wide sleeves.',
    galleryLabels: ['Front', 'Profile'],
    measurements: [
      { label: 'Chest width (L)', value: '64 cm' },
      { label: 'Body length (L)', value: '59 cm' },
      { label: 'Ribbed cuff', value: '9 cm' },
      { label: 'Hood crests', value: '5 pieces' },
    ],
  },
  'pantalon-ark-espinas': {
    name: 'Ark Spine Sweatpants',
    gsm: '480 GSM',
    fabric: '100% heavyweight charcoal cotton fleece',
    cut: 'Wide straight leg with anatomical V-cut waistband',
    finish: 'Lateral textile spines set into side seams & raised front pleats',
    description:
      'Heavy fleece sweatpants crafted to pair with the Ark hoodie. Outer seams house a sequence of molded textile spines alongside vertical front tucks that maintain constant architectural volume.',
    galleryLabels: ['Front', 'Detail'],
    measurements: [
      { label: 'Waist (L)', value: '41 cm' },
      { label: 'Total length', value: '106 cm' },
      { label: 'Hem opening', value: '25 cm' },
      { label: 'Side detail', value: 'Seam spines' },
    ],
  },
  'chaqueta-bomber-periodico': {
    name: 'Newsprint Bomber Jacket',
    gsm: '340 GSM',
    fabric: 'Monochrome newsprint cotton twill with full interior lining',
    cut: 'Cropped bomber with wide batwing sleeves & ribbed waist',
    finish: 'Central metal zipper & extra-thick black ribbed cuffs and hem',
    description:
      'Bold-silhouette bomber jacket tailored in high-contrast black-and-white newspaper twill. Pairs generous sleeves with long ribbed cuffs and a structured waist that locks in upper-body volume.',
    galleryLabels: ['Flat lay'],
    measurements: [
      { label: 'Chest width (L)', value: '63 cm' },
      { label: 'Back length (L)', value: '58 cm' },
      { label: 'Ribbed cuff', value: '14 cm' },
      { label: 'Closure', value: 'Steel zipper' },
    ],
  },
  'pantalon-periodico-recto': {
    name: 'Newsprint Straight Trousers',
    gsm: '320 GSM',
    fabric: 'Compact cotton twill with monochrome newspaper print',
    cut: 'Wide straight leg, mid-rise waist & five-pocket construction',
    finish: 'Newsprint panel cut with reinforced belt loops',
    description:
      'Relaxed straight-cut trousers patterned in durable monochrome newsprint twill. Each piece varies subtly in headline placement according to the direct workshop cut along the fabric roll.',
    galleryLabels: ['Front'],
    measurements: [
      { label: 'Waist (L)', value: '43 cm' },
      { label: 'Front rise', value: '32 cm' },
      { label: 'Total length', value: '108 cm' },
      { label: 'Hem opening', value: '26 cm' },
    ],
  },
  'mochila-denim-dual': {
    name: 'Dual Raw Denim Backpack',
    gsm: '14 oz raw denim',
    fabric: 'Unwashed dark indigo denim with reverse-side contrast cutouts',
    cut: 'Deep structured box profile with double-denim straps',
    finish: 'Two raw-edge frayed appliqué silhouettes & silver pendant',
    description:
      'Irrepeatable backpack sewn from 14-ounce raw indigo denim. Features two patches cut from the reverse weft of the same fabric and secured with dense perimeter stitching to encourage natural fraying over time.',
    galleryLabels: ['3/4 View'],
    measurements: [
      { label: 'Height', value: '43 cm' },
      { label: 'Width', value: '30 cm' },
      { label: 'Base depth', value: '16 cm' },
      { label: 'Edition', value: '1 of 1' },
    ],
  },
  'conjunto-chandal-ark-completo': {
    name: 'Full Ark Tracksuit Set',
    gsm: '480 GSM fleece',
    fabric: 'Single-batch charcoal cotton fleece for matching top & bottoms',
    cut: 'Complete set: crested cropped hoodie + spine-seam straight pants',
    finish: 'Cut together from the same workshop roll with numbered label',
    description:
      'Complete Ark tracksuit cut and sewn from a single bolt of heavyweight fleece to guarantee exact tone and grain continuity between the five-crest hood and the spine-seam trousers.',
    galleryLabels: ['Hoodie', 'Hood', 'Trousers'],
    measurements: [
      { label: 'Hoodie chest', value: '64 cm' },
      { label: 'Trousers length', value: '106 cm' },
      { label: 'Included pieces', value: '2 garments' },
      { label: 'Edition', value: 'Limited run' },
    ],
  },
};

const CATEGORY_LABELS_EN: Record<'Todo' | ProductCategory, string> = {
  Todo: 'All',
  Chaquetas: 'Jackets',
  Sudaderas: 'Hoodies',
  Pantalones: 'Trousers',
  Mochilas: 'Backpacks',
  'Piezas únicas 1 of 1': '1 of 1 Pieces',
};

const GARMENT_LABELS_EN: Record<BaseGarmentOption, string> = {
  Chaqueta: 'Jacket',
  Sudadera: 'Hoodie',
  Pantalón: 'Trousers',
  Mochila: 'Backpack',
  'Prenda propia': 'Own garment',
};

const INTERVENTION_LABELS_EN: Record<InterventionOption, string> = {
  Bordado: 'Embroidery',
  Patchwork: 'Patchwork',
  'Pintura textil': 'Textile paint',
  Desgastado: 'Distressing',
  'Confección desde cero': 'Bespoke from scratch',
};

const SIZE_LABELS_EN: Record<string, string> = {
  'Talla única': 'One size',
  'A medida': 'Bespoke fit',
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: <T>(es: T, en: T) => T;
  localizeProduct: (product: Product) => Product;
  localizeCategory: (cat: 'Todo' | ProductCategory, shortOneOfOne?: boolean) => string;
  localizeGarment: (garment: BaseGarmentOption) => string;
  localizeIntervention: (intervention: InterventionOption) => string;
  localizeSize: (size: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage read error
  }
  return 'es';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => loadInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota error
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  const t = useCallback(
    <T,>(es: T, en: T): T => (lang === 'en' ? en : es),
    [lang]
  );

  const localizeSize = useCallback(
    (size: string) => {
      if (lang === 'es') return size;
      return SIZE_LABELS_EN[size] ?? size;
    },
    [lang]
  );

  const localizeCategory = useCallback(
    (cat: 'Todo' | ProductCategory, shortOneOfOne = false) => {
      if (shortOneOfOne && cat === 'Piezas únicas 1 of 1') {
        return '1 of 1';
      }
      if (lang === 'es') return cat;
      return CATEGORY_LABELS_EN[cat] ?? cat;
    },
    [lang]
  );

  const localizeGarment = useCallback(
    (garment: BaseGarmentOption) => {
      if (lang === 'es') return garment;
      return GARMENT_LABELS_EN[garment] ?? garment;
    },
    [lang]
  );

  const localizeIntervention = useCallback(
    (intervention: InterventionOption) => {
      if (lang === 'es') return intervention;
      return INTERVENTION_LABELS_EN[intervention] ?? intervention;
    },
    [lang]
  );

  const localizeProduct = useCallback(
    (product: Product): Product => {
      if (lang === 'es') return product;
      const tr = PRODUCT_TRANSLATIONS_EN[product.id];
      if (!tr) return product;
      return {
        ...product,
        name: tr.name,
        gsm: tr.gsm,
        fabric: tr.fabric,
        cut: tr.cut,
        finish: tr.finish,
        description: tr.description,
        gallery: product.gallery.map((g, idx) => ({
          ...g,
          label: tr.galleryLabels[idx] ?? g.label,
        })),
        measurements: tr.measurements,
      };
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t,
      localizeProduct,
      localizeCategory,
      localizeGarment,
      localizeIntervention,
      localizeSize,
    }),
    [
      lang,
      setLang,
      toggleLang,
      t,
      localizeProduct,
      localizeCategory,
      localizeGarment,
      localizeIntervention,
      localizeSize,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
