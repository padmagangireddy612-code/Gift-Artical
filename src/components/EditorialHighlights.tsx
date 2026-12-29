import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CollectionKey, Product } from '../types/shop';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface EditorialHighlightsProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onJumpToCollection: (key: CollectionKey) => void;
}

export const EditorialHighlights: React.FC<EditorialHighlightsProps> = ({
  products,
  onQuickView,
  onJumpToCollection,
}) => {
  const newArrival =
    products.find((p) => p.id === 'lavender-diffuser-parfum-duo') ?? products[4];
  const trending =
    products.find((p) => p.id === 'atelier-monogram-keepsake-set') ?? products[2];
  const offer =
    products.find((p) => p.id === 'fluted-blush-candle-trio') ?? products[3];

  const panels: {
    title: string;
    kicker: string;
    collection: CollectionKey;
    product: Product;
    surface: string;
    cta: string;
  }[] = [
    {
      title: 'New Arrivals',
      kicker: 'Just unveiled from Grasse & Paris',
      collection: 'new-arrivals',
      product: newArrival,
      surface: 'bg-[#EEEBF5]/75',
      cta: 'Shop New Arrivals',
    },
    {
      title: 'Trending Now',
      kicker: 'Most gifted this week',
      collection: 'trending',
      product: trending,
      surface: 'bg-[#F5E6E5]/70',
      cta: 'Explore Trending',
    },
    {
      title: 'Special Offers',
      kicker: 'Seasonal sets up to 20% off',
      collection: 'special-offers',
      product: offer,
      surface: 'bg-[#EFE5D1]/65',
      cta: 'View Offers',
    },
  ];

  return (
    <section className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
              05. Seasonal Edits
            </p>
            <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] text-[#2B2124]">
              New Arrivals, Trending &amp;{' '}
              <em className="font-normal italic text-[#5B1829]">Special Offers</em>
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {panels.map(({ title, kicker, collection, product, surface, cta }, idx) => (
            <Reveal key={title} delay={idx * 70}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#B89352]/20 p-4 shadow-[0_10px_30px_rgba(63,16,29,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(63,16,29,0.09)] ${surface}`}
              >
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-white cursor-pointer"
                  aria-label={`Preview ${product.name}`}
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

                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <p className="text-[12px] text-[#7B283D]">{kicker}</p>
                  <h3 className="mt-1 font-editorial text-[28px] font-semibold leading-tight text-[#2B2124]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#5D4C51]">
                    Featuring{' '}
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="font-medium text-[#3F101D] underline decoration-[#B89352]/55 underline-offset-4 hover:text-[#5B1829] cursor-pointer"
                    >
                      {product.name}
                    </button>{' '}
                    <span className="tabular-nums">(${product.price})</span>
                  </p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onJumpToCollection(collection)}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#5B1829] transition-colors hover:text-[#3F101D] cursor-pointer"
                    >
                      <span>{cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
