import { FormEvent, useEffect, useState } from 'react';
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
      setError('Introduce tu nombre, correo electrónico y dirección de envío.');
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
      aria-label="Bolsa de taller"
      data-surface="dark"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 flex justify-end"
    >
      <aside
        data-surface="dark"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-black text-white border-l border-white flex flex-col font-mono"
      >
        {/* Ticket header */}
        <div className="px-5 py-4 border-b border-white flex items-center justify-between gap-4">
          <div>
            <h2 className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
              <MaterialSymbol name="shopping_bag" className="w-4 h-4 text-[#E60000]" />
              <span>Bolsa de taller</span>
            </h2>
            <p className="text-[11px] uppercase tracking-wider text-neutral-400 tabular-nums mt-0.5">
              URBAN_WESTT / {totalCount}{' '}
              {totalCount === 1 ? 'unidad' : 'unidades'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 h-9 px-3 border border-white text-xs uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors duration-150"
          >
            <MaterialSymbol name="close" className="w-4 h-4" />
            <span>Cerrar</span>
          </button>
        </div>

        {/* Main scrollable ticket body */}
        <div className="flex-1 overflow-y-auto">
          {step === 'confirmed' && orderReceipt ? (
            <div className="p-6 space-y-6">
              <div className="border border-white p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-white/25 pb-3">
                  <span className="text-xs uppercase tracking-wider text-neutral-400">
                    Referencia
                  </span>
                  <span className="text-xs font-bold bg-[#E60000] text-white px-2.5 py-1 tabular-nums">
                    {orderReceipt.result.referenceCode}
                  </span>
                </div>

                <h3 className="inline-flex items-center gap-2 font-display text-xl uppercase text-white">
                  <MaterialSymbol name="check_box" className="w-5 h-5 text-[#E60000]" />
                  <span>Pedido confirmado</span>
                </h3>

                <p className="font-sans text-sm text-neutral-200 leading-relaxed">
                  Hemos registrado tu solicitud de compra a nombre de{' '}
                  <strong className="font-semibold text-white">
                    {orderReceipt.customerName}
                  </strong>
                  . Recibirás la{' '}
                  <strong className="font-semibold text-white">
                    confirmación y los datos de pago y envío
                  </strong>{' '}
                  en{' '}
                  <strong className="font-mono font-semibold text-white">
                    {orderReceipt.customerEmail}
                  </strong>
                  .
                </p>

                <div className="border-t border-white/25 pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Prendas</span>
                    <span className="tabular-nums">{orderReceipt.itemCount}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Total registrado</span>
                    <span className="tabular-nums">{formatEur(orderReceipt.total)}</span>
                  </div>
                </div>
              </div>

              {orderReceipt.result.mode === 'simulated' && (
                <p className="text-[11px] text-neutral-300 border border-white/30 p-4 leading-relaxed">
                  Envío simulado en vista previa. Sustituye{' '}
                  <strong className="text-white">TU_ENDPOINT_AQUI</strong> en el conector
                  de Formspree para recibir los pedidos directamente por correo
                  electrónico.
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  setOrderReceipt(null);
                  onClose();
                }}
                className="w-full h-11 bg-white text-black text-xs font-bold uppercase tracking-wider border border-white hover:bg-[#E60000] hover:text-white hover:border-[#E60000] transition-colors duration-150"
              >
                Volver a la tienda
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="p-8 h-full flex flex-col justify-center items-start space-y-5">
              <p className="font-sans text-base text-neutral-200 leading-relaxed">
                Tu bolsa está vacía. Selecciona prendas del{' '}
                <strong className="font-semibold text-white">catálogo</strong> para
                preparar el{' '}
                <strong className="font-semibold text-white">resumen de tu pedido</strong>.
              </p>
              <a
                href="#catalogo"
                onClick={onClose}
                className="inline-flex items-center justify-center h-11 px-6 bg-white text-black text-xs font-bold uppercase tracking-wider border border-white hover:bg-[#E60000] hover:text-white hover:border-[#E60000] transition-colors duration-150"
              >
                Ir al catálogo
              </a>
            </div>
          ) : step === 'bag' ? (
            <div className="divide-y divide-white/25">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="p-5 flex gap-4 items-start"
                >
                  <div className="w-20 aspect-[3/4] shrink-0 border border-white/40 overflow-hidden bg-white">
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
                        <h3 className="font-sans text-sm font-semibold text-white leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-[11px] text-neutral-400 uppercase mt-0.5">
                          Talla: {item.size} / {item.sku}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-white tabular-nums shrink-0">
                        {formatEur(item.priceEur * item.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="inline-flex items-center border border-white/40">
                        <button
                          type="button"
                          aria-label={`Reducir cantidad de ${item.name}`}
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.size, -1)
                          }
                          className="w-8 h-8 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors duration-150"
                        >
                          -
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-xs tabular-nums border-x border-white/40">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Aumentar cantidad de ${item.name}`}
                          disabled={item.isOneOfOne && item.quantity >= 1}
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.size, 1)
                          }
                          className="w-8 h-8 flex items-center justify-center text-white hover:bg-white hover:text-black disabled:opacity-30 transition-colors duration-150"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.size)}
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-neutral-400 hover:text-[#E60000] transition-colors duration-150"
                      >
                        <MaterialSymbol name="delete" className="w-3.5 h-3.5" />
                        <span>Quitar</span>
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
              <div className="flex items-center justify-between border-b border-white/25 pb-3">
                <span className="text-xs uppercase tracking-wider text-white font-semibold">
                  Datos de envío y contacto
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep('bag');
                    setError('');
                  }}
                  className="text-[11px] uppercase text-neutral-400 hover:text-white"
                >
                  Volver a bolsa
                </button>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5"
                >
                  Nombre completo *
                </label>
                <input
                  id="checkout-name"
                  name="name"
                  type="text"
                  required
                  value={checkout.name}
                  onChange={(e) => setCheckout({ ...checkout, name: e.target.value })}
                  placeholder="Nombre y apellidos"
                  className="w-full h-11 px-3 bg-black text-white border border-white/60 text-xs font-sans placeholder:text-neutral-500 focus:border-[#E60000]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  required
                  value={checkout.email}
                  onChange={(e) => setCheckout({ ...checkout, email: e.target.value })}
                  placeholder="nombre@correo.com"
                  className="w-full h-11 px-3 bg-black text-white border border-white/60 text-xs placeholder:text-neutral-500 focus:border-[#E60000]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5"
                >
                  Dirección de envío *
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
                  placeholder="Calle, número, piso, código postal y ciudad"
                  className="w-full p-3 bg-black text-white border border-white/60 text-xs font-sans placeholder:text-neutral-500 focus:border-[#E60000] resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-[11px] uppercase tracking-wider text-neutral-300 mb-1.5"
                >
                  Notas para el taller (opcional)
                </label>
                <textarea
                  id="checkout-notes"
                  name="notes"
                  rows={2}
                  value={checkout.notes}
                  onChange={(e) => setCheckout({ ...checkout, notes: e.target.value })}
                  placeholder="Horario de entrega o comentario adicional"
                  className="w-full p-3 bg-black text-white border border-white/60 text-xs font-sans placeholder:text-neutral-500 focus:border-[#E60000] resize-none"
                />
              </div>

              <div className="border border-white/25 p-3.5 space-y-1.5 text-[11px]">
                <p className="uppercase text-neutral-400">Resumen del desglose</p>
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex justify-between gap-2 text-neutral-200"
                  >
                    <span className="truncate">
                      {item.quantity}x {item.name} ({item.size})
                    </span>
                    <span className="tabular-nums shrink-0">
                      {formatEur(item.priceEur * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs text-[#E60000] border border-[#E60000] p-3"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky ticket footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-white p-5 space-y-4 bg-black">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-neutral-400">
                <span className="inline-flex items-center gap-1.5 uppercase">
                  <MaterialSymbol name="local_shipping" className="w-3.5 h-3.5" />
                  <span>Envío</span>
                </span>
                <span>Confirmado por correo</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white pt-1 border-t border-white/20">
                <span className="uppercase">Subtotal</span>
                <span className="tabular-nums">{formatEur(subtotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-[#E60000] text-white text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:bg-white hover:text-black hover:border-white transition-colors duration-150"
              >
                Tramitar pedido
              </button>
            ) : (
              <button
                type="submit"
                form="cart-checkout-form"
                disabled={submitting}
                className="w-full h-12 bg-[#E60000] text-white text-xs font-bold uppercase tracking-wider border border-[#E60000] hover:bg-white hover:text-black hover:border-white disabled:opacity-50 transition-colors duration-150"
              >
                {submitting ? 'Enviando pedido...' : 'Confirmar y enviar pedido'}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
