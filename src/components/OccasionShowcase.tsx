import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OCCASION_META } from '../data/catalog';
import { OccasionKey, Product } from '../types/shop';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface OccasionShowcaseProps {
  products: Product[];
  activeOccasion: OccasionKey;
  wishlistIds: string[];
  onSelectOccasion: (key: OccasionKey) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

const OCCASION_ORDER: OccasionKey[] = [
  'personalized',
  'birthday',
  'anniversary',
  'wedding',
  'corporate',
];

export const OccasionShowcase: React.FC<OccasionShowcaseProps> = ({
  products,
  activeOccasion,
  wishlistIds,
  onSelectOccasion,
  onToggleWishlist,
  onQuickView,
  onAddToBag,
}) => {
  const meta = OCCASION_META[activeOccasion];
  const matchedProducts = products
    .filter((p) => p.occasions.includes(activeOccasion))
    .slice(0, 4);

  return (
    <section
      id="occasions"
      className="ambient-lavender-bg border-t border-[#B89352]/16 py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
                03. Gifting by Occasion
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] text-[#2B2124]">
                Tailored for Every <em className="font-normal italic text-[#5B1829]">Milestone</em>
              </h2>
            </div>

            {/* Clean interactive occasion switcher */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-full border border-[#B89352]/25 bg-white/70 p-1.5 backdrop-blur-md">
              {OCCASION_ORDER.map((key) => {
                const isActive = key === activeOccasion;
                const shortLabel = OCCASION_META[key].label.replace(' Gifts', '');
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectOccasion(key)}
                    aria-pressed={isActive}
                    className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#5B1829] text-[#FAF7F2] shadow-sm'
                        : 'text-[#4E3E43] hover:text-[#5B1829]'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Editorial feature banner for selected occasion */}
        <div
          className={`mt-9 grid grid-cols-1 items-stretch overflow-hidden rounded-[26px] border border-[#B89352]/22 bg-gradient-to-br ${meta.accentBg} shadow-[0_14px_42px_rgba(63,16,29,0.06)] lg:grid-cols-12`}
        >
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
              {meta.label}
            </p>
            <h3 className="mt-2.5 font-editorial text-[clamp(1.9rem,3vw,2.75rem)] font-medium leading-[1.1] text-[#2B2124]">
              {meta.heading}
            </h3>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-[#5D4C51]">
              {meta.description}
            </p>

            <div className="mt-7 border-t border-[#B89352]/24 pt-5">
              <p className="text-[12px] font-semibold tracking-[0.04em] text-[#3F101D]">
                {meta.detailLabel}
              </p>
              <p className="mt-1 text-[13px] text-[#6A595E]">{meta.detailText}</p>
            </div>

            {matchedProducts[0] && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onQuickView(matchedProducts[0])}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#3F101D] px-6 py-3 text-[13px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#5B1829] cursor-pointer"
                >
                  <span>Personalize &amp; Preview</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </div>

          <div className="relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[380px]">
            <SmartImage
              src={meta.image}
              alt={meta.heading}
              objectPosition={meta.objectPosition}
              className="h-full w-full"
              fallbackTitle={meta.label}
            />
          </div>
        </div>

        {/* Matched 4-card product shelf */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {matchedProducts.map((product) => (
            <ProductCard
              key={`${activeOccasion}-${product.id}`}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
