export type AppView = 'tienda' | 'proyecto' | 'sobre-mi';

export type ProductCategory =
  | 'Chaquetas'
  | 'Sudaderas'
  | 'Pantalones'
  | 'Mochilas'
  | 'Piezas únicas 1 of 1';

export type BlueprintKind = 'jacket' | 'hoodie' | 'pants' | 'backpack';

export interface ProductGalleryImage {
  src: string;
  label: string;
  className?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  priceEur: number;
  isOneOfOne: boolean;
  sizes: string[];
  gsm: string;
  fabric: string;
  cut: string;
  finish: string;
  description: string;
  image: string;
  imageClassName?: string;
  secondaryImage?: string;
  secondaryImageClassName?: string;
  gallery: ProductGalleryImage[];
  blueprintKind: BlueprintKind;
  measurements: {
    label: string;
    value: string;
  }[];
}

export interface CartItem {
  productId: string;
  sku: string;
  name: string;
  category: ProductCategory;
  priceEur: number;
  size: string;
  quantity: number;
  image: string;
  imageClassName?: string;
  isOneOfOne: boolean;
}

export type BaseGarmentOption =
  | 'Chaqueta'
  | 'Sudadera'
  | 'Pantalón'
  | 'Mochila'
  | 'Prenda propia';

export type InterventionOption =
  | 'Bordado'
  | 'Patchwork'
  | 'Pintura textil'
  | 'Desgastado'
  | 'Confección desde cero';

export interface AttachedPhoto {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  sizeLabel: string;
}

export interface CustomOrderFormData {
  fullName: string;
  email: string;
  instagram: string;
  shippingAddress: string;
  baseGarment: BaseGarmentOption;
  size: string;
  interventions: InterventionOption[];
  description: string;
  referenceUrl: string;
  referencePhotos: AttachedPhoto[];
}
