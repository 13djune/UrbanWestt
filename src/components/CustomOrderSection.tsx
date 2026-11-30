import {
  ChangeEvent,
  DragEvent,
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, useLanguage } from '../context/LanguageContext';
import { useCustomOrderDraft } from '../hooks/useCustomOrderDraft';
import {
  FORMSPREE_ENDPOINT,
  FormspreeSubmitResult,
  submitFormDataToFormspree,
} from '../lib/formspree';
import {
  AttachedPhoto,
  BaseGarmentOption,
  CustomOrderFormData,
  InterventionOption,
} from '../types';
import { StitchRuleDivider, TailorShearsSketch } from './AtelierSketches';
import { BrutalistReveal } from './BrutalistReveal';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';

const BASE_GARMENTS: BaseGarmentOption[] = [
  'Chaqueta',
  'Sudadera',
  'Pantalón',
  'Mochila',
  'Prenda propia',
];

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'Talla única', 'A medida'];

const INTERVENTION_OPTIONS: InterventionOption[] = [
  'Bordado',
  'Patchwork',
  'Pintura textil',
  'Desgastado',
  'Confección desde cero',
];

const MAX_PHOTOS = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const INITIAL_FORM: CustomOrderFormData = {
  fullName: '',
  email: '',
  instagram: '',
  shippingAddress: '',
  baseGarment: 'Sudadera',
  size: 'L',
  interventions: ['Patchwork'],
  description: '',
  referenceUrl: '',
  referencePhotos: [],
};

type ValidatedField =
  | 'fullName'
  | 'email'
  | 'shippingAddress'
  | 'interventions'
  | 'description'
  | 'referenceUrl';

type FieldErrors = Partial<Record<ValidatedField, string>>;
type TouchedFields = Partial<Record<ValidatedField, boolean>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateCustomForm(data: CustomOrderFormData, lang: Language): FieldErrors {
  const errors: FieldErrors = {};
  const isEn = lang === 'en';

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = isEn
      ? 'Enter your full name.'
      : 'Introduce tu nombre completo.';
  } else if (trimmedName.length < 2) {
    errors.fullName = isEn
      ? 'Name must be at least 2 characters.'
      : 'El nombre debe tener al menos 2 caracteres.';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = isEn
      ? 'Enter a contact email.'
      : 'Introduce un email de contacto.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = isEn
      ? 'Invalid email format (e.g. name@email.com).'
      : 'El formato del email no es válido (ej. nombre@correo.com).';
  }

  const trimmedAddress = data.shippingAddress.trim();
  if (!trimmedAddress) {
    errors.shippingAddress = isEn
      ? 'Enter the shipping address for your order.'
      : 'Introduce la dirección para enviar el pedido.';
  } else if (trimmedAddress.length < 6) {
    errors.shippingAddress = isEn
      ? 'Provide a complete address (street, number, postal code, and city).'
      : 'Indica una dirección completa (calle, número, CP y ciudad).';
  }

  if (data.interventions.length === 0) {
    errors.interventions = isEn
      ? 'Select at least one intervention technique.'
      : 'Selecciona al menos una técnica de intervención.';
  }

  const trimmedDesc = data.description.trim();
  if (!trimmedDesc) {
    errors.description = isEn
      ? 'Briefly describe your idea for the atelier.'
      : 'Describe brevemente tu idea para el taller.';
  } else if (trimmedDesc.length < 10) {
    errors.description = isEn
      ? 'Add a bit more detail (minimum 10 characters).'
      : 'Añade un poco más de detalle (mínimo 10 caracteres).';
  }

  const trimmedUrl = data.referenceUrl.trim();
  if (trimmedUrl) {
    try {
      const parsed = new URL(trimmedUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.referenceUrl = isEn
          ? 'Link must start with https:// or http://.'
          : 'El enlace debe empezar por https:// o http://.';
      }
    } catch {
      errors.referenceUrl = isEn
        ? 'Enter a valid URL (e.g. https://drive.google.com/...).'
        : 'Introduce un enlace válido (ej. https://drive.google.com/...).';
    }
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          key={message}
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <span className="mt-1.5 block border-l-2 border-[#E60000] pl-2.5 font-mono text-[11px] leading-snug text-[#E60000]">
            {message}
          </span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function CustomOrderSection() {
  const { lang, t, localizeGarment, localizeIntervention, localizeSize } =
    useLanguage();
  const { form, setForm, hasRestoredDraft, clearDraft } =
    useCustomOrderDraft(INITIAL_FORM);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    result: FormspreeSubmitResult;
    snapshot: CustomOrderFormData;
  } | null>(null);

  const validationErrors = useMemo(
    () => validateCustomForm(form, lang),
    [form, lang]
  );

  const getVisibleError = (field: ValidatedField): string | undefined => {
    if (!touched[field] && !hasAttemptedSubmit) return undefined;
    return validationErrors[field];
  };

  const markTouched = (field: ValidatedField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const createdUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = createdUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setPhotoError('');

    const incoming = Array.from(fileList);
    const remainingSlots = MAX_PHOTOS - form.referencePhotos.length;

    if (remainingSlots <= 0) {
      setPhotoError(
        t(
          `Máximo ${MAX_PHOTOS} fotos por solicitud.`,
          `Maximum ${MAX_PHOTOS} photos per request.`
        )
      );
      return;
    }

    const accepted: AttachedPhoto[] = [];
    let rejectedReason = '';

    for (const file of incoming) {
      if (accepted.length >= remainingSlots) {
        rejectedReason = t(
          `Solo puedes adjuntar hasta ${MAX_PHOTOS} imágenes.`,
          `You can only attach up to ${MAX_PHOTOS} images.`
        );
        break;
      }
      if (!file.type.startsWith('image/')) {
        rejectedReason = t(
          'Solo se admiten archivos de imagen (JPG, PNG o WEBP).',
          'Only image files (JPG, PNG, or WEBP) are accepted.'
        );
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        rejectedReason = t(
          'Cada imagen debe pesar como máximo 5 MB.',
          'Each image must be 5 MB or smaller.'
        );
        continue;
      }

      const previewUrl = URL.createObjectURL(file);
      createdUrlsRef.current.push(previewUrl);
      accepted.push({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl,
        name: file.name,
        sizeLabel: formatFileSize(file.size),
      });
    }

    if (rejectedReason) {
      setPhotoError(rejectedReason);
    }

    if (accepted.length > 0) {
      setForm((prev) => ({
        ...prev,
        referencePhotos: [...prev.referencePhotos, ...accepted],
      }));
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const removePhoto = (photoId: string) => {
    setForm((prev) => {
      const target = prev.referencePhotos.find((p) => p.id === photoId);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
        createdUrlsRef.current = createdUrlsRef.current.filter(
          (url) => url !== target.previewUrl
        );
      }
      return {
        ...prev,
        referencePhotos: prev.referencePhotos.filter((p) => p.id !== photoId),
      };
    });
    setPhotoError('');
  };

  const toggleIntervention = (option: InterventionOption) => {
    setTouched((prev) => ({ ...prev, interventions: true }));
    setForm((prev) => {
      const exists = prev.interventions.includes(option);
      const next = exists
        ? prev.interventions.filter((item) => item !== option)
        : [...prev.interventions, option];
      return { ...prev, interventions: next };
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    setTouched({
      fullName: true,
      email: true,
      shippingAddress: true,
      interventions: true,
      description: true,
      referenceUrl: true,
    });
    setErrorMessage('');

    const currentErrors = validateCustomForm(form, lang);
    if (Object.keys(currentErrors).length > 0) {
      setErrorMessage(
        t(
          'Revisa los campos marcados en rojo antes de enviar el pedido.',
          'Please check the fields highlighted in red before submitting your order.'
        )
      );
      return;
    }

    setIsSubmitting(true);

    const fields: Record<string, string> = {
      tipo_solicitud: 'Pedido custom de taller',
      nombre_completo: form.fullName.trim(),
      email: form.email.trim(),
      instagram: form.instagram.trim() || 'No indicado',
      direccion_envio: form.shippingAddress.trim(),
      prenda_base: form.baseGarment,
      talla: form.size,
      intervenciones: form.interventions.join(', '),
      descripcion: form.description.trim(),
      referencias_visuales: form.referenceUrl.trim() || 'No adjuntado',
      fotos_adjuntas:
        form.referencePhotos.length > 0
          ? form.referencePhotos.map((p) => `${p.name} (${p.sizeLabel})`).join(', ')
          : 'Sin fotos subidas',
    };

    const files = form.referencePhotos.map((p) => p.file);
    const result = await submitFormDataToFormspree(fields, files, 'CST');
    setIsSubmitting(false);
    clearDraft();
    setSubmittedResult({
      result,
      snapshot: { ...form },
    });
  };

  const handleReset = () => {
    form.referencePhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    createdUrlsRef.current = [];
    clearDraft();
    setSubmittedResult(null);
    setForm(INITIAL_FORM);
    setTouched({});
    setHasAttemptedSubmit(false);
    setErrorMessage('');
    setPhotoError('');
  };

  const visibleNameError = getVisibleError('fullName');
  const visibleEmailError = getVisibleError('email');
  const visibleAddressError = getVisibleError('shippingAddress');
  const visibleInterventionsError = getVisibleError('interventions');
  const visibleDescriptionError = getVisibleError('description');
  const visibleRefUrlError = getVisibleError('referenceUrl');
  const hasVisibleErrors = Boolean(
    visibleNameError ||
      visibleEmailError ||
      visibleAddressError ||
      visibleInterventionsError ||
      visibleDescriptionError ||
      visibleRefUrlError
  );

  const activeData = submittedResult ? submittedResult.snapshot : form;

  return (
    <section
      id="custom"
      data-surface="light"
      className="scroll-mt-16 bg-white text-black border-b border-black"
    >
      <SectionDivider
        title={t('Pedidos Custom', 'Custom Orders')}
        meta={t('Encargo a medida', 'Bespoke commission')}
        surface="light"
      />

      <div className="w-full">
        <div className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 border-b border-black flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E60000] font-bold">
                {t('HOJA DE TALLER // 1 OF 1', 'WORKSHOP SHEET // 1 OF 1')}
              </span>
              <span className="font-hand text-xl text-neutral-700">
                {t('Presupuesto a medida sin compromiso', 'Tailored quote with no obligation')}
              </span>
            </div>
            <BrutalistReveal>
              <h2 className="uppercase leading-[0.92] tracking-[-0.02em] text-3xl sm:text-5xl lg:text-6xl">
                <span className="font-display font-extrabold text-black">
                  {t('Pedidos', 'Custom')}{' '}
                </span>
                <span className="font-condensed font-black uw-text-stroke-black tracking-wide">
                  {t('Custom', 'Orders')}
                </span>
              </h2>
            </BrutalistReveal>
            <p className="mt-4 text-sm sm:text-base text-neutral-800 max-w-xl leading-relaxed">
              {t(
                <>
                  Encargos de{' '}
                  <strong className="font-semibold text-black">
                    intervención textil
                  </strong>{' '}
                  o{' '}
                  <strong className="font-semibold text-black">
                    confección a medida
                  </strong>
                  . Sube tus{' '}
                  <strong className="font-semibold text-black">
                    fotos de referencia
                  </strong>{' '}
                  y revisa la{' '}
                  <strong className="font-semibold text-black">
                    etiqueta-resumen de tu pedido de un solo vistazo
                  </strong>{' '}
                  antes de enviarlo.
                </>,
                <>
                  Commissions for{' '}
                  <strong className="font-semibold text-black">
                    textile intervention
                  </strong>{' '}
                  or{' '}
                  <strong className="font-semibold text-black">
                    bespoke construction
                  </strong>
                  . Upload your{' '}
                  <strong className="font-semibold text-black">
                    reference photos
                  </strong>{' '}
                  and check your{' '}
                  <strong className="font-semibold text-black">
                    live order tag at a single glance
                  </strong>{' '}
                  before submitting.
                </>
              )}
            </p>
          </div>

          <TailorShearsSketch
            surface="light"
            className="hidden lg:block w-52 h-auto opacity-85 shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left column: Interactive workshop order form (scrollable as usual) */}
          <div className="lg:col-span-7 px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 border-b lg:border-b-0 lg:border-r border-black">
            {submittedResult ? (
              <div className="border border-black p-6 sm:p-8 space-y-5 bg-white shadow-[6px_6px_0px_#E60000]">
                <div className="border-b border-black pb-4 flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display uppercase text-2xl text-black">
                    {t('Resumen de pedido enviado', 'Order summary submitted')}
                  </h3>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider bg-[#E60000] text-white px-3 py-1 tabular-nums">
                    {submittedResult.result.referenceCode}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                  {t(
                    <>
                      Solicitud recibida para{' '}
                      <strong className="font-semibold text-black">
                        {submittedResult.snapshot.fullName}
                      </strong>
                      . Te responderemos a{' '}
                      <strong className="font-mono font-semibold text-black">
                        {submittedResult.snapshot.email}
                      </strong>{' '}
                      con{' '}
                      <strong className="font-semibold text-black">
                        presupuesto cerrado y plazo de taller
                      </strong>
                      .
                    </>,
                    <>
                      Request received for{' '}
                      <strong className="font-semibold text-black">
                        {submittedResult.snapshot.fullName}
                      </strong>
                      . We will reply to{' '}
                      <strong className="font-mono font-semibold text-black">
                        {submittedResult.snapshot.email}
                      </strong>{' '}
                      with a{' '}
                      <strong className="font-semibold text-black">
                        fixed quote and workshop timeline
                      </strong>
                      .
                    </>
                  )}
                </p>

                {submittedResult.result.mode === 'simulated' && (
                  <p className="font-mono text-xs text-neutral-700 border border-black p-4 bg-neutral-100 leading-relaxed">
                    {t(
                      <>
                        Vista previa activa: sustituye{' '}
                        <strong className="text-black">TU_ENDPOINT_AQUI</strong> en
                        Formspree para recibir los resúmenes de pedido y las fotos
                        adjuntas por correo.
                      </>,
                      <>
                        Preview mode active: replace{' '}
                        <strong className="text-black">TU_ENDPOINT_AQUI</strong> in
                        Formspree to receive order summaries and attached photos via
                        email.
                      </>
                    )}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-11 px-6 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:bg-[#E60000] hover:border-[#E60000] transition-colors duration-150"
                  >
                    {t('Preparar otro encargo', 'Prepare another commission')}
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="custom-order-form"
                action={FORMSPREE_ENDPOINT}
                method="POST"
                encType="multipart/form-data"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 sm:space-y-5"
              >
                <AnimatePresence initial={false}>
                  {hasRestoredDraft && (
                    <motion.div
                      key="draft-restored-banner"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="border border-black bg-neutral-100 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px]"
                    >
                      <span className="text-black">
                        <strong className="text-[#E60000] uppercase">
                          {t('Borrador guardado', 'Saved draft')}
                        </strong>{' '}
                        —{' '}
                        {t(
                          'tus datos se han recuperado automáticamente.',
                          'your form data was automatically restored.'
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[36px] px-3 py-1.5 border border-black bg-white text-black hover:bg-[#E60000] hover:text-white hover:border-[#E60000] inline-flex items-center justify-center uppercase tracking-wider cursor-pointer select-none transition-colors duration-150 shrink-0"
                      >
                        <span className="pointer-events-none">
                          {t('Limpiar borrador', 'Clear draft')}
                        </span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-name"
                      className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                    >
                      {t('Nombre completo *', 'Full name *')}
                    </label>
                    <input
                      id="custom-name"
                      name="fullName"
                      type="text"
                      required
                      aria-invalid={Boolean(visibleNameError)}
                      aria-describedby={visibleNameError ? 'custom-name-error' : undefined}
                      value={form.fullName}
                      onBlur={() => markTouched('fullName')}
                      onChange={(e) => {
                        const value = e.target.value;
                        setForm((prev) => ({ ...prev, fullName: value }));
                        if (value.length === 0 || touched.fullName) {
                          markTouched('fullName');
                        }
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder={t('Nombre y apellidos', 'First and last name')}
                      className={`w-full h-11 px-3.5 bg-white text-black border font-mono text-sm placeholder:text-neutral-400 transition-colors duration-150 focus:border-[#E60000] ${
                        visibleNameError ? 'border-[#E60000]' : 'border-black'
                      }`}
                    />
                    <FieldError id="custom-name-error" message={visibleNameError} />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-email"
                      className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                    >
                      {t('Email de contacto *', 'Contact email *')}
                    </label>
                    <input
                      id="custom-email"
                      name="email"
                      type="email"
                      required
                      aria-invalid={Boolean(visibleEmailError)}
                      aria-describedby={visibleEmailError ? 'custom-email-error' : undefined}
                      value={form.email}
                      onBlur={() => markTouched('email')}
                      onChange={(e) => {
                        const value = e.target.value;
                        setForm((prev) => ({ ...prev, email: value }));
                        if (value.includes('@') || value.length === 0 || touched.email) {
                          markTouched('email');
                        }
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder={t('nombre@correo.com', 'name@email.com')}
                      className={`w-full h-11 px-3.5 bg-white text-black border font-mono text-sm placeholder:text-neutral-400 transition-colors duration-150 focus:border-[#E60000] ${
                        visibleEmailError ? 'border-[#E60000]' : 'border-black'
                      }`}
                    />
                    <FieldError id="custom-email-error" message={visibleEmailError} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-instagram"
                      className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                    >
                      {t('Usuario de Instagram', 'Instagram handle')}
                    </label>
                    <input
                      id="custom-instagram"
                      name="instagram"
                      type="text"
                      value={form.instagram}
                      onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                      placeholder={t('@tu_usuario', '@your_handle')}
                      className="w-full h-11 px-3.5 bg-white text-black border border-black font-mono text-sm placeholder:text-neutral-400 focus:border-[#E60000]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-size"
                      className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                    >
                      {t('Talla', 'Size')}
                    </label>
                    <select
                      id="custom-size"
                      name="size"
                      value={form.size}
                      onChange={(e) => setForm({ ...form, size: e.target.value })}
                      className="w-full h-11 px-3.5 bg-white text-black border border-black font-mono text-sm focus:border-[#E60000]"
                    >
                      {SIZE_OPTIONS.map((sz) => (
                        <option key={sz} value={sz}>
                          {localizeSize(sz)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-address"
                    className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                  >
                    {t('Dirección de envío *', 'Shipping address *')}
                  </label>
                  <input
                    id="custom-address"
                    name="shippingAddress"
                    type="text"
                    required
                    aria-invalid={Boolean(visibleAddressError)}
                    aria-describedby={
                      visibleAddressError ? 'custom-address-error' : undefined
                    }
                    value={form.shippingAddress}
                    onBlur={() => markTouched('shippingAddress')}
                    onChange={(e) => {
                      const value = e.target.value;
                      setForm((prev) => ({ ...prev, shippingAddress: value }));
                      if (value.length === 0 || touched.shippingAddress) {
                        markTouched('shippingAddress');
                      }
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder={t(
                      'Calle, número, piso, código postal y ciudad',
                      'Street, number, apt, postal code, and city'
                    )}
                    className={`w-full h-11 px-3.5 bg-white text-black border font-mono text-sm placeholder:text-neutral-400 transition-colors duration-150 focus:border-[#E60000] ${
                      visibleAddressError ? 'border-[#E60000]' : 'border-black'
                    }`}
                  />
                  <FieldError id="custom-address-error" message={visibleAddressError} />
                </div>

                <StitchRuleDivider surface="light" className="py-1" />

                {/* Base garment selector */}
                <fieldset>
                  <legend className="block font-mono text-xs uppercase tracking-wider text-black mb-2">
                    {t('Prenda base', 'Base garment')}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BASE_GARMENTS.map((garment) => {
                      const selected = form.baseGarment === garment;
                      return (
                        <button
                          key={garment}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setForm({ ...form, baseGarment: garment })}
                          className={`min-h-[42px] px-4 py-2 inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider border cursor-pointer select-none transition-all duration-150 active:scale-[0.95] active:translate-y-[1px] whitespace-nowrap ${
                            selected
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-black hover:bg-black hover:text-white'
                          }`}
                        >
                          <span className="pointer-events-none">
                            {localizeGarment(garment)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Intervention multi-select */}
                <fieldset>
                  <legend className="block font-mono text-xs uppercase tracking-wider text-black mb-2">
                    {t('Tipo de intervención', 'Intervention technique')}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {INTERVENTION_OPTIONS.map((option) => {
                      const active = form.interventions.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            toggleIntervention(option);
                            if (errorMessage) setErrorMessage('');
                          }}
                          className={`min-h-[42px] px-4 py-2 inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider border cursor-pointer select-none transition-colors duration-150 active:scale-[0.95] active:translate-y-[1px] whitespace-nowrap ${
                            active
                              ? 'bg-[#E60000] text-white border-[#E60000]'
                              : 'bg-white text-black border-black hover:bg-black hover:text-white'
                          }`}
                        >
                          <span className="pointer-events-none">
                            {localizeIntervention(option)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <FieldError
                    id="custom-interventions-error"
                    message={visibleInterventionsError}
                  />
                </fieldset>

                <div>
                  <label
                    htmlFor="custom-description"
                    className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                  >
                    {t('Descripción de la idea *', 'Project description *')}
                  </label>
                  <textarea
                    id="custom-description"
                    name="description"
                    rows={3}
                    required
                    aria-invalid={Boolean(visibleDescriptionError)}
                    aria-describedby={
                      visibleDescriptionError ? 'custom-description-error' : undefined
                    }
                    value={form.description}
                    onBlur={() => markTouched('description')}
                    onChange={(e) => {
                      const value = e.target.value;
                      setForm((prev) => ({ ...prev, description: value }));
                      if (value.length === 0 || touched.description) {
                        markTouched('description');
                      }
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder={t(
                      'Colores, zonas a intervenir, acabados o si envías tu propia prenda.',
                      'Colors, placement zones, finishes, or whether you are sending your own garment.'
                    )}
                    className={`w-full p-3.5 bg-white text-black border font-mono text-sm leading-relaxed placeholder:text-neutral-400 transition-colors duration-150 focus:border-[#E60000] resize-y ${
                      visibleDescriptionError ? 'border-[#E60000]' : 'border-black'
                    }`}
                  />
                  <FieldError
                    id="custom-description-error"
                    message={visibleDescriptionError}
                  />
                </div>

                {/* Direct photo upload from the web */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="custom-photos"
                      className="block font-mono text-xs uppercase tracking-wider text-black font-semibold"
                    >
                      {t('Adjuntar referencias visuales', 'Attach visual references')}
                    </label>
                    <span className="font-mono text-[11px] text-neutral-600 tabular-nums">
                      {form.referencePhotos.length} / {MAX_PHOTOS}
                    </span>
                  </div>

                  <input
                    ref={fileInputRef}
                    id="custom-photos"
                    name="fotos_referencia"
                    type="file"
                    accept="image/*"
                    multiple
                    aria-label={t(
                      'Adjuntar referencias visuales',
                      'Attach visual references'
                    )}
                    onChange={handleFileInputChange}
                    className="sr-only"
                  />

                  <div
                    role="button"
                    tabIndex={0}
                    data-interactive="true"
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border border-dashed p-5 cursor-pointer select-none transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isDragging
                        ? 'border-[#E60000] bg-neutral-100'
                        : 'border-black bg-white hover:bg-neutral-50'
                    }`}
                  >
                    <div className="space-y-1 pointer-events-none">
                      <p className="text-sm text-black">
                        {t(
                          <>
                            <strong className="font-semibold">
                              Arrastra imágenes aquí
                            </strong>{' '}
                            o selecciona archivos desde tu dispositivo.
                          </>,
                          <>
                            <strong className="font-semibold">Drag images here</strong>{' '}
                            or browse files from your device.
                          </>
                        )}
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                        {t(
                          `JPG, PNG o WEBP / Hasta ${MAX_PHOTOS} imágenes (máx. 5 MB)`,
                          `JPG, PNG, or WEBP / Up to ${MAX_PHOTOS} images (max 5 MB)`
                        )}
                      </p>
                    </div>
                    <span className="pointer-events-none inline-flex items-center justify-center gap-2 h-10 px-4 bg-black text-white font-mono text-xs uppercase tracking-wider whitespace-nowrap shrink-0">
                      <MaterialSymbol
                        name="add_photo_alternate"
                        className="w-4 h-4 shrink-0"
                      />
                      <span>{t('Subir imágenes', 'Upload images')}</span>
                    </span>
                  </div>

                  <FieldError id="custom-photos-error" message={photoError || undefined} />

                  {form.referencePhotos.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {form.referencePhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="border border-black bg-white flex flex-col"
                        >
                          <div className="aspect-square w-full overflow-hidden bg-neutral-100 border-b border-black">
                            <img
                              src={photo.previewUrl}
                              alt={`${t('Referencia', 'Reference')} ${photo.name}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-2 flex items-center justify-between gap-2 font-mono text-[10px]">
                            <div className="min-w-0">
                              <p className="truncate text-black">{photo.name}</p>
                              <p className="text-neutral-500 tabular-nums">
                                {photo.sizeLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removePhoto(photo.id)}
                              aria-label={`${t('Quitar', 'Remove')} ${photo.name}`}
                              className="min-h-[34px] px-2.5 py-1 inline-flex items-center justify-center gap-1 uppercase text-black hover:bg-[#E60000] hover:text-white shrink-0 border border-black/40 hover:border-[#E60000] cursor-pointer select-none transition-colors duration-150"
                            >
                              <MaterialSymbol
                                name="delete"
                                className="w-3.5 h-3.5 pointer-events-none"
                              />
                              <span className="pointer-events-none">
                                {t('Quitar', 'Remove')}
                              </span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="custom-ref"
                    className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                  >
                    {t(
                      'Enlace adicional de referencias (opcional)',
                      'Additional reference link (optional)'
                    )}
                  </label>
                  <input
                    id="custom-ref"
                    name="referenceUrl"
                    type="url"
                    aria-invalid={Boolean(visibleRefUrlError)}
                    aria-describedby={visibleRefUrlError ? 'custom-ref-error' : undefined}
                    value={form.referenceUrl}
                    onBlur={() => {
                      if (form.referenceUrl.trim().length > 0) {
                        markTouched('referenceUrl');
                      }
                    }}
                    onChange={(e) => {
                      const value = e.target.value;
                      setForm((prev) => ({ ...prev, referenceUrl: value }));
                      if (touched.referenceUrl) {
                        markTouched('referenceUrl');
                      }
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder={t(
                      'https://drive.google.com/... o carpeta externa',
                      'https://drive.google.com/... or external folder'
                    )}
                    className={`w-full h-11 px-3.5 bg-white text-black border font-mono text-sm placeholder:text-neutral-400 transition-colors duration-150 focus:border-[#E60000] ${
                      visibleRefUrlError ? 'border-[#E60000]' : 'border-black'
                    }`}
                  />
                  <FieldError id="custom-ref-error" message={visibleRefUrlError} />
                </div>

                <AnimatePresence initial={false}>
                  {errorMessage && hasVisibleErrors && (
                    <motion.p
                      key="desktop-form-error"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="hidden lg:block font-mono text-xs uppercase tracking-wider text-[#E60000] border border-[#E60000] px-4 py-3 bg-white"
                    >
                      {errorMessage}
                    </motion.p>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hidden lg:inline-flex uw-btn-slide uw-btn-slide-red items-center justify-center gap-2 h-12 px-8 bg-black text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider border border-black hover:border-[#E60000] disabled:opacity-50 transition-colors duration-150 whitespace-nowrap"
                >
                  <MaterialSymbol name="content_cut" className="w-4 h-4 shrink-0" />
                  <span>
                    {isSubmitting
                      ? t('Enviando solicitud...', 'Sending request...')
                      : t('Enviar resumen del pedido', 'Submit order summary')}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* ========================================================================= */}
          {/* Right column: Ultra-Minimalist Workshop Ticket (Fixed Size, No Scroll)    */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 px-5 sm:px-8 lg:px-10 py-10 sm:py-12 lg:py-16 bg-neutral-100">
            <div className="mx-auto w-full max-w-[380px] lg:sticky lg:top-20">
              {/* Fixed-height, overflow-hidden brutalist receipt block */}
              <div
                aria-label={t('Resumen del pedido en formato ticket', 'Order summary receipt ticket')}
                className="w-full h-[468px] overflow-hidden bg-white text-black border border-black shadow-[6px_6px_0px_#000000] font-mono flex flex-col justify-between select-none"
              >
                {/* Top SVG dotted perforation border */}
                <div className="shrink-0 bg-white">
                  <svg
                    viewBox="0 0 380 10"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="block w-full h-[10px]"
                  >
                    <rect x="0" y="0" width="380" height="10" fill="#FAFAFA" />
                    <line
                      x1="8"
                      y1="5"
                      x2="372"
                      y2="5"
                      stroke="#000000"
                      strokeWidth="3"
                      strokeDasharray="1 8"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Minimalist Receipt Header */}
                  <div className="px-5 pt-2.5 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-black">
                        URBAN_WESTT
                      </span>
                      <span className="bg-[#E60000] text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 tabular-nums">
                        {submittedResult
                          ? submittedResult.result.referenceCode
                          : t('TICKET', 'TICKET')}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-neutral-500 tabular-nums">
                      <span>{t('RESUMEN DE PEDIDO // MADRID', 'ORDER SUMMARY // MADRID')}</span>
                      <span>
                        {new Date().toLocaleDateString(
                          lang === 'en' ? 'en-GB' : 'es-ES'
                        )}
                      </span>
                    </div>
                  </div>

                  {/* SVG Dotted Horizontal Rule */}
                  <svg
                    viewBox="0 0 380 4"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="block w-full h-[4px]"
                  >
                    <line
                      x1="12"
                      y1="2"
                      x2="368"
                      y2="2"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeDasharray="2 5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Ultra-minimalist Monospace Table Body (Fixed Rows, Zero Overflow) */}
                <div className="px-5 py-1.5 flex-1 overflow-hidden flex flex-col justify-center">
                  <table className="w-full table-fixed border-collapse font-mono text-[11px]">
                    <colgroup>
                      <col className="w-[34%]" />
                      <col className="w-[66%]" />
                    </colgroup>
                    <tbody className="divide-y divide-dotted divide-black/25">
                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('PRENDA', 'GARMENT')}
                        </th>
                        <td className="text-right font-bold uppercase text-black truncate">
                          {localizeGarment(activeData.baseGarment)}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('TALLA', 'SIZE')}
                        </th>
                        <td className="text-right font-bold uppercase text-black tabular-nums truncate">
                          {localizeSize(activeData.size)}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('TÉCNICA', 'TECHNIQUE')}
                        </th>
                        <td className="text-right font-bold uppercase text-[#E60000] truncate">
                          {activeData.interventions.length > 0
                            ? activeData.interventions
                                .map(localizeIntervention)
                                .join(' + ')
                            : '—'}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('CLIENTE', 'CLIENT')}
                        </th>
                        <td className="text-right font-semibold text-black truncate">
                          {activeData.fullName.trim() || '—'}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          EMAIL
                        </th>
                        <td className="text-right text-black truncate">
                          {activeData.email.trim() || '—'}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          INSTAGRAM
                        </th>
                        <td className="text-right text-black truncate">
                          {activeData.instagram.trim() || '—'}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('ENVÍO', 'SHIPPING')}
                        </th>
                        <td className="text-right text-black truncate">
                          {activeData.shippingAddress.trim() || '—'}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('ARCHIVOS', 'FILES')}
                        </th>
                        <td className="text-right text-black tabular-nums truncate">
                          {activeData.referencePhotos.length}/{MAX_PHOTOS}{' '}
                          {t('FOTOS', 'PHOTOS')}
                          {activeData.referenceUrl.trim() ? ' + URL' : ''}
                        </td>
                      </tr>

                      <tr className="h-[29px]">
                        <th
                          scope="row"
                          className="text-left font-normal uppercase tracking-wider text-neutral-500 pr-2 truncate"
                        >
                          {t('IDEA', 'NOTES')}
                        </th>
                        <td className="text-right text-black truncate">
                          {activeData.description.trim() || '—'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Bottom Receipt Totals + Barcode + SVG Dotted Border */}
                <div className="shrink-0 bg-neutral-50">
                  {/* SVG Dotted Horizontal Rule */}
                  <svg
                    viewBox="0 0 380 4"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="block w-full h-[4px]"
                  >
                    <line
                      x1="12"
                      y1="2"
                      x2="368"
                      y2="2"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeDasharray="2 5"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="px-5 py-2.5 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider tabular-nums">
                      <span className="text-neutral-500">
                        {t('PLAZO:', 'LEAD TIME:')}{' '}
                        <strong className="text-black">
                          {t('2-4 SEMANAS', '2-4 WEEKS')}
                        </strong>
                      </span>
                      <span className="text-neutral-500">
                        {t('TOTAL:', 'TOTAL:')}{' '}
                        <strong className="text-[#E60000] font-bold">
                          {t('A MEDIDA', 'CUSTOM QUOTE')}
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1 border-t border-black/15">
                      <svg
                        viewBox="0 0 200 18"
                        aria-hidden="true"
                        className="w-40 h-4 text-black shrink-0"
                      >
                        <g fill="currentColor">
                          <rect x="0" y="0" width="3" height="18" />
                          <rect x="5" y="0" width="1.5" height="18" />
                          <rect x="9" y="0" width="4" height="18" />
                          <rect x="16" y="0" width="2" height="18" />
                          <rect x="21" y="0" width="1.5" height="18" />
                          <rect x="25" y="0" width="5" height="18" />
                          <rect x="33" y="0" width="2" height="18" />
                          <rect x="38" y="0" width="3.5" height="18" />
                          <rect x="44" y="0" width="1.5" height="18" />
                          <rect x="49" y="0" width="2.5" height="18" />
                          <rect x="54" y="0" width="5" height="18" />
                          <rect x="62" y="0" width="1.5" height="18" />
                          <rect x="66" y="0" width="3" height="18" />
                          <rect x="72" y="0" width="2" height="18" />
                          <rect x="77" y="0" width="4.5" height="18" />
                          <rect x="84" y="0" width="1.5" height="18" />
                          <rect x="89" y="0" width="3" height="18" />
                          <rect x="95" y="0" width="2" height="18" />
                          <rect x="100" y="0" width="5" height="18" />
                          <rect x="108" y="0" width="1.5" height="18" />
                          <rect x="112" y="0" width="3.5" height="18" />
                          <rect x="118" y="0" width="2" height="18" />
                          <rect x="123" y="0" width="4" height="18" />
                          <rect x="130" y="0" width="1.5" height="18" />
                          <rect x="134" y="0" width="2.5" height="18" />
                          <rect x="139" y="0" width="5" height="18" />
                          <rect x="147" y="0" width="2" height="18" />
                          <rect x="152" y="0" width="3" height="18" />
                          <rect x="158" y="0" width="1.5" height="18" />
                          <rect x="163" y="0" width="4.5" height="18" />
                          <rect x="170" y="0" width="2" height="18" />
                          <rect x="175" y="0" width="3" height="18" />
                          <rect x="181" y="0" width="1.5" height="18" />
                          <rect x="185" y="0" width="5" height="18" />
                          <rect x="193" y="0" width="2" height="18" />
                          <rect x="197" y="0" width="3" height="18" />
                        </g>
                      </svg>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-black tabular-nums truncate">
                        *
                        {submittedResult
                          ? submittedResult.result.referenceCode
                          : 'UW-CST-01'}
                        *
                      </span>
                    </div>
                  </div>

                  {/* Bottom SVG dotted perforation border */}
                  <svg
                    viewBox="0 0 380 10"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="block w-full h-[10px]"
                  >
                    <rect x="0" y="0" width="380" height="10" fill="#FAFAFA" />
                    <line
                      x1="8"
                      y1="5"
                      x2="372"
                      y2="5"
                      stroke="#000000"
                      strokeWidth="3"
                      strokeDasharray="1 8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Mobile submit action placed AFTER the order summary so customers review before sending */}
            {!submittedResult && (
              <div className="lg:hidden mt-6 space-y-3">
                <AnimatePresence initial={false}>
                  {errorMessage && hasVisibleErrors && (
                    <motion.p
                      key="mobile-form-error"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="font-mono text-xs uppercase tracking-wider text-[#E60000] border border-[#E60000] px-4 py-3 bg-white"
                    >
                      {errorMessage}
                    </motion.p>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  form="custom-order-form"
                  disabled={isSubmitting}
                  className="uw-btn-slide uw-btn-slide-red inline-flex items-center justify-center gap-2 w-full h-12 px-6 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider border border-black hover:border-[#E60000] disabled:opacity-50 transition-colors duration-150 whitespace-nowrap"
                >
                  <MaterialSymbol name="content_cut" className="w-4 h-4 shrink-0" />
                  <span>
                    {isSubmitting
                      ? t('Enviando solicitud...', 'Sending request...')
                      : t('Enviar resumen del pedido', 'Submit order summary')}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
