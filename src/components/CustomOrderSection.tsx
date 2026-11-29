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
import { BrutalistReveal } from './BrutalistReveal';
import { StitchRuleDivider, TailorShearsSketch } from './AtelierSketches';
import { MaterialSymbol } from './MaterialSymbol';
import { SectionDivider } from './SectionDivider';
import { useCustomOrderDraft } from '../hooks/useCustomOrderDraft';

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

function validateCustomForm(data: CustomOrderFormData): FieldErrors {
  const errors: FieldErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Introduce tu nombre completo.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'El nombre debe tener al menos 2 caracteres.';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Introduce un email de contacto.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'El formato del email no es válido (ej. nombre@correo.com).';
  }

  const trimmedAddress = data.shippingAddress.trim();
  if (!trimmedAddress) {
    errors.shippingAddress = 'Introduce la dirección para enviar el pedido.';
  } else if (trimmedAddress.length < 6) {
    errors.shippingAddress =
      'Indica una dirección completa (calle, número, CP y ciudad).';
  }

  if (data.interventions.length === 0) {
    errors.interventions = 'Selecciona al menos una técnica de intervención.';
  }

  const trimmedDesc = data.description.trim();
  if (!trimmedDesc) {
    errors.description = 'Describe brevemente tu idea para el taller.';
  } else if (trimmedDesc.length < 10) {
    errors.description = 'Añade un poco más de detalle (mínimo 10 caracteres).';
  }

  const trimmedUrl = data.referenceUrl.trim();
  if (trimmedUrl) {
    try {
      const parsed = new URL(trimmedUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.referenceUrl = 'El enlace debe empezar por https:// o http://.';
      }
    } catch {
      errors.referenceUrl = 'Introduce un enlace válido (ej. https://drive.google.com/...).';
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

  const validationErrors = useMemo(() => validateCustomForm(form), [form]);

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
      setPhotoError(`Máximo ${MAX_PHOTOS} fotos por solicitud.`);
      return;
    }

    const accepted: AttachedPhoto[] = [];
    let rejectedReason = '';

    for (const file of incoming) {
      if (accepted.length >= remainingSlots) {
        rejectedReason = `Solo puedes adjuntar hasta ${MAX_PHOTOS} imágenes.`;
        break;
      }
      if (!file.type.startsWith('image/')) {
        rejectedReason = 'Solo se admiten archivos de imagen (JPG, PNG o WEBP).';
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        rejectedReason = 'Cada imagen debe pesar como máximo 5 MB.';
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

    const currentErrors = validateCustomForm(form);
    if (Object.keys(currentErrors).length > 0) {
      setErrorMessage('Revisa los campos marcados en rojo antes de enviar el pedido.');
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
        title="Pedidos Custom"
        meta="Encargo a medida"
        surface="light"
      />

      <div className="w-full">
        <div className="px-6 sm:px-10 lg:px-16 pt-16 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 border-b border-black flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <BrutalistReveal>
              <h2 className="font-display uppercase text-black leading-[0.95] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-5xl">
                Pedidos Custom
              </h2>
            </BrutalistReveal>
            <p className="mt-4 text-sm sm:text-base text-neutral-800 max-w-xl leading-relaxed">
              Encargos de{' '}
              <strong className="font-semibold text-black">intervención textil</strong> o{' '}
              <strong className="font-semibold text-black">confección a medida</strong>. Sube
              tus <strong className="font-semibold text-black">fotos de referencia</strong>{' '}
              directamente desde aquí y comprueba el{' '}
              <strong className="font-semibold text-black">
                resumen de tu pedido al instante
              </strong>{' '}
              antes de enviarlo.
            </p>
          </div>

          <TailorShearsSketch
            surface="light"
            className="hidden lg:block w-52 h-auto opacity-85 shrink-0"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left column: Interactive workshop order form */}
          <div className="lg:col-span-7 px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 border-b lg:border-b-0 lg:border-r border-black">
            {submittedResult ? (
              <div className="border border-black p-6 sm:p-8 space-y-5 bg-white">
                <div className="border-b border-black pb-4 flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display uppercase text-2xl text-black">
                    Resumen de pedido enviado
                  </h3>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider bg-[#E60000] text-white px-3 py-1 tabular-nums">
                    {submittedResult.result.referenceCode}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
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
                </p>

                {submittedResult.result.mode === 'simulated' && (
                  <p className="font-mono text-xs text-neutral-700 border border-black p-4 bg-neutral-100 leading-relaxed">
                    Vista previa activa: sustituye{' '}
                    <strong className="text-black">TU_ENDPOINT_AQUI</strong> en Formspree
                    para recibir los resúmenes de pedido y las fotos adjuntas por correo.
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-11 px-6 bg-black text-white font-mono text-xs uppercase tracking-wider border border-black hover:bg-[#E60000] hover:border-[#E60000] transition-colors duration-150"
                  >
                    Preparar otro encargo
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
                        <strong className="text-[#E60000] uppercase">Borrador guardado</strong>{' '}
                        — tus datos se han recuperado automáticamente.
                      </span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="uppercase tracking-wider text-black underline underline-offset-4 hover:text-[#E60000] transition-colors duration-150 shrink-0"
                      >
                        Limpiar borrador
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
                      Nombre completo *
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
                      placeholder="Nombre y apellidos"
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
                      Email de contacto *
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
                      placeholder="nombre@correo.com"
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
                      Usuario de Instagram
                    </label>
                    <input
                      id="custom-instagram"
                      name="instagram"
                      type="text"
                      value={form.instagram}
                      onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                      placeholder="@tu_usuario"
                      className="w-full h-11 px-3.5 bg-white text-black border border-black font-mono text-sm placeholder:text-neutral-400 focus:border-[#E60000]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-size"
                      className="block font-mono text-xs uppercase tracking-wider text-black mb-2"
                    >
                      Talla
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
                          {sz}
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
                    Dirección de envío *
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
                    placeholder="Calle, número, piso, código postal y ciudad"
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
                    Prenda base
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BASE_GARMENTS.map((garment) => {
                      const selected = form.baseGarment === garment;
                      return (
                        <button
                          key={garment}
                          type="button"
                          onClick={() => setForm({ ...form, baseGarment: garment })}
                          className={`h-10 px-4 font-mono text-xs uppercase tracking-wider border transition-all duration-150 active:scale-[0.95] active:translate-y-[1px] whitespace-nowrap ${
                            selected
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-black hover:bg-black hover:text-white'
                          }`}
                        >
                          {garment}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Intervention multi-select */}
                <fieldset>
                  <legend className="block font-mono text-xs uppercase tracking-wider text-black mb-2">
                    Tipo de intervención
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
                          className={`h-10 px-4 font-mono text-xs uppercase tracking-wider border transition-colors duration-150 active:scale-[0.95] active:translate-y-[1px] whitespace-nowrap ${
                            active
                              ? 'bg-[#E60000] text-white border-[#E60000]'
                              : 'bg-white text-black border-black hover:bg-black hover:text-white'
                          }`}
                        >
                          {option}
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
                    Descripción de la idea *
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
                    placeholder="Colores, zonas a intervenir, acabados o si envías tu propia prenda."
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
                      Adjuntar referencias visuales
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
                    aria-label="Adjuntar referencias visuales"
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
                    className={`border border-dashed p-5 transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isDragging
                        ? 'border-[#E60000] bg-neutral-100'
                        : 'border-black bg-white hover:bg-neutral-50'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-sm text-black">
                        <strong className="font-semibold">Arrastra imágenes aquí</strong> o
                        selecciona archivos desde tu dispositivo.
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-600">
                        JPG, PNG o WEBP / Hasta {MAX_PHOTOS} imágenes (máx. 5 MB)
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center gap-2 h-10 px-4 bg-black text-white font-mono text-xs uppercase tracking-wider whitespace-nowrap shrink-0">
                      <MaterialSymbol name="add_photo_alternate" className="w-4 h-4 shrink-0" />
                      <span>Subir imágenes</span>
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
                              alt={`Referencia ${photo.name}`}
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
                              aria-label={`Quitar ${photo.name}`}
                              className="inline-flex items-center gap-1 uppercase text-black hover:text-[#E60000] shrink-0 px-1.5 py-0.5 border border-black/30 hover:border-[#E60000]"
                            >
                              <MaterialSymbol name="delete" className="w-3 h-3" />
                              <span>Quitar</span>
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
                    Enlace adicional de referencias (opcional)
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
                    placeholder="https://drive.google.com/... o carpeta externa"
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
                    {isSubmitting ? 'Enviando solicitud...' : 'Enviar resumen del pedido'}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right column: Authentic thermal receipt / workshop ticket live summary */}
          <div className="lg:col-span-5 px-6 sm:px-10 lg:px-12 py-12 sm:py-16 lg:py-20 bg-neutral-100/80">
            <div className="relative mx-auto max-w-[430px] w-full overflow-visible lg:sticky lg:top-20">
              {/* Top serrated receipt paper edge */}
              <svg
                viewBox="0 0 360 10"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="block w-full h-[10px] overflow-visible"
              >
                <polygon
                  points="0,10 9,1 18,10 27,1 36,10 45,1 54,10 63,1 72,10 81,1 90,10 99,1 108,10 117,1 126,10 135,1 144,10 153,1 162,10 171,1 180,10 189,1 198,10 207,1 216,10 225,1 234,10 243,1 252,10 261,1 270,10 279,1 288,10 297,1 306,10 315,1 324,10 333,1 342,10 351,1 360,10"
                  fill="#FFFFFF"
                />
                <polyline
                  points="0,10 9,1 18,10 27,1 36,10 45,1 54,10 63,1 72,10 81,1 90,10 99,1 108,10 117,1 126,10 135,1 144,10 153,1 162,10 171,1 180,10 189,1 198,10 207,1 216,10 225,1 234,10 243,1 252,10 261,1 270,10 279,1 288,10 297,1 306,10 315,1 324,10 333,1 342,10 351,1 360,10"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Main receipt paper body */}
              <div className="border-x border-black bg-white text-black shadow-[6px_6px_0px_rgba(0,0,0,0.08)]">
                {/* Top black thermal slip strip */}
                <div className="bg-black text-white px-4 py-2 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span>TICKET DE TALLER</span>
                  <span className="text-[#E60000] font-bold tabular-nums">
                    {submittedResult ? submittedResult.result.referenceCode : 'BORRADOR'}
                  </span>
                </div>

                {/* Centered atelier store masthead */}
                <div className="px-5 pt-5 pb-4 text-center border-b border-dashed border-black">
                  <p className="font-display uppercase text-2xl tracking-[-0.02em] leading-none text-black">
                    URBAN_WESTT
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-700">
                    ATELIER DE MODA URBANA / MADRID
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                    ALBUS WESTT / PIEZAS 1 OF 1
                  </p>
                </div>

                {/* Receipt metadata strip (date, order code, status) */}
                <div className="px-5 py-2.5 border-b border-dashed border-black font-mono text-[10px] uppercase tracking-wider text-neutral-700 space-y-1 tabular-nums">
                  <div className="flex items-center justify-between gap-2">
                    <span>FECHA: {new Date().toLocaleDateString('es-ES')}</span>
                    <span>
                      REF:{' '}
                      <strong className="text-black">
                        {submittedResult
                          ? submittedResult.result.referenceCode
                          : 'UW-CST-001'}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>TIPO: ENCARGO CUSTOM</span>
                    <span className="text-[#E60000] font-bold">
                      {submittedResult ? 'CONFIRMADO' : 'EN CURSO'}
                    </span>
                  </div>
                </div>

                {/* Client info block */}
                <div className="px-5 py-3.5 border-b border-dashed border-black font-mono text-[11px] space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 pb-1">
                    DATOS CLIENTE
                  </p>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-neutral-500 uppercase shrink-0">NOMBRE</span>
                    <span className="text-black font-semibold text-right truncate">
                      {activeData.fullName.trim() || 'PENDIENTE'}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-neutral-500 uppercase shrink-0">EMAIL</span>
                    <span className="text-black text-right truncate">
                      {activeData.email.trim() || 'PENDIENTE'}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-neutral-500 uppercase shrink-0">IG</span>
                    <span className="text-black text-right truncate">
                      {activeData.instagram.trim() || 'NO INDICADO'}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-neutral-500 uppercase shrink-0">ENVÍO</span>
                    <span className="text-black text-right break-words max-w-[70%]">
                      {activeData.shippingAddress.trim() || 'PENDIENTE'}
                    </span>
                  </div>
                </div>

                {/* Itemized receipt line items */}
                <div className="px-5 py-3.5 border-b border-dashed border-black font-mono text-[11px]">
                  <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-black text-[10px] font-bold uppercase tracking-[0.14em] text-black">
                    <span>CANT / CONCEPTO</span>
                    <span>DETALLE</span>
                  </div>

                  <div className="space-y-2 tabular-nums">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-neutral-700 uppercase">01x PRENDA BASE</span>
                      <strong className="text-black uppercase text-right">
                        {activeData.baseGarment}
                      </strong>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-neutral-700 uppercase">01x TALLA</span>
                      <strong className="text-black uppercase text-right">
                        {activeData.size}
                      </strong>
                    </div>

                    {activeData.interventions.length > 0 ? (
                      activeData.interventions.map((tech, idx) => (
                        <div
                          key={tech}
                          className="flex items-baseline justify-between gap-3"
                        >
                          <span className="text-neutral-700 uppercase">
                            {String(idx + 1).padStart(2, '0')}x TÉCNICA
                          </span>
                          <strong className="text-[#E60000] uppercase text-right">
                            {tech}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-neutral-500 uppercase">00x TÉCNICA</span>
                        <span className="text-neutral-500 uppercase text-right">
                          SIN SELECCIONAR
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline justify-between gap-3 pt-1 border-t border-dashed border-black/30">
                      <span className="text-neutral-700 uppercase">REFERENCIAS</span>
                      <strong className="text-black uppercase text-right">
                        {String(activeData.referencePhotos.length).padStart(2, '0')} FOTOS
                      </strong>
                    </div>
                  </div>

                  {activeData.referencePhotos.length > 0 && (
                    <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                      {activeData.referencePhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="aspect-square border border-black overflow-hidden bg-neutral-100"
                        >
                          <img
                            src={photo.previewUrl}
                            alt={photo.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeData.referenceUrl.trim() && (
                    <div className="mt-2.5 pt-2 border-t border-dashed border-black/30 flex items-baseline justify-between gap-3">
                      <span className="text-neutral-500 uppercase shrink-0">ENLACE</span>
                      <span className="text-black truncate text-right">
                        {activeData.referenceUrl.trim()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Workshop notes / description memo */}
                <div className="px-5 py-3.5 border-b border-dashed border-black font-mono text-[11px] space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                    NOTAS DE TALLER
                  </span>
                  <p className="text-black leading-relaxed whitespace-pre-wrap break-words line-clamp-4">
                    {activeData.description.trim() ||
                      'Escribe aquí el corte, color o intervención deseada.'}
                  </p>
                </div>

                {/* Receipt totals / summary footer */}
                <div className="px-5 py-3.5 bg-neutral-50 border-b border-black font-mono text-[11px] space-y-1.5 tabular-nums">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="uppercase text-neutral-600">PLAZO ESTIMADO</span>
                    <strong className="uppercase text-black">2 - 4 SEMANAS</strong>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 pt-1.5 border-t border-black text-xs">
                    <strong className="uppercase tracking-wider text-black">
                      TOTAL ESTIMADO
                    </strong>
                    <strong className="uppercase tracking-wider text-[#E60000]">
                      BAJO PRESUPUESTO
                    </strong>
                  </div>
                </div>

                {/* Tear-off perforation divider with scissors */}
                <div className="relative px-5 pt-3 pb-1 flex items-center gap-2 text-neutral-500">
                  <MaterialSymbol
                    name="content_cut"
                    className="w-3.5 h-3.5 text-[#E60000] shrink-0"
                  />
                  <div className="flex-1 border-t border-dashed border-black/40" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
                    COPIA CLIENTE
                  </span>
                </div>

                {/* Thermal receipt barcode & footer stamp */}
                <div className="px-5 pt-2 pb-5 bg-white flex flex-col items-center gap-1.5">
                  <svg
                    viewBox="0 0 240 36"
                    aria-hidden="true"
                    className="w-full max-w-[236px] h-9 text-black"
                  >
                    <g fill="currentColor">
                      <rect x="0" y="0" width="3" height="36" />
                      <rect x="6" y="0" width="1.5" height="36" />
                      <rect x="11" y="0" width="4" height="36" />
                      <rect x="18" y="0" width="2" height="36" />
                      <rect x="23" y="0" width="1.5" height="36" />
                      <rect x="28" y="0" width="5" height="36" />
                      <rect x="36" y="0" width="2" height="36" />
                      <rect x="42" y="0" width="3.5" height="36" />
                      <rect x="49" y="0" width="1.5" height="36" />
                      <rect x="54" y="0" width="2.5" height="36" />
                      <rect x="60" y="0" width="5" height="36" />
                      <rect x="68" y="0" width="1.5" height="36" />
                      <rect x="73" y="0" width="3" height="36" />
                      <rect x="80" y="0" width="2" height="36" />
                      <rect x="86" y="0" width="4.5" height="36" />
                      <rect x="94" y="0" width="1.5" height="36" />
                      <rect x="99" y="0" width="3" height="36" />
                      <rect x="106" y="0" width="2" height="36" />
                      <rect x="112" y="0" width="5" height="36" />
                      <rect x="120" y="0" width="1.5" height="36" />
                      <rect x="125" y="0" width="3.5" height="36" />
                      <rect x="132" y="0" width="2" height="36" />
                      <rect x="138" y="0" width="4" height="36" />
                      <rect x="146" y="0" width="1.5" height="36" />
                      <rect x="151" y="0" width="2.5" height="36" />
                      <rect x="157" y="0" width="5" height="36" />
                      <rect x="165" y="0" width="2" height="36" />
                      <rect x="171" y="0" width="3" height="36" />
                      <rect x="178" y="0" width="1.5" height="36" />
                      <rect x="183" y="0" width="4.5" height="36" />
                      <rect x="191" y="0" width="2" height="36" />
                      <rect x="197" y="0" width="3" height="36" />
                      <rect x="204" y="0" width="1.5" height="36" />
                      <rect x="209" y="0" width="5" height="36" />
                      <rect x="218" y="0" width="2" height="36" />
                      <rect x="224" y="0" width="3" height="36" />
                      <rect x="230" y="0" width="1.5" height="36" />
                      <rect x="235" y="0" width="4" height="36" />
                    </g>
                  </svg>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-black tabular-nums">
                    *
                    {submittedResult
                      ? submittedResult.result.referenceCode
                      : 'UW-CST-TALLER'}
                    *
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500 text-center">
                    GRACIAS POR APOYAR EL TALLER INDEPENDIENTE
                  </p>
                </div>
              </div>

              {/* Bottom serrated receipt paper edge */}
              <svg
                viewBox="0 0 360 10"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="block w-full h-[10px] overflow-visible"
              >
                <polygon
                  points="0,0 9,9 18,0 27,9 36,0 45,9 54,0 63,9 72,0 81,9 90,0 99,9 108,0 117,9 126,0 135,9 144,0 153,9 162,0 171,9 180,0 189,9 198,0 207,9 216,0 225,9 234,0 243,9 252,0 261,9 270,0 279,9 288,0 297,9 306,0 315,9 324,0 333,9 342,0 351,9 360,0"
                  fill="#FFFFFF"
                />
                <polyline
                  points="0,0 9,9 18,0 27,9 36,0 45,9 54,0 63,9 72,0 81,9 90,0 99,9 108,0 117,9 126,0 135,9 144,0 153,9 162,0 171,9 180,0 189,9 198,0 207,9 216,0 225,9 234,0 243,9 252,0 261,9 270,0 279,9 288,0 297,9 306,0 315,9 324,0 333,9 342,0 351,9 360,0"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Small curved organic red SVG thread emerging from bottom-right corner of the receipt */}
              <svg
                viewBox="0 0 96 72"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-4 -bottom-11 z-20 w-24 h-18 overflow-visible"
              >
                <path
                  d="M12 6 C26 18, 18 36, 40 42 C60 48, 66 28, 86 58"
                  stroke="#E60000"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="6" r="2.2" fill="#E60000" />
              </svg>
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
                    {isSubmitting ? 'Enviando solicitud...' : 'Enviar resumen del pedido'}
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
