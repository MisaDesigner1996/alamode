import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ORIGINAL_NAV_LINKS } from '../../data/homepageData';

interface Option4HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onOpenWishlist: () => void;
}

export default function Option4Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenWishlist,
}: Option4HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(searchValue);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Monochrome Logo-Matched Top Bar */}
      <div className="w-full bg-[#0F0F0F] text-white">
        <div className="mx-auto flex h-7 max-w-[1400px] items-center justify-between px-4 text-[10px] tracking-[0.06em] sm:px-8">
          <span className="hidden uppercase sm:inline">Currency: BHD</span>
          <a
            href="#o4-stores-intro"
            className="mx-auto uppercase tracking-[0.08em] hover:underline sm:mx-0"
          >
            A LA MODE STORES — BAHRAIN &amp; GCC
          </a>
          <a
            href="#o4-stores-intro"
            className="hidden uppercase hover:underline sm:inline"
          >
            FIND A STORE
          </a>
        </div>
      </div>

      {/* Main Header Bar: Left Department Tabs / Centered Wordmark Logo / Right Inline Search + Icons */}
      <div className="border-b border-[#EBEBEB] bg-white">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-1 text-[#1C1C1C] lg:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <div className="hidden items-center gap-5 text-[10.5px] font-medium uppercase tracking-[0.11em] text-[#1C1C1C] lg:flex">
              <a
                href="#o4-watches-section"
                className="border-b border-[#1C1C1C] pb-0.5"
              >
                WATCHES
              </a>
              <a
                href="#o4-accessories-section"
                className="text-[#666666] transition-colors hover:text-[#1C1C1C]"
              >
                ACCESSORIES
              </a>
              <a
                href="#o4-traditional-wear-section"
                className="text-[#666666] transition-colors hover:text-[#1C1C1C]"
              >
                TRADITIONAL
              </a>
            </div>
          </div>

          <a
            href="#o4-top"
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
            <form
              onSubmit={handleSearchSubmit}
              className="hidden items-center border-b border-transparent pb-0.5 focus-within:border-[#1C1C1C] md:flex"
            >
              <Search className="h-3.5 w-3.5 text-[#555555]" strokeWidth={1.6} />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search"
                className="ml-1.5 w-24 bg-transparent text-[11.5px] text-[#1C1C1C] placeholder:text-[#777777] focus:w-36 focus:outline-none transition-all"
              />
            </form>

            <a
              href="#o4-stores-intro"
              aria-label="Account"
              className="hidden p-1 text-[#1C1C1C] hover:opacity-65 sm:inline-flex"
            >
              <User className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Saved pieces"
              className="relative p-1 text-[#1C1C1C] hover:opacity-65"
            >
              <Heart className="h-[17px] w-[17px]" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#000000] px-1 text-[9px] font-semibold text-white tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping bag"
              className="relative p-1 text-[#1C1C1C] hover:opacity-65"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#000000] px-1 text-[9px] font-semibold text-white tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Centered Single-Line Navigation Strip */}
        <nav
          aria-label="Primary navigation"
          className="hidden border-t border-[#F4F4F4] bg-white lg:block"
        >
          <div className="mx-auto flex h-10 max-w-[1400px] items-center justify-center gap-6 px-8 xl:gap-7">
            {ORIGINAL_NAV_LINKS.map((item) => {
              const isOffers = item.label === 'OFFERS';
              const isTrad = item.label === 'TRADITIONAL WEAR';
              return (
                <a
                  key={item.label}
                  href={item.href.replace('#', '#o4-')}
                  className={`shrink-0 whitespace-nowrap text-[11px] tracking-[0.04em] transition-opacity hover:opacity-65 ${
                    isOffers || isTrad
                      ? 'font-semibold text-[#000000]'
                      : 'text-[#333333]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-[#E6E6E6] bg-white px-4 py-4 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#666666]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search watches, jewelry, pens..."
              className="h-9 w-full border border-[#D4D4D4] pl-9 pr-3 text-[12px] focus:border-[#1C1C1C] focus:outline-none"
            />
          </form>
          <div className="grid grid-cols-2 gap-1.5">
            {ORIGINAL_NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href.replace('#', '#o4-')}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[11.5px] tracking-[0.04em] text-[#222222]"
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
