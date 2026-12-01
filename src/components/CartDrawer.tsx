import { FormEvent, useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { formatEur } from '../data/catalog';
import {
  FORMSPREE_ENDPOINT,
  FormspreeSubmitResult,
  submitToFormspree,
} from '../lib/formspree';
import { CartItem } from '../types';
import { EditorialImage } from './EditorialImage';
import { MaterialSymbol } from './MaterialSymbol';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

interface CheckoutFormState {
  name: string;
  email: string;
  address: string;
  notes: string;
}

const EMPTY_CHECKOUT: CheckoutFormState = {
  name: '',
  email: '',
  address: '',
  notes: '',
};

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const { t, localizeSize } = useLanguage();
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [checkout, setCheckout] = useState<CheckoutFormState>(EMPTY_CHECKOUT);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderReceipt, setOrderReceipt] = useState<{
    result: FormspreeSubmitResult;
    total: number;
    itemCount: number;
    customerName: string;
    customerEmail: string;
  } | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.priceEur * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('bag');
      setOrderReceipt(null);
    }
  }, [open, step]);

  if (!open) return null;

  const handleCheckoutSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!checkout.name.trim() || !checkout.email.trim() || !checkout.address.trim()) {
      setError(
        t(
          'Introduce tu nombre, correo electrónico y dirección de envío.',
          'Please enter your name, email address, and shipping address.'
        )
      );
      return;
    }

    setSubmitting(true);

    const itemizedSummary = items
      .map(
        (item) =>
          `${item.quantity}x ${item.name} (${item.sku}) | Talla: ${item.size} | ${formatEur(
            item.priceEur * item.quantity
          )}`
      )
      .join('\n');

    const payload = {
      tipo_solicitud: 'Pedido de catálogo',
      cliente: checkout.name.trim(),
      email: checkout.email.trim(),
      direccion_envio: checkout.address.trim(),
      notas: checkout.notes.trim() || 'Sin notas',
      desglose_prendas: itemizedSummary,
      subtotal_eur: formatEur(subtotal),
    };

    const result = await submitToFormspree(payload, 'PED');

    setOrderReceipt({
      result,
      total: subtotal,
      itemCount: totalCount,
      customerName: checkout.name.trim(),
      customerEmail: checkout.email.trim(),
    });
    setSubmitting(false);
    setCheckout(EMPTY_CHECKOUT);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Bolsa de taller', 'Atelier Bag')}
      data-surface="dark"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex justify-end"
    >
      <aside
        data-surface="light"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#F4F1EA] text-[#111111] border-l border-[#111111] flex flex-col font-mono"
      >
        {/* Ticket header */}
        <div className="px-5 py-4 border-b border-[#111111]/25 bg-[#EAE5DA] flex items-center justify-between gap-4">
          <div>
            <h2 className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#111111]">
              <MaterialSymbol name="shopping_bag" className="w-4 h-4 text-[#E60000]" />
              <span>{t('Bolsa de taller', 'Atelier Bag')}</span>
            </h2>
            <p className="text-[11px] uppercase tracking-wider text-stone-600 tabular-nums mt-0.5">
              URBAN_WESTT / {totalCount}{' '}
              {totalCount === 1
                ? t('unidad', 'item')
                : t('unidades', 'items')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 border border-[#111111]/40 bg-[#FAF8F4] text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] cursor-pointer select-none transition-colors duration-150"
          >
            <MaterialSymbol name="close" className="w-4 h-4 pointer-events-none" />
            <span className="pointer-events-none">{t('Cerrar', 'Close')}</span>
          </button>
        </div>

        {/* Main scrollable ticket body */}
        <div className="flex-1 overflow-y-auto">
          {step === 'confirmed' && orderReceipt ? (
            <div className="p-6 space-y-6">
              <div className="border border-[#111111]/30 bg-[#FAF8F4] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#111111]/20 pb-3">
                  <span className="text-xs uppercase tracking-wider text-stone-500">
                    {t('Referencia', 'Reference')}
                  </span>
                  <span className="text-xs font-bold bg-[#E60000] text-white px-2.5 py-1 tabular-nums">
                    {orderReceipt.result.referenceCode}
                  </span>
                </div>

                <h3 className="inline-flex items-center gap-2 font-display text-xl uppercase text-[#111111]">
                  <MaterialSymbol name="check_box" className="w-5 h-5 text-[#E60000]" />
                  <span>{t('Pedido confirmado', 'Order confirmed')}</span>
                </h3>

                <p className="font-sans text-sm text-stone-700 leading-relaxed">
                  {t(
                    <>
                      Pedido registrado para{' '}
                      <strong className="font-semibold text-[#111111]">
                        {orderReceipt.customerName}
                      </strong>
                      . Te enviaremos{' '}
                      <strong className="font-semibold text-[#111111]">pago y envío</strong> a{' '}
                      <strong className="font-mono font-semibold text-[#111111]">
                        {orderReceipt.customerEmail}
                      </strong>
                      .
                    </>,
                    <>
                      Order registered for{' '}
                      <strong className="font-semibold text-[#111111]">
                        {orderReceipt.customerName}
                      </strong>
                      . We&apos;ll send{' '}
                      <strong className="font-semibold text-[#111111]">
                        payment &amp; shipping
                      </strong>{' '}
                      to{' '}
                      <strong className="font-mono font-semibold text-[#111111]">
                        {orderReceipt.customerEmail}
                      </strong>
                      .
                    </>
                  )}
                </p>

                <div className="border-t border-[#111111]/20 pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">{t('Prendas', 'Items')}</span>
                    <span className="tabular-nums font-semibold">{orderReceipt.itemCount}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#111111]">
                    <span>{t('Total registrado', 'Registered total')}</span>
                    <span className="tabular-nums">{formatEur(orderReceipt.total)}</span>
                  </div>
                </div>
              </div>

              {orderReceipt.result.mode === 'simulated' && (
                <p className="text-[11px] text-stone-600 border border-[#111111]/25 bg-[#FAF8F4] p-4 leading-relaxed">
                  {t(
                    <>
                      Modo vista previa. Cambia{' '}
                      <strong className="text-[#111111]">TU_ENDPOINT_AQUI</strong> en Formspree
                      para recibir pedidos por email.
                    </>,
                    <>
                      Preview mode. Replace{' '}
                      <strong className="text-[#111111]">TU_ENDPOINT_AQUI</strong> in Formspree
                      to receive orders via email.
                    </>
                  )}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  setOrderReceipt(null);
                  onClose();
                }}
                className="w-full h-11 bg-[#111111] text-[#FAF8F4] text-xs font-bold uppercase tracking-wider border border-[#111111] hover:bg-[#E60000] hover:border-[#E60000] transition-colors duration-150"
              >
                {t('Volver a la tienda', 'Return to store')}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="p-8 h-full flex flex-col justify-center items-start space-y-5">
              <p className="font-sans text-base text-stone-700 leading-relaxed">
                {t(
                  <>
                    Bolsa vacía. Añade prendas del{' '}
                    <strong className="font-semibold text-[#111111]">catálogo</strong> para ver
                    tu <strong className="font-semibold text-[#111111]">resumen</strong>.
                  </>,
                  <>
                    Bag is empty. Add pieces from the{' '}
                    <strong className="font-semibold text-[#111111]">catalog</strong> to build
                    your <strong className="font-semibold text-[#111111]">summary</strong>.
                  </>
                )}
              </p>
              <a
                href="#catalogo"
                onClick={onClose}
                className="inline-flex items-center justify-center h-11 px-6 bg-[#111111] text-[#FAF8F4] text-xs font-bold uppercase tracking-wider border border-[#111111] hover:bg-[#E60000] hover:border-[#E60000] transition-colors duration-150"
              >
                {t('Ir al catálogo', 'Go to catalog')}
              </a>
            </div>
          ) : step === 'bag' ? (
            <div className="divide-y divide-[#111111]/20">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="p-5 flex gap-4 items-start bg-[#F4F1EA]"
                >
                  <div className="w-20 aspect-[3/4] shrink-0 border border-[#111111]/25 overflow-hidden bg-white">
                    <EditorialImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.sku}
                      surface="light"
                      className={`w-full h-full ${
                        item.imageClassName ?? 'object-contain p-1.5'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {item.isOneOfOne && (
                          <span className="inline-block bg-[#E60000] text-white text-[10px] font-bold px-1.5 py-0.5 mb-1">
                            1 OF 1
                          </span>
                        )}
                        <h3 className="font-sans text-sm font-semibold text-[#111111] leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-[11px] text-stone-600 uppercase mt-0.5">
                          {t('Talla', 'Size')}: {localizeSize(item.size)} / {item.sku}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#111111] tabular-nums shrink-0">
                        {formatEur(item.priceEur * item.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="inline-flex items-stretch h-9 border border-[#111111]/35 bg-[#FAF8F4]">
                        <button
                          type="button"
                          aria-label={`${t('Reducir cantidad de', 'Decrease quantity of')} ${item.name}`}
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.size, -1)
                          }
                          className="w-9 h-full inline-flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] cursor-pointer select-none transition-colors duration-150"
                        >
                          <span className="pointer-events-none">-</span>
                        </button>
                        <span className="w-9 h-full inline-flex items-center justify-center text-xs font-bold tabular-nums border-x border-[#111111]/25 select-none">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`${t('Aumentar cantidad de', 'Increase quantity of')} ${item.name}`}
                          disabled={item.isOneOfOne && item.quantity >= 1}
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.size, 1)
                          }
                          className="w-9 h-full inline-flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] disabled:opacity-30 cursor-pointer select-none transition-colors duration-150"
                        >
                          <span className="pointer-events-none">+</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.size)}
                        className="min-h-[36px] px-3 py-1.5 border border-[#111111]/25 bg-[#FAF8F4] hover:border-[#E60000] hover:bg-[#E60000] hover:text-white inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wider text-stone-600 cursor-pointer select-none transition-colors duration-150"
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
                </div>
              ))}
            </div>
          ) : (
            <form
              id="cart-checkout-form"
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="p-5 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#111111]/20 pb-3">
                <span className="text-xs uppercase tracking-wider text-[#111111] font-bold">
                  {t('Datos de envío y contacto', 'Shipping & contact details')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep('bag');
                    setError('');
                  }}
                  className="min-h-[36px] px-3 py-1.5 border border-[#111111]/35 bg-[#FAF8F4] hover:border-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4] inline-flex items-center justify-center text-[11px] uppercase text-[#111111] cursor-pointer select-none transition-colors duration-150"
                >
                  <span className="pointer-events-none">
                    {t('Volver a bolsa', 'Back to bag')}
                  </span>
                </button>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  {t('Nombre completo *', 'Full name *')}
                </label>
                <input
                  id="checkout-name"
                  name="name"
                  type="text"
                  required
                  value={checkout.name}
                  onChange={(e) => setCheckout({ ...checkout, name: e.target.value })}
                  placeholder={t('Nombre y apellidos', 'First and last name')}
                  className="w-full h-11 px-3 bg-[#FAF8F4] text-[#111111] border border-[#111111]/35 text-xs font-mono placeholder:text-stone-400 focus:border-[#E60000]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  {t('Email *', 'Email *')}
                </label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  required
                  value={checkout.email}
                  onChange={(e) => setCheckout({ ...checkout, email: e.target.value })}
                  placeholder={t('nombre@correo.com', 'name@email.com')}
                  className="w-full h-11 px-3 bg-[#FAF8F4] text-[#111111] border border-[#111111]/35 text-xs placeholder:text-stone-400 focus:border-[#E60000]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  {t('Dirección de envío *', 'Shipping address *')}
                </label>
                <textarea
                  id="checkout-address"
                  name="address"
                  rows={3}
                  required
                  value={checkout.address}
                  onChange={(e) =>
                    setCheckout({ ...checkout, address: e.target.value })
                  }
                  placeholder={t(
                    'Calle, número, piso, código postal y ciudad',
                    'Street, number, apt, postal code, and city'
                  )}
                  className="w-full p-3 bg-[#FAF8F4] text-[#111111] border border-[#111111]/35 text-xs font-mono placeholder:text-stone-400 focus:border-[#E60000] resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  {t('Notas para el taller (opcional)', 'Atelier notes (optional)')}
                </label>
                <textarea
                  id="checkout-notes"
                  name="notes"
                  rows={2}
                  value={checkout.notes}
                  onChange={(e) => setCheckout({ ...checkout, notes: e.target.value })}
                  placeholder={t(
                    'Horario de entrega o comentario adicional',
                    'Delivery schedule or additional comments'
                  )}
                  className="w-full p-3 bg-[#FAF8F4] text-[#111111] border border-[#111111]/35 text-xs font-mono placeholder:text-stone-400 focus:border-[#E60000] resize-none"
                />
              </div>

              <div className="border border-[#111111]/25 bg-[#FAF8F4] p-3.5 space-y-1.5 text-[11px]">
                <p className="uppercase text-stone-500 font-bold">
                  {t('Resumen del desglose', 'Itemized summary')}
                </p>
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex justify-between gap-2 text-[#111111]"
                  >
                    <span className="truncate">
                      {item.quantity}x {item.name} ({localizeSize(item.size)})
                    </span>
                    <span className="tabular-nums font-semibold shrink-0">
                      {formatEur(item.priceEur * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-[#E60000] bg-[#E60000]/5 border border-[#E60000] p-3"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky ticket footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#111111]/25 p-5 space-y-4 bg-[#EAE5DA]">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span className="inline-flex items-center gap-1.5 uppercase">
                  <MaterialSymbol name="local_shipping" className="w-3.5 h-3.5" />
                  <span>{t('Envío', 'Shipping')}</span>
                </span>
                <span>{t('Confirmado por correo', 'Confirmed via email')}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#111111] pt-1 border-t border-[#111111]/20">
                <span className="uppercase">{t('Subtotal', 'Subtotal')}</span>
                <span className="tabular-nums">{formatEur(subtotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-[#E60000] text-white text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] transition-colors duration-150"
              >
                {t('Tramitar pedido', 'Proceed to checkout')}
              </button>
            ) : (
              <button
                type="submit"
                form="cart-checkout-form"
                disabled={submitting}
                className="w-full h-12 bg-[#E60000] text-white text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:bg-[#111111] hover:text-[#FAF8F4] hover:border-[#111111] disabled:opacity-50 transition-colors duration-150"
              >
                {submitting
                  ? t('Enviando pedido...', 'Submitting order...')
                  : t('Confirmar y enviar pedido', 'Confirm & submit order')}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
