import React, { useCallback, useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { AnnouncementBar } from './components/AnnouncementBar';
import { BenefitsBar } from './components/BenefitsBar';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CategoryBento } from './components/CategoryBento';
import { ContactSection } from './components/ContactSection';
import { EditorialHighlights } from './components/EditorialHighlights';
import { Footer } from './components/Footer';
import { HampersBanner } from './components/HampersBanner';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsletterSection } from './components/NewsletterSection';
import { OccasionShowcase } from './components/OccasionShowcase';
import { PromoBanner } from './components/PromoBanner';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchOverlay } from './components/SearchOverlay';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Toast } from './components/Toast';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS, PROMO_CODES } from './data/catalog';
import {
  CartItem,
  CategoryTile,
  CollectionKey,
  OccasionKey,
  OrderRecord,
  Product,
} from './types/shop';

const STORAGE_KEY = 'maison-velaire-state-v1';

interface StoredState {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  subscribedEmail: string | null;
}

function loadInitialState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { cart: [], wishlist: [], orders: [], subscribedEmail: null };
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      subscribedEmail:
        typeof parsed.subscribedEmail === 'string' ? parsed.subscribedEmail : null,
    };
  } catch {
    return { cart: [], wishlist: [], orders: [], subscribedEmail: null };
  }
}

export default function App() {
  const [persisted, setPersisted] = useState<StoredState>(() => loadInitialState());
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [activeCollection, setActiveCollection] = useState<CollectionKey>('all');
  const [activeOccasion, setActiveOccasion] = useState<OccasionKey>('personalized');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>(
    'featured'
  );
  const [catalogSearch, setCatalogSearch] = useState('');
  const [searchDraft, setSearchDraft] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  // Overlays & modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist cart/wishlist/orders/newsletter locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota issues
    }
  }, [persisted]);

  // Auto-hide toast notifications
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Global Escape key handler for overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (quickViewProduct) setQuickViewProduct(null);
      else if (searchOpen) setSearchOpen(false);
      else if (bagOpen) setBagOpen(false);
      else if (wishlistOpen) setWishlistOpen(false);
      else if (accountOpen) setAccountOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, searchOpen, bagOpen, wishlistOpen, accountOpen]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'shop-all') {
      setActiveCollection('all');
      setCatalogSearch('');
      const el = document.getElementById('catalog');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyCode = useCallback(
    (code: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => undefined);
      }
      setAppliedPromo(code);
      showToast(`Code ${code} copied and applied to your bag`);
    },
    [showToast]
  );

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setPersisted((prev) => {
        const exists = prev.wishlist.includes(productId);
        const nextWishlist = exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId];
        if (product) {
          showToast(
            exists
              ? `Removed ${product.name} from wishlist`
              : `Saved ${product.name} to wishlist`
          );
        }
        return { ...prev, wishlist: nextWishlist };
      });
    },
    [showToast]
  );

  const handleAddConfiguredToBag = useCallback(
    (
      product: Product,
      options?: { quantity: number; ribbon: string; monogram?: string; giftNote?: string }
    ) => {
      const quantity = options?.quantity ?? 1;
      const ribbon = options?.ribbon ?? product.ribbonDefault;
      const monogram = options?.monogram;
      const giftNote = options?.giftNote;
      const itemKey = `${product.id}|${ribbon}|${monogram ?? ''}|${giftNote ?? ''}`;

      setPersisted((prev) => {
        const existingIndex = prev.cart.findIndex((item) => item.key === itemKey);
        const nextCart = [...prev.cart];
        if (existingIndex >= 0) {
          nextCart[existingIndex] = {
            ...nextCart[existingIndex],
            quantity: nextCart[existingIndex].quantity + quantity,
          };
        } else {
          nextCart.push({
            key: itemKey,
            productId: product.id,
            quantity,
            ribbon,
            monogram,
            giftNote,
          });
        }
        return { ...prev, cart: nextCart };
      });

      showToast(`Added ${product.name} to your bag`);
    },
    [showToast]
  );

  const handleUpdateCartQuantity = useCallback((key: string, delta: number) => {
    setPersisted((prev) => ({
      ...prev,
      cart: prev.cart
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0),
    }));
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setPersisted((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.key !== key),
    }));
  }, []);

  const handleApplyPromo = useCallback(
    (code: string) => {
      if (PROMO_CODES[code]) {
        setAppliedPromo(code);
        showToast(`Applied ${code} (${PROMO_CODES[code].label})`);
        return true;
      }
      return false;
    },
    [showToast]
  );

  const handleCompleteOrder = useCallback(
    (record: OrderRecord) => {
      setPersisted((prev) => ({
        ...prev,
        cart: [],
        orders: [record, ...prev.orders],
      }));
      setAppliedPromo(null);
      showToast(`Preview order ${record.id} saved`);
    },
    [showToast]
  );

  const handleSelectCategory = useCallback(
    (tile: CategoryTile) => {
      if (tile.targetOccasion) {
        setActiveOccasion(tile.targetOccasion);
        scrollToSection('occasions');
      } else if (tile.targetCollection) {
        setActiveCollection(tile.targetCollection);
        setCatalogSearch('');
        scrollToSection('catalog');
      } else {
        setActiveCollection('all');
        scrollToSection('catalog');
      }
    },
    [scrollToSection]
  );

  const handleJumpToCollection = useCallback(
    (key: CollectionKey) => {
      setActiveCollection(key);
      setCatalogSearch('');
      scrollToSection('catalog');
    },
    [scrollToSection]
  );

  const handleJumpToOccasion = useCallback(
    (key: OccasionKey) => {
      setActiveOccasion(key);
      scrollToSection('occasions');
    },
    [scrollToSection]
  );

  const handleSubscribeNewsletter = useCallback(
    (email: string) => {
      setPersisted((prev) => ({ ...prev, subscribedEmail: email }));
      showToast('Subscribed to The Velaire Dispatch');
    },
    [showToast]
  );

  const bagCount = persisted.cart.reduce((sum, item) => sum + item.quantity, 0);
  const hamperProducts = PRODUCTS.filter((p) => p.categorySlug === 'hampers').slice(1, 3);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2124]">
      {showAnnouncement && (
        <AnnouncementBar
          onDismiss={() => setShowAnnouncement(false)}
          onCopyCode={handleCopyCode}
        />
      )}

      <Header
        bagCount={bagCount}
        wishlistCount={persisted.wishlist.length}
        onOpenSearch={() => {
          setSearchDraft(catalogSearch);
          setSearchOpen(true);
        }}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          onExploreCollections={() => scrollToSection('catalog')}
          onExploreHampers={() => scrollToSection('hampers')}
        />

        <BenefitsBar />

        <CategoryBento onSelectCategory={handleSelectCategory} />

        <CatalogSection
          products={PRODUCTS}
          activeCollection={activeCollection}
          sortBy={sortBy}
          searchQuery={catalogSearch}
          wishlistIds={persisted.wishlist}
          onSelectCollection={setActiveCollection}
          onSortChange={setSortBy}
          onClearSearch={() => setCatalogSearch('')}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onAddToBag={handleAddConfiguredToBag}
        />

        <OccasionShowcase
          products={PRODUCTS}
          activeOccasion={activeOccasion}
          wishlistIds={persisted.wishlist}
          onSelectOccasion={setActiveOccasion}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onAddToBag={handleAddConfiguredToBag}
        />

        <HampersBanner
          hamperProducts={hamperProducts}
          onQuickView={setQuickViewProduct}
          onAddToBag={handleAddConfiguredToBag}
          onBrowseLuxury={() => handleJumpToCollection('luxury')}
        />

        <EditorialHighlights
          products={PRODUCTS}
          onQuickView={setQuickViewProduct}
          onJumpToCollection={handleJumpToCollection}
        />

        <PromoBanner
          onCopyCode={handleCopyCode}
          onShopOffers={() => handleJumpToCollection('special-offers')}
        />

        <TestimonialsSection />

        <NewsletterSection
          subscribedEmail={persisted.subscribedEmail}
          onSubscribe={handleSubscribeNewsletter}
          onCopyCode={handleCopyCode}
        />

        <ContactSection onShowToast={showToast} />
      </main>

      <Footer
        onSelectCollection={handleJumpToCollection}
        onSelectOccasion={handleJumpToOccasion}
        onNavigate={scrollToSection}
        onShowToast={showToast}
      />

      {/* Interactive Overlays */}
      <SearchOverlay
        open={searchOpen}
        query={searchDraft}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onQueryChange={setSearchDraft}
        onApplyToCatalog={(q) => {
          setCatalogSearch(q);
          setActiveCollection('all');
          scrollToSection('catalog');
        }}
        onQuickView={setQuickViewProduct}
        onAddToBag={handleAddConfiguredToBag}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? persisted.wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddConfiguredToBag={handleAddConfiguredToBag}
      />

      <CartDrawer
        open={bagOpen}
        items={persisted.cart}
        products={PRODUCTS}
        appliedPromo={appliedPromo}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setAppliedPromo(null)}
        onCompleteOrder={handleCompleteOrder}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={persisted.wishlist}
        products={PRODUCTS}
        onClose={() => setWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToBag={(product) => {
          handleAddConfiguredToBag(product);
          setWishlistOpen(false);
          setBagOpen(true);
        }}
        onQuickView={setQuickViewProduct}
      />

      <AccountModal
        open={accountOpen}
        wishlistCount={persisted.wishlist.length}
        bagCount={bagCount}
        orders={persisted.orders}
        onClose={() => setAccountOpen(false)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
