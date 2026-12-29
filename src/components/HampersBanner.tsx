import React from 'react';
import { ArrowRight, Check, ShoppingBag } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { Product } from '../types/shop';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface HampersBannerProps {
  hamperProducts: Product[];
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onBrowseLuxury: () => void;
}

export const HampersBanner: React.FC<HampersBannerProps> = ({
  hamperProducts,
  onQuickView,
  onAddToBag,
  onBrowseLuxury,
}) => {
  return (
    <section
      id="hampers"
      className="ambient-burgundy-bg relative overflow-hidden py-18 text-[#FAF7F2] sm:py-24"
    >
      {/* Subtle floating champagne line ornament */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="animate-float-slow pointer-events-none absolute -right-12 -top-12 h-64 w-64 text-[#D8C092]/15"
      >
        <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="0.8" />
        <path d="M120 12V228M12 120H228" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <Reveal className="lg:col-span-5">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#E6CE9E]">
              04. Signature Gift Hampers &amp; Luxury Editions
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.06] text-[#FAF7F2]">
              Curated Boxes Designed to{' '}
              <em className="font-normal italic text-[#E6CE9E]">Linger</em>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-[#FAF7F2]/82">
              Each hamper brings together small-batch cacao, fragrant loose-leaf tea,
              mulberry silk, and hand-poured candles inside a rigid heirloom keepsake chest.
            </p>

            <ul className="mt-6 space-y-2.5 text-[14px] text-[#FAF7F2]/88">
              {[
                'Protective fluted packing for flawless doorstep arrival',
                'Choice of four silk ribbon shades at checkout',
                'Handwritten cotton card included free with every box',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#D8C092]" strokeWidth={2} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onBrowseLuxury}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#FAF7F2] px-7 py-3.5 text-[14px] font-medium text-[#3F101D] transition-colors hover:bg-[#EFE5D1] cursor-pointer"
            >
              <span>Shop Luxury Gifts</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </Reveal>

          {/* Featured Glassmorphic Hamper Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="group sm:col-span-2 relative aspect-[16/9] overflow-hidden rounded-[24px] border border-[#D8C092]/30 shadow-2xl">
              <SmartImage
                src={IMAGES.artisanHamper}
                alt="Grand Artisan Tea and Silk luxury gift hamper"
                objectPosition="50% 50%"
                className="h-full w-full"
                fallbackTitle="Grand Artisan Hamper"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#280912]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#E6CE9E]">Limited Seasonal Release</p>
                  <p className="font-editorial text-[28px] font-semibold leading-tight text-[#FAF7F2]">
                    Grand Artisan Tea &amp; Silk Hamper
                  </p>
                </div>
                <span className="tabular-nums rounded-full border border-[#D8C092]/45 bg-[#3F101D]/80 px-4 py-1.5 text-[14px] font-semibold text-[#FAF7F2] backdrop-blur-md">
                  $195
                </span>
              </div>
            </div>

            {hamperProducts.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="glass-burgundy flex flex-col justify-between rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-editorial text-[22px] font-semibold leading-tight text-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() => onQuickView(item)}
                        className="text-left hover:text-[#E6CE9E] cursor-pointer"
                      >
                        {item.name}
                      </button>
                    </h3>
                    <span className="tabular-nums shrink-0 text-[16px] font-semibold text-[#E6CE9E]">
                      ${item.price}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#FAF7F2]/78">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onAddToBag(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#D8C092] px-3.5 py-2 text-[12px] font-semibold text-[#2B1218] transition-colors hover:bg-[#E8D5AF] cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add Hamper</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickView(item)}
                    className="rounded-lg border border-[#FAF7F2]/28 px-3.5 py-2 text-[12px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10 cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
