import React, { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Personal Gift Advice');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (value: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => undefined);
    }
    onShowToast(`${label} copied: ${value}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
    onShowToast('Your message has been sent to our concierge.');
  };

  const contactItems = [
    {
      icon: Phone,
      label: 'Call Our Atelier',
      value: '+1 (212) 555-0194',
      sub: 'Direct gifting concierge line',
      copyLabel: 'Phone number',
      action: true,
    },
    {
      icon: Mail,
      label: 'Email Concierge',
      value: 'concierge@maisonvelaire.com',
      sub: 'Replies within 2 business hours',
      copyLabel: 'Email',
      action: true,
    },
    {
      icon: MapPin,
      label: 'Flagship Boutique',
      value: '24 Rue Saint-Honoré, Paris',
      sub: 'Also in London & New York',
      copyLabel: 'Address',
      action: true,
    },
    {
      icon: Clock,
      label: 'Opening Hours',
      value: 'Mon – Sat · 9:00 AM – 7:00 PM',
      sub: 'Sunday by private appointment',
      copyLabel: '',
      action: false,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#B89352]/18 bg-[#FAF7F2] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#B89352]/20 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#7B283D]">
                07. Contact Us
              </p>
              <h2 className="mt-2 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] text-[#2B2124]">
                Speak With Our <em className="font-normal italic text-[#5B1829]">Gifting</em> Concierge
              </h2>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-relaxed text-[#6A595E]">
              Reach out for bespoke hampers, monogram requests, corporate volume orders, or
              delivery guidance.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {contactItems.map(({ icon: Icon, label, value, sub, copyLabel, action }) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#B89352]/20 bg-white/90 p-5 shadow-[0_8px_24px_rgba(63,16,29,0.04)]"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5E6E5]/85 text-[#5B1829]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#7B283D]">{label}</p>
                    <p className="tabular-nums mt-0.5 text-[15px] font-semibold text-[#2B2124]">
                      {value}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#6A595E]">{sub}</p>
                  </div>
                </div>

                {action && (
                  <button
                    type="button"
                    onClick={() => handleCopy(value, copyLabel)}
                    aria-label={`Copy ${copyLabel}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B89352]/28 text-[#5B1829] transition-colors hover:border-[#5B1829] hover:bg-[#F5E6E5]/60 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-[26px] border border-[#B89352]/22 bg-gradient-to-br from-white via-[#FAF7F2] to-[#F5E6E5]/50 p-7 shadow-[0_14px_42px_rgba(63,16,29,0.06)] sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5B1829] text-[#FAF7F2] shadow-md">
                    <Check className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-editorial text-[32px] font-semibold text-[#2B2124]">
                    Message Received
                  </h3>
                  <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#5D4C51]">
                    Thank you, <span className="font-semibold text-[#3F101D]">{name}</span>. Our
                    gifting concierge will reply to{' '}
                    <span className="font-medium text-[#3F101D]">{email}</span> regarding{' '}
                    <span className="italic">{topic}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-7 rounded-full border border-[#5B1829]/30 bg-white px-6 py-2.5 text-[13px] font-medium text-[#5B1829] transition-colors hover:bg-[#5B1829] hover:text-[#FAF7F2] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-editorial text-[28px] font-semibold leading-tight text-[#2B2124]">
                      Send a Note
                    </h3>
                    <p className="mt-1 text-[13px] text-[#6A595E]">
                      Have a question about ribbon finishes, custom engraving, or bulk gifting?
                      We’re happy to help.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[12px] font-medium text-[#3F101D]">Full Name</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[#B89352]/30 bg-white px-4 py-3 text-[14px] text-[#2B2124] placeholder:text-[#9A878C] outline-none transition-colors focus:border-[#5B1829]"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[12px] font-medium text-[#3F101D]">Email Address</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#B89352]/30 bg-white px-4 py-3 text-[14px] text-[#2B2124] placeholder:text-[#9A878C] outline-none transition-colors focus:border-[#5B1829]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-[12px] font-medium text-[#3F101D]">How can we help?</span>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#B89352]/30 bg-white px-4 py-3 text-[14px] text-[#2B2124] outline-none transition-colors focus:border-[#5B1829] cursor-pointer"
                    >
                      <option>Personal Gift Advice</option>
                      <option>Custom Monogramming &amp; Notes</option>
                      <option>Wedding &amp; Anniversary Hampers</option>
                      <option>Corporate &amp; Bulk Gifting</option>
                      <option>Order &amp; Delivery Support</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[12px] font-medium text-[#3F101D]">Message</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Tell us about your occasion, delivery date, or gift ideas..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#B89352]/30 bg-white px-4 py-3 text-[14px] text-[#2B2124] placeholder:text-[#9A878C] outline-none transition-colors focus:border-[#5B1829]"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-[13px] text-[#8B1D34]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5B1829] px-7 py-3.5 text-[14px] font-medium text-[#FAF7F2] shadow-[0_10px_24px_rgba(91,24,41,0.2)] transition-colors hover:bg-[#3F101D] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
