import { useState } from 'react';
import { Heart, MapPin, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ORIGINAL_NAV_LINKS } from '../../data/homepageData';

interface Option3HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onOpenWishlist: () => void;
}

export default function Option3Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenWishlist,
}: Option3HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(searchValue);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-white">
      {/* Row 1: Farfetch Left Utility Links / Centered Wordmark Logo / Right Account, Wishlist, Bag */}
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-1 text-[#222222] transition-opacity hover:opacity-70 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="hidden items-center gap-4 text-[13px] text-[#222222] sm:flex">
            <span className="font-semibold">BHD</span>
            <a
              href="#o3-stores-intro"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[#555555] hover:text-[#222222]"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
              FIND A STORE
            </a>
          </div>
        </div>

        <a
          href="#o3-top"
          className="flex shrink-0 items-center justify-center"
          aria-label="A La Mode Home"
        >
          <img
            src="/assets/aistudio/logo_adc77c6c.png"
            alt="A La Mode"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </a>

        <div className="flex items-center gap-3.5 sm:gap-4">
          <a
            href="#o3-stores-intro"
            aria-label="Account"
            className="hidden p-1 text-[#222222] transition-opacity hover:opacity-65 sm:inline-flex"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="Saved pieces"
            className="relative p-1 text-[#222222] transition-opacity hover:opacity-65"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#000000] px-1 text-[10px] font-semibold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Shopping bag"
            className="relative p-1 text-[#222222] transition-opacity hover:opacity-65"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#000000] px-1 text-[10px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Farfetch Sub-Navigation + Bordered Right Search Bar */}
      <div className="hidden border-t border-[#F0F0F0] bg-white lg:block">
        <div className="mx-auto flex h-12 max-w-[1360px] items-center justify-between gap-6 px-8">
          <nav aria-label="Primary navigation" className="flex items-center gap-5 xl:gap-6">
            {ORIGINAL_NAV_LINKS.map((item) => {
              const isOffers = item.label === 'OFFERS';
              return (
                <a
                  key={item.label}
                  href={item.href.replace('#', '#o3-')}
                  className={`shrink-0 whitespace-nowrap text-[13px] tracking-[0.01em] transition-colors hover:underline ${
                    isOffers
                      ? 'font-semibold text-[#000000]'
                      : 'font-normal text-[#222222] hover:text-black'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <form onSubmit={handleSearchSubmit} className="relative w-[250px] shrink-0 xl:w-[270px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#757575]"
              strokeWidth={1.6}
            />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="What are you looking for?"
              className="h-9 w-full rounded-[4px] border border-[#D4D4D4] bg-white pl-9 pr-3 text-[13px] text-[#222222] placeholder:text-[#757575] focus:border-[#222222] focus:outline-none"
            />
          </form>
        </div>
      </div>

      {/* Mobile Dropdown Navigation + Search */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E5E5] bg-white px-4 py-4 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#757575]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="What are you looking for?"
              className="h-9 w-full rounded-[4px] border border-[#D4D4D4] pl-9 pr-3 text-[13px] text-[#222222] focus:border-[#222222] focus:outline-none"
            />
          </form>
          <div className="grid grid-cols-2 gap-1.5">
            {ORIGINAL_NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href.replace('#', '#o3-')}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-[13px] ${
                  item.label === 'OFFERS' ? 'font-semibold text-[#000000]' : 'text-[#222222]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
