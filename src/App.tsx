import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CatalogSection } from './components/CatalogSection';
import { CustomOrderSection } from './components/CustomOrderSection';
import { CvSection } from './components/CvSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NeedleCursor } from './components/NeedleCursor';
import { ProjectSection } from './components/ProjectSection';
import { PRODUCTS } from './data/catalog';
import { CartItem, Product } from './types';

const ProductModal = lazy(() =>
  import('./components/ProductModal').then((m) => ({ default: m.ProductModal }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);

const CART_STORAGE_KEY = 'urban_westt_cart_v2';

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadSavedCart());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );

      if (existingIndex >= 0) {
        const current = prev[existingIndex];
        if (current.isOneOfOne) {
          return prev;
        }
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          priceEur: product.priceEur,
          size,
          quantity: 1,
          image: product.image,
          imageClassName: product.imageClassName,
          isOneOfOne: product.isOneOfOne,
        },
      ];
    });

    setSelectedProduct(null);
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId || item.size !== size) return item;
          const nextQty = item.quantity + delta;
          if (item.isOneOfOne && nextQty > 1) return item;
          return { ...item, quantity: nextQty };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white">
        <NeedleCursor />

        <Header cartCount={totalBagCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <HeroSection />
          <ProjectSection />
          <CatalogSection
            products={PRODUCTS}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
          <CustomOrderSection />
          <CvSection />
          <FaqSection />
        </main>

        <Footer />

        <Suspense fallback={null}>
          {selectedProduct && (
            <ProductModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
            />
          )}

          {cartOpen && (
            <CartDrawer
              open={cartOpen}
              items={cart}
              onClose={() => setCartOpen(false)}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
