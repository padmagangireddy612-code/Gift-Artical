import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_TILES } from '../data/catalog';
import { CategoryTile } from '../types/shop';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface CategoryBentoProps {
  onSelectCategory: (tile: CategoryTile) => void;
}

export const CategoryBento: React.FC<CategoryBentoProps> = ({ onSelectCategory }) => {
  const [hampers, personalized, fragrance, teaHome, wedding, corporate] = CATEGORY_TILES;

  const renderTile = (
    tile: CategoryTile,
    indexNumber: string,
    className: string,
    titleSize = 'text-[26px] sm:text-[30px]'
  ) => (
    <button
      key={tile.slug}
      type="button"
      onClick={() => onSelectCategory(tile)}
      className={`group relative overflow-hidden rounded-[22px] border border-[#B89352]/20 text-left shadow-[0_8px_30px_rgba(63,16,29,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B89352]/45 hover:shadow-[0_18px_42px_rgba(63,16,29,0.11)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89352] cursor-pointer ${tile.surfaceClass} ${className}`}
    >
      <SmartImage
        src={tile.image}
        alt={tile.alt}
        objectPosition={tile.objectPosition}
        className="h-full w-full"
        fallbackTitle={tile.title}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#261117]/82 via-[#261117]/28 to-transparent transition-opacity duration-300 group-hover:from-[#261117]/88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-28 w-28 bg-gradient-to-br from-[#261117]/55 via-[#261117]/20 to-transparent"
      />
      <div className="absolute left-5 top-4 tabular-nums font-editorial text-[28px] font-semibold leading-none text-[#F3DFB4] sm:left-6 sm:top-5 sm:text-[32px]">
        {indexNumber}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="tabular-nums text-[12px] tracking-[0.04em] text-[#E6CE9E]">
            {tile.count} pieces
          </p>
          <h3 className={`mt-1 font-editorial font-semibold leading-[1.12] text-[#FAF7F2] ${titleSize}`}>
            {tile.title}
          </h3>
          <p className="mt-1.5 max-w-[36ch] text-[13px] leading-snug text-[#FAF7F2]/85">
            {tile.subtitle}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/35 bg-[#FAF7F2]/15 text-[#FAF7F2] backdrop-blur-md transition-all duration-300 group-hover:border-[#D8C092] group-hover:bg-[#5B1829]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );

  return (
    <section id="categories" className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#B89352]/20 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
                01. Shop by Category
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] text-[#2B2124]">
                Curated Departments of <em className="font-normal italic text-[#5B1829]">Keepsake</em> Joy
              </h2>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-relaxed text-[#6A595E]">
              Explore six signature gifting worlds, each prepared with tactile packaging and
              ready-to-gift detailing.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {renderTile(hampers, '01', 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]', 'text-[28px] sm:text-[34px]')}
          {renderTile(personalized, '02', 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]', 'text-[28px] sm:text-[34px]')}

          {renderTile(fragrance, '03', 'aspect-[4/3] lg:col-span-4 lg:min-h-[290px]', 'text-[24px] sm:text-[26px]')}
          {renderTile(teaHome, '04', 'aspect-[4/3] lg:col-span-4 lg:min-h-[290px]', 'text-[24px] sm:text-[26px]')}
          {renderTile(wedding, '05', 'aspect-[4/3] lg:col-span-4 lg:min-h-[290px]', 'text-[24px] sm:text-[26px]')}

          {/* Wide Editorial Corporate Strip */}
          <button
            type="button"
            onClick={() => onSelectCategory(corporate)}
            className="group relative grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#B89352]/24 bg-gradient-to-r from-[#481220] via-[#5B1829] to-[#481220] text-left shadow-[0_12px_36px_rgba(63,16,29,0.12)] transition-all hover:shadow-[0_20px_46px_rgba(63,16,29,0.18)] md:col-span-2 lg:col-span-12 lg:grid-cols-12 cursor-pointer"
          >
            <div className="flex flex-col justify-center p-7 sm:p-9 lg:col-span-7">
              <p className="tabular-nums text-[12px] tracking-[0.06em] text-[#E6CE9E]">
                06 · Executive Concierge · {corporate.count} curated sets
              </p>
              <h3 className="mt-2 font-editorial text-[30px] font-medium leading-tight text-[#FAF7F2] sm:text-[36px]">
                {corporate.title}
              </h3>
              <p className="mt-2 max-w-[54ch] text-[14px] leading-relaxed text-[#FAF7F2]/80">
                Impress clients, partners, and leadership teams with custom branded ribbon ties,
                embossed greeting cards, and seamless multi-address dispatch worldwide.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#E6CE9E]">
                <span>Browse corporate edits</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
            <div className="relative h-52 w-full overflow-hidden lg:col-span-5 lg:h-full lg:min-h-[210px]">
              <SmartImage
                src={corporate.image}
                alt={corporate.alt}
                objectPosition="52% 48%"
                className="h-full w-full"
                fallbackTitle={corporate.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#5B1829]/75 via-[#5B1829]/15 to-transparent lg:from-[#481220]/70"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
