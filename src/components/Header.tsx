import { useState } from 'react';
import { MapPin, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ORIGINAL_NAV_LINKS } from '../data/homepageData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export default function Header({
  cartCount,
  onOpenCart,
  onOpenSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FCFCF9]">
      {/* Top Bar: BHD · FIND A STORE | Centered A La Mode Logo | SEARCH · ACCOUNT · Bag */}
      <div className="border-b border-[#E8E6DE]">
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.06em] text-[#1D1D1B]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-1 lg:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <span className="hidden items-center gap-1 sm:inline-flex">BHD</span>
            <a
              href="#stores-intro"
              className="hidden items-center gap-1 text-[#5C5A55] hover:text-[#1D1D1B] sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
              FIND A STORE
            </a>
          </div>

          <a href="#o1-top" className="flex shrink-0 items-center">
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>

          <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.06em] text-[#1D1D1B]">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 hover:text-[#000000]"
              aria-label="Search products"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span className="hidden sm:inline">SEARCH</span>
            </button>
            <a
              href="#stores-intro"
              className="hidden items-center gap-1.5 hover:text-[#000000] sm:inline-flex"
            >
              <User className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>ACCOUNT</span>
            </a>
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-1 hover:text-[#000000]"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
              <span className="tabular-nums">({cartCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Nav Strip preserving 100% original A La Mode menu items */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-b border-[#E8E6DE] bg-[#FCFCF9] lg:block"
      >
        <div className="mx-auto flex h-10 max-w-[1360px] items-center justify-center gap-6 px-6 xl:gap-8">
          {ORIGINAL_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-[11px] font-medium tracking-[0.08em] text-[#1D1D1B] transition-colors hover:text-[#000000]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-b border-[#E8E6DE] bg-[#FCFCF9] px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {ORIGINAL_NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[11px] font-medium tracking-[0.06em] text-[#1D1D1B]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
