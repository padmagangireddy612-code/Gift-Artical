import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onExploreCollections: () => void;
  onExploreHampers: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCollections,
  onExploreHampers,
}) => {
  return (
    <section
      id="top"
      className="ambient-hero-bg relative overflow-hidden border-b border-[#B89352]/18"
    >
      {/* Subtle floating decorative hairline accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="animate-float pointer-events-none absolute -left-10 top-12 h-44 w-44 text-[#B89352]/25"
      >
        <path
          d="M90 14C96 52 128 84 166 90C128 96 96 128 90 166C84 128 52 96 14 90C52 84 84 52 90 14Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="90" cy="90" r="24" stroke="currentColor" strokeWidth="0.7" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        fill="none"
        className="animate-float-slow pointer-events-none absolute bottom-6 left-[42%] hidden h-32 w-32 text-[#5B1829]/12 lg:block"
      >
        <path
          d="M80 16V144M16 80H144"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="3 5"
        />
        <rect
          x="44"
          y="44"
          width="72"
          height="72"
          transform="rotate(45 80 80)"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>

      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
        {/* Left Editorial Column */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-5">
          <div className="flex items-center gap-2.5 text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
            <span>Autumn &amp; Winter Atelier</span>
            <span aria-hidden="true" className="text-[#B89352]">
              ·
            </span>
            <span>Parisian Gifting House</span>
          </div>

          <h1 className="mt-4 font-editorial text-[clamp(2.8rem,4.9vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#2B2124]">
            The Art of <em className="font-normal italic text-[#5B1829]">Unforgettable</em>{' '}
            Gifting
          </h1>

          <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.7] text-[#5D4C51] sm:text-[16px]">
            Thoughtfully composed hampers, monogrammed leather keepsakes, and fine
            botanical fragrances — dressed in ivory linen, blush silk, and our
            signature burgundy wax seal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreCollections}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#5B1829] px-7 py-3.5 text-[14px] font-medium text-[#FAF7F2] shadow-[0_10px_28px_rgba(91,24,41,0.22)] transition-all hover:bg-[#3F101D] hover:shadow-[0_14px_34px_rgba(91,24,41,0.28)] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Shop Collections</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreHampers}
              className="inline-flex items-center gap-2 rounded-full border border-[#B89352]/55 bg-white/65 px-7 py-3.5 text-[14px] font-medium text-[#3F101D] backdrop-blur-md transition-colors hover:border-[#5B1829] hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Hampers</span>
            </button>
          </div>

          {/* Quiet editorial highlights */}
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#B89352]/24 pt-6">
            <div>
              <p className="tabular-nums font-editorial text-[28px] font-semibold leading-none text-[#3F101D]">
                120+
              </p>
              <p className="mt-1.5 text-[12px] text-[#6A595E]">Curated gift edits</p>
            </div>
            <div>
              <p className="tabular-nums font-editorial text-[28px] font-semibold leading-none text-[#3F101D]">
                4.9
              </p>
              <p className="mt-1.5 text-[12px] text-[#6A595E]">Average client rating</p>
            </div>
            <div>
              <p className="tabular-nums font-editorial text-[28px] font-semibold leading-none text-[#3F101D]">
                24h
              </p>
              <p className="mt-1.5 text-[12px] text-[#6A595E]">Monogram dispatch</p>
            </div>
          </div>
        </div>

        {/* Right Showcase Visual Column */}
        <div className="relative flex lg:col-span-7">
          <div className="group relative w-full overflow-hidden rounded-[28px] border border-[#B89352]/25 bg-[#F2ECE3] shadow-[0_28px_70px_rgba(63,16,29,0.12)] min-h-[340px] sm:min-h-[460px] lg:min-h-[540px]">
            <SmartImage
              src={IMAGES.heroBox}
              alt="Open ivory linen gift box tied with burgundy silk ribbon holding a frosted blush candle and dried lavender"
              loading="eager"
              objectPosition="55% 50%"
              className="h-full w-full"
              fallbackTitle="Velaire Signature Gift Box"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
