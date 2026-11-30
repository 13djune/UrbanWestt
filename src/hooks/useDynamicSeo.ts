import { useEffect } from 'react';
import { Language, useLanguage } from '../context/LanguageContext';
import { formatEur } from '../data/catalog';
import { AppView, Product } from '../types';

interface RouteSeoMeta {
  title: string;
  description: string;
  hash: string;
}

const VIEW_SEO_MAP: Record<Language, Record<AppView, RouteSeoMeta>> = {
  es: {
    tienda: {
      title: 'URBAN_WESTT — Tienda de Moda Urbana e Intervención Textil Albus Westt',
      description:
        'Tienda oficial de URBAN_WESTT por Albus Westt. Explora prendas de moda urbana, piezas 1 of 1 de intervención textil y solicita tu encargo custom en Madrid.',
      hash: '',
    },
    proyecto: {
      title: 'El Proyecto URBAN_WESTT — Filosofía e Intervención Textil Albus Westt',
      description:
        'Descubre el universo, los materiales y el proceso de taller de URBAN_WESTT. Moda urbana, patronaje industrial e intervención textil 1 of 1 por Albus Westt.',
      hash: '#proyecto',
    },
    'sobre-mi': {
      title: 'Sobre Albus Westt — Expediente, Skills y Taller de Moda Urbana',
      description:
        'Expediente técnico de Alba Romero Moral (Albus Westt): formación en alta costura y patronaje, habilidades de taller y software, trayectoria y contacto.',
      hash: '#sobre-mi',
    },
  },
  en: {
    tienda: {
      title: 'URBAN_WESTT — Streetwear & Textile Intervention Store by Albus Westt',
      description:
        'Official URBAN_WESTT store by Albus Westt. Explore handcrafted streetwear garments, 1 of 1 textile intervention pieces, and request your custom commission in Madrid.',
      hash: '',
    },
    proyecto: {
      title: 'The URBAN_WESTT Project — Philosophy & Textile Intervention by Albus Westt',
      description:
        'Discover the universe, materials, and workshop process behind URBAN_WESTT. Streetwear, industrial patternmaking, and 1 of 1 textile intervention by Albus Westt.',
      hash: '#proyecto',
    },
    'sobre-mi': {
      title: 'About Albus Westt — Technical Dossier, Skills & Streetwear Atelier',
      description:
        'Technical dossier of Alba Romero Moral (Albus Westt): haute couture and patternmaking training, manual workshop and software skills, background, and contact.',
      hash: '#sobre-mi',
    },
  },
};

function upsertMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function useDynamicSeo(activeView: AppView, selectedProduct: Product | null) {
  const { lang, localizeProduct } = useLanguage();

  useEffect(() => {
    const viewMeta = VIEW_SEO_MAP[lang][activeView] ?? VIEW_SEO_MAP[lang].tienda;
    const localized = selectedProduct ? localizeProduct(selectedProduct) : null;

    const title = localized
      ? lang === 'en'
        ? `${localized.name} | Streetwear — Albus Westt`
        : `${localized.name} | Moda Urbana — Albus Westt`
      : viewMeta.title;

    const description = localized
      ? lang === 'en'
        ? `${localized.name} (${formatEur(localized.priceEur)}). ${localized.fabric}. Handcrafted streetwear and textile intervention by Albus Westt.`
        : `${localized.name} (${formatEur(localized.priceEur)}). ${localized.fabric}. Moda urbana e intervención textil hecha en taller por Albus Westt.`
      : viewMeta.description;

    document.title = title;

    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalUrl = localized
      ? `${baseUrl}#catalogo`
      : `${baseUrl}${viewMeta.hash}`;

    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);
  }, [activeView, selectedProduct, lang, localizeProduct]);
}
