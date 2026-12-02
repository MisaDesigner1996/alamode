import { useState } from 'react';
import Option4Header from './components/option4/Option4Header';
import Option4Hero from './components/option4/Option4Hero';
import {
  Option4ArchedShowcaseCarousel,
  Option4ProductCarousel,
} from './components/option4/Option4Carousels';
import { Option4EditorialCollections } from './components/option4/Option4EditorialSections';
import Option4Footer from './components/option4/Option4Footer';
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

interface Option4ViewProps {
  cart: CartEntry[];
  onAddToBag: (product: ProductItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Option4View({
  cart,
  onAddToBag,
  onUpdateQty,
  onRemove,
}: Option4ViewProps) {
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
      .getElementById('o4-new-arrivals')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="option4-root min-h-screen bg-white text-[#1C1C1C]">
      <Option4Header
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={(initialQuery = '') =>
          setCatalogState({ mode: 'search', query: initialQuery })
        }
        onOpenWishlist={() => setCatalogState({ mode: 'wishlist', query: '' })}
      />

      <main>
        {/* Burgundy Editorial Hero with Video Veil + Centered Dots */}
        <Option4Hero onShopNow={scrollToNewArrivals} />

        {/* 6-Column Product Carousel: NEW ARRIVALS */}
        <Option4ProductCarousel
          id="o4-new-arrivals"
          heading="NEW ARRIVALS"
          ctaLabel="VIEW ALL PRODUCTS"
          products={NEW_ARRIVALS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* Alternating Arch & Rectangular Showcase: Discover Our WATCHES */}
        <Option4ArchedShowcaseCarousel
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* 6-Column Carousel: SPECIAL OFFERS with Exclusive Tag Boxes */}
        <Option4ProductCarousel
          id="o4-special-offers"
          heading="SPECIAL OFFERS"
          ctaLabel="VIEW ALL PRODUCTS"
          products={SPECIAL_OFFERS}
          wishlistIds={wishlistIds}
          showCollectionTag="SPECIAL OFFER"
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* 6-Column Carousel: ACCESSORIES (All 14 Newly Uploaded Aigner Items) */}
        <Option4ProductCarousel
          id="o4-accessories-section"
          heading={`${ACCESSORIES_CATEGORY_CONTENT.eyebrow} ${ACCESSORIES_CATEGORY_CONTENT.title}`}
          ctaLabel={ACCESSORIES_CATEGORY_CONTENT.ctaLabel}
          products={ACCESSORIES_ITEMS.slice(1)}
          wishlistIds={wishlistIds}
          showCollectionTag="AIGNER COLLECTION"
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />

        {/* 3-Column Editorial Spotlights + Two-Row Opposite-Direction 15-Brand Slider */}
        <Option4EditorialCollections
          onViewAll={() => setCatalogState({ mode: 'all', query: '' })}
        />
      </main>

      <Option4Footer />

      <Option3ProductModal
        product={selectedProduct}
        wishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        serifHeadings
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
        serifHeadings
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
