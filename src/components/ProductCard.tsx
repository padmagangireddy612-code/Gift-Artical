import React from 'react';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/shop';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToBag,
}) => {
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#B89352]/18 bg-white/90 p-3 shadow-[0_6px_28px_rgba(63,16,29,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B89352]/40 hover:shadow-[0_18px_42px_rgba(63,16,29,0.09)]">
      {/* Media frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F3ECE2]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89352]"
        >
          <SmartImage
            src={product.image}
            alt={product.alt}
            objectPosition={product.objectPosition}
            cropScale={product.cropScale}
            className="h-full w-full"
            fallbackTitle={product.name}
          />
        </button>

        {/* Single restrained editorial tag */}
        {(discountPercent || product.label) && (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-md px-2.5 py-1 text-[11px] font-medium tracking-[0.03em] backdrop-blur-md ${
              discountPercent
                ? 'bg-[#5B1829]/90 text-[#FAF7F2]'
                : 'bg-[#FAF7F2]/88 text-[#3F101D] border border-[#B89352]/25'
            }`}
          >
            {discountPercent ? `-${discountPercent}%` : product.label}
          </span>
        )}

        {/* Wishlist & Quick View Controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isWishlisted
                ? 'bg-[#5B1829] text-[#FAF7F2] shadow-sm'
                : 'bg-[#FAF7F2]/88 text-[#3F101D] hover:bg-white hover:text-[#5B1829]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.7}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </button>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Preview ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/88 text-[#3F101D] opacity-95 backdrop-blur-md transition-all hover:bg-white hover:text-[#5B1829] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 cursor-pointer"
          >
            <Eye className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        {/* Slide-up glassmorphic quick-add strip */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 sm:block sm:group-hover:pointer-events-auto sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onAddToBag(product)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FAF7F2]/92 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-[#3F101D] shadow-md backdrop-blur-md transition-colors hover:bg-[#5B1829] hover:text-[#FAF7F2] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#7A676D]">
          <span className="truncate">{product.category}</span>
          <span className="tabular-nums flex shrink-0 items-center gap-1 text-[#3F101D]">
            <Star className="h-3.5 w-3.5 fill-[#B89352] text-[#B89352]" />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-[#8E7A80]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="mt-1.5 font-editorial text-[21px] font-semibold leading-[1.2] text-[#2B2124] transition-colors group-hover:text-[#5B1829]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="mb-4 mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#6A595E]">
          {product.subtitle}
        </p>

        {/* Bottom baseline aligned price + mobile action */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#B89352]/14 pt-3.5">
          <div className="tabular-nums flex items-baseline gap-2">
            <span className="text-[16px] font-semibold text-[#3F101D]">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[13px] text-[#9A878C] line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddToBag(product)}
            className="shrink-0 whitespace-nowrap rounded-lg border border-[#5B1829]/25 px-3 py-1.5 text-[12px] font-medium text-[#5B1829] transition-colors hover:border-[#5B1829] hover:bg-[#5B1829] hover:text-[#FAF7F2] sm:text-[12px] cursor-pointer"
          >
            Quick Add
          </button>
        </div>
      </div>
    </article>
  );
};
