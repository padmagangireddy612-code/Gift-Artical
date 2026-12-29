import React from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface PromoBannerProps {
  onCopyCode: (code: string) => void;
  onShopOffers: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onCopyCode, onShopOffers }) => {
  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="group relative overflow-hidden rounded-[28px] border border-[#B89352]/28 bg-[#3F101D] shadow-[0_22px_58px_rgba(63,16,29,0.16)]">
            <div className="absolute inset-0">
              <SmartImage
                src={IMAGES.crystalCandleSet}
                alt="Frosted blush and ivory scented candles in warm daylight"
                objectPosition="55% 45%"
                className="h-full w-full"
                hoverZoom={false}
                fallbackTitle="Seasonal Offer"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#340C17]/92 via-[#4C1423]/82 to-[#4C1423]/42"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-medium tracking-[0.06em] text-[#E6CE9E]">
                  Seasonal Gifting Privilege
                </p>
                <h2 className="mt-3 font-editorial text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.08] text-[#FAF7F2]">
                  Enjoy 15% Off &amp; Complimentary{' '}
                  <em className="font-normal italic text-[#E6CE9E]">Silk Monogram</em> Wrapping
                </h2>
                <p className="mt-3.5 max-w-[50ch] text-[15px] leading-relaxed text-[#FAF7F2]/85">
                  Celebrate birthdays, anniversaries, and quiet thank-you moments with
                  complimentary linen gift boxes, wax seals, and handwritten notes.
                </p>
              </div>

              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <div className="glass-burgundy w-full max-w-sm rounded-2xl p-6 text-[#FAF7F2]">
                  <p className="text-[12px] tracking-[0.04em] text-[#E6CE9E]">
                    Apply at shopping bag
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#D8C092]/40 bg-[#2C0913]/55 px-4 py-3">
                    <span className="tabular-nums text-[20px] font-semibold tracking-[0.14em] text-[#FAF7F2]">
                      GIFT15
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyCode('GIFT15')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D8C092]/20 px-3 py-1.5 text-[12px] font-medium text-[#E6CE9E] transition-colors hover:bg-[#D8C092] hover:text-[#2B1218] cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={onShopOffers}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FAF7F2] px-5 py-3 text-[13px] font-semibold text-[#3F101D] transition-colors hover:bg-[#EFE5D1] cursor-pointer"
                  >
                    <span>Shop Special Offers</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
