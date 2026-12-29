import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowRight, Search, ShoppingBag, X } from 'lucide-react';
import { POPULAR_SEARCHES } from '../data/catalog';
import { Product } from '../types/shop';
import { SmartImage } from './SmartImage';

interface SearchOverlayProps {
  open: boolean;
  query: string;
  products: Product[];
  onClose: () => void;
  onQueryChange: (value: string) => void;
  onApplyToCatalog: (value: string) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  query,
  products,
  onClose,
  onQueryChange,
  onApplyToCatalog,
  onQuickView,
  onAddToBag,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.occasions.some((occ) => occ.toLowerCase().includes(q))
    );
  }, [products, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex flex-col bg-[#230B12]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search gifts"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in w-full border-b border-[#B89352]/25 bg-[#FAF7F2]/96 px-4 py-6 shadow-2xl backdrop-blur-xl sm:px-6 sm:py-8"
      >
        <div className="mx-auto max-w-[1040px]">
          <div className="flex items-center gap-3 border-b border-[#B89352]/40 pb-4">
            <Search className="h-5 w-5 shrink-0 text-[#5B1829]" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && query.trim()) {
                  onApplyToCatalog(query.trim());
                  onClose();
                }
              }}
              placeholder="Search hampers, candles, tea sets, wedding or personalized gifts..."
              className="w-full bg-transparent font-editorial text-[24px] text-[#2B2124] placeholder:text-[#9A878C] outline-none sm:text-[28px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                className="shrink-0 text-[12px] font-medium text-[#7A676D] hover:text-[#5B1829] cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#3F101D] hover:bg-[#F5E6E5] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Popular suggestions */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[12px] text-[#7A676D]">Popular:</span>
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onQueryChange(term)}
                className="rounded-full border border-[#B89352]/28 bg-white px-3 py-1 text-[12px] text-[#3F101D] transition-colors hover:border-[#5B1829] hover:text-[#5B1829] cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Live Results */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-[12px] text-[#6A595E]">
              <span>
                {query.trim()
                  ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for "${query.trim()}"`
                  : 'Curated favorites'}
              </span>
              {query.trim() && matches.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onApplyToCatalog(query.trim());
                    onClose();
                  }}
                  className="inline-flex items-center gap-1 font-medium text-[#5B1829] hover:underline cursor-pointer"
                >
                  <span>View all in catalog</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <p className="py-10 text-center text-[14px] text-[#6A595E]">
                No gifts found matching &ldquo;{query}&rdquo;. Try searching for candle, hamper,
                or tea.
              </p>
            ) : (
              <div className="mt-4 grid max-h-[54vh] grid-cols-1 gap-4 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-4">
                {matches.slice(0, 8).map((product) => (
                  <div
                    key={product.id}
                    className="group flex flex-col rounded-xl border border-[#B89352]/20 bg-white p-2.5 transition-shadow hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                      className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F2ECE3] cursor-pointer"
                    >
                      <SmartImage
                        src={product.image}
                        alt={product.alt}
                        objectPosition={product.objectPosition}
                        cropScale={product.cropScale}
                        className="h-full w-full"
                      />
                    </button>
                    <div className="mt-2.5 flex flex-1 flex-col">
                      <p className="text-[11px] text-[#7A676D]">{product.category}</p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onQuickView(product);
                        }}
                        className="mt-0.5 text-left font-editorial text-[18px] font-semibold leading-snug text-[#2B2124] hover:text-[#5B1829] cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <div className="mt-auto flex items-center justify-between pt-2.5">
                        <span className="tabular-nums text-[14px] font-semibold text-[#3F101D]">
                          ${product.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToBag(product)}
                          aria-label={`Add ${product.name} to bag`}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5B1829] text-[#FAF7F2] hover:bg-[#3F101D] cursor-pointer"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
