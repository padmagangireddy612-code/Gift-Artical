import React, { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { RIBBON_OPTIONS } from '../data/catalog';
import { Product } from '../types/shop';
import { SmartImage } from './SmartImage';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddConfiguredToBag: (
    product: Product,
    options: { quantity: number; ribbon: string; monogram?: string; giftNote?: string }
  ) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddConfiguredToBag,
}) => {
  const [ribbon, setRibbon] = useState(RIBBON_OPTIONS[0].name);
  const [monogram, setMonogram] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setRibbon(product.ribbonDefault);
      setMonogram('');
      setGiftNote('');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#230B12]/65 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[28px] border border-[#B89352]/30 bg-[#FAF7F2] shadow-2xl md:grid-cols-12 md:overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/92 text-[#3F101D] shadow-sm transition-colors hover:bg-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Column */}
        <div className="relative flex flex-col bg-[#F2ECE3] md:col-span-6">
          <div className="aspect-[4/3] w-full md:aspect-auto md:h-full">
            <SmartImage
              src={product.image}
              alt={product.alt}
              objectPosition={product.objectPosition}
              cropScale={product.cropScale}
              hoverZoom={false}
              className="h-full w-full"
              fallbackTitle={product.name}
            />
          </div>
          {product.label && (
            <span className="absolute left-4 top-4 rounded-md border border-[#B89352]/30 bg-[#FAF7F2]/90 px-3 py-1 text-[11px] font-medium text-[#3F101D] backdrop-blur-md">
              {product.label}
            </span>
          )}
        </div>

        {/* Right Details Column */}
        <div className="flex flex-col p-6 sm:p-8 md:col-span-6 md:max-h-[90vh] md:overflow-y-auto">
          <div className="flex items-center gap-2 text-[12px] text-[#7A676D]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums inline-flex items-center gap-1 text-[#3F101D]">
              <Star className="h-3.5 w-3.5 fill-[#B89352] text-[#B89352]" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h2 className="mt-2 font-editorial text-[32px] font-semibold leading-[1.1] text-[#2B2124]">
            {product.name}
          </h2>

          <div className="tabular-nums mt-3 flex items-baseline gap-2.5">
            <span className="text-[22px] font-semibold text-[#3F101D]">${product.price}</span>
            {product.originalPrice && (
              <span className="text-[15px] text-[#9A878C] line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="ml-auto text-[12px] text-[#7B283D]">{product.leadTime}</span>
          </div>

          <p className="mt-4 text-[14px] leading-relaxed text-[#5D4C51]">{product.description}</p>

          {/* What's Inside */}
          <div className="mt-5 border-t border-[#B89352]/20 pt-4">
            <p className="text-[12px] font-semibold tracking-[0.04em] text-[#3F101D]">
              Inside this gift box
            </p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-[#5D4C51]">
              {product.contents.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89352]" strokeWidth={2.2} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ribbon Swatch Selector */}
          <div className="mt-5 border-t border-[#B89352]/20 pt-4">
            <p className="text-[12px] font-semibold tracking-[0.04em] text-[#3F101D]">
              Silk Ribbon Finish: <span className="font-normal text-[#6A595E]">{ribbon}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {RIBBON_OPTIONS.map((opt) => {
                const selected = ribbon === opt.name;
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setRibbon(opt.name)}
                    aria-pressed={selected}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] transition-all cursor-pointer ${
                      selected
                        ? 'border-[#5B1829] bg-white font-medium text-[#3F101D] shadow-sm'
                        : 'border-[#B89352]/25 bg-white/50 text-[#5D4C51] hover:border-[#B89352]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border"
                      style={{ backgroundColor: opt.swatch, borderColor: opt.border }}
                    />
                    <span>{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Monogram & Gift Note */}
          {product.personalizable && (
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#B89352]/20 pt-4 sm:grid-cols-3">
              <label className="sm:col-span-1">
                <span className="text-[12px] font-medium text-[#3F101D]">
                  Monogram (max 3)
                </span>
                <input
                  type="text"
                  maxLength={3}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                  placeholder="C.B."
                  className="mt-1 w-full rounded-lg border border-[#B89352]/30 bg-white px-3 py-2 text-[13px] tracking-[0.16em] text-[#2B2124] uppercase placeholder:text-[#A39297] outline-none focus:border-[#5B1829]"
                />
              </label>
              <label className="sm:col-span-2">
                <span className="text-[12px] font-medium text-[#3F101D]">
                  Handwritten Card Note
                </span>
                <input
                  type="text"
                  maxLength={80}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Optional message on cotton stationery..."
                  className="mt-1 w-full rounded-lg border border-[#B89352]/30 bg-white px-3 py-2 text-[13px] text-[#2B2124] placeholder:text-[#A39297] outline-none focus:border-[#5B1829]"
                />
              </label>
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex items-center gap-3 pt-2">
            <div className="flex h-11 items-center rounded-full border border-[#B89352]/35 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 items-center justify-center text-[#3F101D] hover:text-[#5B1829] cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums w-6 text-center text-[14px] font-semibold text-[#2B2124]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                aria-label="Increase quantity"
                className="flex h-11 w-10 items-center justify-center text-[#3F101D] hover:text-[#5B1829] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddConfiguredToBag(product, {
                  quantity,
                  ribbon,
                  monogram: monogram.trim() || undefined,
                  giftNote: giftNote.trim() || undefined,
                });
                onClose();
              }}
              className="tabular-nums inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#5B1829] px-5 text-[13px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#3F101D] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bag · ${product.price * quantity}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={isWishlisted}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-[#5B1829] bg-[#5B1829] text-[#FAF7F2]'
                  : 'border-[#B89352]/35 bg-white text-[#3F101D] hover:border-[#5B1829]'
              }`}
            >
              <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
