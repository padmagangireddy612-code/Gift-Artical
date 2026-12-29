import React from 'react';
import { Gift, Globe, PenTool, RefreshCw } from 'lucide-react';

const BENEFITS = [
  {
    icon: Gift,
    title: 'Hand-Wrapped Presentation',
    description: 'Ivory linen boxes, raw-edge silk ribbon & wax seals included',
  },
  {
    icon: PenTool,
    title: 'Calligraphy Gift Notes',
    description: 'Personal messages penned on heavy cotton stationery',
  },
  {
    icon: Globe,
    title: 'Express Global Delivery',
    description: 'Complimentary insured shipping on every order over $120',
  },
  {
    icon: RefreshCw,
    title: '30-Day Gift Exchange',
    description: 'Seamless, price-free exchanges for every recipient',
  },
];

export const BenefitsBar: React.FC = () => {
  return (
    <section aria-label="Gift shopping benefits" className="border-b border-[#B89352]/16 bg-[#FFFFFF]/70">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#B89352]/14 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-10">
        {BENEFITS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-4 py-6 sm:px-5 lg:py-7 lg:first:pl-0 lg:last:pr-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5E6E5]/80 text-[#5B1829]">
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </span>
            <div>
              <h2 className="font-sans text-[14px] font-semibold text-[#2B2124]">
                {title}
              </h2>
              <p className="mt-1 text-[13px] leading-snug text-[#6A595E]">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
