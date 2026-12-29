import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CollectionKey, OccasionKey } from '../types/shop';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectCollection: (key: CollectionKey) => void;
  onSelectOccasion: (key: OccasionKey) => void;
  onNavigate: (sectionId: string) => void;
  onShowToast: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCollection,
  onSelectOccasion,
  onNavigate,
  onShowToast,
}) => {
  const copyContact = (value: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => undefined);
    }
    onShowToast(`${label} copied: ${value}`);
  };

  return (
    <footer className="bg-[#310C16] text-[#FAF7F2]">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 sm:py-18 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#D8C092]/20 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-6 w-6 text-[#D8C092]" />
              <span className="font-editorial text-[28px] font-semibold tracking-[0.02em] text-[#FAF7F2]">
                Maison Velaire
              </span>
            </div>
            <p className="mt-4 max-w-[38ch] text-[14px] leading-relaxed text-[#FAF7F2]/75">
              Timeless gift hampers, personalized keepsakes, and fine home fragrances —
              beautifully wrapped in ivory linen and signature burgundy silk.
            </p>
            <div className="mt-6 space-y-2.5 text-[13px] text-[#FAF7F2]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8C092]" />
                <span>24 Rue Saint-Honoré, Paris</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D8C092]" />
                <button
                  type="button"
                  onClick={() => copyContact('concierge@maisonvelaire.com', 'Email')}
                  className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  concierge@maisonvelaire.com
                </button>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D8C092]" />
                <button
                  type="button"
                  onClick={() => copyContact('+1 (212) 555-0194', 'Phone number')}
                  className="tabular-nums transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  +1 (212) 555-0194
                </button>
              </p>
              <p className="flex items-center gap-2.5 text-[#FAF7F2]/70">
                <Clock className="h-4 w-4 shrink-0 text-[#D8C092]" />
                <span>Mon – Sat · 9:00 AM – 7:00 PM</span>
              </p>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.06em] text-[#E6CE9E]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#FAF7F2]/78">
              {[
                { label: 'Best Sellers', key: 'best-sellers' as CollectionKey },
                { label: 'New Arrivals', key: 'new-arrivals' as CollectionKey },
                { label: 'Trending Gifts', key: 'trending' as CollectionKey },
                { label: 'Luxury Editions', key: 'luxury' as CollectionKey },
                { label: 'Special Offers', key: 'special-offers' as CollectionKey },
              ].map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onSelectCollection(item.key)}
                    className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Occasions */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.06em] text-[#E6CE9E]">
              Shop by Occasion
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#FAF7F2]/78">
              {[
                { label: 'Personalized Gifts', key: 'personalized' as OccasionKey },
                { label: 'Birthday Gifts', key: 'birthday' as OccasionKey },
                { label: 'Anniversary Gifts', key: 'anniversary' as OccasionKey },
                { label: 'Wedding Gifts', key: 'wedding' as OccasionKey },
                { label: 'Corporate Gifting', key: 'corporate' as OccasionKey },
              ].map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onSelectOccasion(item.key)}
                    className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold tracking-[0.06em] text-[#E6CE9E]">
              Client Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#FAF7F2]/78">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('categories')}
                  className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  Shop by Category
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hampers')}
                  className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  Curated Hampers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast('Complimentary express shipping on all orders over $120.')
                  }
                  className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  Shipping &amp; Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast('Complimentary gift exchange within 30 days of delivery.')
                  }
                  className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  Gift Exchanges &amp; Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => copyContact('concierge@maisonvelaire.com', 'Concierge email')}
                  className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
                >
                  Contact Concierge
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-[12px] text-[#FAF7F2]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Maison Velaire. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onShowToast('Privacy Policy — your local preferences stay in your browser.')}
              className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#D8C092]/50">
              ·
            </span>
            <button
              type="button"
              onClick={() => onShowToast('Terms of Service — standard 30-day gifting terms apply.')}
              className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
            >
              Terms of Service
            </button>
            <span aria-hidden="true" className="text-[#D8C092]/50">
              ·
            </span>
            <button
              type="button"
              onClick={() => onShowToast('Designed for full keyboard and screen-reader accessibility.')}
              className="transition-colors hover:text-[#E6CE9E] cursor-pointer"
            >
              Accessibility
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
