import React, { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES } from '../data/catalog';
import { CartItem, OrderRecord, Product } from '../types/shop';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  appliedPromo: string | null;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyPromo: (code: string) => boolean;
  onRemovePromo: () => void;
  onCompleteOrder: (record: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  products,
  appliedPromo,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  onCompleteOrder,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const enrichedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = enrichedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const promoDetails = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const discount = promoDetails ? Math.round(subtotal * promoDetails.discountRate) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = enrichedItems.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  const total = afterDiscount + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const shippingProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    if (onApplyPromo(cleaned)) {
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError('Try VELAIRE15, GIFT15, or WELCOME10.');
    }
  };

  const handleCheckout = () => {
    const orderNumber = `MV-${Math.floor(1040 + Math.random() * 8900)}`;
    const totalCount = enrichedItems.reduce((sum, entry) => sum + entry.quantity, 0);
    const ribbonSet = Array.from(new Set(enrichedItems.map((e) => e.ribbon))).join(', ');
    const record: OrderRecord = {
      id: orderNumber,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      itemCount: totalCount,
      total,
      status: 'Wrapped in atelier (preview order)',
      ribbonSummary: ribbonSet,
    };
    setConfirmedOrder(record);
    onCompleteOrder(record);
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[82] flex justify-end bg-[#230B12]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-right flex h-full w-full max-w-[440px] flex-col border-l border-[#B89352]/28 bg-[#FAF7F2] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#B89352]/20 px-6 py-5">
          <div>
            <h2 className="font-editorial text-[26px] font-semibold leading-none text-[#2B2124]">
              Shopping Bag
            </h2>
            <p className="tabular-nums mt-1 text-[12px] text-[#7A676D]">
              {enrichedItems.reduce((sum, i) => sum + i.quantity, 0)} curated items
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#3F101D] hover:bg-[#F5E6E5] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Order Confirmation State */}
        {confirmedOrder ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5B1829] text-[#FAF7F2] shadow-lg">
              <Check className="h-7 w-7" />
            </div>
            <p className="mt-5 text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
              Sample Order Recorded
            </p>
            <h3 className="mt-1 font-editorial text-[32px] font-semibold text-[#2B2124]">
              Thank You for Gifting
            </h3>
            <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-[#6A595E]">
              Reference <span className="font-semibold text-[#3F101D]">{confirmedOrder.id}</span>{' '}
              has been saved to your preview account. No real payment was processed.
            </p>
            <div className="mt-6 w-full rounded-2xl border border-[#B89352]/28 bg-white p-5 text-left text-[13px]">
              <div className="flex justify-between py-1 text-[#5D4C51]">
                <span>Date</span>
                <span className="font-medium text-[#2B2124]">{confirmedOrder.date}</span>
              </div>
              <div className="flex justify-between py-1 text-[#5D4C51]">
                <span>Items</span>
                <span className="tabular-nums font-medium text-[#2B2124]">
                  {confirmedOrder.itemCount}
                </span>
              </div>
              <div className="flex justify-between py-1 text-[#5D4C51]">
                <span>Ribbon finish</span>
                <span className="max-w-[190px] truncate font-medium text-[#2B2124]">
                  {confirmedOrder.ribbonSummary}
                </span>
              </div>
              <div className="mt-2 flex justify-between border-t border-[#B89352]/20 pt-2.5 text-[15px] font-semibold text-[#3F101D]">
                <span>Total</span>
                <span className="tabular-nums">${confirmedOrder.total}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 w-full rounded-full bg-[#5B1829] py-3 text-[13px] font-medium text-[#FAF7F2] hover:bg-[#3F101D] cursor-pointer"
            >
              Continue Browsing
            </button>
          </div>
        ) : enrichedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="h-10 w-10 text-[#B89352]" strokeWidth={1.3} />
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#2B2124]">
              Your bag is empty
            </h3>
            <p className="mt-2 max-w-xs text-[14px] text-[#6A595E]">
              Explore our curated gift hampers, monogrammed keepsakes, and fine fragrances.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-[#5B1829] px-7 py-2.5 text-[13px] font-medium text-[#FAF7F2] hover:bg-[#3F101D] cursor-pointer"
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Progress */}
            <div className="border-b border-[#B89352]/18 bg-[#F5E6E5]/45 px-6 py-3.5">
              <p className="text-[12px] text-[#4E3E43]">
                {remainingForFreeShipping > 0 ? (
                  <>
                    Add <span className="tabular-nums font-semibold text-[#5B1829]">${remainingForFreeShipping}</span>{' '}
                    more for complimentary express shipping.
                  </>
                ) : (
                  <span className="font-medium text-[#5B1829]">
                    Complimentary express shipping unlocked
                  </span>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5D7D4]">
                <div
                  className="h-full rounded-full bg-[#5B1829] transition-all duration-300"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Line Items */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {enrichedItems.map(({ key, product, quantity, ribbon, monogram, giftNote }) => (
                <div
                  key={key}
                  className="flex gap-3.5 rounded-2xl border border-[#B89352]/18 bg-white p-3"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F2ECE3]">
                    <SmartImage
                      src={product.image}
                      alt={product.alt}
                      objectPosition={product.objectPosition}
                      cropScale={product.cropScale}
                      hoverZoom={false}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-editorial text-[19px] font-semibold leading-tight text-[#2B2124]">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(key)}
                        aria-label={`Remove ${product.name}`}
                        className="shrink-0 text-[#9A878C] hover:text-[#5B1829] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#7A676D]">
                      Ribbon: {ribbon}
                      {monogram ? ` · Monogram: ${monogram}` : ''}
                    </p>
                    {giftNote && (
                      <p className="mt-0.5 truncate text-[11px] italic text-[#7B283D]">
                        Note: &ldquo;{giftNote}&rdquo;
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-[#B89352]/30">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(key, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#3F101D] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="tabular-nums w-5 text-center text-[12px] font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(key, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#3F101D] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="tabular-nums text-[14px] font-semibold text-[#3F101D]">
                        ${product.price * quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Totals & Promo */}
            <div className="border-t border-[#B89352]/22 bg-white px-6 py-5">
              {appliedPromo && promoDetails ? (
                <div className="mb-4 flex items-center justify-between rounded-lg border border-[#B89352]/35 bg-[#FAF7F2] px-3 py-2 text-[12px]">
                  <span className="text-[#3F101D]">
                    <span className="font-semibold">{appliedPromo}</span> — {promoDetails.label}
                  </span>
                  <button
                    type="button"
                    onClick={onRemovePromo}
                    className="text-[#7B283D] underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromoSubmit} className="mb-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(null);
                      }}
                      placeholder="Promo code (e.g. VELAIRE15)"
                      className="flex-1 rounded-lg border border-[#B89352]/30 bg-[#FAF7F2] px-3 py-2 text-[13px] text-[#2B2124] placeholder:text-[#9A878C] outline-none focus:border-[#5B1829]"
                    />
                    <button
                      type="submit"
                      className="rounded-lg border border-[#5B1829]/30 px-4 py-2 text-[12px] font-semibold text-[#5B1829] hover:bg-[#5B1829] hover:text-[#FAF7F2] cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="mt-1.5 text-[11px] text-[#8B1D34]">{promoError}</p>
                  )}
                </form>
              )}

              <div className="space-y-1.5 text-[13px] text-[#5D4C51]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#2B2124]">${subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#5B1829]">
                    <span>Privilege discount</span>
                    <span className="tabular-nums font-medium">-${discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Silk wrapping &amp; shipping</span>
                  <span className="tabular-nums font-medium text-[#2B2124]">
                    {shipping === 0 ? 'Complimentary' : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#B89352]/20 pt-2.5 text-[16px] font-semibold text-[#3F101D]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">${total}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="mt-4 w-full rounded-full bg-[#5B1829] py-3.5 text-[13px] font-semibold text-[#FAF7F2] shadow-md transition-colors hover:bg-[#3F101D] cursor-pointer"
              >
                Place Demo Gift Order
              </button>
              <p className="mt-2 text-center text-[11px] text-[#8E7A80]">
                Frontend preview only — no payment details required.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
