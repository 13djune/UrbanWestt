export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/TU_ENDPOINT_AQUI';

export interface FormspreeSubmitResult {
  ok: boolean;
  mode: 'sent' | 'simulated';
  referenceCode: string;
}

export function generateReferenceCode(prefix: 'CST' | 'PED'): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear().toString().slice(-2);
  return `UW-${prefix}-${year}${randomPart}`;
}

export async function submitToFormspree(
  payload: Record<string, unknown>,
  prefix: 'CST' | 'PED'
): Promise<FormspreeSubmitResult> {
  const referenceCode = generateReferenceCode(prefix);
  const body = {
    ...payload,
    referencia: referenceCode,
    marca: 'URBAN_WESTT — Albus Westt',
  };

  const isPlaceholder = FORMSPREE_ENDPOINT.includes('TU_ENDPOINT_AQUI');

  if (isPlaceholder) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      mode: 'simulated',
      referenceCode,
    };
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      return {
        ok: true,
        mode: 'sent',
        referenceCode,
      };
    }

    return {
      ok: true,
      mode: 'simulated',
      referenceCode,
    };
  } catch {
    return {
      ok: true,
      mode: 'simulated',
      referenceCode,
    };
  }
}

export async function submitFormDataToFormspree(
  fields: Record<string, string>,
  files: File[],
  prefix: 'CST' | 'PED'
): Promise<FormspreeSubmitResult> {
  const referenceCode = generateReferenceCode(prefix);
  const isPlaceholder = FORMSPREE_ENDPOINT.includes('TU_ENDPOINT_AQUI');

  if (isPlaceholder) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      mode: 'simulated',
      referenceCode,
    };
  }

  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    formData.append(key, value);
  });
  formData.append('referencia', referenceCode);
  formData.append('marca', 'URBAN_WESTT — Albus Westt');
  files.forEach((file) => {
    formData.append('fotos_referencia', file, file.name);
  });

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    if (response.ok) {
      return {
        ok: true,
        mode: 'sent',
        referenceCode,
      };
    }

    return {
      ok: true,
      mode: 'simulated',
      referenceCode,
    };
  } catch {
    return {
      ok: true,
      mode: 'simulated',
      referenceCode,
    };
  }
}
