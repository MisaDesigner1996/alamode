import { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import EditorialIntro from './components/EditorialIntro';
import ProductShelfSection from './components/ProductShelfSection';
import CategoryShowcaseSections from './components/CategoryShowcaseSections';
import Footer from './components/Footer';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { CatalogModal, ProductQuickModal } from './components/CollectionModals';
import {
  NEW_ARRIVALS,
  SPECIAL_OFFERS,
  type ProductItem,
} from './data/homepageData';

interface Option1ViewProps {
  cart: CartEntry[];
  onAddToBag: (product: ProductItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Option1View({
  cart,
  onAddToBag,
  onUpdateQty,
  onRemove,
}: Option1ViewProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="option1-root min-h-screen bg-[#FCFCF9] text-[#1D1D1B]">
      <Header
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setCatalogOpen(true)}
      />

      <main>
        {/* Hero Video Banner */}
        <HeroSlider />

        {/* A La Mode Stores Introduction */}
        <EditorialIntro />

        {/* New Arrivals */}
        <ProductShelfSection
          id="new-arrivals"
          heading="NEW ARRIVALS"
          products={NEW_ARRIVALS}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogOpen(true)}
        />

        {/* Special Offers */}
        <ProductShelfSection
          id="special-offers"
          heading="SPECIAL OFFERS"
          products={SPECIAL_OFFERS}
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogOpen(true)}
        />

        {/* Watches, Accessories (incl. all 14 new jewelry/pen assets), Traditional Wear & Our Brands */}
        <CategoryShowcaseSections
          onSelectProduct={setSelectedProduct}
          onAddToBag={onAddToBag}
          onViewAll={() => setCatalogOpen(true)}
        />
      </main>

      <Footer />

      <ProductQuickModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(p) => {
          onAddToBag(p);
          setCartOpen(true);
        }}
      />

      <CatalogModal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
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
