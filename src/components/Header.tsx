import React, { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  bagCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: 'top' },
  { label: 'Categories', href: 'categories' },
  { label: 'Shop All', href: 'shop-all' },
  { label: 'Contact', href: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({
  bagCount,
  wishlistCount,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenBag,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF7F2]/90 backdrop-blur-xl border-b border-[#B89352]/20 shadow-[0_8px_30px_rgba(63,16,29,0.06)]'
          : 'bg-[#FAF7F2]/75 backdrop-blur-md border-b border-[#B89352]/12'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:gap-8 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 text-[#3F101D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89352]"
        >
          <BrandMark className="h-6 w-6 text-[#B89352]" />
          <span className="font-editorial text-[24px] font-semibold tracking-[0.02em] sm:text-[26px]">
            Maison Velaire
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="editorial-link shrink-0 whitespace-nowrap text-[14px] font-medium text-[#47383C] transition-colors hover:text-[#5B1829] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89352] cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Interactive Shopping Controls */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search gifts"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#3F101D] transition-colors hover:bg-[#F5E6E5]/80 hover:text-[#5B1829] focus-visible:outline-2 focus-visible:outline-[#B89352] cursor-pointer"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={1.65} />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Account and saved orders"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-[#3F101D] transition-colors hover:bg-[#F5E6E5]/80 hover:text-[#5B1829] focus-visible:outline-2 focus-visible:outline-[#B89352] sm:flex cursor-pointer"
          >
            <User className="h-[19px] w-[19px]" strokeWidth={1.65} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#3F101D] transition-colors hover:bg-[#F5E6E5]/80 hover:text-[#5B1829] focus-visible:outline-2 focus-visible:outline-[#B89352] cursor-pointer"
          >
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.65} />
            {wishlistCount > 0 && (
              <span className="tabular-nums absolute right-1 top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#B89352] px-1 text-[10px] font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Shopping bag (${bagCount} items)`}
            className="ml-1 flex h-10 items-center gap-2 rounded-full bg-[#5B1829] px-3.5 text-[13px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#3F101D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89352] sm:px-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={1.8} />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FAF7F2]/18 px-1.5 text-[11px] font-semibold">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-[#3F101D] transition-colors hover:bg-[#F5E6E5]/80 lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#B89352]/20 bg-[#FAF7F2] px-6 py-5 shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="flex items-center justify-between border-b border-[#B89352]/12 py-3 text-left font-editorial text-xl text-[#3F101D] transition-colors hover:text-[#5B1829] cursor-pointer"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#B89352]">View</span>
              </button>
            ))}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#B89352]/30 bg-white py-2.5 text-sm font-medium text-[#3F101D] cursor-pointer"
              >
                <User className="h-4 w-4 text-[#B89352]" />
                <span>Account</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#5B1829] py-2.5 text-sm font-medium text-[#FAF7F2] cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
