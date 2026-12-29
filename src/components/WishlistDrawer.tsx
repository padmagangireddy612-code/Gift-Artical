import React from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../types/shop';
import { SmartImage } from './SmartImage';

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  products: Product[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  products,
  onClose,
  onRemoveWishlist,
  onMoveToBag,
  onQuickView,
}) => {
  if (!open) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-[82] flex justify-end bg-[#230B12]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-right flex h-full w-full max-w-[420px] flex-col border-l border-[#B89352]/28 bg-[#FAF7F2] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#B89352]/20 px-6 py-5">
          <div>
            <h2 className="font-editorial text-[26px] font-semibold leading-none text-[#2B2124]">
              Saved Wishlist
            </h2>
            <p className="tabular-nums mt-1 text-[12px] text-[#7A676D]">
              {savedProducts.length} {savedProducts.length === 1 ? 'treasure' : 'treasures'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#3F101D] hover:bg-[#F5E6E5] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {savedProducts.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Heart className="h-10 w-10 text-[#B89352]" strokeWidth={1.3} />
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#2B2124]">
              Nothing saved yet
            </h3>
            <p className="mt-2 max-w-xs text-[14px] text-[#6A595E]">
              Tap the heart icon on any gift to keep it ready for upcoming birthdays and
              celebrations.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#5B1829] px-7 py-2.5 text-[13px] font-medium text-[#FAF7F2] hover:bg-[#3F101D] cursor-pointer"
            >
              Browse Gifts
            </button>
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 rounded-2xl border border-[#B89352]/18 bg-white p-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onQuickView(product);
                  }}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F2ECE3] cursor-pointer"
                >
                  <SmartImage
                    src={product.image}
                    alt={product.alt}
                    objectPosition={product.objectPosition}
                    cropScale={product.cropScale}
                    hoverZoom={false}
                    className="h-full w-full"
                  />
                </button>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                      className="truncate text-left font-editorial text-[19px] font-semibold leading-tight text-[#2B2124] hover:text-[#5B1829] cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="shrink-0 text-[#9A878C] hover:text-[#5B1829] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="tabular-nums mt-1 text-[14px] font-semibold text-[#3F101D]">
                    ${product.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => onMoveToBag(product)}
                    className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5B1829] px-3 py-1.5 text-[12px] font-medium text-[#FAF7F2] hover:bg-[#3F101D] cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
};
