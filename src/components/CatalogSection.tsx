import React, { useMemo } from 'react';
import { ArrowDownUp, Search, X } from 'lucide-react';
import { CollectionKey, Product } from '../types/shop';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface CatalogSectionProps {
  products: Product[];
  activeCollection: CollectionKey;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
  searchQuery: string;
  wishlistIds: string[];
  onSelectCollection: (key: CollectionKey) => void;
  onSortChange: (sort: 'featured' | 'price-asc' | 'price-desc' | 'rating') => void;
  onClearSearch: () => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

const COLLECTION_TABS: { key: CollectionKey; label: string }[] = [
  { key: 'all', label: 'All Gifts' },
  { key: 'best-sellers', label: 'Best Sellers' },
  { key: 'new-arrivals', label: 'New Arrivals' },
  { key: 'trending', label: 'Trending' },
  { key: 'luxury', label: 'Luxury Gifts' },
  { key: 'special-offers', label: 'Special Offers' },
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCollection,
  sortBy,
  searchQuery,
  wishlistIds,
  onSelectCollection,
  onSortChange,
  onClearSearch,
  onToggleWishlist,
  onQuickView,
  onAddToBag,
}) => {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCollection =
        activeCollection === 'all' || item.collections.includes(activeCollection);
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.occasions.some((occ) => occ.toLowerCase().includes(q));
      return matchesCollection && matchesSearch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, activeCollection, searchQuery, sortBy]);

  const activeTitle =
    COLLECTION_TABS.find((tab) => tab.key === activeCollection)?.label ?? 'All Gifts';

  return (
    <section id="catalog" className="border-t border-[#B89352]/16 bg-[#FFFFFF]/55 py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
                02. Signature Collection
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] text-[#2B2124]">
                Best Selling <em className="font-normal italic text-[#5B1829]">Gifts</em> &amp; Editions
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {searchQuery && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#5B1829]/25 bg-[#F5E6E5]/80 px-3.5 py-2 text-[12px] font-medium text-[#5B1829] transition-colors hover:bg-[#F5E6E5] cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>&ldquo;{searchQuery}&rdquo;</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              <label className="relative inline-flex items-center">
                <ArrowDownUp className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#7A676D]" />
                <select
                  value={sortBy}
                  onChange={(e) =>
                    onSortChange(
                      e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating'
                    )
                  }
                  aria-label="Sort gifts"
                  className="appearance-none rounded-lg border border-[#B89352]/28 bg-white py-2 pl-9 pr-8 text-[13px] font-medium text-[#3F101D] outline-none transition-colors focus:border-[#5B1829] cursor-pointer"
                >
                  <option value="featured">Featured order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </label>
            </div>
          </div>
        </Reveal>

        {/* Interactive filter tab bar */}
        <div className="mt-8 flex items-center justify-between gap-4 border-b border-[#B89352]/20 pb-4">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-1">
            {COLLECTION_TABS.map((tab) => {
              const active = activeCollection === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectCollection(tab.key)}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#5B1829] text-[#FAF7F2] shadow-[0_6px_18px_rgba(91,24,41,0.2)]'
                      : 'border border-transparent bg-[#FAF7F2] text-[#4E3E43] hover:border-[#B89352]/35 hover:text-[#5B1829]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="tabular-nums hidden shrink-0 text-[13px] text-[#7A676D] md:block">
            {filtered.length} {filtered.length === 1 ? 'gift' : 'gifts'} in {activeTitle}
          </p>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="my-12 flex flex-col items-center justify-center rounded-2xl border border-[#B89352]/20 bg-[#FAF7F2] px-6 py-16 text-center">
            <Search className="h-8 w-8 text-[#B89352]" strokeWidth={1.4} />
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#3F101D]">
              No gifts match that filter
            </h3>
            <p className="mt-1.5 max-w-md text-[14px] text-[#6A595E]">
              Try clearing your search term or browsing all curated collections.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearSearch();
                onSelectCollection('all');
              }}
              className="mt-6 rounded-full bg-[#5B1829] px-6 py-2.5 text-[13px] font-medium text-[#FAF7F2] hover:bg-[#3F101D] cursor-pointer"
            >
              Show All Gifts
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
