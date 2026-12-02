import { useState } from 'react';
import Option3Header from './components/option3/Option3Header';
import Option3Hero from './components/option3/Option3Hero';
import Option3ProductGridSection from './components/option3/Option3ProductGridSection';
import {
  Option3BrandsAndTrust,
  Option3DualFeatureBanners,
  Option3TraditionalShowcase,
  Option3TrendingStrip,
} from './components/option3/Option3EditorialSections';
import Option3Footer from './components/option3/Option3Footer';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import {
  Option3CatalogModal,
  Option3ProductModal,
} from './components/option3/Option3Modals';
import {
  ACCESSORIES_CATEGORY_CONTENT,
  ACCESSORIES_ITEMS,
  NEW_ARRIVALS,
  SPECIAL_OFFERS,
  type ProductItem,
} from './data/homepageData';

interface Option3ViewProps {
  cart: CartEntry[];
  onAddToBag: (product: ProductItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Option3View({
  cart,
  onAddToBag,
  onUpdateQty,
  onRemove,
}: Option3ViewProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['agw-299001-s']);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [catalogState, setCatalogState] = useState<{
    mode: 'all' | 'search' | 'wishlist';
    query: string;
  } | null>(null);

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToNewArrivals = () => {
    document
      .getElementById('o3-new-arrivals')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="option3-root min-h-screen bg-white text-[#222222]">
      <Option3Header
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={(initialQuery = '') =>
          setCatalogState({ mode: 'search', query: initialQuery })
        }
        onOpenWishlist={() => setCatalogState({ mode: 'wishlist', query: '' })}
      />

      <main>
        {/* Farfetch Split Hero featuring A La Mode Stores & Video Showcase */}
        <Option3Hero onShopNow={scrollToNewArrivals} />

        {/* 4-Column Product Grid: NEW ARRIVALS */}
        <Option3ProductGridSection
          id="o3-new-arrivals"
          heading="NEW ARRIVALS"
          ctaLabel="VIEW ALL PRODUCTS"
          products={NEW_ARRIVALS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* Dual Centered-Overlay Editorial Spotlights (Watches & Accessories) */}
        <Option3DualFeatureBanners
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* 4-Column Portrait Showcase Strip (Watches Subcollections & Fine Accessories) */}
        <Option3TrendingStrip
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* 4-Column Product Grid: SPECIAL OFFERS */}
        <Option3ProductGridSection
          id="o3-special-offers"
          heading="SPECIAL OFFERS"
          ctaLabel="VIEW ALL PRODUCTS"
          products={SPECIAL_OFFERS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* 4-Column Product Grid: ACCESSORIES (All 14 Newly Uploaded Aigner Items) */}
        <Option3ProductGridSection
          id="o3-accessories-section"
          heading={`${ACCESSORIES_CATEGORY_CONTENT.eyebrow} ${ACCESSORIES_CATEGORY_CONTENT.title}`}
          ctaLabel={ACCESSORIES_CATEGORY_CONTENT.ctaLabel}
          products={ACCESSORIES_ITEMS.slice(1)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* Dual Editorial Spotlights & 3-Col Subgallery: TRADITIONAL WEAR */}
        <Option3TraditionalShowcase
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* OUR BRANDS (Two-Row Opposite-Direction 15-Brand Slider) + Farfetch Framed Trust Row */}
        <Option3BrandsAndTrust
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />
      </main>

      <Option3Footer />

      <Option3ProductModal
        product={selectedProduct}
        wishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={(p) => {
          onAddToBag(p);
          setCartOpen(true);
        }}
      />

      <Option3CatalogModal
        open={catalogState !== null}
        initialMode={catalogState?.mode ?? 'all'}
        initialQuery={catalogState?.query ?? ''}
        wishlistIds={wishlistIds}
        onClose={() => setCatalogState(null)}
        onSelectProduct={setSelectedProduct}
        onAddToBag={onAddToBag}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={onUpdateQty}
        onRemove={onRemove}
      />
    </div>
  );
}
