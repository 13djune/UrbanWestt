import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutView } from './components/AboutView';
import { CatalogSection } from './components/CatalogSection';
import { CustomOrderSection } from './components/CustomOrderSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NeedleCursor } from './components/NeedleCursor';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProjectView } from './components/ProjectView';
import { LanguageProvider } from './context/LanguageContext';
import { PRODUCTS } from './data/catalog';
import { useDynamicSeo } from './hooks/useDynamicSeo';
import { AppView, CartItem, Product } from './types';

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

function resolveInitialView(): AppView {
  if (typeof window === 'undefined') return 'tienda';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'proyecto') return 'proyecto';
  if (hash === 'sobre-mi' || hash === 'cv') return 'sobre-mi';
  return 'tienda';
}

function AppContent() {
  const [activeView, setActiveView] = useState<AppView>(() => resolveInitialView());
  const [cart, setCart] = useState<CartItem[]>(() => loadSavedCart());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  useDynamicSeo(activeView, selectedProduct);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'proyecto') {
        setActiveView('proyecto');
        window.scrollTo(0, 0);
      } else if (hash === 'sobre-mi' || hash === 'cv') {
        setActiveView('sobre-mi');
        window.scrollTo(0, 0);
      } else if (
        hash === '' ||
        hash === 'tienda' ||
        hash === 'inicio' ||
        hash === 'catalogo' ||
        hash === 'custom' ||
        hash === 'faqs'
      ) {
        setActiveView('tienda');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((view: AppView, sectionId?: string) => {
    setActiveView(view);

    const nextHash = sectionId
      ? `#${sectionId}`
      : view === 'tienda'
        ? '#tienda'
        : `#${view}`;

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo(0, 0);
          }
        });
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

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
      <div
        data-surface="light"
        className="min-h-screen bg-[#F4F1EA] text-[#111111] flex flex-col"
      >
        <NeedleCursor />

        <Header
          activeView={activeView}
          onNavigate={handleNavigate}
          cartCount={totalBagCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          {activeView === 'tienda' && (
            <>
              <HeroSection />
              <CatalogSection
                products={PRODUCTS}
                onSelectProduct={(product) => setSelectedProduct(product)}
              />
              <CustomOrderSection />
              <FaqSection />
            </>
          )}

          {activeView === 'proyecto' && <ProjectView onNavigate={handleNavigate} />}

          {activeView === 'sobre-mi' && <AboutView />}
        </main>

        <Footer onNavigate={handleNavigate} />
        <OfflineIndicator />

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

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
