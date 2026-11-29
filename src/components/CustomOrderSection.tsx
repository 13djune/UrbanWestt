import { ChangeEvent, DragEvent, FormEvent, useEffect, useRef, useState } from 'react';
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
import { MaterialSymbol } from './MaterialSymbol';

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
  baseGarment: 'Sudadera',
  size: 'L',
  interventions: ['Patchwork'],
  description: '',
  referenceUrl: '',
  referencePhotos: [],
};

export function CustomOrderSection() {
  const [form, setForm] = useState<CustomOrderFormData>(INITIAL_FORM);
  const [isDragging, setIsDragging] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    result: FormspreeSubmitResult;
    snapshot: CustomOrderFormData;
  } | null>(null);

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
    setErrorMessage('');

    if (!form.fullName.trim() || !form.email.trim() || !form.description.trim()) {
      setErrorMessage('Completa tu nombre, tu correo y la descripción de la idea.');
      return;
    }

    if (form.interventions.length === 0) {
      setErrorMessage('Selecciona al menos un tipo de intervención textil.');
      return;
    }

    setIsSubmitting(true);

    const fields: Record<string, string> = {
      tipo_solicitud: 'Pedido custom de taller',
      nombre_completo: form.fullName.trim(),
      email: form.email.trim(),
      instagram: form.instagram.trim() || 'No indicado',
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
    setSubmittedResult({
      result,
      snapshot: { ...form },
    });
  };

  const handleReset = () => {
    form.referencePhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    createdUrlsRef.current = [];
    setSubmittedResult(null);
    setForm(INITIAL_FORM);
    setErrorMessage('');
    setPhotoError('');
  };

  const activeData = submittedResult ? submittedResult.snapshot : form;

  return (
    <section
      id="custom"
      data-surface="light"
      className="bg-white text-black border-b border-black"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="px-5 sm:px-10 lg:px-14 pt-14 sm:pt-18 pb-8 border-b border-black">
          <BrutalistReveal>
            <h2 className="font-display uppercase text-black leading-[0.95] tracking-[-0.02em] text-3xl sm:text-5xl">
              Pedidos Custom
            </h2>
          </BrutalistReveal>
          <p className="mt-3 text-sm sm:text-base text-neutral-800 max-w-2xl leading-relaxed">
            Encargos de{' '}
            <strong className="font-semibold text-black">intervención textil</strong> o{' '}
            <strong className="font-semibold text-black">confección a medida</strong>. Sube
            tus <strong className="font-semibold text-black">fotos de referencia</strong>{' '}
            directamente desde aquí y comprueba el{' '}
            <strong className="font-semibold text-black">
              resumen de tu pedido en tiempo real
            </strong>{' '}
            antes de enviarlo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
          {/* Left column: Interactive workshop order form */}
          <div className="lg:col-span-7 px-5 sm:px-10 lg:px-14 py-10 sm:py-12 border-b lg:border-b-0 lg:border-r border-black">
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
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Nombre y apellidos"
                      className="w-full h-11 px-3.5 bg-white text-black border border-black font-sans text-sm placeholder:text-neutral-400 focus:border-[#E60000]"
                    />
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
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="nombre@correo.com"
                      className="w-full h-11 px-3.5 bg-white text-black border border-black font-mono text-sm placeholder:text-neutral-400 focus:border-[#E60000]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                          onClick={() => toggleIntervention(option)}
                          className={`h-10 px-4 font-mono text-xs uppercase tracking-wider border transition-all duration-150 active:scale-[0.95] active:translate-y-[1px] whitespace-nowrap ${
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
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Colores, zonas a intervenir, acabados o si envías tu propia prenda."
                    className="w-full p-3.5 bg-white text-black border border-black font-sans text-sm leading-relaxed placeholder:text-neutral-400 focus:border-[#E60000] resize-y"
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

                  {photoError && (
                    <p
                      role="alert"
                      className="mt-2 font-mono text-xs text-[#E60000]"
                    >
                      {photoError}
                    </p>
                  )}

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
                    value={form.referenceUrl}
                    onChange={(e) => setForm({ ...form, referenceUrl: e.target.value })}
                    placeholder="https://drive.google.com/... o carpeta externa"
                    className="w-full h-11 px-3.5 bg-white text-black border border-black font-mono text-sm placeholder:text-neutral-400 focus:border-[#E60000]"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="hidden lg:block font-mono text-xs uppercase tracking-wider text-[#E60000] border border-[#E60000] px-4 py-3 bg-white"
                  >
                    {errorMessage}
                  </p>
                )}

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

          {/* Right column: Sticky live client order summary (+ mobile submit button directly underneath) */}
          <div className="lg:col-span-5 px-5 sm:px-10 lg:px-12 py-10 sm:py-12 lg:sticky lg:top-20">
            <div className="border border-black bg-white">
              <div className="bg-black text-white px-5 py-4 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
                <span className="inline-flex items-center gap-2">
                  <MaterialSymbol name="content_cut" className="w-4 h-4 text-[#E60000]" />
                  <span>Resumen de tu pedido</span>
                </span>
                <span className="text-[#E60000] font-bold">
                  {submittedResult
                    ? submittedResult.result.referenceCode
                    : 'EN VIVO'}
                </span>
              </div>

              <div className="px-4 py-3 border-b border-black bg-neutral-100 text-xs text-neutral-800 leading-relaxed">
                Aquí ves el{' '}
                <strong className="font-semibold text-black">
                  resumen completo de tu encargo
                </strong>{' '}
                con lo que recibiremos en el taller.{' '}
                <strong className="font-semibold text-black">
                  Revísalo antes de enviarlo.
                </strong>
              </div>

              <div className="divide-y divide-black font-mono text-xs">
                <div className="p-4 grid grid-cols-3 gap-2">
                  <span className="uppercase text-neutral-500">Cliente</span>
                  <span className="col-span-2 text-black break-words">
                    {activeData.fullName.trim() || 'Pendiente'}
                  </span>
                </div>

                <div className="p-4 grid grid-cols-3 gap-2">
                  <span className="uppercase text-neutral-500">Email</span>
                  <span className="col-span-2 text-black break-all">
                    {activeData.email.trim() || 'Pendiente'}
                  </span>
                </div>

                <div className="p-4 grid grid-cols-3 gap-2">
                  <span className="uppercase text-neutral-500">Instagram</span>
                  <span className="col-span-2 text-black break-all">
                    {activeData.instagram.trim() || 'No indicado'}
                  </span>
                </div>

                <div className="p-4 grid grid-cols-3 gap-2">
                  <span className="uppercase text-neutral-500">Prenda / Talla</span>
                  <span className="col-span-2 text-black font-semibold">
                    {activeData.baseGarment} / {activeData.size}
                  </span>
                </div>

                <div className="p-4 grid grid-cols-3 gap-2">
                  <span className="uppercase text-neutral-500">Técnicas</span>
                  <div className="col-span-2 flex flex-wrap gap-x-3 gap-y-1">
                    {activeData.interventions.length > 0 ? (
                      activeData.interventions.map((tech) => (
                        <span key={tech} className="text-[#E60000] font-semibold">
                          {tech}
                        </span>
                      ))
                    ) : (
                      <span className="text-neutral-500">Ninguna seleccionada</span>
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <span className="block uppercase text-neutral-500">
                    Idea del proyecto
                  </span>
                  <p className="text-black leading-relaxed whitespace-pre-wrap break-words font-sans text-sm">
                    {activeData.description.trim() ||
                      'Escribe aquí el corte, color o intervención deseada.'}
                  </p>
                </div>

                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="uppercase text-neutral-500">Fotos adjuntas</span>
                    <span className="text-black font-semibold tabular-nums">
                      {activeData.referencePhotos.length}
                    </span>
                  </div>
                  {activeData.referencePhotos.length > 0 ? (
                    <div className="grid grid-cols-5 gap-1.5">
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
                  ) : (
                    <p className="text-neutral-500">Sin imágenes subidas</p>
                  )}
                </div>

                {activeData.referenceUrl.trim() && (
                  <div className="p-4 grid grid-cols-3 gap-2">
                    <span className="uppercase text-neutral-500">Enlace</span>
                    <span className="col-span-2 text-black break-all">
                      {activeData.referenceUrl.trim()}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-black bg-neutral-100 flex items-start gap-2 font-mono text-[11px] leading-relaxed text-neutral-800">
                <MaterialSymbol name="schedule" className="w-4 h-4 text-[#E60000] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-black">Plazo orientativo:</strong> entre{' '}
                  <strong className="text-black">2 y 4 semanas</strong> desde confirmación
                  de presupuesto.
                </p>
              </div>
            </div>

            {/* Mobile submit action placed AFTER the order summary so customers review before sending */}
            {!submittedResult && (
              <div className="lg:hidden mt-6 space-y-3">
                {errorMessage && (
                  <p
                    role="alert"
                    className="font-mono text-xs uppercase tracking-wider text-[#E60000] border border-[#E60000] px-4 py-3 bg-white"
                  >
                    {errorMessage}
                  </p>
                )}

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
