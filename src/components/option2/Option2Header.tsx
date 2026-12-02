import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ORIGINAL_NAV_LINKS } from '../../data/homepageData';

interface Option2HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
}

export default function Option2Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenWishlist,
}: Option2HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Row 1: Centered A La Mode Logo + Right Utility Icons (Starts right at nav, zero banner above) */}
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between px-4 sm:px-8 md:h-[64px]">
        <div className="flex w-28 items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-1.5 text-[#1C1C1C] transition-opacity hover:opacity-70 md:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <a href="#o2-top" className="flex shrink-0 items-center justify-center">
          <img
            src="/assets/aistudio/logo_adc77c6c.png"
            alt="A La Mode"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </a>

        <div className="flex w-28 items-center justify-end gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-1 text-[#1C1C1C] transition-opacity hover:opacity-65"
            aria-label="Search catalog"
          >
            <Search className="h-[17px] w-[17px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative p-1 text-[#1C1C1C] transition-opacity hover:opacity-65"
            aria-label="Saved pieces"
          >
            <Heart className="h-[17px] w-[17px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#000000] text-[9px] font-semibold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <a
            href="#o2-stores-intro"
            className="hidden p-1 text-[#1C1C1C] transition-opacity hover:opacity-65 sm:inline-flex"
            aria-label="Account"
          >
            <User className="h-[17px] w-[17px]" strokeWidth={1.6} />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-1 text-[#1C1C1C] transition-opacity hover:opacity-65"
            aria-label="Shopping bag"
          >
            <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#000000] px-1 text-[9px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Bordered Centered Horizontal Navigation Strip with Exact A La Mode Links */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-y border-[#E6E6E6] bg-white md:block"
      >
        <div className="mx-auto flex h-10 max-w-[1320px] items-center justify-center gap-6 px-6 lg:gap-8">
          {ORIGINAL_NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href.replace('#', '#o2-')}
              className="shrink-0 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.07em] text-[#1C1C1C] transition-opacity hover:opacity-65"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-y border-[#E6E6E6] bg-white px-4 py-3 md:hidden">
          <div className="grid grid-cols-2 gap-1">
            {ORIGINAL_NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href.replace('#', '#o2-')}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[11px] font-medium uppercase tracking-[0.07em] text-[#1C1C1C]"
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
