import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from './Reveal';

interface NewsletterSectionProps {
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
  onCopyCode: (code: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({
  subscribedEmail,
  onSubscribe,
  onCopyCode,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    onSubscribe(trimmed);
    setEmail('');
  };

  return (
    <section className="ambient-lavender-bg border-t border-[#B89352]/18 py-16 sm:py-22">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6">
        <Reveal>
          <div className="glass-white rounded-[30px] p-8 text-center shadow-[0_18px_50px_rgba(63,16,29,0.07)] sm:p-12">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
              The Velaire Dispatch
            </p>
            <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#2B2124]">
              Receive <em className="font-normal italic text-[#5B1829]">Private</em> Invitations &amp; 10% Off
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#5D4C51]">
              Join our quiet seasonal letter for early access to limited-edition hampers,
              holiday gifting guides, and a welcome privilege on your first order.
            </p>

            {subscribedEmail ? (
              <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#B89352]/35 bg-[#FAF7F2] p-5 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#5B1829] text-[#FAF7F2]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-3 font-editorial text-2xl font-semibold text-[#3F101D]">
                  Welcome to Maison Velaire
                </p>
                <p className="mt-1 text-[13px] text-[#6A595E]">
                  Subscribed with <span className="font-medium text-[#3F101D]">{subscribedEmail}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onCopyCode('WELCOME10')}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B89352]/50 bg-white px-5 py-2 text-[13px] font-semibold text-[#5B1829] hover:bg-[#F5E6E5] cursor-pointer"
                >
                  <span>Copy 10% Code: WELCOME10</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto mt-8 max-w-lg"
              >
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="flex-1 rounded-full border border-[#B89352]/35 bg-white/95 px-5 py-3.5 text-[14px] text-[#2B2124] placeholder:text-[#8E7A80] outline-none transition-colors focus:border-[#5B1829]"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#5B1829] px-7 py-3.5 text-[14px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#3F101D] cursor-pointer whitespace-nowrap"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2.5 text-[13px] text-[#8B1D34]">
                    {error}
                  </p>
                )}
                <p className="mt-3 text-[12px] text-[#7A676D]">
                  No clutter — just seasonal editions and gifting notes. Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
