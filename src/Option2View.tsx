import { useState } from 'react';
import Option2Header from './components/option2/Option2Header';
import Option2HeroBanner from './components/option2/Option2HeroBanner';
import { Option2ProductCarousel } from './components/option2/Option2Carousels';
import {
  Option2CategorySections,
  Option2StoresNavyBand,
} from './components/option2/Option2EditorialSections';
import Option2Footer from './components/option2/Option2Footer';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import {
  Option2CatalogModal,
  Option2ProductModal,
} from './components/option2/Option2Modals';
import {
  NEW_ARRIVALS,
  SPECIAL_OFFERS,
  type ProductItem,
} from './data/homepageData';

interface Option2ViewProps {
  cart: CartEntry[];
  onAddToBag: (product: ProductItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Option2View({
  cart,
  onAddToBag,
  onUpdateQty,
  onRemove,
}: Option2ViewProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['agw-299001-s']);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [catalogMode, setCatalogMode] = useState<'all' | 'search' | 'wishlist' | null>(
    null
  );

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToNewArrivals = () => {
    document
      .getElementById('o2-new-arrivals')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="option2-root min-h-screen bg-white text-[#1C1C1C]">
      {/* Starts directly from the navigation menu onward (no top bar above nav) */}
      <Option2Header
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setCatalogMode('search')}
        onOpenWishlist={() => setCatalogMode('wishlist')}
      />

      <main>
        {/* Hero Banner featuring high-precision animated mechanical watch */}
        <Option2HeroBanner onShopNow={scrollToNewArrivals} />

        {/* A La Mode Stores Introduction in Watch Pages Navy Band */}
        <Option2StoresNavyBand />

        {/* New Arrivals Carousel */}
        <Option2ProductCarousel
          id="o2-new-arrivals"
          heading="NEW ARRIVALS"
          ctaLabel="VIEW ALL PRODUCTS"
          products={NEW_ARRIVALS}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogMode('all')}
        />

        {/* Special Offers Carousel */}
        <Option2ProductCarousel
          id="o2-special-offers"
          heading="SPECIAL OFFERS"
          ctaLabel="VIEW ALL PRODUCTS"
          products={SPECIAL_OFFERS}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogMode('all')}
        />

        {/* Watches, Accessories (incl. all 14 new jewelry/pen assets), Traditional Wear & Our Brands */}
        <Option2CategorySections
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogMode('all')}
        />
      </main>

      <Option2Footer />

      <Option2ProductModal
        product={selectedProduct}
        wishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={(p) => {
          onAddToBag(p);
          setCartOpen(true);
        }}
      />

      <Option2CatalogModal
        open={catalogMode !== null}
        initialMode={catalogMode ?? 'all'}
        wishlistIds={wishlistIds}
        onClose={() => setCatalogMode(null)}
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
