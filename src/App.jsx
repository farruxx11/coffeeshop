import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import BranchesSection from './components/BranchesSection';
import CustomizationModal from './components/CustomizationModal';
import CartDrawer from './components/CartDrawer';
import ReservationModal from './components/ReservationModal';
import BaristaAssistant from './components/BaristaAssistant';
import Footer from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuHighlight, setMenuHighlight] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? '' : prev));
    }, 2600);
  };

  const handleOpenMenu = () => {
    const menuEl = document.getElementById('menyu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuHighlight(true);
      setTimeout(() => setMenuHighlight(false), 1200);
    }
  };

  const handleAddToCart = ({ product, unitPrice, customizations = [] }) => {
    const cartKey = `${product.id}::${customizations.join('|')}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          product,
          unitPrice,
          customizations,
          quantity: 1,
        },
      ];
    });
    showToast(`${product.name} savatchaga qo‘shildi`);
  };

  const handleQuickAdd = (product) => {
    handleAddToCart({
      product,
      unitPrice: product.price,
      customizations: product.customizable
        ? ['Hajmi: Kichik', 'Sut: Oddiy sut']
        : [],
    });
  };

  const handleUpdateQuantity = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(cartKey);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#211510]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMenu={handleOpenMenu}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        <Hero
          onOpenMenu={handleOpenMenu}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          menuHighlight={menuHighlight}
        />

        <AboutSection />

        <BranchesSection
          onOpenReservation={() => setIsReservationOpen(true)}
        />
      </main>

      <Footer />

      {/* Modals & Drawers */}
      <CustomizationModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Floating Barista Assistant */}
      <BaristaAssistant onQuickAdd={handleQuickAdd} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="animate-fade-slide-up fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-2xl border border-[#EAE0D5] bg-[#211510] px-4 py-3 text-sm font-medium text-[#FAF7F2] shadow-xl">
          <CheckCircle2 className="h-4.5 w-4.5 text-[#C48349]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
