import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/catalog';
import { Reveal } from './Reveal';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#B89352]/20 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
                06. Client Impressions
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] text-[#2B2124]">
                Notes From Our <em className="font-normal italic text-[#5B1829]">Gifting</em> Circle
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-[#5D4C51]">
              <div className="flex items-center gap-0.5 text-[#B89352]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="tabular-nums font-semibold text-[#3F101D]">4.9 / 5</span>
              <span>across 1,400+ gifts</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <figure
                className={`flex h-full flex-col justify-between rounded-[22px] border border-[#B89352]/20 p-7 shadow-[0_8px_28px_rgba(63,16,29,0.04)] ${item.surface}`}
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B89352]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-editorial text-[22px] italic leading-[1.45] text-[#2B2124]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-7 border-t border-[#B89352]/16 pt-4">
                  <p className="text-[14px] font-semibold text-[#3F101D]">{item.author}</p>
                  <p className="mt-0.5 text-[12px] text-[#6A595E]">
                    {item.role} · {item.location}
                  </p>
                  <p className="mt-2 text-[12px] text-[#7B283D]">
                    Gifted: {item.giftPurchased}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
