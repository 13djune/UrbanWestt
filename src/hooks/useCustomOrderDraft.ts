import { useCallback, useEffect, useState } from 'react';
import {
  BaseGarmentOption,
  CustomOrderFormData,
  InterventionOption,
} from '../types';

const DRAFT_STORAGE_KEY = 'urban_westt_custom_order_draft_v1';

const VALID_BASE_GARMENTS: BaseGarmentOption[] = [
  'Chaqueta',
  'Sudadera',
  'Pantalón',
  'Mochila',
  'Prenda propia',
];

const VALID_INTERVENTIONS: InterventionOption[] = [
  'Bordado',
  'Patchwork',
  'Pintura textil',
  'Desgastado',
  'Confección desde cero',
];

type SerializableDraft = Omit<CustomOrderFormData, 'referencePhotos'>;

function hasMeaningfulDraftData(draft: SerializableDraft): boolean {
  return Boolean(
    draft.fullName.trim() ||
      draft.email.trim() ||
      draft.instagram.trim() ||
      draft.shippingAddress.trim() ||
      draft.description.trim() ||
      draft.referenceUrl.trim()
  );
}

function readStoredDraft(initialForm: CustomOrderFormData): {
  form: CustomOrderFormData;
  restored: boolean;
} {
  if (typeof window === 'undefined') {
    return { form: initialForm, restored: false };
  }

  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return { form: initialForm, restored: false };
    }

    const parsed = JSON.parse(raw) as Partial<SerializableDraft>;
    if (!parsed || typeof parsed !== 'object') {
      return { form: initialForm, restored: false };
    }

    const safeGarment = VALID_BASE_GARMENTS.includes(
      parsed.baseGarment as BaseGarmentOption
    )
      ? (parsed.baseGarment as BaseGarmentOption)
      : initialForm.baseGarment;

    const safeInterventions = Array.isArray(parsed.interventions)
      ? parsed.interventions.filter((item): item is InterventionOption =>
          VALID_INTERVENTIONS.includes(item as InterventionOption)
        )
      : initialForm.interventions;

    const hydrated: CustomOrderFormData = {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      instagram: typeof parsed.instagram === 'string' ? parsed.instagram : '',
      shippingAddress:
        typeof parsed.shippingAddress === 'string' ? parsed.shippingAddress : '',
      baseGarment: safeGarment,
      size: typeof parsed.size === 'string' && parsed.size ? parsed.size : initialForm.size,
      interventions: safeInterventions,
      description: typeof parsed.description === 'string' ? parsed.description : '',
      referenceUrl: typeof parsed.referenceUrl === 'string' ? parsed.referenceUrl : '',
      referencePhotos: [],
    };

    return {
      form: hydrated,
      restored: hasMeaningfulDraftData(hydrated),
    };
  } catch {
    return { form: initialForm, restored: false };
  }
}

export function useCustomOrderDraft(initialForm: CustomOrderFormData) {
  const [initialState] = useState(() => readStoredDraft(initialForm));
  const [form, setForm] = useState<CustomOrderFormData>(initialState.form);
  const [hasRestoredDraft, setHasRestoredDraft] = useState<boolean>(
    initialState.restored
  );

  // Persist draft to localStorage in real time whenever form fields change
  useEffect(() => {
    try {
      const serializable: SerializableDraft = {
        fullName: form.fullName,
        email: form.email,
        instagram: form.instagram,
        shippingAddress: form.shippingAddress,
        baseGarment: form.baseGarment,
        size: form.size,
        interventions: form.interventions,
        description: form.description,
        referenceUrl: form.referenceUrl,
      };

      if (hasMeaningfulDraftData(serializable)) {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(serializable));
      } else {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota / privacy-mode errors cleanly
    }
  }, [
    form.fullName,
    form.email,
    form.instagram,
    form.shippingAddress,
    form.baseGarment,
    form.size,
    form.interventions,
    form.description,
    form.referenceUrl,
  ]);

  const clearDraft = useCallback(() => {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
    setHasRestoredDraft(false);
  }, []);

  return {
    form,
    setForm,
    hasRestoredDraft,
    clearDraft,
  };
}
